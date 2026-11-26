import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import * as dotenv from 'dotenv'

dotenv.config()

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log("Starting test seed...")
  
  // Create just ONE university to test
  const uni = await prisma.university.create({
    data: {
      name: "Test University",
      campuses: {
        create: [{ name: "Test Campus" }]
      }
    }
  })
  
  console.log("SUCCESS! Created:", uni.name)
}

main()
  .catch((e) => {
    console.error("ERROR:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })