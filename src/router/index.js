import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'
import IslandWorld from '@/views/IslandWorld.vue'
import WorldStory from '@/views/WorldStory.vue'
import WorldStage from '@/views/WorldStage.vue'
import WorldKeyword from '@/views/WorldKeyword.vue'
import WorldFolklore from '@/views/WorldFolklore.vue'
import IslandCharacter from '@/views/IslandCharacter.vue'
import IslandCharaSub from '@/views/IslandCharaSub.vue'
import IslandGallery from '@/views/IslandGallery.vue'
import ProductBox from '@/views/ProductBox.vue'
import FlowChart from '@/views/FlowChart.vue'
import IslandSpecial from '@/views/IslandSpecial.vue'
Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'home',
    component: HomeView
  },
  {
    path: '/character',
    name: 'character',
    component: IslandCharacter
  },
  {
    path: '/Chara01',
    redirect: '/character'
  },
  {
    path: '/Chara02',
    redirect: '/character'
  },
  {
    path: '/Chara03',
    redirect: '/character'
  },
  {
    path: '/Chara04',
    redirect: '/character'
  },
  {
    path: '/character/chara_sub',
    name: 'chara_sub',
    component: IslandCharaSub
  },
  {
    path: '/gallery',
    name: 'gallery',
    component: IslandGallery
  },
  {
    path: '/product',
    name: 'product',
    component: ProductBox
  },
  {
    path: '/product/flowchart',
    name: 'flowchart',
    component: FlowChart
  },
  {
    path: '/special',
    name: 'special',
    component: IslandSpecial
  },
  {
    path: '/world',
    name: 'world',
    component: IslandWorld,
    children: [
      {
        path: '/world',
        redirect: '/world/story'
      },
      {
        path: '/world/story',
        name: 'story',
        component: WorldStory
      },
      {
        path: '/world/stage',
        name: 'stage',
        component: WorldStage
      },
      {
        path: '/world/keyword',
        name: 'keyword',
        component: WorldKeyword
      },
      {
        path: '/world/folklore',
        name: 'folklore',
        component: WorldFolklore
      }]
  }

]

const router = new VueRouter({
  routes
})

export default router
