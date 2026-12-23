<script setup>
import { company } from '../data/company'
import { productCategories } from '../data/products'
import { FOUNDING_YEAR } from '../utils/years'

const thisYear = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="wrap cols">
      <div>
        <p class="name">{{ company.name }}</p>
        <p>{{ company.address }}</p>
        <p>{{ company.hours }}</p>
      </div>
      <nav aria-label="產品類別">
        <ul class="links">
          <li v-for="c in productCategories" :key="c.id">
            <router-link :to="{ path: '/', hash: '#' + c.id }">{{ c.name }}</router-link>
          </li>
        </ul>
      </nav>
      <p class="copy">© {{ FOUNDING_YEAR }}–{{ thisYear }} {{ company.name }}</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--green-deep);
  color: #cfe3d8;
  font-size: var(--text-s);
  padding: 56px 0 40px;
}
.cols {
  display: grid;
  grid-template-columns: 1fr minmax(0, 420px);
  gap: 40px;
}
.name {
  font-family: var(--display);
  font-weight: 900;
  font-size: var(--text-l);
  color: var(--white);
  margin-bottom: 8px;
}
.links { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0 24px; }
.links a { display: inline-block; padding: 6px 0; }
.links a:hover { color: var(--white); text-decoration: underline; text-underline-offset: 4px; }
.copy { grid-column: 1 / -1; }

@media (max-width: 760px) {
  .cols { grid-template-columns: 1fr; gap: 28px; }
  /* 預留底部撥號列的高度 */
  .site-footer { padding-bottom: calc(112px + env(safe-area-inset-bottom)); }
}
</style>
