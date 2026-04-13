import { cn } from '@/lib/utils'

interface KeyboardKeyProps {
  children: React.ReactNode
  className?: string
}

export function KeyboardKey({ children, className }: KeyboardKeyProps) {
  return (
    <kbd
      className={cn(
        'inline-flex items-center rounded-md border border-zinc-300 bg-zinc-50 px-2 py-0.5 font-mono text-xs font-medium text-zinc-800 shadow-sm dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200',
        className,
      )}
    >
      {children}
    </kbd>
  )
}

export function KeyboardShortcut({ keys, className }: { keys: string; className?: string }) {
  const parts = keys.split('+')

  return (
    <div className={cn('flex items-center gap-1', className)}>
      {parts.map((part, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <span className="text-zinc-400 dark:text-zinc-500">+</span>}
          <KeyboardKey>{part.trim()}</KeyboardKey>
        </span>
      ))}
    </div>
  )
}
