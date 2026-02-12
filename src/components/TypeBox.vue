<template>
    <div class="TypeBox">
        <div class="Subcontents_line">
            <h2><slot>TEXT</slot></h2>
        </div>
    </div>
    </template>

<script>
export default {

}
</script>

    <style lang="less" scoped>
    .TypeBox{
        width: 100%;
        height:200px;
        background: url(../assets/image/mainvisual_bg.jpg) center -100px / cover no-repeat;
        .Subcontents_line{
            width: 100%;
            height: 35px;
            background-color: rgba(0, 132, 224, 0.7);
            position: absolute;
            left: 0px;
            top: 165px;
            h2{
                line-height: 35px;
                text-align: center;
                margin:0 auto;
                color:aliceblue;
                font-size:28px;
                letter-spacing: 10px;
            }
        }
    }
    </style>
