// 店家基本資料：電話、地址、營業時間只在這裡維護，全站共用

export const company = {
  name: '光明清潔企業社',
  labelName: '光明清潔用品', // 產品貼紙上印的店名
  founder: '李金榮',
  phone: { display: '04-22416726', href: 'tel:04-22416726' },
  mobile: { display: '0988-335-658', href: 'tel:0988-335-658' },
  hours: '週一至週日 08:30–21:00',
  address: '406 台中市北屯區昌平路 2 段 10 巷 72 弄 113 號 1 樓',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14559.161433504765!2d120.69272400000001!3d24.179084!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x346917eba64b3b67%3A0x479649a865d67389!2zNDA25Y-w54Gj5Y-w5Lit5biC5YyX5bGv5Y2A5piM5bmz6Lev5LqM5q61MTDlt7c3MuW8hDExM-iZnw!5e0!3m2!1szh-TW!2sus!4v1753429700310!5m2!1szh-TW!2sus'
}

// 叫貨、送貨、付款條件（首頁與關於頁共用）
export const serviceTerms = [
  { term: '報價', detail: '來電說品項和數量，三十分鐘內報價。' },
  { term: '常備品', detail: '大台中地區當日下單、隔日到貨。' },
  { term: '急單', detail: '下午五點前來電，當日配送。' },
  { term: '付款', detail: '老客戶可以月結，長期配合有配合價。' },
  { term: '換貨', detail: '商品有問題可以換貨。' },
  { term: '看貨', detail: '門市備有樣品，歡迎直接來店裡看。' }
]
