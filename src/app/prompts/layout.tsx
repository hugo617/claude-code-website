import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '提示词库 - Claude Code 学习站',
  description: '探索 Claude Code 内置的 314 条系统提示词，了解其行为逻辑和工具定义。',
}

export default function PromptsLayout({ children }: { children: React.ReactNode }) {
  return children
}
