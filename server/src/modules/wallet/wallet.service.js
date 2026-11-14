import { Prisma } from '../../../generated/prisma/client.ts';
import prisma from '../../lib/prisma.js';
import { AppError } from '../../middleware/error.js';
import { receiptInclude, toReceipt } from '../transactions/transactions.service.js';

const dec = (value) => new Prisma.Decimal(value);

async function debitWallet(db, userId, amount) {
  const { count } = await db.wallet.updateMany({
    where: { userId, balance: { gte: amount } },
    data: { balance: { decrement: amount } },
  });
  if (count === 0) throw new AppError(422, 'INSUFFICIENT_FUNDS', 'Not enough wallet balance');
}

async function creditWallet(db, userId, amount) {
  await db.wallet.update({ where: { userId }, data: { balance: { increment: amount } } });
}

async function debitAllocation(db, userId, stationId, amount) {
  const { count } = await db.allocation.updateMany({
    where: { userId, stationId, balance: { gte: amount } },
    data: { balance: { decrement: amount } },
  });
  if (count === 0) throw new AppError(422, 'INSUFFICIENT_FUNDS', 'Not enough balance at this station');
}

async function creditAllocation(db, userId, stationId, amount) {
  await db.allocation.upsert({
    where: { userId_stationId: { userId, stationId } },
    create: { userId, stationId, balance: amount },
    update: { balance: { increment: amount } },
  });
}

async function lockWallets(db, userIds) {
  const ids = [...new Set(userIds)].sort((a, b) => a - b);
  await db.$queryRaw`SELECT "userId" FROM "Wallet" WHERE "userId" IN (${Prisma.join(ids)}) ORDER BY "userId" FOR UPDATE`;
}

async function lockAllocations(db, userId, stationIds) {
  const ids = [...new Set(stationIds)].sort((a, b) => a - b);
  await db.$queryRaw`SELECT "stationId" FROM "Allocation" WHERE "userId" = ${userId} AND "stationId" IN (${Prisma.join(ids)}) ORDER BY "stationId" FOR UPDATE`;
}

async function requireStation(db, stationId) {
  const station = await db.station.findUnique({ where: { id: stationId }, select: { id: true } });
  if (!station) throw new AppError(404, 'NOT_FOUND', 'Station not found');
}

const findByKey = (userId, key) =>
  prisma.transaction.findFirst({
    where: { userId, idempotencyKey: key },
    include: receiptInclude,
  });

const RECORDED_FAILURES = new Set(['INSUFFICIENT_FUNDS']);

async function recordFailure(meta, reason) {
  try {
    await prisma.transaction.create({
      data: {
        type: meta.type,
        status: 'FAILED',
        amount: meta.amount,
        userId: meta.userId,
        fromStationId: meta.fromStationId,
        toStationId: meta.toStationId,
        reciverId: meta.reciverId,
        walletBalanceAfter: meta.walletBalanceAfter ?? null,
        idempotencyKey: meta.key,
      },
    });
  } catch (err) {
    console.error('could not record failed operation', err.message);
  }
}

async function execute(meta, work) {
  const { userId, key } = meta;
  const existing = await findByKey(userId, key);
  if (existing) return toReceipt(existing, userId);

  try {
    const tx = await prisma.$transaction(async (db) => {
      const extra = (await work(db)) ?? {};
      const wallet = await db.wallet.findUnique({ where: { userId }, select: { balance: true } });
      return db.transaction.create({
        data: {
          type: meta.type,
          status: 'SUCCEEDED',
          amount: meta.amount,
          userId,
          fromStationId: meta.fromStationId,
          toStationId: meta.toStationId,
          reciverId: meta.reciverId,
          walletBalanceAfter: wallet?.balance ?? null,
          idempotencyKey: key,
          ...extra,
        },
        include: receiptInclude,
      });
    });
    return toReceipt(tx, userId);
  } catch (err) {
    if (err.code === 'P2002') {
      const duplicate = await findByKey(userId, key);
      if (duplicate) return toReceipt(duplicate, userId);
    }
    if (err instanceof AppError && RECORDED_FAILURES.has(err.code)) {
      await recordFailure(meta, err.message);
    }
    throw err;
  }
}

export async function getWallet(userId) {
  const [wallet, allocations] = await Promise.all([
    prisma.wallet.findUnique({ where: { userId }, select: { balance: true } }),
    prisma.allocation.findMany({
      where: { userId, balance: { gt: 0 } },
      select: { stationId: true, balance: true, station: { select: { id: true, name: true } } },
      orderBy: { station: { name: 'asc' } },
    }),
  ]);

  return {
    balance: wallet?.balance?.toFixed(2) ?? '0.00',
    allocations: allocations.map((a) => ({
      stationId: a.stationId,
      stationName: a.station.name,
      balance: a.balance.toFixed(2),
    })),
  };
}

export function topup(userId, key, { amount }) {
  const amt = dec(amount);
  return execute({ userId, key, type: 'TOPUP', amount: amt }, (db) => creditWallet(db, userId, amt));
}

export function allocate(userId, key, { stationId, amount }) {
  const amt = dec(amount);
  return execute({ userId, key, type: 'ALLOCATE', amount: amt, toStationId: stationId }, async (db) => {
    await requireStation(db, stationId);
    await debitWallet(db, userId, amt);
    await creditAllocation(db, userId, stationId, amt);
  });
}

export function release(userId, key, { stationId, amount }) {
  const amt = dec(amount);
  return execute({ userId, key, type: 'RELEASE', amount: amt, fromStationId: stationId }, async (db) => {
    await requireStation(db, stationId);
    await debitAllocation(db, userId, stationId, amt);
    await creditWallet(db, userId, amt);
  });
}

export function move(userId, key, { fromStationId, toStationId, amount }) {
  const amt = dec(amount);
  return execute(
    { userId, key, type: 'STATION_TRANSFER', amount: amt, fromStationId, toStationId },
    async (db) => {
      await requireStation(db, fromStationId);
      await requireStation(db, toStationId);
      await lockAllocations(db, userId, [fromStationId, toStationId]);
      await debitAllocation(db, userId, fromStationId, amt);
      await creditAllocation(db, userId, toStationId, amt);
    },
  );
}

export function send(userId, key, { phone, amount }) {
  const amt = dec(amount);
  return execute({ userId, key, type: 'USER_TRANSFER', amount: amt }, async (db) => {
    const recipient = await db.user.findUnique({ where: { phone }, select: { id: true } });
    if (!recipient) throw new AppError(404, 'NOT_FOUND', 'No user with this phone number');
    if (recipient.id === userId) {
      throw new AppError(400, 'VALIDATION_ERROR', 'You cannot send money to yourself');
    }
    await lockWallets(db, [userId, recipient.id]);
    await debitWallet(db, userId, amt);
    await creditWallet(db, recipient.id, amt);
    return { reciverId: recipient.id };
  });
}

export function pay(userId, key, stationId, { amount }) {
  const amt = dec(amount);
  return execute({ userId, key, type: 'PAYMENT', amount: amt, fromStationId: stationId }, async (db) => {
    await requireStation(db, stationId);
    await debitAllocation(db, userId, stationId, amt);
  });
}
