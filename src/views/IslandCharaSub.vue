<template>
  <div class="chara_sub">
    <TypeBox>CHARACTER</TypeBox>
    <ContentBox>
        <div class="mobile_charamenu_sub">
            <ul>
                <li><a href="#sub_chara02"><img class="faderoll" src="../assets/image/chara_menu_mobile_05.jpg"></a></li>
                <li><a href="#sub_chara03"><img class="faderoll" src="../assets/image/chara_menu_mobile_06.jpg"></a></li>
                <li><a href="#sub_chara04"><img class="faderoll" src="../assets/image/chara_menu_mobile_07.jpg"></a></li>
                <li><a href="#sub_chara05"><img class="faderoll" src="../assets/image/chara_menu_mobile_08.jpg"></a></li>
                <li><a href="#sub_chara06"><img class="faderoll" src="../assets/image/chara_menu_mobile_09.jpg"></a></li>
                <li><a href="#sub_chara07"><img class="faderoll" src="../assets/image/chara_menu_mobile_10.jpg"></a></li>
            </ul>
            <div class="change_chara">
                <a href="#/character"><img class="faderoll" src="../assets/image/chara_menu_mobile_main.png"></a>
            </div>
        </div>
        <div class="sub_chara02" id="sub_chara02">
            <p></p>
        </div>
        <div class="sub_chara03" id="sub_chara03">
            <p></p>
        </div>
        <div class="sub_chara04" id="sub_chara04">
            <p></p>
        </div>
        <div class="sub_chara05" id="sub_chara05">
            <p></p>
        </div>
        <div class="sub_chara06" id="sub_chara06">
            <p></p>
        </div>
        <div class="sub_chara07" id="sub_chara07">
            <p></p>
        </div>
    </ContentBox>
    <IslandFooter></IslandFooter>
  </div>
</template>

<script>
export default {
  mounted () {
    document.querySelectorAll('.faderoll').forEach(item => {
      item.addEventListener('mousemove', () => {
        item.style.opacity = 0.7
      })
      item.addEventListener('mouseout', () => {
        const timeout = setTimeout(() => {
          if (timeout) clearTimeout(timeout)
          item.style.opacity = 1
        }, 500)
      })
    })
  }
}
</script>

<style lang="less" scoped>
.chara_sub{
.mobile_charamenu_sub{
    width: 800px;
    margin:35px auto;
    ul{
        display: flex;
        height:400px;
    }
    .faderoll{
        transition: all .7s;
    }
}
.sub_chara02,.sub_chara03,.sub_chara04,.sub_chara05,.sub_chara06,.sub_chara07{
    width: 1000px;
    height: 750px;
    box-shadow: 0 0 4px 2px #81d0f559;
    margin-top:40px;
}
.sub_chara02{
    background: url(../assets/image/chara_sub_02.jpg);
}
.sub_chara03{
    background: url(../assets/image/chara_sub_03.jpg);
}
.sub_chara04{
    background: url(../assets/image/chara_sub_04.jpg);
}
.sub_chara05{
    background: url(../assets/image/chara_sub_05.jpg);
}
.sub_chara06{
    background: url(../assets/image/chara_sub_06.jpg);
}
.sub_chara07{
    background: url(../assets/image/chara_sub_07.jpg);
}
}
</style>
