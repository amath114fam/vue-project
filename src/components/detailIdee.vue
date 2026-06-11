<template>
  <div class="container py-5">
    <h2>{{ idee.name }}</h2>
    <p>{{ idee.description }}</p>
    <p>{{ idee.votes }} votes</p>
    <button class="btn btn-secondary" @click="$router.back()">Retour</button>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { tab } from '../data/idees.js'

const route = useRoute()

const idee =  tab.find(i => i.id === Number(route.params.id))
</script>