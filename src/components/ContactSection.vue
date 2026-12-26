<script setup>
import { company } from '../data/company'
</script>

<template>
  <section id="contact" class="contact wrap">
    <div class="info">
      <h2>
        <span class="phrase">叫貨、詢價，</span><span class="phrase">打電話最快</span>
      </h2>
      <a :href="company.phone.href" class="number">{{ company.phone.display }}</a>
      <a :href="company.mobile.href" class="number">{{ company.mobile.display }}</a>
      <p class="hours">{{ company.hours }}<br />急單或臨時需求請打手機。</p>
      <p>{{ company.address }}</p>
    </div>
    <iframe
      :src="company.mapEmbed"
      title="光明清潔企業社位置地圖"
      loading="lazy"
      allowfullscreen
      referrerpolicy="no-referrer-when-downgrade"
    ></iframe>
  </section>
</template>

<style scoped>
.contact {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 40px clamp(32px, 5vw, 72px);
  align-items: center;
  padding-block: 0 var(--section);
}
h2 { margin-bottom: 20px; }
.number {
  display: block;
  width: fit-content;
  font-family: var(--display);
  font-weight: 900;
  font-size: calc(clamp(2.25rem, 1.6rem + 2.8vw, 3.5rem) * var(--fit));
  line-height: 1.25;
  color: var(--green);
  white-space: nowrap;
}
.number:hover { color: var(--green-deep); }
.hours { margin: 16px 0 12px; }
iframe {
  width: 100%;
  height: clamp(300px, 34vw, 440px);
  border: 0;
  border-radius: 20px;
  background: var(--mint);
}

@media (max-width: 860px) {
  .contact { grid-template-columns: 1fr; }
}
</style>
