import { createRouter } from 'vue-router'
import HomePage from '../components/HomePage.vue'
import AboutPage from '../components/AboutPage.vue'
import { findPage, pageUrl } from '../data/seo'

const routes = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/about', name: 'About', component: AboutPage },
  // 不存在的網址一律回首頁
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

// 錨點捲動時要讓開固定頁首（手機版目錄還多一列類別選單）
const anchorOffset = () => (window.innerWidth <= 900 ? 152 : 96)

// 換頁時同步更新標題、描述與正式網址（首次載入的內容已寫在 HTML 裡）
function updateHead(path) {
  const page = findPage(path)
  document.title = page.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', pageUrl(page.path))
}

// history 由外部傳入：瀏覽器用 createWebHistory，建置時預先產生頁面用 createMemoryHistory
export function createAppRouter(history) {
  const router = createRouter({
    history,
    routes,
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const behavior = !reduceMotion && to.path === from.path ? 'smooth' : 'auto'
      if (to.hash) return { el: to.hash, top: anchorOffset(), behavior }
      return { top: 0, behavior }
    }
  })

  if (typeof document !== 'undefined') router.afterEach((to) => updateHead(to.path))

  return router
}
