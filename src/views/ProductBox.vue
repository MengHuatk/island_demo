<template>
  <div class="product">
    <TypeBox>PRODUCT</TypeBox>
    <ContentBox>
        <div class="product_box">
            <div class="left">
                <h3 id="staff">STAFF</h3>
                <table>
                    <tr>
                        <th>プロデューサー</th>
                        <td>山川 竜一郎</td>
                    </tr>
                    <tr>
                        <th>シナリオ</th>
                        <td>ごぉ</td>
                    </tr>
                    <tr>
                        <th>原画/キャラクターデザイン</th>
                        <td>空中幼彩</td>
                    </tr>
                    <tr>
                        <th>背景</th>
                        <td>ＭＡＧＮＵＭ／株式会社クリープ</td>
                    </tr>
                    <tr>
                        <th>ロゴデザイン</th>
                        <td>KOMEWORKS</td>
                    </tr>
                    <tr>
                        <th>ＢＧＭ制作</th>
                        <td>安瀬聖（Peak A Soul+）</td>
                    </tr>

                </table>
                <p class='separate'>●●●●●●●●●●●●●●●●●●●●</p>
                <table>
                <tr><th colspan="2" style="text-align: center;">オープニングテーマ：「Traveler’s tale」</th></tr>
                    <tr>
                        <th></th>
                        <td></td>
                    </tr>
                    <tr>
                        <th>Vocal</th>
                        <td>riya(eufonius)</td>
                    </tr>
                    <tr>
                        <th>作詞</th>
                        <td>ごぉ</td>
                    </tr>
                    <tr>
                        <th>作編曲</th>
                        <td>藤田 淳平(Elements Garden)</td>
                    </tr>
                </table>
                <p class='separate'>●●●●●●●●●●●●●●●●●●●●</p>
                <table>
                <tr><th colspan="2" style="text-align: center;">エンディングテーマ：「きみがいた」</th></tr>
                    <tr>
                        <th></th>
                        <td></td>
                    </tr>
                    <tr>
                        <th>Vocal</th>
                        <td>eufonius</td>
                    </tr>
                    <tr>
                        <th>作詞</th>
                        <td>ごぉ</td>
                    </tr>
                    <tr>
                        <th>作編曲</th>
                        <td>菊地創</td>
                    </tr>
                </table>
            </div>
            <div class="right">
                    <h3 id="Product_info">Product_info</h3>
                    <p class="flowchart_button">
                        <a href="#/product/flowchart">フローチャートについて</a>
                    </p>
                    <p class='separate'>●●●●●●●●●●●●●●●●●●●●</p>
                    <table>
                        <tr>
                            <th>プラットフォーム</th>
                            <td>Windows</td>
                        </tr>
                        <tr>
                            <th>対応OS</th>
                            <td>Windows Vista ／ 7 ／ 8.1 ／10</td>
                        </tr>
                        <tr>
                            <th>メディア</th>
                            <td>DVD-ROM</td>
                        </tr>
                        <tr>
                            <th>ジャンル</th>
                            <td>せつなとえいえんのおとぎばなし</td>
                        </tr>
                        <tr>
                            <th>対象</th>
                            <td>全年齢向け</td>
                        </tr>
                        <tr>
                            <th>発売日</th>
                            <td>2016年4月28日（木）発売予定</td>
                        </tr>
                        <tr>
                            <th>価格</th>
                            <td>9,800円+税</td>
                        </tr>
                        <tr>
                            <th>価格</th>
                            <td>9,800円+税</td>
                        </tr>
                        <tr>
                            <th>ブランド</th>
                            <td>フロントウイング</td>
                        </tr>
                        <tr>
                            <th>コピーライト</th>
                            <td>Frontwing/PROTOTYPE</td>
                        </tr>
                        <tr>
                            <th>型番</th>
                            <td>FWS-00069</td>
                        </tr>
                        <tr>
                            <th>JANコード</th>
                            <td>4580113650690</td>
                        </tr>
                    </table>
                    <p class='separate'>●●●●●●●●●●●●●●●●●●●●</p>
                    <table>
                        <tr>
                            <th>CPU</th>
                            <td>Intel Core 2 Duo相当以上</td>
                        </tr>
                        <tr>
                            <th></th>
                            <td>／ MMX必須（SSE2対応）</td>
                        </tr>
                        <tr>
                            <th>メモリ</th>
                            <td>1GB以上の空き容量</td>
                        </tr>
                        <tr>
                            <th></th>
                            <td>（推奨：2GB以上の空き容量</td>
                        </tr>
                        <tr>
                            <th>VRAM</th>
                            <td>320MB（推奨：512MB）</td>
                        </tr>
                        <tr>
                            <th>画面解像度</th>
                            <td>1280×720以上（16:9）</td>
                        </tr>
                        <tr>
                            <th>DirectX</th>
                            <td>DirectX 9.0c以上に対応した</td>
                        </tr>
                        <tr>
                            <th></th>
                            <td>ビデオカード必須</td>
                        </tr>
                        <tr>
                            <th></th>
                            <td>(RT及びWindows10の</td>
                        </tr>
                        <tr>
                            <th></th>
                            <td>タブレットモード動作保証対象外)
                            </td>
                        </tr>
                    </table>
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
.product{
    .product_box{
        display: flex;
            #staff{
                width: 488px;
                height: 100px;
                background: url(../assets/image/dl_staff.png) center top no-repeat;
                margin: 32px auto 60px;
                text-indent: -9999px;
                overflow: hidden;
            }
            table{
                width: 500px;
                margin: 0 auto;
                tr{
                    height: 30px;
                    th{
                        width: 390px;
                        padding-right: 10px;
                        font-size: 15px;
                        text-align: right;
                        color: #006cb5;
                        font-weight: bold
                    }
                    td{
                        width: 390px;
                        padding-left: 10px;
                        font-size: 15px;
                        text-align: left;
                        color: #4f98ab;
                    }
                }
            }
            .separate{
                font-size: 10px;
                color: #bbd1e0;
                display: block;
                text-align: center;
                margin:30px 0;
            }
        }
        #Product_info{
                width: 488px;
                height: 100px;
                background: url(../assets/image/dl_product_info.png) center top      no-repeat;
                margin: 32px auto 60px;
                text-indent: -9999px;
                overflow: hidden;
            }
            .flowchart_button{
                display: block;
                margin-block-start: 1em;
                margin-block-end: 1em;
                margin-inline-start: 0px;
                margin-inline-end: 0px;
                a{
                    width: 60%;
                    height: 30px;
                    line-height: 30px;
                    color: #FFF;
                    display: block;
                    border-radius: 15px;
                    background-color: #006cb5;
                    font-size: 14px;
                    font-weight: bold;
                    margin: 0 auto;
                    text-decoration: none;
                    text-align: center;
                    &:hover{
                        background-color: #5cbbe7;
                    }
                }
            }
        }

</style>
