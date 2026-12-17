import { createRouter, createWebHistory } from 'vue-router'
import IndexPage from './pages/index.vue'
import UsersPage from './pages/users.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'index', component: IndexPage },
    { path: '/users', name: 'users', component: UsersPage },
  ],
})
