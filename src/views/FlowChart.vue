<template>
  <div class="flowchart">
    <TypeBox>Product</TypeBox>
    <ContentBox>
        <div class="flowchart_img">
            <img  src="../assets/image/flowchart_m.jpg">
        </div>
        <a href="#/product" class="reture_button">
            <img src="../assets/image/return_rollout.png">
            <img src="../assets/image/return_rollover.png" class="cover">
        </a>
    </ContentBox>
<IslandFooter></IslandFooter>
  </div>
</template>

<script>

export default {

}
</script>

<style lang="less" scoped>
.flowchart{
    text-align: center;
    .flowchart_img{
        width: 980px;
        padding: 10px;
        background: #FFF;
        margin: 24px auto 24px;
        border-radius: 20px;
        img{
            width:100%;
            border-radius: 20px;
        }
    }
    .reture_button{
        position: relative;
        .cover{
            position: absolute;
            left:0;
            opacity: 0;
            transition: all .5s;
            &:hover{
                opacity: 1;
            }
        }
    }
}
</style>
