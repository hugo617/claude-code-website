'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/ui/empty-state'
import { ShortcutCard } from '@/components/shortcuts/shortcut-card'
import { CategoryTabs } from '@/components/shortcuts/category-tabs'
import { TypeFilter } from '@/components/shortcuts/type-filter'
import { debounce } from '@/lib/utils'

interface Shortcut {
  id: number
  name: string
  nameEn: string | null
  description: string | null
  type: 'KEYBOARD' | 'SLASH_COMMAND'
  keys: string | null
  command: string | null
  platform: string
  vimMode: boolean
  category: { slug: string; name: string; nameEn: string | null }
}

interface Category {
  slug: string
  name: string
  nameEn: string | null
}

export default function ShortcutsPage() {
  const [shortcuts, setShortcuts] = useState<Shortcut[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [activeType, setActiveType] = useState<'ALL' | 'KEYBOARD' | 'SLASH_COMMAND'>('ALL')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)

  // Raw search input (updates immediately for UX)
  const [rawSearch, setRawSearch] = useState('')
  // Debounced search (triggers API calls)
  const [search, setSearch] = useState('')

  // Debounce raw search input
  const debouncedSetSearch = useRef(debounce((value: string) => {
    setSearch(value)
  }, 300)).current

  const handleSearchChange = useCallback((value: string) => {
    setRawSearch(value)
    debouncedSetSearch(value)
  }, [debouncedSetSearch])

  // Track filter state for page reset
  const prevFiltersRef = useRef({ activeCategory, activeType, search })

  // Fetch categories on mount
  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch('/api/shortcuts/categories')
        if (res.ok) {
          const data = await res.json()
          setCategories(data.data ?? [])
        }
      } catch {
        // Categories are non-critical, fail silently
      }
    }
    fetchCategories()
  }, [])

  // Single fetch effect: detect filter changes to reset page
  useEffect(() => {
    const prev = prevFiltersRef.current
    const filtersChanged =
      prev.activeCategory !== activeCategory ||
      prev.activeType !== activeType ||
      prev.search !== search

    if (filtersChanged) {
      setPage(1)
      prevFiltersRef.current = { activeCategory, activeType, search }
    }
  }, [activeCategory, activeType, search])

  // Fetch shortcuts whenever filters or page change
  useEffect(() => {
    let cancelled = false

    async function fetchShortcuts() {
      setLoading(true)
      setError(null)
      const params = new URLSearchParams()
      if (activeCategory) params.set('category', activeCategory)
      if (activeType !== 'ALL') params.set('type', activeType)
      if (search) params.set('search', search)
      params.set('page', String(page))
      params.set('limit', '30')

      try {
        const res = await fetch(`/api/shortcuts?${params}`)
        if (cancelled) return
        if (res.ok) {
          const data = await res.json()
          setShortcuts(data.data ?? [])
          setTotal(data.meta?.total ?? 0)
          setTotalPages(data.meta?.totalPages ?? 1)
        } else {
          setError('请求失败，请重试')
        }
      } catch {
        if (!cancelled) setError('网络错误，请重试')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchShortcuts()
    return () => { cancelled = true }
  }, [activeCategory, activeType, search, page])

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">快捷键浏览器</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          浏览全部 {total} 条快捷键和命令
        </p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <Input
          placeholder="搜索快捷键、命令或描述..."
          value={rawSearch}
          onChange={(e) => handleSearchChange(e.target.value)}
          icon={
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          }
        />
      </div>

      {/* Category Tabs */}
      <div className="mb-4">
        <CategoryTabs
          categories={categories}
          activeSlug={activeCategory}
          onSelect={setActiveCategory}
        />
      </div>

      {/* Type Filter */}
      <div className="mb-6">
        <TypeFilter activeType={activeType} onSelect={setActiveType} />
      </div>

      {/* Results */}
      {error ? (
        <EmptyState title="加载失败" description={error} />
      ) : loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : shortcuts.length === 0 ? (
        <EmptyState
          title="没有找到快捷键"
          description="尝试调整搜索条件或筛选器"
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shortcuts.map((shortcut) => (
              <ShortcutCard key={shortcut.id} shortcut={shortcut} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium disabled:opacity-50 dark:border-zinc-600"
              >
                上一页
              </button>
              <span className="text-sm text-zinc-500">
                {page} / {totalPages}
              </span>
              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium disabled:opacity-50 dark:border-zinc-600"
              >
                下一页
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
