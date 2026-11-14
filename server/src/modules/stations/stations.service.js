import prisma from '../../lib/prisma.js';
import { AppError } from '../../middleware/error.js';

const stationSelect = (userId) => ({
  id: true,
  name: true,
  allocations: { where: { userId }, select: { balance: true } },
});

const toStation = (s) => ({
  id: s.id,
  name: s.name,
  city: null,
  status: null,
  balance: s.allocations?.[0]?.balance?.toFixed(2) ?? '0.00',
});

export async function list(userId) {
  const stations = await prisma.station.findMany({
    orderBy: { name: 'asc' },
    select: stationSelect(userId),
  });
  return stations.map(toStation);
}

export async function get(userId, id) {
  const station = await prisma.station.findUnique({ where: { id }, select: stationSelect(userId) });
  if (!station) throw new AppError(404, 'NOT_FOUND', 'Station not found');
  return toStation(station);
}
