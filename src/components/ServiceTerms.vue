<script setup>
import { serviceTerms } from '../data/company'
</script>

<template>
  <section class="terms">
    <div class="wrap grid">
      <h2>報價與送貨</h2>
      <dl>
        <div v-for="t in serviceTerms" :key="t.term">
          <dt>{{ t.term }}</dt>
          <dd>{{ t.detail }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.terms { background: var(--mint); padding-block: clamp(56px, 7vw, 96px); }
.grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 32px clamp(32px, 5vw, 72px);
}
dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px 40px;
}
dt {
  font-family: var(--display);
  font-weight: 900;
  font-size: var(--text-l);
  line-height: 1.4;
  color: var(--green);
}

@media (max-width: 860px) {
  .grid { grid-template-columns: 1fr; }
}
@media (max-width: 520px) {
  dl { grid-template-columns: 1fr; gap: 14px; }
  dl > div { display: grid; grid-template-columns: calc(4.25rem * var(--zoom)) 1fr; gap: 12px; align-items: baseline; }
  dt { font-size: calc(1.125rem * var(--grow)); }
}
</style>
