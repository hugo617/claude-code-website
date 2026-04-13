import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero */}
      <section className="mb-16 text-center">
        <h1 className="mb-4 text-5xl font-bold tracking-tight">
          Claude Code
          <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
            {' '}学习站
          </span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          全面掌握 Claude Code 的快捷键和提示词，提升你的开发效率。
          浏览 130+ 条快捷键命令和 310+ 条系统提示词。
        </p>
      </section>

      {/* Feature Cards */}
      <section className="grid w-full max-w-4xl gap-6 md:grid-cols-2">
        <Link
          href="/shortcuts"
          className="group rounded-2xl border border-zinc-200 bg-white p-8 transition-all hover:border-zinc-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800">
            <svg className="h-6 w-6 text-zinc-700 dark:text-zinc-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V13.5Zm0 2.25h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V18Zm2.498-6.75h.007v.008h-.007v-.008Zm0 2.25h.007v.008h-.007V13.5Zm0 2.25h.007v.008h-.007v-.008Zm0 2.25h.007v.008h-.007V18Zm2.504-6.75h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V13.5Zm0 2.25h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V18Zm2.498-6.75h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V13.5ZM8.25 6h7.5v2.25h-7.5V6ZM12 2.25c-1.892 0-3.758.11-5.593.322C5.307 2.7 4.5 3.65 4.5 4.757V19.5a2.25 2.25 0 0 0 2.25 2.25h10.5a2.25 2.25 0 0 0 2.25-2.25V4.757c0-1.108-.806-2.057-1.907-2.185A48.507 48.507 0 0 0 12 2.25Z" />
            </svg>
          </div>
          <h2 className="mb-2 text-xl font-bold text-zinc-900 dark:text-zinc-100">
            快捷键浏览器
          </h2>
          <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
            浏览所有 Claude Code 键盘快捷键和斜杠命令，按分类筛选，快速搜索。
          </p>
          <div className="flex items-center gap-4 text-sm">
            <span className="rounded-full bg-zinc-900 px-3 py-1 font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">
              130+ 条快捷键
            </span>
            <span className="text-zinc-500">14 个分类</span>
          </div>
        </Link>

        <Link
          href="/prompts"
          className="group rounded-2xl border border-zinc-200 bg-white p-8 transition-all hover:border-zinc-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-900/30">
            <svg className="h-6 w-6 text-amber-700 dark:text-amber-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
            </svg>
          </div>
          <h2 className="mb-2 text-xl font-bold text-zinc-900 dark:text-zinc-100">
            提示词库
          </h2>
          <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
            探索 Claude Code 内置的 310+ 条系统提示词，了解其行为逻辑和工具定义。
          </p>
          <div className="flex items-center gap-4 text-sm">
            <span className="rounded-full bg-amber-600 px-3 py-1 font-medium text-white dark:bg-amber-500 dark:text-zinc-900">
              310+ 条提示词
            </span>
            <span className="text-zinc-500">50 个源文件</span>
          </div>
        </Link>
      </section>
    </div>
  )
}
