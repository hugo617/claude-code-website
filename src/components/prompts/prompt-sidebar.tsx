import { cn } from '@/lib/utils'

interface PromptSidebarProps {
  categories: { slug: string; name: string; _count?: { prompts: number } }[]
  activeCategory: string | null
  onSelectCategory: (slug: string | null) => void
}

const categoryLabels: Record<string, string> = {
  system: '系统级',
  service: '服务级',
  tool: '工具级',
}

export function PromptSidebar({ categories, activeCategory, onSelectCategory }: PromptSidebarProps) {
  return (
    <aside className="w-full shrink-0 lg:w-56">
      <h3 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">分类筛选</h3>
      <div className="flex flex-col gap-1 lg:flex-col">
        <button
          onClick={() => onSelectCategory(null)}
          className={cn(
            'rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors',
            activeCategory === null
              ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
              : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800',
          )}
        >
          全部分类
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => onSelectCategory(cat.slug)}
            className={cn(
              'rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors',
              activeCategory === cat.slug
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800',
            )}
          >
            {categoryLabels[cat.slug] || cat.name}
            {cat._count && (
              <span className="ml-1.5 text-xs opacity-60">({cat._count.prompts})</span>
            )}
          </button>
        ))}
      </div>
    </aside>
  )
}
