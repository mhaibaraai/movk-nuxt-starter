import { afterEach, expect, it, vi } from 'vitest'
import { useAuth } from '../app/composables/useAuth'

afterEach(() => vi.unstubAllGlobals())

const account = { id: '1', permissions: ['user:list'] }

function setup() {
  const api = vi.fn()
  const clear = vi.fn()
  const state = new Map<string, { value: unknown }>()
  vi.stubGlobal('useNuxtApp', () => ({ $api: api }))
  vi.stubGlobal('useState', (key: string, init: () => unknown) => {
    if (!state.has(key)) state.set(key, { value: init() })
    return state.get(key)
  })
  vi.stubGlobal('readonly', (value: unknown) => value)
  vi.stubGlobal('computed', (get: () => boolean) => ({
    get value() {
      return get()
    }
  }))
  vi.stubGlobal('clearNuxtData', clear)
  return { api, clear, auth: useAuth() }
}

it('仅展示已授权操作，登出后清除用户状态及列表缓存', async () => {
  const { api, clear, auth } = setup()
  api.mockResolvedValueOnce(account)
  expect(auth.can('user:list')).toBe(false)
  await auth.login({ username: 'demo', password: 'example' })
  expect(api).toHaveBeenCalledWith('/login', expect.objectContaining({ method: 'POST' }))
  expect(auth.loggedIn.value).toBe(true)
  expect(auth.can('user:list')).toBe(true)
  expect(auth.can('user:delete')).toBe(false)
  clear.mockClear()
  await auth.logout()
  expect(auth.loggedIn.value).toBe(false)
  expect(auth.can('user:list')).toBe(false)
  expect(clear).toHaveBeenCalledOnce()
  expect(clear.mock.calls[0]?.[0]('users:1')).toBe(true)
  expect(clear.mock.calls[0]?.[0]('other')).toBe(false)
})

it.each(['logout', 'clear'] as const)('迟到的响应不能撤销 %s', async (action) => {
  const { api, auth } = setup()
  const pending = Promise.withResolvers<typeof account>()
  api.mockReturnValueOnce(pending.promise)
  const reading = auth.refresh()
  await useAuth()[action]()
  pending.resolve(account)
  await reading
  expect(auth.loggedIn.value).toBe(false)
})

it('切换账号时丢弃旧账号的列表和权限', async () => {
  const { api, clear, auth } = setup()
  api.mockResolvedValueOnce(account).mockResolvedValueOnce({ id: '2', permissions: ['user:delete'] })
  await auth.refresh()
  clear.mockClear()
  await auth.refresh()
  expect(clear).toHaveBeenCalledOnce()
  expect(auth.can('user:delete')).toBe(true)
  expect(auth.can('user:list')).toBe(false)
})
