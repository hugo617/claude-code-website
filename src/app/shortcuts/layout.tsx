import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '快捷键浏览器 - Claude Code 学习站',
  description: '浏览全部 132 条 Claude Code 键盘快捷键和斜杠命令，按分类筛选，快速搜索。',
}

export default function ShortcutsLayout({ children }: { children: React.ReactNode }) {
  return children
}
