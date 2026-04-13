import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import type { ApiResponse } from '@/types/api'

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      where: { contentType: 'SHORTCUT' },
      orderBy: { sortOrder: 'asc' },
      select: { slug: true, name: true, nameEn: true },
    })

    return NextResponse.json<ApiResponse<typeof categories>>({
      success: true,
      data: categories,
    })
  } catch (error) {
    console.error('Failed to fetch shortcut categories:', error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Failed to fetch categories' },
      { status: 500 },
    )
  }
}
