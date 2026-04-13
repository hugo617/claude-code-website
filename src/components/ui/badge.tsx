import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'accent'
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
        {
          'bg-zinc-900 text-zinc-100 dark:bg-zinc-100 dark:text-zinc-900': variant === 'default',
          'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100': variant === 'secondary',
          'border border-zinc-300 text-zinc-700 dark:border-zinc-600 dark:text-zinc-300': variant === 'outline',
          'bg-amber-100 text-amber-900 dark:bg-amber-900/30 dark:text-amber-300': variant === 'accent',
        },
        className,
      )}
      {...props}
    />
  )
}
