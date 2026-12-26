// 產品目錄資料
//
// 新增商品：
//   1. 把照片放進 public/images/
//   2. 在下方對應類別加一筆 { name: '品名', image: '檔名.jpg' }
// image 不含副檔名時，代表使用 public/images/catalog/ 內已去背壓縮的圖（縮圖＋大圖）。
//
// spec  ：規格，取自包裝上的標示（換行用 \n）
// scale ：陳列時的相對高度（0–1），用來表現同系列商品的大小差異

import imageSizes from './imageSizes.json'

export const productCategories = [
  {
    id: 'cups',
    name: '紙杯專用',
    desc: '營業用飲水紙杯、塑膠杯',
    products: [
      { name: '空白紙杯 6.5oz', image: 'cup-65', scale: 0.86 },
      { name: '空白紙杯 7oz', image: 'cup-7', scale: 0.93 },
      { name: '空白紙杯 9oz', image: 'cup-9' },
      { name: '空白紙杯樣式', image: 'cup-sample' },
      { name: '塑膠杯', image: 'cup-plastic', spec: 'AO-170 捲邊杯' }
    ]
  },
  {
    id: 'tissue',
    name: '衛生清潔用品',
    desc: '衛生紙、擦手紙、濕紙巾',
    products: [
      { name: '擦手紙', image: 'towel-hand', spec: '100% 純紙漿，觸感好\nISO 認證工廠製造' },
      { name: '優活大抽衛生紙', image: 'livi-pull', spec: '100 抽／包' },
      { name: '優活大捲衛生紙', image: 'livi-jumbo', spec: '12 大捲／箱' },
      { name: '優活小捲衛生紙', image: 'livi-roll', spec: '60 捲／箱' },
      { name: '優活小抽', image: 'livi-small', spec: '300 抽／包', scale: 0.86 },
      { name: '抽取式衛生紙', image: 'jiaocai-pull', spec: '48 包／箱\n100% 原生紙漿' },
      { name: '正隆平板衛生紙', image: 'flat-tissue' },
      { name: '濕紙巾', image: 'paper-towel', spec: '900 條／箱' },
      { name: '嬌采大捲衛生紙', image: 'jiaocai-jumbo', spec: '12 入（3 入 × 4 袋）\nISO 認證工廠製造' }
    ]
  },
  {
    id: 'bags',
    name: '環保垃圾袋',
    desc: '小到超大五種尺寸',
    products: [
      { name: '垃圾袋（小）', image: 'bag-s', spec: '48 × 62 cm\n30 入／箱', scale: 0.76 },
      { name: '垃圾袋（中）', image: 'bag-m', spec: '56 × 68 cm\n30 入／箱', scale: 0.84 },
      { name: '垃圾袋（大）', image: 'bag-l', spec: '64 × 78 cm\n30 入／箱', scale: 0.92 },
      { name: '垃圾袋（特大）', image: 'bag-xl', spec: '72 × 92 cm\n30 入／箱' },
      { name: '捲筒厚清潔袋（超大）', image: 'bag-xxl', spec: '95 × 120 cm\n黑色、灰色\n6 大捲／箱' }
    ]
  },
  {
    id: 'massage',
    name: '按摩護理用品',
    desc: '按摩油、油壓包、沐浴乳、安全套，會館專用規格',
    products: [
      { name: '1+2+1 油壓包', image: 'massage-pack', spec: '床巾、浴巾、毛巾\n50 包／箱' },
      { name: '康禮士按摩油', image: 'qunicy-oil', spec: '4000 ml' },
      { name: '沐浴乳（無香味）', image: 'body-wash', spec: '1800 ml\n8 桶／箱' },
      { name: '安全套', image: 'condom', spec: '144 入／包\n台灣工廠製造\n國際 ISO、國家 QMS\n工廠雙重認證' }
    ]
  },
  {
    id: 'cleaning',
    name: '清潔用品',
    desc: '洗劑、漂白水、除油劑、洗衣粉',
    products: [
      { name: '地板清潔劑', image: 'floor', spec: 'ISO 認證工廠製造\n4 桶／箱' },
      { name: '玻璃清潔劑', image: 'glass', spec: 'ISO 認證工廠製造\n4 桶／箱' },
      { name: '浴廁清潔劑', image: 'bath', spec: 'ISO 認證工廠製造\n4 桶／箱' },
      { name: '潤膚洗手乳', image: 'hand-soap', spec: 'ISO 認證工廠製造\n4 桶／箱' },
      { name: '強效泡沫除油劑', image: 'degreaser', spec: '焦炭剋星\n4 桶／箱' },
      { name: '洗潔精', image: 'dish-soap', spec: '不咬手新配方\n4 桶／箱' },
      { name: '漂白水', image: 'bleach', spec: '4 桶／箱' },
      { name: '酒精', image: 'alcohol', spec: '4 桶／箱' },
      { name: '妙管家洗衣粉', image: 'detergent', spec: '10 kg', scale: 0.9 }
    ]
  },
  {
    id: 'linen',
    name: '毛巾寢具用品',
    desc: '布織布浴巾、紙浴巾、床巾，養生會館、診所常用',
    products: [
      { name: '布織布浴巾', image: 'nonwoven' },
      { name: '無塵紙浴巾', image: 'dustfree' },
      { name: '布織布（箱）', image: 'nonwoven-box', spec: '60 × 100 cm\n40 張／包，10 包／箱' },
      { name: '紙浴巾（箱）', image: 'towel-box', spec: '60 × 100 cm\n20 張／包，20 包／箱' },
      { name: '床巾', image: 'bed-roll-set', spec: '80 × 180 cm\n桃粉色 30G\n50 張／捲，6 捲／箱' }
    ]
  }
]

export const productCount = productCategories.reduce((sum, c) => sum + c.products.length, 0)

// 垃圾袋尺寸（公分），color 對應實際包裝顏色
export const bagSizes = [
  { name: '小', width: 48, height: 62, color: '#0b8f45' },
  { name: '中', width: 56, height: 68, color: '#0a6fd6' },
  { name: '大', width: 64, height: 78, color: '#f7ae00', dark: true },
  { name: '特大', width: 72, height: 92, color: '#8a1c86' },
  { name: '超大', width: 95, height: 120, color: '#2b2b2b' }
]

// 將商品的 image 欄位轉成 <img> 需要的屬性
export function productImage(image) {
  const base = process.env.BASE_URL
  // 有副檔名：直接使用 public/images/ 內的原圖
  if (/\.\w+$/.test(image)) {
    const src = `${base}images/${encodeURIComponent(image)}`
    return { src, large: src }
  }
  // 依序為縮圖寬、縮圖高、大圖寬
  const [width, height, largeWidth] = imageSizes[image] || []
  return {
    src: `${base}images/catalog/${image}.webp`,
    large: `${base}images/catalog/${image}-lg.webp`,
    largeWidth,
    width,
    height
  }
}
