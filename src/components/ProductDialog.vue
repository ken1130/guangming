<script setup>
// 商品大圖視窗：使用原生 <dialog>，ESC 關閉與焦點管理由瀏覽器處理
import { ref, watch, nextTick } from 'vue'
import { company } from '../data/company'

const props = defineProps({ product: { type: Object, default: null } })
defineEmits(['close'])

const dialog = ref(null)

watch(
  () => props.product,
  async (product) => {
    if (!product) return
    await nextTick()
    dialog.value?.showModal()
  }
)
</script>

<template>
  <dialog ref="dialog" :aria-label="product?.name" @close="$emit('close')" @click.self="dialog.close()">
    <div v-if="product" class="panel">
      <img :src="product.large" :alt="product.name" />
      <div class="info">
        <div>
          <h3>{{ product.name }}</h3>
          <p v-if="product.spec">{{ product.spec }}</p>
        </div>
        <a :href="company.phone.href" class="btn btn-green">打 {{ company.phone.display }} 詢價</a>
      </div>
      <button type="button" class="close" aria-label="關閉" @click="dialog.close()">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
        </svg>
      </button>
    </div>
  </dialog>
</template>

<style scoped>
dialog {
  margin: auto;
  width: min(680px, calc(100vw - 28px));
  max-height: calc(100dvh - 28px);
  border: 0;
  border-radius: 20px;
  background: var(--white);
  color: var(--ink);
  overflow: auto;
}
dialog::backdrop { background: rgba(3, 40, 26, 0.72); }
/* 上方多留空間給關閉鈕，不要壓到商品圖 */
.panel { position: relative; padding: 68px clamp(18px, 4vw, 32px) clamp(18px, 4vw, 32px); }
.panel img {
  width: 100%;
  height: min(54dvh, 480px);
  object-fit: contain;
}
.info {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 20px;
}
.info p { white-space: pre-line; color: var(--ink-soft); }
.info .btn { font-size: calc(1.0625rem * var(--fit)); }
.close {
  position: absolute;
  top: 12px;
  right: 12px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: var(--mint);
  color: var(--green-deep);
}
.close:hover { background: var(--mint-line); }
</style>

<style>
/* 視窗開啟時鎖住背景捲動 */
html:has(dialog[open]) { overflow: hidden; }
</style>
