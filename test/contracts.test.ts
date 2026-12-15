import { describe, expect, it } from 'vitest'
import { sessionSchema, userQuerySchema } from '../shared/contracts/users'

describe('用户接口', () => {
  it('校验必填项和未知字段，保留有意义的空值', () => {
    expect(userQuerySchema.safeParse({}).success).toBe(false)
    expect(userQuerySchema.safeParse({ page: 1, deptId: 2 }).success).toBe(false)
    const query = { page: 1, enabled: false, departmentId: null }
    expect(userQuerySchema.parse(query)).toEqual(query)
  })

  it('仅使用后端授予的权限', () => {
    const user = sessionSchema.parse({ id: '1', role: 'admin', permissions: ['user:list'] })
    expect(user.permissions).not.toContain('user:create')
    expect(sessionSchema.safeParse({ id: '1' }).success).toBe(false)
  })
})
