<template>
  <div class="world">
    <TypeBox>WORLD</TypeBox>
    <ContentBox>
        <div class="world_content">
            <div class="world_menu">
            <ul>
                <li><router-link to="/world/story">story <b>物語</b></router-link></li>
                <li><router-link to="/world/stage">stage <b>舞台</b></router-link></li>
                <li><router-link to="/world/keyword">keyword <b>言葉</b></router-link></li>
                <li><router-link to="/world/folklore">folklore <b>伝承</b></router-link></li>
            </ul>
        </div>
        <div class="world_content">
            <router-view></router-view>
        </div>
        </div>
    </ContentBox>
    <IslandFooter></IslandFooter>
  </div>
</template>

<script>
export default {

}
</script>

<style lang="less" scoped>
.world{
   .world_content{
         display: flex;
        .world_menu{
            width: 200px;
            height: 254px;
            background: url(../assets/image/wo_menu_bg.png) left top no-repeat;
            padding: 45px 0px 5px 5px;
            margin-right: 50px;
            ul{
                width: 100%;
                li{
                    position: relative;
                    width: 100%;
                    height: 40px;
                    line-height: 40px;
                    letter-spacing: 3px;
                    border-bottom: .3px solid #abcbfa;
                    transition: all .5s;
                    margin-bottom: 10px;
                    &:hover{
                        a{
                            color:#fff;
                            background: #8fb6f0;
                        }
                    }
                    .router-link-active{
                        color:#fff;
                        background: #8fb6f0;
                    }
                    a{
                        display: block;
                        padding:0 10px;
                        width: 100%;
                        height: 40px;
                        transition: all .5s;
                        font-size:12px;
                        color:#2550ad;
                        b{

                            font-size:24px;
                            float:right;
                    }
                    }
                    &::before{
                        content: '';
                        display:block;
                        position: absolute;
                        top:0;
                        left:0;
                        width: 4px;
                        height:100%;
                        background: #8fb6f0;
                    }
                }
            }
        }
        .world_content{
            width: 750px;
        }
    }
}

</style>
