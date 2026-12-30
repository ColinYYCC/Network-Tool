# MyStash 覆写（由 MyLoon 插件转换）

生成日期：2026-12-30。来源：MyLoon `[Plugin]` 中启用的 43 个 Loon 插件（42 个仓库镜像 + JD 自动价保上游），均通过 Script-Hub 转换（`type=loon-plugin&target=stash-stoverride&del=true&jqEnabled=true`）。

主配置 `Tool/Stash/MyStash` 无需改动；每个 `.stoverride` 独立安装、独立开关。

## 使用

1. Stash：覆写 → 安装覆写 → 粘贴下表的 raw 链接（或打开 `stash://install-override?url=...`）。
2. 按模块要求开启 HTTPS 解密；需要 `http.mitm` 的覆写未解密不会生效。
3. 建议先在 Stash 中启用需要的覆写，并确认与主配置的规则/脚本顺序无冲突。

## 覆写清单

| # | 覆写 | raw 链接 | Rules | HTTP Script | URL Rewrite | Body Rewrite | Cron | Tiles | MITM |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | 京东自动价保 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/jd-auto-price-protection.stoverride | 0 | 1 | 0 | 0 | 1 | 0 | 1 |
| 2 | HTTPDNS拦截器 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/httpdns-blocker.stoverride | 146 | 0 | 22 | 0 | 0 | 0 | 4 |
| 3 | 广告平台拦截器 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/ad-platform-blocker.stoverride | 346 | 0 | 4 | 0 | 0 | 0 | 3 |
| 4 | 京东比价 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/jd-price-compare.stoverride | 0 | 2 | 0 | 0 | 0 | 0 | 2 |
| 5 | 航旅纵横去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/umetrip-remove-ads.stoverride | 0 | 1 | 1 | 0 | 0 | 0 | 2 |
| 6 | 得间小说去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/dejian-novel-remove-ads.stoverride | 2 | 0 | 4 | 4 | 0 | 0 | 1 |
| 7 | 拼多多去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/pinduoduo-remove-ads.stoverride | 17 | 1 | 20 | 18 | 0 | 0 | 2 |
| 8 | 京东去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/jd-remove-ads.stoverride | 0 | 1 | 2 | 3 | 0 | 0 | 1 |
| 9 | 淘宝去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/taobao-remove-ads.stoverride | 6 | 2 | 11 | 0 | 0 | 0 | 4 |
| 10 | 小红书去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/xiaohongshu-remove-ads.stoverride | 1 | 12 | 5 | 5 | 0 | 0 | 5 |
| 11 | 哔哩哔哩去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/bilibili-remove-ads.stoverride | 5 | 5 | 2 | 11 | 0 | 0 | 5 |
| 12 | 芒果TV去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/mangotv-remove-ads.stoverride | 13 | 0 | 7 | 23 | 0 | 0 | 8 |
| 13 | 爱奇艺去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/iqiyi-remove-ads.stoverride | 6 | 0 | 5 | 21 | 0 | 0 | 2 |
| 14 | 优酷视频去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/youku-remove-ads.stoverride | 24 | 0 | 0 | 5 | 0 | 0 | 2 |
| 15 | 腾讯视频去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/tencent-video-remove-ads.stoverride | 13 | 1 | 4 | 0 | 0 | 0 | 1 |
| 16 | 高德地图去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/amap-remove-ads.stoverride | 0 | 0 | 7 | 57 | 0 | 0 | 6 |
| 17 | 微博去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/weibo-remove-ads.stoverride | 3 | 20 | 18 | 0 | 0 | 0 | 3 |
| 18 | 百度网页去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/baidu-web-remove-ads.stoverride | 0 | 1 | 0 | 0 | 0 | 0 | 2 |
| 19 | 12306去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/rm12306-remove-ads.stoverride | 1 | 1 | 0 | 2 | 0 | 0 | 2 |
| 20 | 菜鸟去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/cainiao-remove-ads.stoverride | 0 | 0 | 4 | 4 | 0 | 0 | 5 |
| 21 | 滴滴去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/didi-remove-ads.stoverride | 3 | 0 | 9 | 24 | 0 | 0 | 10 |
| 22 | QQ音乐去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/qqmusic-remove-ads.stoverride | 11 | 0 | 0 | 0 | 0 | 0 | 0 |
| 23 | 网易云音乐去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/netease-music-remove-ads.stoverride | 6 | 6 | 7 | 0 | 0 | 0 | 1 |
| 24 | 知乎去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/zhihu-remove-ads.stoverride | 0 | 0 | 15 | 19 | 0 | 0 | 5 |
| 25 | 番茄小说去广告（含本地增补） | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/fanqie-novel-remove-ads.stoverride | 36 | 0 | 0 | 0 | 0 | 0 | 0 |
| 26 | 喜马拉雅去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/ximalaya-remove-ads.stoverride | 5 | 1 | 14 | 9 | 0 | 0 | 8 |
| 27 | 哔哩哔哩漫画去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/bilibili-comic-remove-ads.stoverride | 0 | 2 | 10 | 0 | 0 | 0 | 1 |
| 28 | 爱企查去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/aiqicha-remove-ads.stoverride | 0 | 0 | 11 | 0 | 0 | 0 | 1 |
| 29 | 百度贴吧去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/tieba-remove-ads.stoverride | 2 | 2 | 5 | 77 | 0 | 0 | 2 |
| 30 | 全民K歌去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/quanminkge-remove-ads.stoverride | 33 | 0 | 6 | 0 | 0 | 0 | 4 |
| 31 | Spotify去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/spotify-remove-ads.stoverride | 1 | 1 | 2 | 0 | 0 | 0 | 2 |
| 32 | 阿里云盘去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/aliyundrive-remove-ads.stoverride | 1 | 2 | 2 | 0 | 0 | 0 | 3 |
| 33 | 百度网盘去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/baidunetdisk-remove-ads.stoverride | 0 | 0 | 7 | 1 | 0 | 0 | 1 |
| 34 | 什么值得买去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/smzdm-remove-ads.stoverride | 1 | 0 | 7 | 28 | 0 | 0 | 10 |
| 35 | YouTube去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/youtube-remove-ads.stoverride | 0 | 3 | 0 | 0 | 0 | 0 | 2 |
| 36 | 微信公众号去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/wechat-official-accounts-remove-ads.stoverride | 1 | 0 | 2 | 0 | 0 | 0 | 1 |
| 37 | 微信小程序去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/wechat-miniprogram-remove-ads.stoverride | 6 | 12 | 112 | 11 | 0 | 0 | 93 |
| 38 | 微信外部链接解锁 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/wechat-external-link-unlock.stoverride | 0 | 1 | 0 | 0 | 0 | 0 | 2 |
| 39 | 节点检测工具 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/node-detection-tool.stoverride | 0 | 0 | 0 | 0 | 0 | 3 | 0 |
| 40 | 自动加入TestFlight | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/auto-join-testflight.stoverride | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 41 | Sub-Store | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/sub-store.stoverride | 0 | 2 | 0 | 0 | 1 | 0 | 1 |
| 42 | Script-Hub | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/script-hub.stoverride | 0 | 4 | 0 | 0 | 0 | 0 | 2 |
| 43 | BoxJs | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/Stash/Overrides/boxjs.stoverride | 0 | 1 | 0 | 0 | 0 | 0 | 4 |

合计：Rules 689 条，HTTP Script 85 条，URL Rewrite 325 条，Body Rewrite 322 条，Cron 2 条，Tiles 3 个，MITM 214 主机（Script Providers 47 个）。

## 说明与限制

- 转换源：`MyLoon.plugins.txt` 中除 JD 外的 42 条指向本仓库 `Tool/Loon/Plugins/` 镜像；JD 自动价保使用上游插件地址。
- 仓库副本已移除 Loon 专用顶层元数据 `loon_version`、`system`、`system_version`；以 `*` 开头的 cron 值（如 JD 的 `*/30 * * * *`）已加单引号，避免 YAML 把它当作别名。
- `auto-join-testflight` 的脚本在 Loon 中默认关闭（`enable` 为 false），转换结果中脚本条目保持注释；`bilibili-remove-ads` 中默认关闭的空降助手脚本同样保持注释，需自行启用并补齐 `script-providers`。
- `jd-auto-price-protection`：Loon 的 `generic` 手动脚本「查看最近3次价保记录」未输出；`argument` 为字符串 `["",true,true]`，上游脚本按对象读取 `$argument`，参数不会按预期生效，使用默认值。
- `node-detection-tool` 的 Loon generic 脚本转换成了 Stash `tiles` + `script-providers`。
- 本机未安装 Stash App；已对全部覆写做 PyYAML 解析和引用检查，未做实机加载验证。
