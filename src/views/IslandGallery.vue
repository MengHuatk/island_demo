<template>
    <div class="island_gallery">
        <TypeBox>GALLERY</TypeBox>
        <ContentBox>
            <div class="gallery">
                <ul>
                    <li v-for="(item,index) in imgList" :key="item"><img :src="require(`@/assets/image/${item}.jpg`)" class="cg_img" @click="openCg(index)"></li>
                </ul>
            </div>
        </ContentBox>
        <IslandFooter></IslandFooter>
    </div>
</template>

<script>
export default {
  data () {
    return {
      imgList: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12']
    }
  },
  methods: {
    openCg (index) {
      this.$store.commit('changeIndex', index)
      this.$store.commit('toggleMask', true)
    }
  },
  mounted () {
    document.querySelectorAll('.cg_img').forEach(item => {
      item.addEventListener('mousemove', () => {
        item.style.opacity = 0.7
      })
      item.addEventListener('mouseout', () => {
        const timeout = setTimeout(() => {
          if (timeout) clearTimeout(timeout)
          item.style.opacity = 1
        }, 100)
      })
    })
  }
}
</script>

<style lang="less" scoped>
.island_gallery{
    .gallery{
        width: 100%;
        ul{
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: 20px;
            li{
                width: 32%;
                box-shadow: 0 2px 4px #00000050;
                img{
                    transition: all .3s;
                    width: 100%;
                    vertical-align: bottom;
                    cursor: pointer;
                }
            }
        }
    }
}
</style>
