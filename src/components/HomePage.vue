<script setup>
import HeroLabel from './HeroLabel.vue'
import ProductCatalog from './ProductCatalog.vue'
import ServiceTerms from './ServiceTerms.vue'
import ReviewList from './ReviewList.vue'
import ContactSection from './ContactSection.vue'
</script>

<template>
  <HeroLabel />
  <ProductCatalog />
  <ServiceTerms class="after-catalog" />
  <ReviewList />
  <ContactSection />
</template>

<style scoped>
.after-catalog { margin-top: var(--section); }
</style>
