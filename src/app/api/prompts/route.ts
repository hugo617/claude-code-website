import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { promptQuerySchema } from '@/lib/validations'
import type { ApiResponse } from '@/types/api'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const params = Object.fromEntries(searchParams.entries())
    const parsed = promptQuerySchema.safeParse(params)

    if (!parsed.success) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: parsed.error.message },
        { status: 400 },
      )
    }

    const { category, search, tag, sourceFile, page, limit } = parsed.data
    const safeLimit = Math.max(1, limit)

    const where: Record<string, unknown> = {}

    if (category) {
      where.category = { slug: category }
    }

    if (tag) {
      where.tags = { some: { tag: { slug: tag } } }
    }

    if (sourceFile) {
      where.sourceFile = { contains: sourceFile, mode: 'insensitive' }
    }

    if (search) {
      where.OR = [
        { content: { contains: search, mode: 'insensitive' } },
        { sourceFile: { contains: search, mode: 'insensitive' } },
      ]
    }

    const [prompts, total] = await Promise.all([
      prisma.prompt.findMany({
        where,
        include: {
          category: {
            select: { id: true, slug: true, name: true },
          },
          tags: {
            include: {
              tag: { select: { id: true, name: true, slug: true } },
            },
          },
        },
        orderBy: [{ sourceFile: 'asc' }, { fragmentIndex: 'asc' }],
        skip: (page - 1) * safeLimit,
        take: safeLimit,
      }),
      prisma.prompt.count({ where }),
    ])

    const formatted = prompts.map((p) => ({
      ...p,
      tags: p.tags.map((pt) => pt.tag),
    }))

    return NextResponse.json<ApiResponse<typeof formatted>>({
      success: true,
      data: formatted,
      meta: {
        total,
        page,
        limit: safeLimit,
        totalPages: Math.max(1, Math.ceil(total / safeLimit)),
      },
    })
  } catch (error) {
    console.error('Failed to fetch prompts:', error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Failed to fetch prompts' },
      { status: 500 },
    )
  }
}
