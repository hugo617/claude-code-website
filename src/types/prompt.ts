export type PromptCategoryType = 'SYSTEM' | 'SERVICE' | 'TOOL'

export interface Prompt {
  id: number
  sourceFile: string | null
  fragmentIndex: number
  promptCategory: PromptCategoryType
  content: string
  hasPlaceholders: boolean
  categoryId: number
  category: {
    id: number
    slug: string
    name: string
  }
  tags: { id: number; name: string; slug: string }[]
}

export interface PromptFilters {
  category?: string
  search?: string
  tag?: string
  sourceFile?: string
  page?: number
  limit?: number
}
