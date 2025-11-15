import { PrismaClient } from '@prisma/client'
import { PrismaClientOptions } from '@prisma/client/runtime/library'
import { withAccelerate } from '@prisma/extension-accelerate'

// Prisma Accelerate configuration
const prismaClientSingleton = () => {
  const options: PrismaClientOptions = {
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  }

  // Use Prisma Accelerate in production
  if (process.env.DATABASE_URL?.startsWith('prisma+')) {
    return new PrismaClient(options).$extends(withAccelerate())
  }

  // Use direct connection in development
  return new PrismaClient(options)
}

// Type for the extended client
type PrismaClientSingleton = ReturnType<typeof prismaClientSingleton>

// Global variable to store the client
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClientSingleton | undefined
}

// Create or reuse the client
export const prisma = globalForPrisma.prisma ?? prismaClientSingleton()

// In development, save the client to prevent creating multiple instances
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

// Export types for use in the application
export * from '@prisma/client'