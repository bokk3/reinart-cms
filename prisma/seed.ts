import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding...')
  
  // Create a sample admin user
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@reinart.be' },
    update: {},
    create: {
      email: 'admin@reinart.be',
      name: 'Admin User',
    },
  })

  // Create sample content pages
  const aboutPage = await prisma.contentPage.upsert({
    where: { slug: 'about' },
    update: {},
    create: {
      slug: 'about',
      published: true,
      translations: {
        create: [
          {
            language: 'nl',
            title: 'Over Ons',
            content: {
              type: 'doc',
              content: [
                {
                  type: 'paragraph',
                  content: [
                    {
                      type: 'text',
                      text: 'Welkom bij onze ambachtelijke houtwerk en metaalwerk studio.'
                    }
                  ]
                }
              ]
            }
          },
          {
            language: 'fr',
            title: 'À Propos',
            content: {
              type: 'doc',
              content: [
                {
                  type: 'paragraph',
                  content: [
                    {
                      type: 'text',
                      text: 'Bienvenue dans notre studio artisanal de menuiserie et métallurgie.'
                    }
                  ]
                }
              ]
            }
          }
        ]
      }
    },
  })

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