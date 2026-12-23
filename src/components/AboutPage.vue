<script setup>
import { company } from '../data/company'
import { productImage } from '../data/products'
import { FOUNDING_YEAR, yearsSinceFoundingZh } from '../utils/years'
import PaperTimeline from './PaperTimeline.vue'
import ServiceTerms from './ServiceTerms.vue'
import ContactSection from './ContactSection.vue'

const yearsZh = yearsSinceFoundingZh()
const cup = productImage('cup-hero')

const values = [
  { name: '品質', desc: '每一項進貨都親自挑選把關，耐用、量足，才是商家要的。' },
  { name: '誠信', desc: '不二價、不灌水，不推銷用不到的東西。' },
  { name: '可靠', desc: '叫貨不耽誤，三十多年來這是基本功。' },
  { name: '長久', desc: `和老客戶一起走過${yearsZh}年，還想再走三十年。` }
]
</script>

<template>
  <section class="intro wrap">
    <div>
      <h1>
        <span class="phrase">{{ FOUNDING_YEAR }} 年起，</span><span class="phrase">在北屯做</span><span class="phrase">清潔用品批發</span>
      </h1>
      <p>
        從一台小貨車、幾箱衛生紙開始，{{ company.founder }}先生在台中北屯創立了{{ company.name }}。
      </p>
      <p>
        {{ yearsZh }}年後，全台中有超過 500 家飯店、按摩會館和在地商家跟我們叫貨。
      </p>
    </div>
    <img :src="cup.large" :width="cup.width" :height="cup.height" alt="印有光明清潔用品貼紙與電話的紙杯" />
  </section>

  <PaperTimeline />

  <section class="founder wrap">
    <h2>
      <span class="phrase">做生意，</span><span class="phrase">品質是根，</span><span class="phrase">誠信是魂</span>
    </h2>
    <div class="letter">
      <p>{{ yearsZh }}年前，我抱著一股衝勁開始這份生意，那時候只想著一件事：要讓台中的商家買到最實在的東西。</p>
      <p>幾十年過去了，配合的商家很多都是一起老去的朋友。他們相信我不是因為價格最便宜，而是因為東西從來不會出包、叫貨從來不會耽誤。</p>
      <p>時代在變，做生意的方式也要跟著變。但核心的東西沒變：賣好東西、說實在話、做長久的生意。這就是光明的招牌。</p>
      <p class="sign">創辦人 {{ company.founder }}</p>
    </div>
  </section>

  <section id="values" class="values wrap">
    <h2>
      <span class="phrase">四件事，</span><span class="phrase">{{ yearsZh }}年沒變過</span>
    </h2>
    <ul>
      <li v-for="v in values" :key="v.name">
        <h3>{{ v.name }}</h3>
        <p>{{ v.desc }}</p>
      </li>
    </ul>
  </section>

  <ServiceTerms />
  <ContactSection class="after-terms" />
</template>

<style scoped>
.intro {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: 40px clamp(32px, 6vw, 96px);
  align-items: center;
  padding-block: clamp(32px, 5vw, 72px) var(--section);
}
.intro h1 { font-size: clamp(2.125rem, 1.4rem + 3.2vw, 3.75rem); margin-bottom: 24px; }
.intro p { max-width: 32em; }
.intro p + p { margin-top: 12px; }
.intro img { width: min(100%, 380px); justify-self: center; }

.founder, .values {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 32px clamp(32px, 5vw, 72px);
}
.founder { padding-block: var(--section); }
.letter { max-width: 38em; }
.letter p + p { margin-top: 1.1em; }
.sign { font-family: var(--display); font-weight: 700; }

.values { padding-bottom: var(--section); }
.values ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 40px; }
.values h3 { color: var(--green); }

.after-terms { margin-top: var(--section); }

@media (max-width: 860px) {
  .founder, .values { grid-template-columns: 1fr; }
}
@media (max-width: 640px) {
  .intro { grid-template-columns: 1fr; }
  .intro img { width: 200px; }
  .values ul { grid-template-columns: 1fr; gap: 20px; }
}
</style>
