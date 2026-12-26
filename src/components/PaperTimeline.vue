<script setup>
// 發展歷程：做成一捲拉開的衛生紙，每一年是一張，中間是撕線
import { productImage } from '../data/products'

const roll = productImage('livi-jumbo')

const milestones = [
  { year: 1993, title: '在北屯開業', body: '李金榮先生創立光明清潔企業社，從衛生用品批發做起。' },
  { year: 2000, title: '供應全台中', body: '擴大產品線，增加工業用清潔用品，服務範圍涵蓋大台中。' },
  { year: 2010, title: '清潔劑取得 ISO 認證', body: '多項清潔劑取得 ISO 認證，符合安全衛生標準。' },
  { year: 2015, title: '增加按摩護理用品', body: '擴充按摩油、乳液、毛巾寢具，服務上百家養生會館。' },
  { year: 2020, title: '引進環保袋材', body: '引進環保清潔用品與可分解袋材。' }
]
</script>

<template>
  <section class="timeline" aria-labelledby="timeline-title">
    <div class="wrap">
      <h2 id="timeline-title">一路走來</h2>
      <div class="roll-row">
        <img class="roll" :src="roll.large" :width="roll.width" :height="roll.height" alt="" loading="lazy" />
        <ol class="paper">
          <li v-for="m in milestones" :key="m.year">
            <span class="year">{{ m.year }}</span>
            <h3>{{ m.title }}</h3>
            <p>{{ m.body }}</p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.timeline { background: var(--green); color: var(--white); padding-block: clamp(56px, 7vw, 96px); overflow: clip; }
h2 { margin-bottom: 32px; }
.roll-row { position: relative; display: flex; align-items: flex-end; }
.roll { position: relative; z-index: 1; width: 210px; flex: none; margin-right: -88px; }
.paper {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  /* 紙一路拉到畫面外 */
  margin-right: calc(50% - 50vw);
  padding-left: 96px;
  background: var(--white);
  color: var(--ink);
}
.paper li { padding: 28px 20px 32px; }
.paper li + li { border-left: 2px dashed var(--mint-line); }
.year {
  font-family: var(--display);
  font-weight: 900;
  font-size: calc(2.25rem * var(--grow));
  line-height: 1.2;
  color: var(--green);
}
h3 { font-size: calc(1.125rem * var(--grow)); margin: 6px 0; }
.paper p { font-size: var(--text-s); color: var(--ink-soft); line-height: 1.7; }

@media (max-width: 1000px) {
  .roll-row { display: block; }
  .roll { width: 180px; margin: 0 0 -76px -6px; }
  .paper {
    grid-template-columns: 1fr;
    max-width: 520px;
    margin: 0 0 calc(clamp(56px, 7vw, 96px) * -1);
    padding: 84px 0 0;
  }
  .paper li { padding: 22px 24px 26px; }
  .paper li + li { border-left: 0; border-top: 2px dashed var(--mint-line); }
}
</style>
