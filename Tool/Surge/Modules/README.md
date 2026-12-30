# MySurge 模块（由 MyLoon 插件转换）

生成日期：2026-12-30。来源：MyLoon `[Plugin]` 中启用的 43 个 Loon 插件（42 个仓库镜像 + JD 自动价保上游），均通过 Script-Hub 转换（`type=loon-plugin&target=surge-module&del=true&jqEnabled=true`）。

主配置 `Tool/Surge/MySurge` 无需改动；模块内 `[MITM]` 使用 `%APPEND%` 合并域名，规则/重写/脚本只在该模块启用时生效。

## 使用

1. Surge：模块 → 安装新模块 → 粘贴下表的 raw 链接（或直接打开对应 Script-Hub 转换链接）。
2. 按模块要求开启 HTTPS 解密并信任证书；需要 `[MITM]` 的模块未解密不会生效。
3. `#!arguments` 的参数可在模块设置中修改；注意部分插件（如 `jd-auto-price-protection`）的上游脚本只按对象解析 `$argument`，字符串参数修改不会生效，详见下文。

## 模块清单

| # | 模块 | raw 链接 | Rule | Script | Body Rewrite | Map Local | URL Rewrite | Header Rewrite | MITM |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | 京东自动价保 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/jd-auto-price-protection.sgmodule | 0 | 2 | 0 | 0 | 0 | 0 | 1 |
| 2 | HTTPDNS拦截器 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/httpdns-blocker.sgmodule | 162 | 0 | 0 | 6 | 0 | 0 | 4 |
| 3 | 广告平台拦截器 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/ad-platform-blocker.sgmodule | 346 | 0 | 0 | 4 | 0 | 0 | 3 |
| 4 | 京东比价 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/jd-price-compare.sgmodule | 0 | 2 | 0 | 0 | 0 | 0 | 2 |
| 5 | 航旅纵横去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/umetrip-remove-ads.sgmodule | 1 | 1 | 0 | 0 | 0 | 0 | 2 |
| 6 | 得间小说去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/dejian-novel-remove-ads.sgmodule | 2 | 0 | 4 | 4 | 0 | 0 | 1 |
| 7 | 拼多多去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/pinduoduo-remove-ads.sgmodule | 17 | 1 | 18 | 20 | 0 | 0 | 2 |
| 8 | 京东去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/jd-remove-ads.sgmodule | 1 | 1 | 3 | 1 | 0 | 0 | 1 |
| 9 | 淘宝去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/taobao-remove-ads.sgmodule | 6 | 2 | 0 | 11 | 0 | 0 | 4 |
| 10 | 小红书去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/xiaohongshu-remove-ads.sgmodule | 1 | 12 | 5 | 5 | 0 | 0 | 5 |
| 11 | 哔哩哔哩去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/bilibili-remove-ads.sgmodule | 5 | 4 | 11 | 8 | 0 | 1 | 5 |
| 12 | 芒果TV去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/mangotv-remove-ads.sgmodule | 13 | 0 | 23 | 7 | 0 | 0 | 8 |
| 13 | 爱奇艺去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/iqiyi-remove-ads.sgmodule | 6 | 0 | 21 | 5 | 0 | 0 | 2 |
| 14 | 优酷视频去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/youku-remove-ads.sgmodule | 24 | 0 | 5 | 0 | 0 | 0 | 2 |
| 15 | 腾讯视频去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/tencent-video-remove-ads.sgmodule | 16 | 1 | 0 | 1 | 0 | 0 | 1 |
| 16 | 高德地图去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/amap-remove-ads.sgmodule | 0 | 0 | 56 | 7 | 0 | 0 | 6 |
| 17 | 微博去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/weibo-remove-ads.sgmodule | 3 | 20 | 0 | 18 | 0 | 0 | 3 |
| 18 | 百度网页去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/baidu-web-remove-ads.sgmodule | 0 | 1 | 0 | 0 | 0 | 0 | 2 |
| 19 | 12306去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/rm12306-remove-ads.sgmodule | 1 | 1 | 2 | 0 | 0 | 0 | 2 |
| 20 | 菜鸟去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/cainiao-remove-ads.sgmodule | 0 | 0 | 4 | 4 | 0 | 0 | 5 |
| 21 | 滴滴去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/didi-remove-ads.sgmodule | 3 | 0 | 24 | 9 | 0 | 0 | 10 |
| 22 | QQ音乐去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/qqmusic-remove-ads.sgmodule | 11 | 0 | 0 | 0 | 0 | 0 | 0 |
| 23 | 网易云音乐去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/netease-music-remove-ads.sgmodule | 6 | 6 | 0 | 7 | 0 | 0 | 1 |
| 24 | 知乎去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/zhihu-remove-ads.sgmodule | 0 | 0 | 19 | 15 | 0 | 0 | 5 |
| 25 | 番茄小说去广告（含本地增补） | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/fanqie-novel-remove-ads.sgmodule | 36 | 0 | 0 | 0 | 0 | 0 | 0 |
| 26 | 喜马拉雅去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/ximalaya-remove-ads.sgmodule | 5 | 0 | 9 | 15 | 0 | 0 | 8 |
| 27 | 哔哩哔哩漫画去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/bilibili-comic-remove-ads.sgmodule | 0 | 2 | 0 | 11 | 0 | 0 | 1 |
| 28 | 爱企查去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/aiqicha-remove-ads.sgmodule | 0 | 0 | 0 | 11 | 0 | 0 | 1 |
| 29 | 百度贴吧去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/tieba-remove-ads.sgmodule | 2 | 1 | 77 | 6 | 0 | 0 | 2 |
| 30 | 全民K歌去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/quanminkge-remove-ads.sgmodule | 34 | 0 | 0 | 5 | 0 | 0 | 4 |
| 31 | Spotify去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/spotify-remove-ads.sgmodule | 1 | 1 | 0 | 1 | 1 | 0 | 2 |
| 32 | 阿里云盘去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/aliyundrive-remove-ads.sgmodule | 1 | 2 | 0 | 2 | 0 | 0 | 3 |
| 33 | 百度网盘去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/baidunetdisk-remove-ads.sgmodule | 0 | 0 | 1 | 7 | 0 | 0 | 1 |
| 34 | 什么值得买去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/smzdm-remove-ads.sgmodule | 1 | 0 | 28 | 7 | 0 | 0 | 10 |
| 35 | YouTube去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/youtube-remove-ads.sgmodule | 0 | 3 | 0 | 0 | 0 | 0 | 2 |
| 36 | 微信公众号去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/wechat-official-accounts-remove-ads.sgmodule | 1 | 0 | 0 | 2 | 0 | 0 | 1 |
| 37 | 微信小程序去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/wechat-miniprogram-remove-ads.sgmodule | 6 | 12 | 11 | 112 | 0 | 0 | 93 |
| 38 | 微信外部链接解锁 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/wechat-external-link-unlock.sgmodule | 0 | 1 | 0 | 0 | 0 | 0 | 2 |
| 39 | 节点检测工具 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/node-detection-tool.sgmodule | 0 | 3 | 0 | 0 | 0 | 0 | 0 |
| 40 | 自动加入TestFlight | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/auto-join-testflight.sgmodule | 0 | 3 | 0 | 0 | 0 | 0 | 0 |
| 41 | Sub-Store | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/sub-store.sgmodule | 0 | 3 | 0 | 0 | 0 | 0 | 1 |
| 42 | Script-Hub | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/script-hub.sgmodule | 0 | 4 | 0 | 0 | 0 | 0 | 2 |
| 43 | BoxJs | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Surge/Modules/boxjs.sgmodule | 0 | 1 | 0 | 0 | 0 | 0 | 4 |

合计：Rule 711 条，Script 90 条，Body Rewrite 321 条，Map Local 311 条，URL Rewrite 1 条，Header Rewrite 1 条，MITM 214 主机。

## 说明与限制

- 转换源：`MyLoon.plugins.txt` 中除 JD 外的 42 条指向本仓库 `Tool/Loon/Plugins/` 镜像；JD 自动价保使用上游插件地址。
- 转换结果保留了 Surge 官方支持的 `[Rule]`、`[Body Rewrite]`、`[Map Local]`、`[URL Rewrite]`、`[Header Rewrite]`、`[Script]`、`[MITM]` 写法；`#!loon_version`、`#!system` 等 Loon 元数据作为注释保留，Surge 会忽略未识别元数据。
- `jd-auto-price-protection`：Loon 的 `generic` 手动脚本「查看最近3次价保记录」未输出；模块参数 `jdCookie`/`useCoupon`/`showRunStatus` 因上游脚本 `readArguments` 只处理对象型 `$argument` 而不会生效，使用默认值（Cookie 仍可通过首次打开京东自动捕获）。
- `node-detection-tool` 的 3 个 generic 脚本按 Surge 的 `type=generic` 输出（Surge 支持 generic 脚本）；`auto-join-testflight` 等保留了 `#!arguments`，默认关闭的开关需在模块参数中调整。
- 本机未安装 Surge App；43 个模块中 42 个在临时副本补上 `FINAL,DIRECT` 后通过 Surge 官方在线校验；`sub-store.sgmodule` 因在线校验服务返回 Cloudflare 人机验证未能取得结果；未做模块实机安装验证。主配置 `MySurge` 官方在线校验通过。
