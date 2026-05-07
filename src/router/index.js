import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../views/HomePage.vue'
import MotorPage from '../views/MotorPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/motor/:id',
      name: 'motor-edit',
      component: MotorPage,
    },
  ],
})

export default router
