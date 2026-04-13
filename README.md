# Claude Code 学习站

全面掌握 Claude Code 的快捷键和提示词，提升开发效率。

## 功能

- **快捷键浏览器** - 132 条快捷键/命令，14 个分类，支持搜索和筛选
- **提示词库** - 314 条系统提示词，来自 Claude Code 源码，按源文件分组浏览

## 技术栈

- Next.js 16 (App Router) + TypeScript 5
- PostgreSQL 16 + Prisma 7
- Tailwind CSS v4（暗色/亮色双主题）
- Zod 验证

## 开始使用

```bash
# 安装依赖
pnpm install

# 配置数据库
cp .env.example .env
# 编辑 .env 设置 DATABASE_URL
createdb claude_code_website

# 运行迁移和种子数据
pnpm exec prisma migrate dev
pnpm exec prisma db seed

# 启动开发服务器
pnpm dev
```

## 项目结构

```
src/
├── app/           # 页面和 API 路由
├── components/    # React 组件
├── lib/           # 工具函数和 Prisma 客户端
├── types/         # TypeScript 类型定义
└── hooks/         # 自定义 Hooks
prisma/
├── schema.prisma  # 数据库 Schema
├── seed.ts        # 种子脚本
└── data/          # 提示词 JSON 数据
```
