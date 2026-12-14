import { createRouter, createWebHashHistory } from 'vue-router'
import Intro from '../Intro.vue'

const routes = [
  {
    path: '/',
    name: 'Default',
    component: Intro,
  },
  {
    path: '/q',
    name: 'Quick',
    component: Intro,
    props: { quick: true },
  },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
})
