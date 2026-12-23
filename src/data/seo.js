// SEO 設定：網址、各頁標題與描述、結構化資料
// 換網域時只要改 SITE_URL，canonical、sitemap、分享預覽會一起更新

import { company } from './company'
import { productCategories } from './products'
import { FOUNDING_YEAR } from '../utils/years'

export const SITE_URL = 'https://guangming.vercel.app'

// Google Search Console 的「HTML 標記」驗證碼（content 裡的那串），移除會失去驗證
export const GOOGLE_SITE_VERIFICATION = '4rgi8IJqzFW035MDyGYtNP8_gE_AiJGrk3YULO-dK3s'

export const pages = [
  {
    path: '/',
    title: '台中清潔用品批發｜光明清潔企業社，1993 年創立',
    description:
      '台中北屯清潔用品批發，供應飯店、按摩會館、餐廳的衛生紙、擦手紙、紙杯、垃圾袋、清潔劑、按摩油與床巾。大台中當日下單、隔日到貨。詢價專線 04-22416726。'
  },
  {
    path: '/about',
    title: '關於我們｜光明清潔企業社，台中北屯清潔用品批發',
    description:
      '光明清潔企業社由李金榮先生於 1993 年在台中北屯創立，從衛生用品批發做起，供應大台中的飯店、按摩會館與在地商家。門市地址、營業時間與聯絡電話。'
  }
]

export const pageUrl = (path) => SITE_URL + (path === '/' ? '/' : path)

export const findPage = (path) => pages.find((p) => p.path === path) || pages[0]

const shareImage = `${SITE_URL}/images/og-image.jpg`

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WholesaleStore',
  '@id': `${SITE_URL}/#store`,
  name: company.name,
  alternateName: company.labelName,
  description: pages[0].description,
  url: pageUrl('/'),
  image: shareImage,
  telephone: '+886-4-2241-6726',
  foundingDate: String(FOUNDING_YEAR),
  founder: { '@type': 'Person', name: company.founder },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '昌平路2段10巷72弄113號1樓',
    addressLocality: '北屯區',
    addressRegion: '台中市',
    postalCode: '406',
    addressCountry: 'TW'
  },
  geo: { '@type': 'GeoCoordinates', latitude: 24.179084, longitude: 120.692724 },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '08:30',
    closes: '21:00'
  },
  areaServed: { '@type': 'City', name: '台中市' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: '清潔用品目錄',
    itemListElement: productCategories.map((c) => ({
      '@type': 'OfferCatalog',
      name: c.name,
      description: c.desc
    }))
  }
}

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// 產生單一頁面 <head> 內的 SEO 標籤（建置時由 scripts/build.js 使用）
export function headTags(page) {
  const meta = (attr, name, content) => `<meta ${attr}="${name}" content="${escapeAttr(content)}">`
  return [
    `<title>${escapeAttr(page.title)}</title>`,
    meta('name', 'description', page.description),
    `<link rel="canonical" href="${pageUrl(page.path)}">`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', company.name),
    meta('property', 'og:locale', 'zh_TW'),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:url', pageUrl(page.path)),
    meta('property', 'og:image', shareImage),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('name', 'twitter:card', 'summary_large_image'),
    GOOGLE_SITE_VERIFICATION && meta('name', 'google-site-verification', GOOGLE_SITE_VERIFICATION),
    // 避免內容中的 < 提早結束 script 標籤
    `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`
  ]
    .filter(Boolean)
    .join('\n    ')
}

export const robotsTxt = () => `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`

export const sitemapXml = () =>
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${pageUrl(p.path)}</loc></url>`).join('\n')}
</urlset>
`
