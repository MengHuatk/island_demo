<template>
  <div class="character">
    <div class="character_head">
        <div class="main_character_bg">
            <div class="over_chara_01" ref="over_chara01"></div>
            <div class="over_chara_02" ref="over_chara02"></div>
            <div class="over_chara_03" ref="over_chara03"></div>
            <div class="chara_select_01">
                <a href="#Chara01">
                    <img src="../assets/image/chara_select_01_rollover.png" style="position:absolute;opacity: 0;" ref="chara01" @mouseenter="selectChara01()"
                    @mouseleave="unselectChara01()">
                    <img src="../assets/image/chara_select_01_rollout.png" alt="御原 凛音">
                </a>
            </div>
            <div class="chara_select_02">
                <a href="#Chara02">
                    <img src="../assets/image/chara_select_02_rollover.png" style="position:absolute;opacity: 0;" ref="chara02"
                    @mouseenter="selectChara02()"
                    @mouseleave="unselectChara02()">
                    <img src="../assets/image/chara_select_02_rollout.png" alt="伽藍堂 紗羅">
                </a>
            </div>
            <div class="chara_select_03">
                <a href="#Chara03">
                    <img src="../assets/image/chara_select_03_rollover.png" style="position:absolute;opacity: 0;" ref="chara03" @mouseenter="selectChara03()"
                    @mouseleave="unselectChara03()">
                    <img src="../assets/image/chara_select_03_rollout.png" alt="枢都 夏蓮">
                </a>
            </div>
            <div class="chara_select_04" >
                <a href="#Chara04">
                    <img src="../assets/image/chara_select_05_rollover.png" style="position:absolute;opacity: 0;"
                    ref="chara04" @mouseenter="selectChara04()"
                    @mouseleave="unselectChara04()">
                    <img src="../assets/image/chara_select_05_rollout.png">
                </a>
            </div>
            <div class="chara_select_05">
                <a href="#/character/chara_sub">
                    <img src="../assets/image/chara_select_04_rollover.png"
                    style="position: absolute;opacity: 0;"
                    ref="chara05"  @mouseenter="selectChara05()"
                    @mouseleave="unselectChara05()">
                    <img src="../assets/image/chara_select_04_rollout.png">
                </a>
            </div>
        </div>
    </div>
    <ContentBox class="chara_content">
        <div class="chara_msg_01" id="Chara01">
            <div class="chara_01_stand"></div>
            <div class="chara_01_txt"></div>
            <div class="chara_01_phrase"></div>
        </div>
        <div class="chara_msg_02" id="Chara02">
            <div class="chara_02_stand"></div>
            <div class="chara_02_txt"></div>
            <div class="chara_02_phrase"></div>
        </div>
        <div class="chara_msg_03" id="Chara03">
            <div class="chara_03_stand"></div>
            <div class="chara_03_txt"></div>
            <div class="chara_03_phrase"></div>
        </div>
        <div class="chara_msg_04" id="Chara04">
            <div class="chara_sub_01"></div>
        </div>
    </ContentBox>
    <IslandFooter></IslandFooter>
  </div>
</template>

<script>
export default {
  methods: {
    selectChara01 () {
      this.$refs.chara01.style.opacity = 1
      this.$refs.over_chara01.style.opacity = 1
    },
    unselectChara01 () {
      this.$refs.chara01.style.opacity = 0
      this.$refs.over_chara01.style.opacity = 0
    },
    selectChara02 () {
      this.$refs.chara02.style.opacity = 1
      this.$refs.over_chara02.style.opacity = 1
    },
    unselectChara02 () {
      this.$refs.chara02.style.opacity = 0
      this.$refs.over_chara02.style.opacity = 0
    },
    selectChara03 () {
      this.$refs.chara03.style.opacity = 1
      this.$refs.over_chara03.style.opacity = 1
    },
    unselectChara03 () {
      this.$refs.chara03.style.opacity = 0
      this.$refs.over_chara03.style.opacity = 0
    },
    selectChara04 () {
      this.$refs.chara04.style.opacity = 1
    },
    unselectChara04 () {
      this.$refs.chara04.style.opacity = 0
    },
    selectChara05 () {
      this.$refs.chara05.style.opacity = 1
    },
    unselectChara05 () {
      this.$refs.chara05.style.opacity = 0
    }
  }
}
</script>

<style lang="less" scoped>
.character{
    .character_head{
    width: 100vw;
    height: 900px;
    background: url(../assets/image/mainvisual_bg.jpg) center center/cover no-repeat;
    .main_character_bg{
        margin:0 auto;
        width: 1630px;
        height: 900px;
        box-shadow: 0 0 8px 0 rgb(90, 151, 192);
        background: url(../assets/image/mainvisual_02.jpg) center top no-repeat;
        position: relative;
        div,img{
            transition: opacity .3s;
        }
        .over_chara_01{
            opacity: 0;
            width: 425px;
            height: 757px;
            position: absolute;
            background-image: url(../assets/image/over_chara01.png) ;
            top: 87px;
            left: 50%;
            margin-left: -110px;
        }
        .over_chara_02{
            opacity: 0;
            width: 237px;
        height: 401px;
        position: absolute;
        background-image: url(../assets/image/over_chara02.png);
        top: 226px;
        left: 50%;
        margin-left: 304px;
        }
        .over_chara_03{
            opacity: 0;
            width: 298px;
        height: 564px;
        position: absolute;
        background-image: url(../assets/image/over_chara03.png);
        top: 98px;
        left: 50%;
        margin-left: -613px;
        }
        .chara_select_01 {
        width: 308px;
        height: 108px;
        position: absolute;
        top: 229px;
        left: 50%;
        margin-left: -112px;
        z-index: 50;
    }
    .chara_select_02 {
        width: 308px;
        height: 108px;
        position: absolute;
        top: 272px;
        left: 50%;
        margin-left: 252px;
        z-index: 50;
    }
    .chara_select_03 {
        width: 308px;
        height: 108px;
        position: absolute;
        top: 135px;
        left: 50%;
        margin-left: -538px;
        z-index: 50;
    }
    .chara_select_04{
        width: 238px;
        height: 58px;
        position: absolute;
        top: 530px;
        left: 50%;
        margin-left: -340px;
        z-index: 50;
    }
    .chara_select_05{
        width: 208px;
        height: 58px;
        position: absolute;
        top: 600px;
        left: 50%;
        margin-left: -310px;
        z-index: 50;
    }
    }
}
.chara_content{
    div{
            width: 1000px;
            height: 1000px;
            background-position: left top;
            background-repeat: no-repeat;
            margin-top:50px;
            .chara_01_stand,.chara_02_stand,.chara_03_stand{
                opacity: 0;
                animation: show_chara 1s ease 1s forwards;
            }
            .chara_01_txt,.chara_02_txt,.chara_03_txt{
                opacity: 0;
                width: 500px;
                height: 1000px;
                position: absolute;
                top:-60px;
                right: 0px;
                animation: show_txt 1s ease 2s forwards;
            }
            .chara_01_phrase,.chara_02_phrase,.chara_03_phrase{
                opacity: 0;
                width: 80px;
                height: 1000px;
                position: absolute;
                top: -80px;
                left: 465px;
                animation: show_phrase 1s ease 3s forwards;
            }
        }
        .chara_msg_01,.chara_msg_02,.chara_msg_03,.chara_msg_04{
            position: relative;
            box-shadow: 0 0 7px rgba(146, 209, 238, 0.664);
        }
        .chara_msg_01{
            background-image: url(../assets/image/chara_01.jpg);
            .chara_01_stand{
            background-image: url(../assets/image/chara_01_stand.png);
        }
        .chara_01_txt{
                background-image: url(../assets/image/chara_01_txt.png);
            }
            .chara_01_phrase{
                background-image: url(../assets/image/chara_01_phrase.png);
            }
    }
        .chara_msg_02{
            background-image: url(../assets/image/chara_02.jpg);
            .chara_02_stand{
            background-image: url(../assets/image/chara_02_stand.png);
        }
        .chara_02_txt{
                background-image: url(../assets/image/chara_02_txt.png);
            }
            .chara_02_phrase{
                background-image: url(../assets/image/chara_02_phrase.png);
            }
    }
        .chara_msg_03{
            background-image: url(../assets/image/chara_03.jpg);
            .chara_03_stand{
            background-image: url(../assets/image/chara_03_stand.png);
        }
        .chara_03_txt{
                background-image: url(../assets/image/chara_03_txt.png);
            }
            .chara_03_phrase{
                background-image: url(../assets/image/chara_03_phrase.png);
            }
    }
    .chara_msg_04{
        height: 750px;
        .chara_sub_01{
            width: 1000px;
            height: 750px;
            background: url(../assets/image/chara_sub_01.jpg) left top no-repeat;
        text-indent: -9999px;
        overflow: hidden;
        }
    }

    }
}
@keyframes show_chara {
to{
    opacity: 1;
}
}
@keyframes show_txt{
to{
    opacity: 1;
    top:0;
}
}
@keyframes show_phrase{
to{
    opacity: 1;
    top:-10px;
}
}
</style>
