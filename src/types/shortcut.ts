export type ShortcutType = 'KEYBOARD' | 'SLASH_COMMAND'

export interface Shortcut {
  id: number
  name: string
  nameEn: string | null
  description: string | null
  type: ShortcutType
  keys: string | null
  command: string | null
  platform: string
  vimMode: boolean
  categoryId: number
  category: {
    id: number
    slug: string
    name: string
    nameEn: string | null
  }
}

export interface ShortcutFilters {
  category?: string
  search?: string
  type?: ShortcutType | 'ALL'
  page?: number
  limit?: number
}
