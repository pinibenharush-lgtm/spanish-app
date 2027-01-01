import { PrismaClient } from "@prisma/client";

// Avoid exhausting the Postgres connection pool across Next.js hot reloads / serverless
// invocations by caching a single PrismaClient instance on the global object.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
