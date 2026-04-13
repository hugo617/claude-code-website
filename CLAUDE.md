# Claude Code 学习网站

## 项目信息
- **技术栈**: Next.js 16 (App Router) + TypeScript 5 + Prisma 7 + PostgreSQL 16 + Tailwind CSS v4
- **包管理**: pnpm
- **GitHub**: hugo617

## 常用命令
- `pnpm dev` - 启动开发服务器
- `pnpm build` - 构建
- `pnpm exec prisma migrate dev` - 运行数据库迁移
- `pnpm exec prisma db seed` - 填充种子数据
- `pnpm exec prisma studio` - 数据库管理界面

## 项目结构
- `src/app/` - 页面和 API 路由
- `src/components/` - React 组件
- `src/lib/` - 工具函数和 Prisma 客户端
- `src/types/` - TypeScript 类型定义
- `prisma/` - 数据库 schema 和种子脚本

## 约定
- 使用 Zod 验证 API 输入
- API 统一响应格式 `ApiResponse<T>`
- 暗色/亮色双主题（暗色为默认）
- 组件使用函数式 + TypeScript
- 文件组织：按功能域分组，小文件优先
