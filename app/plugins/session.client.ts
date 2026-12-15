export default defineNuxtPlugin((nuxtApp) => {
  const { clear } = useAuth()
  nuxtApp.hook('movk:api:unauthorized', (_, result) => {
    nuxtApp.runWithContext(clear)
    // This starter has no dedicated login route. Let the calling page present sign-in.
    if (!nuxtApp.$config.public.movkApi.auth?.enabled) result.handled = true
  })
})
