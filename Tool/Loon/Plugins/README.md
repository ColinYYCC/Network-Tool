# MyLoon Loon 插件镜像（43 个）

生成日期：2026-12-27。来源：`Tool/Loon/MyLoon` 的 `[Plugin]` 段启用的 43 个插件，
文件取自 Mac Loon 缓存 `/Library/Application Support/com.loon.Loon/remotePlugin/<md5(插件URL)>.lpx`
（缓存时间 2026-12-26 23:30）；除下方「本地增补」列出的文件外，与 Loon 缓存逐字节一致（sha256 见下表）。

> 上游 `kelee.one` 2026-12-27 对脚本请求返回 HTTP 403（Cloudflare 人机验证；curl 直连与经 Loon 代理均 403），
> 本次无法与上游重新比对，目录内是基于 Loon 运行期缓存的版本。

同一批插件转换出的 Shadowrocket 模块见 [`../../ShadowRocket/Modules/`](../../ShadowRocket/Modules/)。

## 本地增补

在缓存版本之上追加的规则（非上游原样，上游同名文件不含这些行）：

| # | 插件 | 文件 | 增补内容 | 依据 |
|---|---|---|---|---|
| 25 | 番茄小说去广告 | `DragonRead_remove_ads.lpx` | 增补 2 条红果短剧广告规则（广告视频 CDN reading-ad.qznovelvod.com + 广告播放信息 vas-lf-x.snssdk.com） | 2026-12-27 iOS 抓包/日志（`vas-lf-x` 返回 `video_info` 广告视频、`*-reading-ad.qznovelvod.com` 广告 CDN） |

对应 Shadowrocket 模块 `Tool/ShadowRocket/Modules/fanqie-novel-remove-ads.module` 已同步追加同样规则。

## 用法

1. **整段替换**：把 `MyLoon` 的 `[Plugin]` 段整体换成 [`MyLoon.plugins.txt`](MyLoon.plugins.txt) 的内容——43 条 URL 改为本仓库 raw 地址，`policy=` 等参数与顺序原样保留。
2. **单条添加**：`loon-cli plugin add <raw 链接>`（会改 active profile，先备份）。
3. 不改配置时原地址继续可用；本目录是一份不依赖 kelee.one 的固定副本，便于上游失效或删改时回滚。

## 未镜像的部分

插件正文里的 `script("…")` / `jq_file("…")` / `script-path=` 仍指向原地址，共 54 个 URL：
- `kelee.one/Resource/...` 的 JS/jq：48 个在 Loon 脚本/jq 缓存中有副本，2 个无缓存（未改写，仍指向 kelee.one）：
  - `JavaScript/12306/12306_remove_splashscreen_ads.js`（12306去广告）
  - `JavaScript/Weixin/Weixin_Official_Accounts_remove_ads.js`（微信公众号去广告）
- Sub-Store、Script-Hub 引用 github.com / raw.githubusercontent.com。

## 插件清单

| # | 插件 | 文件（raw） | 字节 | sha256 | 原地址 |
|---|---|---|---|---|---|
| 1 | HTTPDNS拦截器 | [Block_HTTPDNS.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Block_HTTPDNS.lpx) | 14688 | `19eae93d2bed` | kelee.one/Tool/Loon/Lpx/Block_HTTPDNS.lpx |
| 2 | 广告平台拦截器 | [BlockAdvertisers.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/BlockAdvertisers.lpx) | 17921 | `b8169901d94d` | kelee.one/Tool/Loon/Lpx/BlockAdvertisers.lpx |
| 3 | 推栏去广告 | [Daily_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Daily_remove_ads.lpx) | 597 | `104094087726` | kelee.one/Tool/Loon/Lpx/Daily_remove_ads.lpx |
| 4 | 京东比价 | [JD_Price.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/JD_Price.lpx) | 1077 | `8f37377f4c14` | kelee.one/Tool/Loon/Lpx/JD_Price.lpx |
| 5 | 航旅纵横去广告 | [Umetrip_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Umetrip_remove_ads.lpx) | 737 | `7b070aef1a32` | kelee.one/Tool/Loon/Lpx/Umetrip_remove_ads.lpx |
| 6 | 得间小说去广告 | [iReaderDejian_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/iReaderDejian_remove_ads.lpx) | 1481 | `5b9aa10f4ad1` | kelee.one/Tool/Loon/Lpx/iReaderDejian_remove_ads.lpx |
| 7 | 拼多多去广告 | [PinDuoDuo_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/PinDuoDuo_remove_ads.lpx) | 6191 | `57dff0e88fcb` | kelee.one/Tool/Loon/Lpx/PinDuoDuo_remove_ads.lpx |
| 8 | 京东去广告 | [JD_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/JD_remove_ads.lpx) | 1391 | `809a723f7a2f` | kelee.one/Tool/Loon/Lpx/JD_remove_ads.lpx |
| 9 | 淘宝去广告 | [Taobao_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Taobao_remove_ads.lpx) | 2805 | `6e4f4ff90676` | kelee.one/Tool/Loon/Lpx/Taobao_remove_ads.lpx |
| 10 | 小红书去广告 | [RedPaper_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/RedPaper_remove_ads.lpx) | 5039 | `34633fa9913d` | kelee.one/Tool/Loon/Lpx/RedPaper_remove_ads.lpx |
| 11 | 哔哩哔哩去广告 | [Bilibili_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Bilibili_remove_ads.lpx) | 8503 | `5f2ed9fd5c19` | kelee.one/Tool/Loon/Lpx/Bilibili_remove_ads.lpx |
| 12 | 芒果TV去广告 | [MangoTV_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/MangoTV_remove_ads.lpx) | 5101 | `0a668b7f09b9` | kelee.one/Tool/Loon/Lpx/MangoTV_remove_ads.lpx |
| 13 | 爱奇艺去广告 | [iQiYi_Video_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/iQiYi_Video_remove_ads.lpx) | 6806 | `564970c56359` | kelee.one/Tool/Loon/Lpx/iQiYi_Video_remove_ads.lpx |
| 14 | 优酷视频去广告 | [YouKu_Video_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/YouKu_Video_remove_ads.lpx) | 1943 | `f406fc28b4fe` | kelee.one/Tool/Loon/Lpx/YouKu_Video_remove_ads.lpx |
| 15 | 腾讯视频去广告 | [Tencent_Video_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Tencent_Video_remove_ads.lpx) | 1751 | `f3fe4f3012d7` | kelee.one/Tool/Loon/Lpx/Tencent_Video_remove_ads.lpx |
| 16 | 高德地图去广告 | [Amap_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Amap_remove_ads.lpx) | 8375 | `994ad131b6d3` | kelee.one/Tool/Loon/Lpx/Amap_remove_ads.lpx |
| 17 | 微博去广告 | [Weibo_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Weibo_remove_ads.lpx) | 7933 | `8c1bb3cf74c1` | kelee.one/Tool/Loon/Lpx/Weibo_remove_ads.lpx |
| 18 | 百度网页去广告 | [BaiduSearchWebpage_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/BaiduSearchWebpage_remove_ads.lpx) | 670 | `de15529e97e5` | kelee.one/Tool/Loon/Lpx/BaiduSearchWebpage_remove_ads.lpx |
| 19 | 12306去广告 | [12306_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/12306_remove_ads.lpx) | 1203 | `601049ba4b3a` | kelee.one/Tool/Loon/Lpx/12306_remove_ads.lpx |
| 20 | 菜鸟去广告 | [Cainiao_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Cainiao_remove_ads.lpx) | 1967 | `48153c11b1cc` | kelee.one/Tool/Loon/Lpx/Cainiao_remove_ads.lpx |
| 21 | 滴滴去广告 | [DiDi_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/DiDi_remove_ads.lpx) | 7993 | `2f7e39916f61` | kelee.one/Tool/Loon/Lpx/DiDi_remove_ads.lpx |
| 22 | QQ音乐去广告 | [QQMusic_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/QQMusic_remove_ads.lpx) | 830 | `588b8039afa3` | kelee.one/Tool/Loon/Lpx/QQMusic_remove_ads.lpx |
| 23 | 网易云音乐去广告 | [NeteaseCloudMusic_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/NeteaseCloudMusic_remove_ads.lpx) | 5478 | `37cc24f6ccc3` | kelee.one/Tool/Loon/Lpx/NeteaseCloudMusic_remove_ads.lpx |
| 24 | 知乎去广告 | [Zhihu_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Zhihu_remove_ads.lpx) | 6586 | `030f88a78fbb` | kelee.one/Tool/Loon/Lpx/Zhihu_remove_ads.lpx |
| 25 | 番茄小说去广告（含本地增补） | [DragonRead_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/DragonRead_remove_ads.lpx) | 2179 | `af2ea460a15e` | kelee.one/Tool/Loon/Lpx/DragonRead_remove_ads.lpx |
| 26 | 喜马拉雅去广告 | [Himalaya_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Himalaya_remove_ads.lpx) | 5129 | `a626005f0e88` | kelee.one/Tool/Loon/Lpx/Himalaya_remove_ads.lpx |
| 27 | 哔哩哔哩漫画去广告 | [BiliComic_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/BiliComic_remove_ads.lpx) | 2977 | `df932d54c155` | kelee.one/Tool/Loon/Lpx/BiliComic_remove_ads.lpx |
| 28 | 爱企查去广告 | [Aiinquiry_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Aiinquiry_remove_ads.lpx) | 2033 | `01a25a90daf7` | kelee.one/Tool/Loon/Lpx/Aiinquiry_remove_ads.lpx |
| 29 | 百度贴吧去广告 | [Tieba_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Tieba_remove_ads.lpx) | 5459 | `2e8c19739e00` | kelee.one/Tool/Loon/Lpx/Tieba_remove_ads.lpx |
| 30 | 全民K歌去广告 | [QQKSong_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/QQKSong_remove_ads.lpx) | 2518 | `1e8037db59e9` | kelee.one/Tool/Loon/Lpx/QQKSong_remove_ads.lpx |
| 31 | Spotify去广告 | [Spotify_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Spotify_remove_ads.lpx) | 1620 | `928e52e7ee92` | kelee.one/Tool/Loon/Lpx/Spotify_remove_ads.lpx |
| 32 | 阿里云盘去广告 | [AliYunDrive_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/AliYunDrive_remove_ads.lpx) | 1285 | `3c7bad28b02b` | kelee.one/Tool/Loon/Lpx/AliYunDrive_remove_ads.lpx |
| 33 | 百度网盘去广告 | [BaiduNetDisk_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/BaiduNetDisk_remove_ads.lpx) | 1607 | `59f7d75936b2` | kelee.one/Tool/Loon/Lpx/BaiduNetDisk_remove_ads.lpx |
| 34 | 什么值得买去广告 | [smzdm_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/smzdm_remove_ads.lpx) | 5349 | `b95cb1fd9c0f` | kelee.one/Tool/Loon/Lpx/smzdm_remove_ads.lpx |
| 35 | YouTube去广告 | [YouTube_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/YouTube_remove_ads.lpx) | 2625 | `0e5da80d8d79` | kelee.one/Tool/Loon/Lpx/YouTube_remove_ads.lpx |
| 36 | 微信公众号去广告 | [Weixin_Official_Accounts_remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Weixin_Official_Accounts_remove_ads.lpx) | 1156 | `8ceff46766dd` | kelee.one/Tool/Loon/Lpx/Weixin_Official_Accounts_remove_ads.lpx |
| 37 | 微信小程序去广告 | [WexinMiniPrograms_Remove_ads.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/WexinMiniPrograms_Remove_ads.lpx) | 24165 | `63f48a7eb105` | kelee.one/Tool/Loon/Lpx/WexinMiniPrograms_Remove_ads.lpx |
| 38 | 微信外部链接解锁 | [Weixin_external_links_unlock.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Weixin_external_links_unlock.lpx) | 1023 | `044f15378074` | kelee.one/Tool/Loon/Lpx/Weixin_external_links_unlock.lpx |
| 39 | 节点检测工具 | [Node_detection_tool.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Node_detection_tool.lpx) | 1173 | `517f05b0bc57` | kelee.one/Tool/Loon/Lpx/Node_detection_tool.lpx |
| 40 | 自动加入TestFlight | [Auto_Join_TF.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Auto_Join_TF.lpx) | 1661 | `f7bc52d747f3` | kelee.one/Tool/Loon/Lpx/Auto_Join_TF.lpx |
| 41 | Sub-Store | [Sub-Store.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Sub-Store.lpx) | 1323 | `64c4297cde2f` | kelee.one/Tool/Loon/Lpx/Sub-Store.lpx |
| 42 | Script-Hub | [Script-Hub.lpx](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/Script-Hub.lpx) | 1709 | `ee2afe3563d4` | kelee.one/Tool/Loon/Lpx/Script-Hub.lpx |
| 43 | BoxJs | [boxjs.rewrite.loon.tf.plugin](https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Loon/Plugins/boxjs.rewrite.loon.tf.plugin) | 520 | `d5b9bcbabdc1` | raw.githubusercontent.com/chavyleung/scripts/master/box/rewrite/boxjs.rewrite.loon.tf.plugin |
