import { Badge } from '@/components/ui/badge'
import { KeyboardShortcut } from './keyboard-key'

interface ShortcutCardProps {
  shortcut: {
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
}

export function ShortcutCard({ shortcut }: ShortcutCardProps) {
  return (
    <div className="group rounded-xl border border-zinc-200 bg-white p-4 transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700">
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{shortcut.name}</h3>
          {shortcut.nameEn && (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{shortcut.nameEn}</p>
          )}
        </div>
        <div className="flex shrink-0 gap-1.5">
          {shortcut.type === 'SLASH_COMMAND' ? (
            <Badge variant="accent">斜杠命令</Badge>
          ) : (
            <Badge variant="secondary">键盘快捷键</Badge>
          )}
          {shortcut.vimMode && <Badge variant="outline">Vim</Badge>}
          {shortcut.platform === 'mac' && <Badge variant="outline">macOS</Badge>}
        </div>
      </div>

      {shortcut.description && (
        <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">{shortcut.description}</p>
      )}

      <div className="flex items-center gap-3">
        {shortcut.type === 'KEYBOARD' && shortcut.keys && (
          <KeyboardShortcut keys={shortcut.keys} />
        )}
        {shortcut.type === 'SLASH_COMMAND' && shortcut.command && (
          <code className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-sm font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
            {shortcut.command}
          </code>
        )}
      </div>
    </div>
  )
}
