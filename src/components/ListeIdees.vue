
<template>
  <div class="container py-5">
    <div class="row g-3">
      <CardIdee 
        v-for="idee in tab"
        :key="idee.id"
        :id="idee.id"
        :name="idee.name"
        :description="idee.description"
        :votes="idee.votes"
      />
    </div>
  </div>
</template>

<script setup>
import CardIdee from './CardIdee.vue'
import { tab } from '../data/idees.js' 
</script>

<!-- <style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style> -->

