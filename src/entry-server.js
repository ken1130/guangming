// 建置時使用：把指定路由渲染成 HTML 字串，供 scripts/build.js 寫入靜態檔
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'
import App from './App.vue'
import { createAppRouter } from './router'

export { pages, headTags, robotsTxt, sitemapXml } from './data/seo'

export async function render(path) {
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  await router.isReady()
  return renderToString(createSSRApp(App).use(router))
}
