'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/ui/empty-state'
import { PromptCard } from '@/components/prompts/prompt-card'
import { PromptSidebar } from '@/components/prompts/prompt-sidebar'
import { debounce } from '@/lib/utils'

interface PromptTag {
  id: number
  name: string
  slug: string
}

interface Prompt {
  id: number
  sourceFile: string | null
  fragmentIndex: number
  promptCategory: 'SYSTEM' | 'SERVICE' | 'TOOL'
  content: string
  hasPlaceholders: boolean
  tags: PromptTag[]
}

interface PromptCategory {
  slug: string
  name: string
  _count?: { prompts: number }
}

const categoryDefinitions: PromptCategory[] = [
  { slug: 'system', name: '系统级' },
  { slug: 'service', name: '服务级' },
  { slug: 'tool', name: '工具级' },
]

export default function PromptsPage() {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [categories] = useState<PromptCategory[]>(categoryDefinitions)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)

  // Raw search input
  const [rawSearch, setRawSearch] = useState('')
  // Debounced search
  const [search, setSearch] = useState('')

  const debouncedSetSearch = useRef(debounce((value: string) => {
    setSearch(value)
  }, 300)).current

  const handleSearchChange = useCallback((value: string) => {
    setRawSearch(value)
    debouncedSetSearch(value)
  }, [debouncedSetSearch])

  // Track filter changes for page reset
  const prevFiltersRef = useRef({ activeCategory, search })

  useEffect(() => {
    const prev = prevFiltersRef.current
    if (prev.activeCategory !== activeCategory || prev.search !== search) {
      setPage(1)
      prevFiltersRef.current = { activeCategory, search }
    }
  }, [activeCategory, search])

  // Fetch prompts
  useEffect(() => {
    let cancelled = false

    async function fetchPrompts() {
      setLoading(true)
      setError(null)
      const params = new URLSearchParams()
      if (activeCategory) params.set('category', activeCategory)
      if (search) params.set('search', search)
      params.set('page', String(page))
      params.set('limit', '20')

      try {
        const res = await fetch(`/api/prompts?${params}`)
        if (cancelled) return
        if (res.ok) {
          const data = await res.json()
          setPrompts(data.data ?? [])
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

    fetchPrompts()
    return () => { cancelled = true }
  }, [activeCategory, search, page])

  // Group prompts by source file
  const groupedPrompts = prompts.reduce<Record<string, Prompt[]>>((acc, p) => {
    const key = p.sourceFile || 'unknown'
    if (!acc[key]) acc[key] = []
    acc[key].push(p)
    return acc
  }, {})

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">提示词库</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          浏览全部 {total} 条 Claude Code 系统提示词
        </p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Sidebar */}
        <PromptSidebar
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Main content */}
        <div className="min-w-0 flex-1">
          {/* Search */}
          <div className="mb-6">
            <Input
              placeholder="搜索提示词内容或源文件..."
              value={rawSearch}
              onChange={(e) => handleSearchChange(e.target.value)}
              icon={
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
              }
            />
          </div>

          {/* Results */}
          {error ? (
            <EmptyState title="加载失败" description={error} />
          ) : loading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-40 rounded-xl" />
              ))}
            </div>
          ) : prompts.length === 0 ? (
            <EmptyState
              title="没有找到提示词"
              description="尝试调整搜索条件或分类筛选"
            />
          ) : (
            <>
              {Object.entries(groupedPrompts).map(([sourceFile, filePrompts]) => (
                <div key={sourceFile} className="mb-8">
                  <h2 className="mb-3 font-mono text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                    {sourceFile}
                  </h2>
                  <div className="space-y-3">
                    {filePrompts.map((prompt) => (
                      <PromptCard key={prompt.id} prompt={prompt} />
                    ))}
                  </div>
                </div>
              ))}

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
      </div>
    </div>
  )
}
