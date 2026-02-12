<template>
  <div class="mask" @click="showFooter">
    <div class="close_botton" @click="colseCg">X</div>
    <div class="cg_image">
      <ul ref="cg">
        <li v-for="item in list" :key="item">
          <img :src="require(`@/assets/image/${item} (1).jpg`)" alt="">
      </li>
    </ul>
    </div>
    <div class="footer" ref="footer" @mouseenter="enterFooter" @mouseleave="outFooter">
      <div class="bottons">
        <button @click="moveCg(-1)" ref="perv" >&lt;</button>
        <button @click="moveCg(1)" ref="next">&gt;</button>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  data () {
    return {
      list: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'],
      default_index: 0, // 1. 先初始化默认值，避免依赖外部状态
      timer: null
    }
  },
  methods: {
    moveCg (next) {
      this.default_index += next
      // 边界值修正
      this.default_index = Math.max(0, Math.min(this.default_index, this.list.length - 1))

      // 2. 加兜底判断：仅当 $refs.cg 存在时才操作 style
      if (this.$refs.cg) {
        this.$refs.cg.style.transform = `translate(-${this.default_index * 100}%)`
      }
    },
    showFooter () {
      // 3. 加兜底判断，避免 $refs.footer 为 undefined
      if (this.$refs.footer) {
        this.$refs.footer.style.bottom = '0px' // 补充单位，避免样式解析问题
      }
      // 清理旧定时器，避免多个定时器叠加
      if (this.timer) clearTimeout(this.timer)
      this.timer = setTimeout(() => {
        if (this.$refs.footer) {
          this.$refs.footer.style.bottom = '-100px'
        }
        this.timer = null // 清空定时器标识
      }, 2000)
    },
    enterFooter () {
      if (this.timer) {
        clearTimeout(this.timer)
        this.timer = null
      }
    },
    outFooter () {
      // 加兜底，避免重复创建定时器
      if (this.timer) clearTimeout(this.timer)
      this.timer = setTimeout(() => {
        if (this.$refs.footer) {
          this.$refs.footer.style.bottom = '-100px'
        }
        this.timer = null
      }, 200)
    },
    colseCg () {
      if (this.timer) {
        clearTimeout(this.timer)
        this.timer = null
      }
      this.$store.commit('toggleMask', false)
    }
  },
  mounted () {
    // 4. 用 $nextTick 确保 DOM 完全渲染后再访问 $refs
    this.$nextTick(() => {
      // 从 store 取值，覆盖默认值
      this.default_index = this.$store.state.gallery_index || 0
      // 加兜底判断
      if (this.$refs.cg) {
        this.$refs.cg.style.transform = `translate(-${this.default_index * 100}%)`
      }
    })
  },
  beforeDestroy () { // 推荐用 beforeDestroy，确保定时器清理
    if (this.timer) {
      clearTimeout(this.timer)
      this.timer = null
    }
  }
}
</script>

<style lang="less" scoped>
.mask{
        width: 100%;
        height: 100%;
        background: #e6e6e6d5;
        position: fixed;
        z-index: 100000000;
        .close_botton{
          top: 2%;
          right: 0;
          margin-right: 2%;
          position: absolute;
          z-index: 9999;
          cursor:pointer;
          font-size: 80px;
          transition: all .5s;
          color:rgb(81, 186, 235);
          &:hover{
            color:#8bd8fcd5
          }
        }
        .cg_image{
          width: 910px;
          height: 610px;
          overflow: hidden;
          position: absolute;
          top:50%;
          left:50%;
          transform: translate(-50%,-50%);
          ul{
            transition: all .5s;
            display: flex;
            transform: translate(0%);
          }
        }
        .footer{
          position: absolute;
          bottom:-100px;
          width: 100vw;
          height:100px;
          background: #8ab6f0;
          transition:all .5s;
          .bottons{
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin:0 auto;
            width: 30vw;
            height: 100%;
            button{
            width: 50px;
            height: 50px;
            font-size: 60px;
            line-height: 50px;
            color:#fdfdfd;
            background: #00000000;
            border:none;
            cursor: pointer;
          }
          }
        }
    }
</style>
