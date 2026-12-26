<script setup>
// 首頁主視覺：放大版的店家貼紙，前面站一排實際在賣的商品
import { company } from '../data/company'
import { productImage } from '../data/products'

// size 為相對於陳列區高度的比例；phone 為 true 的才在手機版顯示
const lineup = [
  { image: 'bag-xl', alt: '特大垃圾袋', size: 1, phone: true },
  { image: 'bag-l', alt: '大垃圾袋', size: 0.92, phone: true },
  { image: 'bag-m', alt: '中垃圾袋', size: 0.84, phone: true },
  { image: 'bag-s', alt: '小垃圾袋', size: 0.76 },
  { image: 'cup-hero', alt: '印有光明清潔用品貼紙的紙杯', size: 0.7, phone: true },
  { image: 'dish-soap', alt: '洗潔精', size: 0.9 },
  { image: 'detergent-hero', alt: '洗衣粉', size: 0.8 }
].map((item) => ({ ...item, ...productImage(item.image) }))
</script>

<template>
  <section class="hero wrap">
    <div class="label">
      <div class="label-main">
        <p class="label-name">{{ company.labelName }}</p>
        <a :href="company.phone.href" class="tel">TEL:{{ company.phone.display }}</a>
      </div>
      <div class="label-side">
        <h1>台中清潔用品批發</h1>
        <p>養生會館、診所、餐廳要用的衛生紙、擦手紙、紙杯、垃圾袋、清潔劑、床巾，一應俱全，一通電話叫齊。</p>
        <router-link :to="{ path: '/', hash: '#products' }" class="btn btn-white">看產品目錄</router-link>
      </div>
    </div>
    <ul class="lineup">
      <li
        v-for="(item, i) in lineup"
        :key="item.image"
        :class="{ 'desktop-only': !item.phone }"
        :style="{ '--size': item.size, '--i': i }"
      >
        <img
          :src="item.src"
          :srcset="`${item.src} ${item.width}w, ${item.large} ${item.largeWidth}w`"
          sizes="(max-width: 760px) 20vw, 190px"
          :width="item.width"
          :height="item.height"
          :alt="item.alt"
          :fetchpriority="item.phone ? 'high' : undefined"
        />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.hero {
  --shelf-h: min(22.5vw, 310px);
  padding-top: 8px;
}
.label {
  container-type: inline-size;
  display: grid;
  grid-template-columns: 1fr minmax(0, 300px);
  gap: clamp(24px, 4vw, 64px);
  align-items: end;
  background: var(--green);
  color: var(--white);
  border-radius: clamp(20px, 2.6vw, 36px);
  padding: clamp(28px, 4vw, 56px) clamp(22px, 4.4vw, 60px);
  /* 下方留給商品：商品有四分之一站到貼紙外面 */
  padding-bottom: calc(var(--shelf-h) * 0.75 + 36px);
}
.label-name {
  font-family: var(--display);
  font-weight: 900;
  font-size: calc(10.4cqw * var(--fit));
  line-height: 1.12;
  letter-spacing: 0.02em;
  white-space: nowrap;
}
.tel {
  display: inline-block;
  font-family: var(--display);
  font-weight: 900;
  font-size: calc(7.3cqw * var(--fit));
  line-height: 1.15;
  white-space: nowrap;
}
.tel:hover { text-decoration: underline; text-decoration-thickness: 0.06em; text-underline-offset: 0.12em; }
.label-side { padding-bottom: 1cqw; }
h1 { font-size: calc(clamp(1.5rem, 1.2rem + 1vw, 1.875rem) * var(--grow)); margin-bottom: 8px; }
.label-side p { margin-bottom: 20px; }

.lineup {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: var(--shelf-h);
  margin-top: calc(var(--shelf-h) * -0.75);
  padding-inline: clamp(16px, 4.4vw, 60px);
}
.lineup li {
  position: relative;
  height: calc(var(--size) * 100%);
  animation: set-down 0.45s cubic-bezier(0.2, 0.8, 0.3, 1) backwards;
  animation-delay: calc(var(--i) * 55ms);
}
.lineup img { position: relative; height: 100%; width: auto; max-width: none; }
/* 商品底部的接觸陰影 */
.lineup li::before {
  content: "";
  position: absolute;
  inset: auto 2% -5px;
  height: 14px;
  background: radial-gradient(closest-side, rgba(3, 40, 26, 0.42), transparent);
}
@keyframes set-down {
  from { opacity: 0; transform: translateY(-28px); }
}

@media (max-width: 1000px) {
  .label { grid-template-columns: minmax(0, 1fr); align-items: start; }
  .label-name { font-size: calc(15.4cqw * var(--fit)); letter-spacing: 0; }
  .tel { font-size: calc(10.6cqw * var(--fit)); }
  .label-side { max-width: 34em; }
}
@media (max-width: 760px) {
  .hero { --shelf-h: 42vw; }
  .desktop-only { display: none; }
  .lineup { padding-inline: 16px; }
}
</style>
