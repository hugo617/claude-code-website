import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import type { ApiResponse } from '@/types/api'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params
    const promptId = Number(id)

    if (Number.isNaN(promptId)) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: 'Invalid prompt ID' },
        { status: 400 },
      )
    }

    const prompt = await prisma.prompt.findUnique({
      where: { id: promptId },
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
    })

    if (!prompt) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: 'Prompt not found' },
        { status: 404 },
      )
    }

    const formatted = {
      ...prompt,
      tags: prompt.tags.map((pt) => pt.tag),
    }

    return NextResponse.json<ApiResponse<typeof formatted>>({
      success: true,
      data: formatted,
    })
  } catch (error) {
    console.error('Failed to fetch prompt:', error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Failed to fetch prompt' },
      { status: 500 },
    )
  }
}
