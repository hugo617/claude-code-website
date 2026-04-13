import 'dotenv/config'
import { PrismaClient, ContentType, ShortcutType, PromptCategoryType } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'
import { shortcutCategories } from './seed-shortcuts.js'
import promptsData from './data/prompts.json' with { type: 'json' }

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Seeding database...')

  // Clean existing data
  await prisma.promptTag.deleteMany()
  await prisma.tag.deleteMany()
  await prisma.prompt.deleteMany()
  await prisma.shortcut.deleteMany()
  await prisma.category.deleteMany()

  // ==========================================
  // Seed Shortcut Categories and Shortcuts
  // ==========================================
  console.log('Seeding shortcut categories and shortcuts...')

  let totalShortcuts = 0
  for (const cat of shortcutCategories) {
    const category = await prisma.category.create({
      data: {
        slug: cat.slug,
        name: cat.name,
        nameEn: cat.nameEn,
        contentType: ContentType.SHORTCUT,
        sortOrder: cat.sortOrder,
      },
    })

    for (const sc of cat.shortcuts) {
      await prisma.shortcut.create({
        data: {
          name: sc.name,
          nameEn: sc.nameEn,
          description: sc.description,
          type: sc.type === 'KEYBOARD' ? ShortcutType.KEYBOARD : ShortcutType.SLASH_COMMAND,
          keys: sc.keys,
          command: sc.command,
          platform: sc.platform ?? 'all',
          vimMode: sc.vimMode ?? false,
          categoryId: category.id,
        },
      })
      totalShortcuts++
    }
  }
  console.log(`  Created ${totalShortcuts} shortcuts in ${shortcutCategories.length} categories`)

  // ==========================================
  // Seed Prompt Categories and Prompts
  // ==========================================
  console.log('Seeding prompt categories and prompts...')

  // Create prompt categories
  const promptCategories = [
    { slug: 'system', name: '系统级', nameEn: 'System' },
    { slug: 'service', name: '服务级', nameEn: 'Service' },
    { slug: 'tool', name: '工具级', nameEn: 'Tool' },
  ]

  const promptCatMap: Record<string, number> = {}
  for (const pc of promptCategories) {
    const cat = await prisma.category.create({
      data: {
        slug: pc.slug,
        name: pc.name,
        nameEn: pc.nameEn,
        contentType: ContentType.PROMPT,
        sortOrder: pc.slug === 'system' ? 1 : pc.slug === 'service' ? 2 : 3,
      },
    })
    promptCatMap[pc.slug] = cat.id
  }

  // Seed prompts
  let totalPrompts = 0
  const allTags = new Set<string>()

  for (const file of promptsData.files) {
    const categorySlug = file.category.toLowerCase()
    const categoryId = promptCatMap[categorySlug]
    if (!categoryId) {
      console.warn(`  Skipping file ${file.sourceFile}: unknown category ${file.category}`)
      continue
    }

    // Extract potential tags from source file path
    const pathParts = file.sourceFile.split('/')
    const tagHints: string[] = []
    if (pathParts.includes('tools')) tagHints.push('tools')
    if (pathParts.includes('services')) tagHints.push('services')
    if (pathParts.includes('constants')) tagHints.push('constants')
    if (pathParts.includes('utils')) tagHints.push('utils')
    if (pathParts.includes('memdir')) tagHints.push('memory')

    for (const hint of tagHints) {
      allTags.add(hint)
    }

    for (const frag of file.fragments) {
      await prisma.prompt.create({
        data: {
          sourceFile: file.sourceFile,
          fragmentIndex: frag.index,
          promptCategory: file.category as PromptCategoryType,
          content: frag.content,
          hasPlaceholders: frag.hasPlaceholders,
          categoryId,
        },
      })
      totalPrompts++
    }
  }
  console.log(`  Created ${totalPrompts} prompts from ${promptsData.files.length} source files`)

  // Create tags
  for (const tagName of allTags) {
    await prisma.tag.create({
      data: {
        name: tagName,
        slug: tagName,
      },
    })
  }
  console.log(`  Created ${allTags.size} tags`)

  console.log('Seeding complete!')
  console.log(`  Total: ${totalShortcuts} shortcuts + ${totalPrompts} prompts`)
}

main()
  .catch((e) => {
    console.error('Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
