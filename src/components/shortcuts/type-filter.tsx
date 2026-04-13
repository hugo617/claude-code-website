import { cn } from '@/lib/utils'

interface TypeFilterProps {
  activeType: 'ALL' | 'KEYBOARD' | 'SLASH_COMMAND'
  onSelect: (type: 'ALL' | 'KEYBOARD' | 'SLASH_COMMAND') => void
}

export function TypeFilter({ activeType, onSelect }: TypeFilterProps) {
  const types: { value: 'ALL' | 'KEYBOARD' | 'SLASH_COMMAND'; label: string }[] = [
    { value: 'ALL', label: '全部' },
    { value: 'KEYBOARD', label: '键盘快捷键' },
    { value: 'SLASH_COMMAND', label: '斜杠命令' },
  ]

  return (
    <div className="flex gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800">
      {types.map((t) => (
        <button
          key={t.value}
          onClick={() => onSelect(t.value)}
          className={cn(
            'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
            activeType === t.value
              ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100'
              : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100',
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}
