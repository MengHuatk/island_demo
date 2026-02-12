<template>
  <div class="special">
    <TypeBox>special</TypeBox>
    <ContentBox>
        <div class="special_list">
            <ul>
                <li>
                    <a>
                        <img src="../assets/image/topics_16.jpg">
                        <div class="figcaption">
                            <p>
                                「ISLAND×ベルリンは鐘」
                                <br>
                                コラボ記念特別壁紙公開！
                            </p>
                        </div>
                    </a>
                </li>
                <li>
                    <a>
                        <img src="../assets/image/topics_11.jpg">
                        <div class="figcaption">
                            <p>
                                「ISLAND」発売カウントダウン！
                                <br>
                                カウントダウンボイス公開中
                            </p>
                        </div>
                    </a>
                </li>
                <li>
                    <a>
                        <img src="../assets/image/topics_15.jpg">
                        <div class="figcaption">
                            <p>
                                「ISLAND」発売記念
                                <br>
                                ポスター配布イベント開催！
                            </p>
                        </div>
                    </a>
                </li>
                <li>
                    <a>
                        <img src="../assets/image/topics_14.jpg">
                        <div class="figcaption">
                            <p>
                                「ISLAND」追加初回特典！
                                <br>
                                空中幼彩描き下ろしの複製色紙
                            </p>
                        </div>
                    </a>
                </li>
                <li>
                    <a>
                        <img src="../assets/image/topics_12.jpg">
                        <div class="figcaption">
                            <p>
                                「ISLAND」コラボカフェ情報！
                                <br>
                                パセラリゾーツ秋葉原電気街店で開催！
                            </p>
                        </div>
                    </a>
                </li>
                <li>
                    <a>
                        <img src="../assets/image/topics_13.jpg">
                        <div class="figcaption">
                            <p>
                                パチンコアイランド秋葉原店と
                                <br>
                                まさかのコラボレーション！？
                            </p>
                        </div>
                    </a>
                </li>
                <li>
                    <a>
                        <img src="../assets/image/topics_10.jpg">
                        <div class="figcaption">
                            <p>
                                「ISLAND」マスターアップ＆発売直前
                                <br>
                                ペーパー配布が全国ショップにて開催
                            </p>
                        </div>
                    </a>
                </li>
                <li>
                    <a>
                        <img src="../assets/image/topics_07.jpg">
                        <div class="figcaption">
                            <p>
                                「ISLAND」店舗特典
                                <br>
                                各店舗の描きおろし特典公開中！
                            </p>
                        </div>
                    </a>
                </li>
                <li>
                    <a>
                        <img src="../assets/image/topics_09.jpg">
                        <div class="figcaption">
                            <p>
                                「ISLAND」WEB体験版
                                <br>
                                ダウンロードにて公開中
                            </p>
                        </div>
                    </a>
                </li>
                <li>
                    <a>
                        <img src="../assets/image/topics_06.jpg">
                        <div class="figcaption">
                            <p>
                                「ひまわり -Pebble in the Sky-」
                                <br>
                                PC版ダウンロード販売準備中！
                            </p>
                        </div>
                    </a>
                </li>
                <li>
                    <a>
                        <img src="../assets/image/topics_04.jpg">
                        <div class="figcaption">
                            <p>
                                『ISLAND』予約キャンペーン！
                                <br>
                                予約特典は「オリジナルボイスドラマ」！
                            </p>
                        </div>
                    </a>
                </li>
                <li>
                    <a>
                        <img src="../assets/image/topics_02.jpg">
                        <div class="figcaption">
                            <p>
                                「SILENT WORLD」
                                <br>
                                G's magazineにて連載中！
                            </p>
                        </div>
                    </a>
                </li>
                <li>
                    <a>
                        <img src="../assets/image/topics_08.jpg">
                        <div class="figcaption">
                            <p>
                                イラストメッセージペーパー
                                <br>
                                ご予約の方に配布します！
                            </p>
                        </div>
                    </a>
                </li>
                <li>
                    <a>
                        <img src="../assets/image/topics_01.jpg">
                        <div class="figcaption">
                            <p>
                                PlaystationVita専用ソフト
                                <br>
                                「ひまわり」好評発売中！
                            </p>
                        </div>
                    </a>
                </li>
                <li>
                    <a>
                        <img src="../assets/image/topics_05.jpg">
                        <div class="figcaption">
                            <p>
                                「ISLAND」オープニングムービー
                                <br>
                                ダウンロードにて公開中
                            </p>
                        </div>
                    </a>
                </li>
            </ul>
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
.special{
    .special_list{
        ul{
            display: flex;
            flex-wrap: wrap;
            li{
                margin:0 16px 16px 0;
                position: relative;
                width: 312px;
                height: 100px;
                .figcaption{
                    cursor: pointer;
                    width: 100%;
                    height: 100%;
                    text-align: center;
                    position:absolute;
                    left:0;
                    top:0;
                    transform: rotateX(-180deg);
                    opacity: 0;
                    background: rgba(255, 255, 255, 0.9);
                    transition: all 0.5s;
                    &:hover{
                        transform: rotateX(0deg);
                        opacity: 1;
                    }
                    p{
                        margin-top: 25px;
                        color: rgb(1, 160, 232);
                        font-weight: bold;
                    }
                }
            }
        }
    }
}
</style>
