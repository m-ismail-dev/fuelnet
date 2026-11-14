import prisma from '../../lib/prisma.js';
import { AppError } from '../../middleware/error.js';

export const receiptInclude = {
  fromStation: { select: { id: true, name: true } },
  toStation: { select: { id: true, name: true } },
  user: { select: { id: true, name: true, phone: true } },
  reciver: { select: { id: true, name: true, phone: true } },
};

export function toReceipt(tx, viewerId = tx.userId) {
  const isRecipient = viewerId !== tx.userId && tx.reciverId === viewerId;
  const receipt = {
    id: tx.id,
    type: tx.type,
    status: tx.status,
    amount: tx.amount.toFixed(2),
    walletBalance: tx.walletBalanceAfter ? tx.walletBalanceAfter.toFixed(2) : null,
    fromStation: tx.fromStation ?? null,
    toStation: tx.toStation ?? null,
    counterparty: isRecipient ? tx.user : tx.reciver ?? null,
    createdAt: tx.createdAt,
  };

  if (tx.type === 'USER_TRANSFER') {
    receipt.direction = isRecipient ? 'IN' : 'OUT';
  }

  return receipt;
}

export async function list(userId, { limit, cursor }) {
  const rows = await prisma.transaction.findMany({
    where: { OR: [{ userId }, { reciverId: userId, status: 'SUCCEEDED' }] },
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    take: limit + 1,
    ...(cursor ? { cursor: { id: Number(cursor) }, skip: 1 } : {}),
    include: receiptInclude,
  });

  const hasMore = rows.length > limit;
  const page = hasMore ? rows.slice(0, limit) : rows;

  return {
    items: page.map((tx) => toReceipt(tx, userId)),
    nextCursor: hasMore ? page[page.length - 1].id : null,
  };
}

export async function getById(userId, id) {
  const tx = await prisma.transaction.findUnique({ where: { id }, include: receiptInclude });
  const allowed = tx && (tx.userId === userId || tx.reciverId === userId);
  if (!allowed) throw new AppError(404, 'NOT_FOUND', 'Operation not found');
  return toReceipt(tx, userId);
}
