<script setup>
// 垃圾袋尺寸對照：依實際公分數等比例繪製，顏色對應包裝顏色
import { bagSizes } from '../data/products'
</script>

<template>
  <figure class="size-chart">
    <figcaption>尺寸等比例對照（寬 × 高，公分）</figcaption>
    <ul>
      <li v-for="s in bagSizes" :key="s.name" :style="{ flexGrow: s.width }">
        <span
          class="bag"
          :class="{ dark: s.dark }"
          :style="{ aspectRatio: `${s.width} / ${s.height}`, backgroundColor: s.color }"
        >
          <b>{{ s.name }}</b>
          <span>{{ s.width }}×{{ s.height }}</span>
        </span>
      </li>
    </ul>
  </figure>
</template>

<style scoped>
.size-chart { margin-top: 44px; max-width: 640px; }
figcaption { font-size: var(--text-s); color: var(--ink-soft); margin-bottom: 14px; }
ul { display: flex; align-items: flex-end; gap: clamp(5px, 1.2vw, 14px); }
li { flex-basis: 0; min-width: 0; }
.bag {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: 8%;
  border-radius: 3px 3px 8px 8px;
  color: var(--white);
  font-size: calc(clamp(0.75rem, 1.5vw, 1rem) * var(--fit));
  line-height: 1.35;
}
.bag.dark { color: var(--ink); }
.bag b { font-family: var(--display); font-weight: 900; font-size: 1.35em; }

@media (max-width: 350px) {
  .bag { font-size: calc(0.6875rem * var(--fit)); }
}
</style>
