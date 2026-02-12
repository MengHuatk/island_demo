<template>
    <div class="footer">
        <div class="footer_wrap">
            <div class="foot_menu">
                <ul>
                    <li><a href="#/#/world">WORLD</a></li>
                    <li><a href="#/character">CHARACTER</a></li>
                    <li><a href="#/home">DOWNLOAD</a></li>
                    <li><a href="#/home">GALLERY </a></li>
                    <li><a href="#/home">PRODUCT</a></li>
                    <li><a href="#/home">SPECIAL</a></li>
                </ul>
            </div>
            <hr>
            <div class="foot_fw">
                <a href="http://frontwing.jp/">
                    <img src="../assets/image/fw_logo.png" width="178px" height="40px" alt="FRONTWING">
                </a>
            </div>
            <div class="copyright">
                All Rights Reserved, Copyright ©2015 Frontwing/PROTOTYPE Co., Ltd.
            </div>
            <div class="foot_banner">
                <a href="http://never-island.com/game/">
                    <img class="faderoll" src="../assets/image/banner.jpg" alt="ISLAND">
                </a>
            </div>
        </div>
    </div>
</template>

<script>
export default {

}
</script>

<style lang="less" scoped>
 .footer{
        width: 100vw;
        margin: 0 auto;
        height: 350px;
        padding-top: 215px;
        background:url(../assets/image/footer_bg.png) center top / cover no-repeat;
        .footer_wrap{
            width: 1000px;
            height: 115px;
            margin: 0 auto;
        position: relative;
            .foot_menu{
                ul{
                    text-shadow: 1px 1px 0 #0987bd;
                    margin-bottom: 18px;
                    width: 100%;
                    display: flex;
                    justify-content: center;
                    li{
                        display: block;
                        padding:0 20px;
                        font-size:14px;
                        border-right:3px solid #fff;
                        box-shadow: 1px 0 0 #0987bd;
                        a{
                            color: #FFF;
                            &:hover{
                                text-decoration:underline;
                            }
                        }
                    }
                }
            }
            hr{
                border: 0;
                width: 1000px;
                height: 1px;
                margin: 0 auto;
                background-color: #4f8fab;
            }
            .foot_fw{
                width: 178px;
                height: 40px;
                position: absolute;
                left: 0;
                top: 55px;
            }
            .copyright {
                position: absolute;
                font-size: 12px;
                color: #5f5b6c;
                left: 185px;
                top: 80px;
    }
    .foot_banner{
        width: 200px;
        height: 40px;
        background-color: #FFF;
        position: absolute;
        left: 800px;
        top: 55px;
        .faderoll{
            opacity: 1;
            transition: opacity .5s;
            &:hover{
                opacity: .7;
            }
        }
    }
        }
    }
</style>
