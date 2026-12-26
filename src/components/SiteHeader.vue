<script setup>
import { company } from '../data/company'
</script>

<template>
  <header class="site-header">
    <div class="wrap bar">
      <router-link to="/" class="logo">{{ company.name }}</router-link>
      <nav class="nav" aria-label="主選單">
        <router-link :to="{ path: '/', hash: '#products' }">產品<span class="wide">目錄</span></router-link>
        <router-link to="/about">關於<span class="wide">我們</span></router-link>
        <router-link :to="{ path: $route.path, hash: '#contact' }">聯絡<span class="wide">我們</span></router-link>
      </nav>
      <a :href="company.phone.href" class="phone">{{ company.phone.display }}</a>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--white);
}
.bar {
  display: flex;
  align-items: center;
  gap: clamp(12px, 3vw, 40px);
  height: var(--header-h);
}
.logo {
  background: var(--green);
  color: var(--white);
  font-family: var(--display);
  font-weight: 900;
  font-size: calc(1.1875rem * var(--fit));
  line-height: 1;
  padding: 12px 14px;
  border-radius: 8px;
  white-space: nowrap;
}
.nav { display: flex; gap: clamp(4px, 2vw, 20px); margin-left: auto; }
.nav a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 8px;
  font-size: calc(1.0625rem * var(--fit));
  font-weight: 500;
  white-space: nowrap;
}
.nav a:hover { color: var(--green); }
.phone {
  font-family: var(--display);
  font-weight: 900;
  font-size: calc(1.375rem * var(--fit));
  color: var(--green);
  white-space: nowrap;
}
.phone:hover { color: var(--green-deep); }

@media (max-height: 480px) {
  .site-header { position: static; }
}
/* 手機版：電話改由畫面底部的撥號列負責 */
@media (max-width: 760px) {
  .phone, .wide { display: none; }
}
@media (max-width: 380px) {
  .logo { font-size: calc(1rem * var(--fit)); padding: 11px 10px; }
  .nav a { padding: 0 6px; }
}
</style>
