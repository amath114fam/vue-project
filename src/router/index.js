import { createRouter, createWebHistory } from 'vue-router'

import ListeIdees from '../components/ListeIdees.vue'
import detailIdee from '../components/detailIdee.vue'

const routes = [
  {
    path: '/', component: ListeIdees
  },
  {
    path: '/idee/:id', component: detailIdee
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router