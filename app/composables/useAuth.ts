import type { LoginInput, Session } from '#shared/contracts/users'
import { loginSchema, sessionSchema } from '#shared/contracts/users'

export function useAuth() {
  const { $api } = useNuxtApp()
  const user = useState<Session | null>('auth:user', () => null)
  const revision = useState('auth:revision', () => 0)

  function clear() {
    revision.value++
    user.value = null
    clearNuxtData(key => key.startsWith('users:'))
  }

  async function login(input: LoginInput) {
    const body = loginSchema.parse(input)
    clear()
    const current = revision.value
    const result = await $api('/login', { method: 'POST', body, toast: false })
    if (current === revision.value) user.value = sessionSchema.parse(result)
  }

  async function refresh() {
    // A late response must not restore a previous account after logout or a 401.
    const current = ++revision.value
    const result = await $api('/session', { toast: false })
    if (current !== revision.value) return
    const next = sessionSchema.parse(result)
    if (user.value && user.value.id !== next.id) clear()
    user.value = next
  }

  async function logout() {
    await $api('/logout', { method: 'POST', toast: false })
    clear()
  }

  return {
    user: readonly(user),
    loggedIn: computed(() => user.value !== null),
    can: (permission: string) => user.value?.permissions.includes(permission) ?? false,
    login,
    clear,
    refresh,
    logout
  }
}
