import { z } from 'zod'

export const userQuerySchema = z.strictObject({
  page: z.number().int().positive(),
  name: z.string().optional(),
  enabled: z.boolean().optional(),
  departmentId: z.string().nullable().optional()
})

export const userSchema = z.object({
  id: z.string(),
  name: z.string()
})

export const loginSchema = z.strictObject({
  username: z.string().trim().min(1),
  password: z.string().min(1)
})

export type LoginInput = z.input<typeof loginSchema>

export const sessionSchema = z.object({
  id: z.string(),
  permissions: z.array(z.string())
})

export type UserQuery = z.input<typeof userQuerySchema>
export type Session = z.output<typeof sessionSchema>
