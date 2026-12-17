import { z } from 'zod'

export const userQuerySchema = z.strictObject({
  page: z.number().int().positive(),
  name: z.string().optional(),
  enabled: z.boolean().optional(),
  departmentId: z.string().nullable().optional(),
})

export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
})

export const loginSchema = z.strictObject({
  username: z.string().trim().min(1).meta({ label: '用户名', controlProps: { autocomplete: 'username' } }),
  password: z.string().min(1).meta({ label: '密码', controlProps: { type: 'password', autocomplete: 'current-password' } }),
})

export type LoginInput = z.input<typeof loginSchema>

export const sessionSchema = z.object({
  id: z.string(),
  permissions: z.array(z.string()),
  token: z.string().optional(),
})

export type UserQuery = z.input<typeof userQuerySchema>
export type Session = z.output<typeof sessionSchema>
