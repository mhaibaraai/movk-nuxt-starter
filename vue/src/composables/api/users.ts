import type { MaybeRefOrGetter } from 'vue'
import type { UserQuery } from '../../contracts/users'
import { computed, toValue } from 'vue'
import { userQuerySchema, userSchema } from '../../contracts/users'

export function useUsers(query: MaybeRefOrGetter<UserQuery>) {
  const params = computed(() => userQuerySchema.parse(toValue(query)))
  return useClientApiFetch('/users', {
    query: params,
    toast: false,
    transform: data => userSchema.array().parse(data),
  })
}
