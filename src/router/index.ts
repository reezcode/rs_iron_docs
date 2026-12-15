import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Docs from '../views/Docs.vue'
import Benchmarks from '../views/Benchmarks.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/docs',
      name: 'docs',
      component: Docs
    },
    {
      path: '/benchmarks',
      name: 'benchmarks',
      component: Benchmarks
    }
  ],
  scrollBehavior(to, _, savedPosition) {
    if (to.hash) {
      return { el: to.hash, top: 80, behavior: 'smooth' }
    }
    return savedPosition || { top: 0 }
  }
})

export default router
