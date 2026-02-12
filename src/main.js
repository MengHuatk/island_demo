import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import '@/assets/css/index.css'
import ContentBox from './components/ContentBox.vue'
import TypeBox from './components/TypeBox.vue'
import IslandFooter from './components/IslandFooter.vue'

Vue.config.productionTip = false
Vue.component('TypeBox', TypeBox)
Vue.component('ContentBox', ContentBox)
Vue.component('IslandFooter', IslandFooter)
new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
