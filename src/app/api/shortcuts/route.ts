import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { shortcutQuerySchema } from '@/lib/validations'
import type { ApiResponse } from '@/types/api'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const params = Object.fromEntries(searchParams.entries())
    const parsed = shortcutQuerySchema.safeParse(params)

    if (!parsed.success) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: parsed.error.message },
        { status: 400 },
      )
    }

    const { category, search, type, page, limit } = parsed.data
    const safeLimit = Math.max(1, limit)

    const where: Record<string, unknown> = {}

    if (category) {
      where.category = { slug: category }
    }

    if (type !== 'ALL') {
      where.type = type
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { nameEn: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { keys: { contains: search, mode: 'insensitive' } },
        { command: { contains: search, mode: 'insensitive' } },
      ]
    }

    const [shortcuts, total] = await Promise.all([
      prisma.shortcut.findMany({
        where,
        include: {
          category: {
            select: { id: true, slug: true, name: true, nameEn: true },
          },
        },
        orderBy: { id: 'asc' },
        skip: (page - 1) * safeLimit,
        take: safeLimit,
      }),
      prisma.shortcut.count({ where }),
    ])

    return NextResponse.json<ApiResponse<typeof shortcuts>>({
      success: true,
      data: shortcuts,
      meta: {
        total,
        page,
        limit: safeLimit,
        totalPages: Math.max(1, Math.ceil(total / safeLimit)),
      },
    })
  } catch (error) {
    console.error('Failed to fetch shortcuts:', error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Failed to fetch shortcuts' },
      { status: 500 },
    )
  }
}
