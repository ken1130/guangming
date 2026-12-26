// 正式建置：
//   1. 照常建置前端到 dist/
//   2. 另外建置一份給 Node 執行的版本
//   3. 用它把每一頁渲染成完整 HTML，讓搜尋引擎與 LINE、Facebook 不必執行 JavaScript 就讀得到內容
const { execFileSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'node_modules/.cache/prerender')
const cli = require.resolve('@vue/cli-service/bin/vue-cli-service.js')

const build = (args, env) =>
  execFileSync(process.execPath, [cli, 'build', ...args], {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, ...env }
  })

// 找不到要取代的位置就中止建置，避免默默上線一份沒有內容的頁面
function replaceOnce(html, target, content) {
  if (html.split(target).length !== 2) throw new Error(`index.html 內應該剛好有一個 ${target}`)
  return html.replace(target, () => content)
}

// 中文字型很大，只向 Google Fonts 要網站實際用到的字，手機才不會等很久、字型一塊一塊換上去
function fontText(html) {
  const ascii = Array.from({ length: 94 }, (_, i) => String.fromCharCode(33 + i))
  const used = html.match(/[^\x00-\x7f]/gu) || []
  return encodeURIComponent([...new Set([...ascii, ...used])].sort().join(''))
}

async function prerender() {
  const { pages, headTags, render, robotsTxt, sitemapXml } = require(path.join(ssrDir, 'server.js'))
  const template = fs
    .readFileSync(path.join(dist, 'index.html'), 'utf8')
    .replace(/<title>.*?<\/title>/s, '')

  const bodies = await Promise.all(pages.map((page) => render(page.path)))
  // 每一頁用同一份字型，換頁時不必重新下載
  const text = fontText(bodies.join(''))

  for (const [i, page] of pages.entries()) {
    let html = replaceOnce(template, '</head>', `${headTags(page)}</head>`)
    html = replaceOnce(html, '&display=swap', `&display=swap&text=${text}`)
    html = replaceOnce(html, '<div id="app"></div>', `<div id="app">${bodies[i]}</div>`)
    const file = path.join(dist, page.path, 'index.html')
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, html)
    console.log(`已產生 ${path.relative(root, file)}（${(html.length / 1024).toFixed(0)} KB）`)
  }

  fs.writeFileSync(path.join(dist, 'robots.txt'), robotsTxt())
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemapXml())
}

build([])
build(['--dest', ssrDir], { BUILD_SSR: '1', VUE_CLI_BABEL_TARGET_NODE: '1' })
prerender().catch((error) => {
  console.error(error)
  process.exit(1)
})
