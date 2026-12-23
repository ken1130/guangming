import { createApp, createSSRApp } from 'vue'
import { createWebHistory } from 'vue-router'
import App from './App.vue'
import { createAppRouter } from './router'
import './styles/base.css'

const root = document.getElementById('app')

// 相容舊網址：/#/about → /about、/#/#products → /#products
if (/^#\/(?!\/)/.test(window.location.hash)) {
  const servedPath = window.location.pathname
  window.history.replaceState(null, '', window.location.hash.slice(1))
  // 伺服器給的是首頁內容，和實際要看的頁面不同時就清空重新渲染
  if (window.location.pathname !== servedPath) root.replaceChildren()
}

const router = createAppRouter(createWebHistory())

// 正式版的 HTML 已有預先產生的內容，直接接手；開發模式則是空的，從頭渲染
const app = (root.hasChildNodes() ? createSSRApp : createApp)(App).use(router)
router.isReady().then(() => app.mount(root))
