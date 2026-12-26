<script setup>
import { ref, watch, nextTick } from 'vue'
import { productCategories, productCount, productImage } from '../data/products'
import { useActiveSection } from '../composables/useActiveSection'
import BagSizeChart from './BagSizeChart.vue'
import ProductDialog from './ProductDialog.vue'

const activeId = useActiveSection(productCategories.map((c) => c.id))
const selected = ref(null)
const nav = ref(null)

// 手機版類別選單是橫向捲動的，讓目前類別保持在畫面內
watch(activeId, async () => {
  await nextTick()
  const link = nav.value?.querySelector('.active')
  if (!link) return
  nav.value.scrollTo({ left: link.offsetLeft - (nav.value.clientWidth - link.offsetWidth) / 2 })
})

const categories = productCategories.map((category) => ({
  ...category,
  products: category.products.map((p) => ({ ...p, ...productImage(p.image) }))
}))
</script>

<template>
  <section id="products" class="catalog wrap">
    <header class="catalog-head">
      <h2>產品目錄</h2>
      <p>{{ productCategories.length }} 類 {{ productCount }} 項，點商品可以看大圖。</p>
    </header>

    <div class="catalog-body">
      <nav ref="nav" class="cat-nav" aria-label="產品類別">
        <router-link
          v-for="c in categories"
          :key="c.id"
          :to="{ path: '/', hash: '#' + c.id }"
          :class="{ active: c.id === activeId }"
          :aria-current="c.id === activeId ? 'true' : undefined"
        >
          {{ c.name }}
        </router-link>
      </nav>

      <div class="shelves">
        <section v-for="c in categories" :id="c.id" :key="c.id" class="category">
          <h3>{{ c.name }}</h3>
          <p class="cat-desc">{{ c.desc }}</p>
          <ul class="shelf">
            <li v-for="p in c.products" :key="p.name">
              <!-- aria-label 讓螢幕閱讀器只唸一次品名，圖片的 alt 則留給圖片搜尋 -->
              <button
                type="button"
                class="product"
                :aria-label="[p.name, p.spec].filter(Boolean).join('，')"
                @click="selected = p"
              >
                <span class="stage">
                  <img
                    :src="p.src"
                    :width="p.width"
                    :height="p.height"
                    :style="{ '--scale': p.scale || 1 }"
                    :alt="p.name"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span class="tag">
                  <span class="tag-name">{{ p.name }}</span>
                  <span v-if="p.spec" class="tag-spec">{{ p.spec }}</span>
                </span>
              </button>
            </li>
          </ul>
          <BagSizeChart v-if="c.id === 'bags'" />
        </section>
      </div>
    </div>

    <ProductDialog :product="selected" @close="selected = null" />
  </section>
</template>

<style scoped>
.catalog { padding-block: var(--section) 0; scroll-margin-top: calc(var(--sticky-h) - 24px); }
.catalog-head { margin-bottom: clamp(20px, 4vw, 48px); }
.catalog-head p { color: var(--ink-soft); }

.catalog-body {
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: start;
}

/* 類別選單 */
.cat-nav {
  position: sticky;
  top: calc(var(--sticky-h) + 20px);
  display: grid;
  gap: 2px;
}
.cat-nav a {
  padding: 10px 14px;
  border-radius: 8px;
  font-size: calc(1.0625rem * var(--fit));
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
}
.cat-nav a:hover { background: var(--mint); }
.cat-nav a.active { background: var(--green); color: var(--white); }

.category + .category { margin-top: clamp(56px, 7vw, 88px); }
.cat-desc { color: var(--ink-soft); }

/* 貨架：商品站在層板上，品名貼在層板下緣 */
.shelf {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(186px, 1fr));
  row-gap: 36px;
  margin-top: 20px;
  overflow: clip;
}
.product {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  text-align: left;
}
.stage {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  height: 196px;
  padding: 0 14px;
  border-bottom: 9px solid var(--mint-line);
}
/* 最後一排沒放滿時，層板仍延伸到底 */
.shelf li:last-child .stage::after {
  content: "";
  position: absolute;
  left: 100%;
  top: 100%;
  width: 100vw;
  height: 9px;
  background: var(--mint-line);
}
.stage img {
  width: auto;
  max-height: calc(var(--scale) * 100%);
  object-fit: contain;
  object-position: bottom;
  transition: transform 0.18s ease-out;
  transform-origin: bottom;
}
.product:hover img { transform: translateY(-6px); }
.product:focus-visible { outline-offset: -3px; }
.tag { display: grid; padding: 10px 14px 0; line-height: 1.45; }
.tag-name { font-weight: 700; text-wrap: balance; }
.tag-spec { white-space: pre-line; font-size: var(--text-s); color: var(--ink-soft); }
.product:hover .tag-name { color: var(--green); }

@media (max-width: 900px) {
  .catalog-body { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .cat-nav {
    top: var(--sticky-h);
    z-index: 10;
    display: flex;
    gap: 4px;
    margin-inline: calc(var(--gutter) * -1);
    padding: 6px var(--gutter) 10px;
    overflow-x: auto;
    scrollbar-width: none;
    background: var(--white);
    border-bottom: 1px solid var(--mint-line);
  }
  .cat-nav::-webkit-scrollbar { display: none; }
  /* 除了頁首，還要讓開類別選單 */
  .category { scroll-margin-top: calc(var(--sticky-h) + 80px); }
}
@media (max-width: 480px) {
  .shelf { grid-template-columns: repeat(2, 1fr); row-gap: 28px; }
  .stage { height: 156px; padding: 0 10px; }
  .tag { padding-inline: 6px; }
  /* 兩欄並排很窄，手機字體調大時最多放大 1.15 倍，品名才不會折到只剩一個字 */
  .tag-name { font-size: calc(1.0625rem * min(var(--text-scale), 1.15) / var(--text-scale)); }
  .tag-spec { font-size: calc(0.9375rem * min(var(--text-scale), 1.15) / var(--text-scale)); }
}
</style>
