import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import * as dotenv from 'dotenv'

dotenv.config()

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Start seeding ...')

  // Clear existing data
  await prisma.campus.deleteMany()
  await prisma.university.deleteMany()

  const universities = [
    {
      name: "North-West University",
      slug: "north-west-university",
      city: "Potchefstroom",
      province: "North West",
      address: "123 University Ave",
      campuses: { create: [{ name: "Potchefstroom Campus" }, { name: "Mahikeng Campus" }] }
    },
    {
      name: "Rhodes University",
      slug: "rhodes-university",
      city: "Makhanda",
      province: "Eastern Cape",
      address: "123 University Ave",
      campuses: { create: [{ name: "Main Campus" }] }
    },
    {
      name: "University of Fort Hare",
      slug: "university-of-fort-hare",
      city: "Alice",
      province: "Eastern Cape",
      address: "123 University Ave",
      campuses: { create: [{ name: "Alice Campus" }, { name: "East London Campus" }] }
    },
    {
      name: "University of Limpopo",
      slug: "university-of-limpopo",
      city: "Polokwane",
      province: "Limpopo",
      address: "123 University Ave",
      campuses: { create: [{ name: "Turfloop Campus" }, { name: "Medunsa Campus" }] }
    },
    {
      name: "University of Cape Town",
      slug: "university-of-cape-town",
      city: "Cape Town",
      province: "Western Cape",
      address: "123 University Ave",
      campuses: { create: [{ name: "Upper Campus" }, { name: "Lower Campus" }, { name: "Medical Campus" }] }
    },
    {
      name: "University of the Witwatersrand",
      slug: "university-of-the-witwatersrand",
      city: "Johannesburg",
      province: "Gauteng",
      address: "123 University Ave",
      campuses: { create: [{ name: "Braamfontein West Campus" }, { name: "Education Campus" }] }
    },
    {
      name: "Stellenbosch University",
      slug: "stellenbosch-university",
      city: "Stellenbosch",
      province: "Western Cape",
      address: "123 University Ave",
      campuses: { create: [{ name: "Stellenbosch Campus" }, { name: "Tygerberg Campus" }] }
    },
    {
      name: "Tshwane University of Technology",
      slug: "tshwane-university-of-technology",
      city: "Pretoria",
      province: "Gauteng",
      address: "123 University Ave",
      campuses: { create: [{ name: "Pretoria Campus" }, { name: "Arcadia Campus" }] }
    }
  ]

  for (const u of universities) {
    const uni = await prisma.university.create({
      data: u,
    })
    console.log(`Created university with id: ${uni.id} - ${uni.name}`)
  }

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })