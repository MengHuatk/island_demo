<template>
<div class="content_box">
    <div class="content_wrap">
        <slot></slot>
    </div>
</div>
</template>

<script>
export default {

}
</script>

<style lang="less" scoped>
.content_box{
    width: 100vw;
    background: url(../assets/image/grand_bg.jpg) top center / cover no-repeat;
    padding-top: 30px;
    padding-bottom: 100px;
    .content_wrap{
        width: 1010px;
        margin:0 auto;
    }
}
</style>
