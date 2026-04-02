import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

export const DBconn = async () => {
  try {
    await prisma.$connect();
  } catch (error) {
    prisma.$disconnect();
  }
};
