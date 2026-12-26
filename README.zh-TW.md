<h1 align="center">Azeroth Scale</h1>

<p align="center">
  <a href="README.md">English</a> &nbsp; · &nbsp; <a href="README.zh-CN.md">简体中文</a> &nbsp; · &nbsp; <strong>繁體中文</strong>
</p>

<p align="center">
  <strong>銀松森林 · Silverpine Forest</strong><br>
  500 × 500 公尺連續林地 &nbsp; · &nbsp; 13 處快速旅行地點 &nbsp; · &nbsp; 瀏覽器即時渲染
</p>

<p align="center">
  <strong><a href="https://illegalcreed.github.io/azeroth-scale-demo/?lang=zh-TW">進入銀松森林</a></strong> &nbsp; · &nbsp;
  <a href="https://illegalcreed.github.io/azeroth-scale-demo/?farm=yard&amp;lang=zh-TW">從荒廢農場出發</a> &nbsp; · &nbsp;
  <a href="https://illegalcreed.github.io/azeroth-scale-demo/?lake=shallows&amp;lang=zh-TW">潛入洛丹米爾湖</a>
</p>

<p align="center">
  觀看 60 秒實機宣傳片 &nbsp; · &nbsp; <a href="https://illegalcreed.github.io/azeroth-scale-demo/trailers/silverpine-zh.mp4">簡體中文</a> &nbsp; · &nbsp; <a href="https://illegalcreed.github.io/azeroth-scale-demo/trailers/silverpine-en.mp4">English</a>
</p>

[![林間入口，老松下的野兔和橙色菌叢。點選開始探索](screenshots/woodland.jpg)](https://illegalcreed.github.io/azeroth-scale-demo/?lang=zh-TW)

站在林間入口，視線離地 **1.66 公尺**，左前方的老松高 **22 公尺**。走過倒木，向西能找到一條石板舊道，向東能一直走到洛丹米爾湖。

**Azeroth Scale** 是一款瀏覽器 3D 探索遊戲，目標是按 **1:1 的尺度**呈現艾澤拉斯。第一片試驗林地選在銀松森林，每個場景單位代表一公尺。最初 50 公尺見方的樣地現在只佔地圖的百分之一。從山洞到湖底，整片 25 公頃的林地可以連續探索。

場景採用原創配置，地形、建築和動植物由程式建模。在支援 WebGL 2 的瀏覽器中開啟即可用鍵盤滑鼠或觸控遊玩。

## 切換語言

點選小地圖右上角的「主選單」，或在探索時按 `Esc`，進入「設定 → 一般」切換英文、簡體中文和繁體中文。瀏覽器會記住選擇。連結裡的 `?lang=en`、`?lang=zh-CN` 或 `?lang=zh-TW` 優先於本機儲存的選擇和瀏覽器語言。

## 第一次進森林

用 `WASD` 行走，拖曳視角。點選右上角小地圖或按 `V` 查看全圖，再點一次小地圖或按 `Esc` 返回角色。想去別處，可以在全圖上點選地名或連按兩下地面。在林中按 `R` 回到入口。

在全圖左上角點選「快速旅行」選擇目的地。也可以按 `F` 直接開啟全圖和旅行清單，再按對應的數字或字母。

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshots/map.jpg" width="100%" alt="整片銀松森林，西北是山脊，東側是湖岸"><br>
      <strong>林地全景</strong> · <kbd>V</kbd><br>
      找到西北的山脊，沿著林間舊道向南看。東邊亮起來的那一線是湖岸。
    </td>
    <td width="50%" valign="top">
      <img src="screenshots/camp.jpg" width="100%" alt="暮色中的帳篷、木箱和篝火"><br>
      <strong>林間營地</strong> · <kbd>F</kbd> → <kbd>6</kbd><br>
      白天火塘裡只剩一縷煙。把時間撥到傍晚，等篝火照亮帳篷。
    </td>
  </tr>
  <tr>
    <td valign="top">
      <a href="https://illegalcreed.github.io/azeroth-scale-demo/?farm=yard&amp;lang=zh-TW"><img src="screenshots/farmstead.jpg" width="100%" alt="農舍、石井和風車，點選進入荒廢農場"></a><br>
      <strong>荒廢農場</strong> · <kbd>F</kbd> → <kbd>B</kbd><br>
      經過水井走進主屋，沿木梯上樓，或下到酒窖找橡木桶。院子另一頭是穀倉。
    </td>
    <td valign="top">
      <img src="screenshots/withered.jpg" width="100%" alt="北坡的枯松樹皮開裂，樹幹上長著層層菌架"><br>
      <strong>腐化枯松林</strong> · <kbd>F</kbd> → <kbd>3</kbd><br>
      往北坡走，留意樹皮上的裂口和漸漸稀疏的草。兩株老松之間躺著一具鹿骸。
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src="screenshots/graveyard.jpg" width="100%" alt="破損鐵門後通向墓穴的石徑"><br>
      <strong>松影墓園</strong> · <kbd>F</kbd> → <kbd>G</kbd><br>
      穿過殘破的鐵門，左邊有一座被掘開的墓。沿石徑直走，拱門後有向下的台階。
    </td>
    <td valign="top">
      <img src="screenshots/crypt.jpg" width="100%" alt="燭火照亮墓室中的石棺、拱頂和壁龕"><br>
      <strong>地下墓室</strong> · <kbd>F</kbd> → <kbd>U</kbd><br>
      借燭光看石棺和牆上的壁龕。往西穿過迴廊，左轉上樓就能回到墓園。
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src="screenshots/lakeshore.jpg" width="100%" alt="日出時野鴨游過淺灘的香蒲和睡蓮"><br>
      <strong>洛丹米爾湖</strong> · <kbd>F</kbd> → <kbd>0</kbd><br>
      日出時到東岸看野鴨。穿過香蒲走進水裡，腳下逐漸變深，人物會自動浮起。
    </td>
    <td valign="top">
      <a href="https://illegalcreed.github.io/azeroth-scale-demo/?lake=shallows&amp;lang=zh-TW"><img src="screenshots/shallows.jpg" width="100%" alt="淺灘石塊旁的水草和金色小魚，點選進入水下"></a><br>
      <strong>水下探索</strong> · <kbd>X</kbd> 下潛，空白鍵上浮<br>
      淺灘的小魚成群游動。往深處游，帶狀長葉逐漸讓位給矮小的輪藻和裸露的湖床。
    </td>
  </tr>
</table>

**直接從水下開始**　[淺灘](https://illegalcreed.github.io/azeroth-scale-demo/?lake=shallows&lang=zh-TW) · [水下草床](https://illegalcreed.github.io/azeroth-scale-demo/?lake=meadow&lang=zh-TW) · [深水區](https://illegalcreed.github.io/azeroth-scale-demo/?lake=deep&lang=zh-TW)

<details>
<summary><strong>全部 13 處快速旅行地點</strong></summary>

| 按 F 後 | 地點 | 按 F 後 | 地點 |
| --- | --- | --- | --- |
| `1` | 林間入口 | `8` | 營地小徑 |
| `2` | 西北山洞 | `9` | 岩洞大廳 |
| `3` | 腐化枯松林 | `0` | 洛丹米爾湖 |
| `4` | 東側林坡 | `B` | 荒廢農場 |
| `5` | 低地草甸 | `G` | 松影墓園 |
| `6` | 林間營地 | `U` | 地下墓室 |
| `7` | 舊道岔口 | | |

選單裡可以返回上一個地點。選單關閉時，單按 `G` 去林間看雙月，單按 `B` 切換血月。

![岩洞大廳裡，藍色晶簇在淺水中映出倒影](screenshots/cavern.jpg)

</details>

## 在同一個岔口等一場雪

按 `F` 後按 `7` 到舊道岔口。按 `T` 開啟偵錯選單，選擇「天氣 → 雪天」，先看雪片落在松枝上，再看雪慢慢填平石板間的縫隙。把風向從東調到西，樹枝和飄雪會一起轉向。

| 晴天 | 積雪後 |
| --- | --- |
| ![林中石板路旁的木刻路標](screenshots/crossroads.jpg) | ![同一視角，松枝、柵欄和舊道覆上積雪](screenshots/snowfall.jpg) |

林中的一天預設為 **8 分鐘**。開啟音效，聽黃昏的鳥鳴漸漸讓位給蟲聲。也可以暫停時鐘，讓一場雨慢慢在路上積出水窪。

<details>
<summary><strong>移動、天氣與介面操作</strong></summary>

| 操作 | 控制 |
| --- | --- |
| 行走與跳躍 | `W/S` 前進後退，`A/D` 或 `Q/E` 左右平移，`←/→` 轉向，空白鍵跳躍。按住 `Shift` 在第三人稱下慢走，在第一人稱下加速 |
| 游泳 | 低頭向前游或按住 `X` 下潛，鬆開移動鍵保持深度，按住空白鍵上浮 |
| 視角 | 滾輪縮放或按 `C` 切換視角。全圖下左鍵旋轉，右鍵平移，滾輪縮放，`[` 和 `]` 查看地下細節 |
| 訓練 | [從木樁前開始](https://illegalcreed.github.io/azeroth-scale-demo/?training&lang=zh-TW)。左鍵或 `Tab` 選取木樁，走近並面向它，右鍵點選木樁或按 `1` 開始普攻。戰士的初始技能在 `1` 至 `6` 鍵。按 `K` 查看角色屬性 |
| 晝夜 | 按 `T` 或點選小地圖上的時鐘進入「偵錯選單 → 時間」。可暫停、拖曳時鐘、調整流速，或直達日出、正午、日落和雙月 |
| 天氣 | 預設隨機變化，以小雨為主，偶爾飄雪。在「偵錯選單 → 天氣」中可以手動選擇天氣或調整強度。點選「隨機天氣」恢復自然變化，點選「隨晝夜變化」重播固定的天氣循環 |
| 風和鏡頭 | 用羅盤指定風吹向的方位。在「設定」中開關水珠、霜花和出入水鏡頭效果，全景保持清晰 |
| 音效 | `M` 切換音效，預設關閉。在「設定 → 音效」中分別調節音樂和環境音 |
| 介面 | 點選小地圖或按 `V` 切換全圖，`H` 隱藏或顯示介面，`P` 查看影格率、解析度、座標和區塊載入情況 |
| 觸控 | 左下搖桿移動，拖曳右側環顧，點選「跳躍」起跳，游泳時長按「上浮」。全景用雙指縮放和平移 |

</details>

## 這片森林如何運作

遊戲使用 TypeScript、Three.js 和 GLSL。地表分成 **400 個 25 公尺見方的區塊**。遠處的地形和樹木保留輪廓，靠近後由背景執行緒補上樹皮、林下植物和路面細節。切到全景時，能看到剛走過的同一條路。

在一台開發機上以 2087 × 1174 像素對比了 26 個場景，每項預熱後採集 60 個影格。全景平均影格率從 40.2 提升到 69.2 FPS，湖岸暴雨從 47.6 提升到 68.6 FPS。穀倉和風雪偶爾仍有慢影格。實際表現取決於設備、解析度和瀏覽器。
