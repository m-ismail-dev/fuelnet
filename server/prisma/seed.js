import 'dotenv/config';
import bcrypt from 'bcrypt';
import prisma from '../src/lib/prisma.js';

const users = [
  { name: 'admin', phone: '0126374637', role: 'ADMIN'},
  { name: 'User One', phone: '09123456786' },
  { name: 'User Two', phone: '09876543231' },
];

const stations = [
  { name: 'Al-Neel Station' },
  { name: 'Mathew Station' },
  { name: 'Qadra Station'}
];

const passwordHash = await bcrypt.hash('DemoPassword123', 10);

for (const user of users) {
  await prisma.user.upsert({
    where: { phone: user.phone },
    update: {},
    create: { ...user, passwordHash, wallet: { create: { balance: '50000.00' } } },
  });
}

for (const station of stations) {
  const exists = await prisma.station.findFirst({ where: { name: station.name } });
  if (!exists) await prisma.station.create({ data: station });
}

console.log(`Seeded ${users.length} users (password DemoPassword123) and ${stations.length} stations`);
await prisma.$disconnect();
