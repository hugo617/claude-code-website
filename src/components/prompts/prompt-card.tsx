import { useState } from 'react'
import { Badge } from '@/components/ui/badge'

interface PromptCardProps {
  prompt: {
    id: number
    sourceFile: string | null
    fragmentIndex: number
    promptCategory: 'SYSTEM' | 'SERVICE' | 'TOOL'
    content: string
    hasPlaceholders: boolean
    tags: { id: number; name: string; slug: string }[]
  }
}

const categoryLabels: Record<string, string> = {
  SYSTEM: '系统级',
  SERVICE: '服务级',
  TOOL: '工具级',
}

const categoryColors: Record<string, 'default' | 'secondary' | 'accent'> = {
  SYSTEM: 'default',
  SERVICE: 'secondary',
  TOOL: 'accent',
}

export function PromptCard({ prompt }: PromptCardProps) {
  const [expanded, setExpanded] = useState(false)
  const isLong = prompt.content.length > 200
  const displayContent = expanded || !isLong
    ? prompt.content
    : prompt.content.slice(0, 200) + '...'

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 transition-all hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700">
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant={categoryColors[prompt.promptCategory]}>
            {categoryLabels[prompt.promptCategory]}
          </Badge>
          {prompt.hasPlaceholders && <Badge variant="outline">含占位符</Badge>}
          {prompt.sourceFile && (
            <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
              {prompt.sourceFile}
            </span>
          )}
          <span className="text-xs text-zinc-400">#{prompt.fragmentIndex}</span>
        </div>
      </div>

      <pre className="whitespace-pre-wrap break-words text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        {displayContent}
      </pre>

      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-2 text-sm font-medium text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          {expanded ? '收起' : '展开全文'}
        </button>
      )}
    </div>
  )
}
