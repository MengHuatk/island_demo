import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    gallery_index: 0,
    isCoverMask: false
  },
  getters: {
  },
  mutations: {
    changeIndex (state, newValue) {
      state.gallery_index = newValue
    },
    toggleMask (state, isopen) {
      state.isCoverMask = isopen
    }
  },
  actions: {
  },
  modules: {
  }
})
