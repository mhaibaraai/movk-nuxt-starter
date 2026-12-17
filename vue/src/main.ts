import movk from '@movk/nuxt/vue-plugin'
import { createApp } from 'vue'
import App from './App.vue'
import { clearAuthSession, getAuthToken } from './composables/useAuth'
import router from './router'
import './assets/css/main.css'

createApp(App)
  .use(router)
  .use(movk, {
    api: {
      auth: {
        getToken: getAuthToken,
        onUnauthorized: clearAuthSession,
      },
    },
  })
  .mount('#app')
