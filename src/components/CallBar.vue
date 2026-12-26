<script setup>
// 手機版固定在畫面底部的撥號列：客人幾乎都是電話叫貨，隨時一按就能打
import { company } from '../data/company'
</script>

<template>
  <div class="call-bar">
    <a :href="company.phone.href" class="btn btn-green">打 {{ company.phone.display }}</a>
    <a :href="company.mobile.href" class="btn mobile">打手機</a>
  </div>
</template>

<style scoped>
.call-bar { display: none; }

@media (max-width: 760px) {
  .call-bar {
    position: fixed;
    inset: auto 0 0;
    z-index: 30;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 8px;
    padding: 10px var(--gutter) calc(10px + env(safe-area-inset-bottom));
    background: var(--white);
    border-top: 1px solid var(--mint-line);
  }
  .btn { font-size: calc(1.125rem * var(--fit)); }
  .mobile { background: var(--mint); color: var(--green-deep); }
}
@media (max-width: 350px) {
  .btn { padding-inline: 14px; }
}
/* 手機橫放：撥號列變矮，不要擋住商品 */
@media (max-width: 760px) and (max-height: 480px) {
  .call-bar { padding-top: 6px; padding-bottom: calc(6px + env(safe-area-inset-bottom)); }
  .btn { min-height: 44px; padding-block: 6px; }
}
</style>
