import type { UserQuery } from '#shared/contracts/users'
import { userQuerySchema, userSchema } from '#shared/contracts/users'

export function useUsers(query: MaybeRefOrGetter<UserQuery>) {
  const params = computed(() => userQuerySchema.parse(toValue(query)))
  return useClientApiFetch('/users', {
    key: `users:${useId()}`,
    query: params,
    toast: false,
    transform: data => userSchema.array().parse(data)
  })
}
