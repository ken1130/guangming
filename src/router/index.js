import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '../components/HomePage.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage,
    meta: { title: '光明清潔企業社｜台中清潔用品批發，1993 年創立' }
  },
  {
    path: '/about',
    name: 'About',
    // 進入關於頁時才載入，減少首頁下載量
    component: () => import('../components/AboutPage.vue'),
    meta: { title: '關於我們｜光明清潔企業社' }
  }
]

// 錨點捲動時要讓開固定頁首（手機版目錄還多一列類別選單）
const anchorOffset = () => (window.innerWidth <= 900 ? 152 : 96)

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = !reduceMotion && to.path === from.path ? 'smooth' : 'auto'
    if (to.hash) return { el: to.hash, top: anchorOffset(), behavior }
    return { top: 0, behavior }
  }
})

router.afterEach((to) => {
  if (to.meta.title) document.title = to.meta.title
})

export default router
