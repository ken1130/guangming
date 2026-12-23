<script setup>
import { googleRating, reviews } from '../data/reviews'
</script>

<template>
  <section class="reviews wrap">
    <div>
      <h2>合作店家怎麼說</h2>
      <p class="rating">Google 評分 {{ googleRating.score }}，{{ googleRating.count }} 則評論</p>
    </div>
    <ul>
      <li v-for="r in reviews" :key="r.name">
        <blockquote>{{ r.text }}</blockquote>
        <p class="who"><b>{{ r.name }}</b>{{ r.role }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.reviews {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 32px clamp(32px, 5vw, 72px);
  padding-block: var(--section);
}
.rating { margin-top: 8px; color: var(--ink-soft); }
ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 44px 40px; }
.who { margin-top: 10px; font-size: var(--text-s); color: var(--ink-soft); }
.who b { color: var(--ink); margin-right: 0.75em; }

@media (max-width: 860px) {
  .reviews { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  ul { grid-template-columns: 1fr; gap: 28px; }
}
</style>
