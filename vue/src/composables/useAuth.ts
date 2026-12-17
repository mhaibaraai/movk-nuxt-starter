import type { LoginInput, Session } from '../contracts/users'
import { computed, readonly, ref } from 'vue'
import { loginSchema, sessionSchema } from '../contracts/users'

const user = ref<Session | null>(null)
const token = ref<string | null>(null)
let revision = 0

export function getAuthToken(): string | null {
  return token.value
}

export function clearAuthSession(): void {
  revision++
  user.value = null
  token.value = null
}

export function useAuth() {
  const api = useApi()

  async function login(input: LoginInput) {
    const body = loginSchema.parse(input)
    clearAuthSession()
    const current = revision
    const result = await api('/login', { method: 'POST', body, toast: false })
    if (current !== revision)
      return
    const next = sessionSchema.parse(result)
    user.value = next
    token.value = next.token ?? null
  }

  async function refresh() {
    const current = ++revision
    const result = await api('/session', { toast: false })
    if (current !== revision)
      return
    const next = sessionSchema.parse(result)
    if (user.value && user.value.id !== next.id)
      clearAuthSession()
    user.value = next
    if (next.token)
      token.value = next.token
  }

  async function logout() {
    await api('/logout', { method: 'POST', toast: false })
    clearAuthSession()
  }

  return {
    user: readonly(user),
    loggedIn: computed(() => user.value !== null),
    can: (permission: string) => user.value?.permissions.includes(permission) ?? false,
    login,
    clear: clearAuthSession,
    refresh,
    logout,
  }
}
