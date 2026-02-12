<template>
<div class="app">
  <MaskBox v-if="$store.state.isCoverMask"></MaskBox>
  <div class="header">
    <div class="title">FRONTWING-ISLAND</div>
    <div class="mune">
      <ul>
<div class="log"><a href="#/home"><img src="http://never-island.com/game/img/head_logo.png" alt="island"></a></div>
<li><router-link to="/world">WORLD</router-link></li>
<li><router-link to="/character">CHARACTER</router-link></li>
<li><router-link to="/home">DOWNLOAD</router-link></li>
<li><router-link to="/gallery">GALLERY</router-link></li>
<li><router-link to="/product">PRODUCT</router-link></li>
<li><router-link to="/special">SPECIAL</router-link></li>
</ul>
    </div>
  </div>
  <router-view></router-view>
</div>
</template>

<script>
import MaskBox from './components/MaskBox.vue'
export default {
  components: {
    MaskBox
  }
}
</script>

<style lang="less" scoped>
.app{
  opacity: 0;
  animation: loading .5s linear forwards;
  .header{
    z-index: 10000;
    position: absolute;
    top:0;
    left:0;
    width: 100vw;
    .title{
      cursor:default;
      height:25px;
      background: #ffffff98;
     text-align: center;
     color:#1798a1;
     letter-spacing: 4px;
     line-height: 25px;
    }
    .mune{
      margin-top:2px;
      background: #f8f8f83b;
      height: 70px;
      ul{
        position: absolute;
        left:50%;
        transform: translate(-50%);
        display: flex;
        height: 70px;
        line-height: 70px;
  .log{
  margin-right: 100px;
  margin-top:-25px;
  &:hover{
    margin-top:-20px;
  }
}
li{
  display: block;
  padding:0 8px;
  border-right:1px solid #b8f5fa;
  text-shadow: #ffffff .5px 1px;
  letter-spacing: 3px;
  font-size:16px;
  &:last-child{
  border:none;
        }
        a:hover{
          transition: all .5s;
          color: #faf3f3;
          text-shadow: #97d0ff .5px 1px 2px,#3ba4fa .5px 1px 4px;
        }
}

    }
    }

  }
}
.router-link-exact-active,.router-link-active{
  color: #faf3f3;
  text-shadow: #97d0ff .5px 1px 2px,#3ba4fa .5px 1px 4px;
}
@keyframes loading {
to{
    opacity: 1;
}
    }
</style>
