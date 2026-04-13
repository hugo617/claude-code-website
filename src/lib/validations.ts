import { z } from 'zod/v4'

export const shortcutQuerySchema = z.object({
  category: z.string().optional(),
  search: z.string().optional(),
  type: z.enum(['KEYBOARD', 'SLASH_COMMAND', 'ALL']).optional().default('ALL'),
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(100).optional().default(20),
})

export const promptQuerySchema = z.object({
  category: z.string().optional(),
  search: z.string().optional(),
  tag: z.string().optional(),
  sourceFile: z.string().optional(),
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(100).optional().default(20),
})
