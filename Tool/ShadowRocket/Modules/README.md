# MyShadowRocket 模块（由 Loon 插件转换）

生成日期：2026-12-27（2026-12-29 增补「京东自动价保」，2026-12-30 移除「推栏去广告」）。来源：MyLoon `[Plugin]` 中启用的 Loon 插件；42 个沿用 2026-12-27 的转换结果（多数来自 Mac Loon 缓存 `.lpx`，BoxJs 为上游 `.plugin`），新增的京东自动价保来自 `gj0134/Loon-Plugins`，经 Script-Hub 转换。
Shadowrocket 不能加载 Loon 的 `.lpx`，这里把每个插件的 `[Rule]` / `[Rewrite]` / `[Script]` / `[Mitm]` 转成 Shadowrocket 「模块」——语法与配置文件相同，可远程订阅。

## 使用

1. Shadowrocket：配置 → 模块 → 右上角 `+` → 粘贴下表中某个模块的 raw 链接 → 下载。
2. 对当前使用的配置文件开启 **HTTPS 解密** 并信任证书（模块含 `[MITM]`，需解密才生效）。
3. 应用模块后点「使用配置」重新编译；规则/脚本更新后同样需要重新编译。
4. 模块中的规则优先级高于主配置 `MyShadowRocket`（Shadowrocket 手册：模块规则 > 配置文件规则）；模块之间按上下顺序匹配。

主配置 `Tool/ShadowRocket/MyShadowRocket` 无需改动，`[MITM]` 用 `%APPEND%` 合并进主配置。

## 模块清单

| # | 模块 | raw 链接 | Rule | URL Rewrite(原生) | 改写(JS 脚本) | Script(迁移/生成) | MITM |
|---|---|---|---|---|---|---|---|
| 1 | Sub-Store | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/sub-store.module | 1 | 0 | 0 | 3/0 | 1 |
| 2 | 高德地图去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/amap-remove-ads.module | 0 | 7 | 16 | 0/1 | 6 |
| 3 | 爱企查去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/aiqicha-remove-ads.module | 0 | 11 | 0 | 0/0 | 1 |
| 4 | 京东去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/jd-remove-ads.module | 1 | 1 | 1 | 1/1 | 1 |
| 5 | 节点检测工具 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/node-detection-tool.module | 0 | 0 | 0 | 0/0 | 0 |
| 6 | YouTube去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/youtube-remove-ads.module | 0 | 0 | 0 | 3/0 | 2 |
| 7 | 小红书去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/xiaohongshu-remove-ads.module | 1 | 5 | 4 | 12/1 | 5 |
| 8 | 优酷视频去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/youku-remove-ads.module | 22 | 0 | 2 | 0/1 | 2 |
| 9 | 番茄小说去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/fanqie-novel-remove-ads.module | 36 | 0 | 0 | 0/0 | 0 |
| 10 | 菜鸟去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/cainiao-remove-ads.module | 0 | 4 | 4 | 0/1 | 5 |
| 11 | QQ音乐去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/qqmusic-remove-ads.module | 11 | 0 | 0 | 0/0 | 0 |
| 12 | 哔哩哔哩漫画去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/bilibili-comic-remove-ads.module | 0 | 11 | 0 | 2/0 | 1 |
| 13 | 百度网页去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/baidu-web-remove-ads.module | 0 | 0 | 0 | 1/0 | 2 |
| 14 | BoxJs | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/boxjs.module | 1 | 0 | 0 | 1/0 | 4 |
| 15 | 微信公众号去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/wechat-official-accounts-remove-ads.module | 1 | 2 | 0 | 0/0 | 1 |
| 16 | 广告平台拦截器 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/ad-platform-blocker.module | 336 | 4 | 0 | 0/0 | 3 |
| 17 | 阿里云盘去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/aliyundrive-remove-ads.module | 1 | 2 | 0 | 2/0 | 3 |
| 18 | 百度贴吧去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/tieba-remove-ads.module | 2 | 5 | 11 | 1/1 | 2 |
| 19 | 腾讯视频去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/tencent-video-remove-ads.module | 16 | 1 | 0 | 1/0 | 1 |
| 20 | 京东比价 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/jd-price-compare.module | 0 | 0 | 0 | 2/0 | 2 |
| 21 | 微博去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/weibo-remove-ads.module | 3 | 18 | 0 | 20/0 | 3 |
| 22 | 淘宝去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/taobao-remove-ads.module | 6 | 11 | 0 | 2/0 | 4 |
| 23 | 爱奇艺去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/iqiyi-remove-ads.module | 6 | 5 | 16 | 0/1 | 2 |
| 24 | 微信小程序去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/wechat-miniprogram-remove-ads.module | 6 | 112 | 6 | 12/1 | 93 |
| 25 | 什么值得买去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/smzdm-remove-ads.module | 1 | 7 | 15 | 0/1 | 10 |
| 26 | 百度网盘去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/baidunetdisk-remove-ads.module | 0 | 7 | 1 | 0/1 | 1 |
| 27 | 喜马拉雅去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/ximalaya-remove-ads.module | 5 | 14 | 8 | 0/1 | 8 |
| 28 | Script-Hub | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/script-hub.module | 1 | 0 | 0 | 4/0 | 2 |
| 29 | 网易云音乐去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/netease-music-remove-ads.module | 6 | 5 | 2 | 6/1 | 1 |
| 30 | HTTPDNS拦截器 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/httpdns-blocker.module | 159 | 6 | 0 | 0/0 | 4 |
| 31 | 航旅纵横去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/umetrip-remove-ads.module | 1 | 0 | 0 | 1/0 | 2 |
| 32 | 知乎去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/zhihu-remove-ads.module | 0 | 15 | 15 | 0/1 | 5 |
| 33 | Spotify去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/spotify-remove-ads.module | 1 | 1 | 1 | 1/1 | 2 |
| 34 | 拼多多去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/pinduoduo-remove-ads.module | 16 | 20 | 8 | 1/1 | 2 |
| 35 | 得间小说去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/dejian-novel-remove-ads.module | 2 | 4 | 2 | 0/1 | 1 |
| 36 | 12306去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/rm12306-remove-ads.module | 1 | 0 | 1 | 1/1 | 2 |
| 37 | 哔哩哔哩去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/bilibili-remove-ads.module | 8 | 2 | 18 | 3/1 | 5 |
| 38 | 自动加入TestFlight | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/auto-join-testflight.module | 1 | 0 | 0 | 1/0 | 0 |
| 39 | 芒果TV去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/mangotv-remove-ads.module | 13 | 7 | 8 | 0/1 | 8 |
| 40 | 全民K歌去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/quanminkge-remove-ads.module | 34 | 5 | 0 | 0/0 | 4 |
| 41 | 微信外部链接解锁 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/wechat-external-link-unlock.module | 0 | 0 | 0 | 1/0 | 2 |
| 42 | 滴滴去广告 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/didi-remove-ads.module | 3 | 9 | 18 | 0/1 | 10 |
| 43 | 京东自动价保 | https://raw.githubusercontent.com/ColinYYCC/Network-Tool/main/Tool/ShadowRocket/Modules/jd-auto-price-protection.module | 0 | 0 | 0 | 2/0 | 1 |

合计：Rule 702 条（含 2026-12-27 番茄小说模块本地增补的红果短剧广告 2 条），URL Rewrite 原生 301 条，JS 改写 157 条（覆盖 459 条源重写），脚本 84 条（20 个生成脚本入口），MITM 214 主机。

说明：
- 「改写(JS 脚本)」是 Loon `[Rewrite]` 中 Shadowrocket 原生动作无法表达的部分（`response.json.jq*` / `json.delete` / `json.replace` / `body.mock` / `header.add` / `url.replace`），由本目录 `scripts/<slug>.js` 实现，脚本内按 Loon 原顺序应用同一 URL 命中的所有改写。
- 每个插件的生成脚本只有 1 个 http-request 或 http-response 入口（pattern 为各条正则的并集），避免依赖「多条脚本重复命中同一 URL」的行为。
- 番茄小说去广告（`fanqie-novel-remove-ads.module`）在转换结果基础上增补了红果短剧广告 2 条：`DOMAIN-KEYWORD,-reading-ad.qznovelvod.com,REJECT`（广告视频 CDN）、`DOMAIN,vas-lf-x.snssdk.com,REJECT`（广告播放信息），与 Loon 插件镜像 `Tool/Loon/Plugins/DragonRead_remove_ads.lpx` 同步；重新运行生成器会覆盖掉这 2 条，需重新追加。

## 与 Loon 的差异 / 未迁移项

- **未迁移脚本（6 条）**：
  - 节点检测工具: generic 脚本「NetworkEntryAndExitQueries.js」在 Shadowrocket 无对应触发类型，未迁移
  - 节点检测工具: generic 脚本「LocationDetection.js」在 Shadowrocket 无对应触发类型，未迁移
  - 节点检测工具: generic 脚本「NodeUnlockDetection.js」在 Shadowrocket 无对应触发类型，未迁移
  - 哔哩哔哩去广告: Bilibili_proto_request_kokoryh.js (空降助手): enable=${sponsorBlock} 默认为 false，未迁移
  - 自动加入TestFlight: CaptureAccountToken.js (获取账号令牌): enable=${CaptureAccountToken} 默认为 false，未迁移
  - 自动加入TestFlight: AutoJoinTF.js (cron): enable=${RunTask} 默认 false，未迁移
  - `节点检测工具` 模块只有注释、没有可执行内容（3 条脚本均为 Loon `generic` 类型，Shadowrocket 无对应触发类型）。
- **`reject(404)`** → Shadowrocket `reject`（断连；Shadowrocket 无 `reject-404` 动作，不返回 404 页面）。`reject_dict(200)` → `reject-dict`，`reject_img(200)` → `reject-img`。
- **爱奇艺 `response.json.jq("")`**：空 jq 程序，按无操作处理（jq 本身会报错）。
- **Loon `[Argument]` 参数**：Shadowrocket `argument=` 传 JSON 对象的写法未核实，JSON 参数一律未写入（见各模块「换算说明」注释）；脚本按内置默认值运行。腾讯视频 `replace-body.js` 的纯字符串参数已按 `argument=&sppreviewtype=...` 写入。
- **规则语法换算**：`IP-CIDR6` → `IP-CIDR`；`REJECT-NO-DROP` → `REJECT`；`PROXY` 策略：Sub-Store / Script-Hub / BoxJs → `漏网之鱼`（对齐 MyLoon `[Plugin]` 的 `policy=`），自动加入TestFlight → `🎲 自动选择`（对齐 MyLoon 本地规则），其余保留 `PROXY`；广告平台拦截器中 `AND(...(OR...))` 的 `tnc` 规则按等价展开为 7 条 `AND` 规则；插件内重复规则去重（714 → 700 行）。
- **脚本语法换算**：Loon `request/response if ${url} ~= /re/i then ...` → Shadowrocket `type=http-response,pattern=(?i)re`；`requires_body` → `requires-body=1`，`binary_body_mode` → `binary-body-mode=1`；`enable=${arg}` 默认 false 的脚本未迁移；`cron` 6 段（含 `?`/秒）转 5 段。
- **未在 Shadowrocket 真机验证**：本机未安装 Shadowrocket，模块语法按官方手册/社区真实模块样例转换，并做了静态校验与 Node 沙箱功能测试；`(?i)` 前缀、`argument=`、`bodyBytes` 返回等具体行为需实机确认。
- **2026-12-29 京东自动价保**：由 Script-Hub 从 `gj0134/Loon-Plugins` 的 Loon 插件转换（`type=loon-plugin&target=shadowrocket-module&del=true&jqEnabled=true`），源插件为 `https://raw.githubusercontent.com/gj0134/Loon-Plugins/main/plugins/JD-Auto-Price-Protection.plugin`。转换结果保留 2 条脚本（`http-request` 捕获 Cookie + `cron` 定时价保）和 `api.m.jd.com` 的 MITM；Loon 的 `generic` 手动查看记录脚本未输出。模块参数 `jdCookie`/`useCoupon`/`showRunStatus` 由上游脚本按对象型 `$argument` 解析，而转换后的模块以字符串传入，故修改参数不会生效，脚本使用默认值（`useCoupon=true`、`showRunStatus=true`），Cookie 仍可通过首次打开京东自动捕获。模块文件 `jd-auto-price-protection.module` 在 Script-Hub 输出基础上前置了来源注释。

## 重新生成

- 生成器：`loon-audit/audit-2026-12-27/gen/srmod/gen_sr_modules.py`（工作区），读取 `/Library/Application Support/com.loon.Loon/remotePlugin/*.lpx` 与 `/Library/Application Support/com.loon.Loon/jq/` 缓存，输出本目录。
- 校验：`validate_outputs.py`（结构/语法/对账）；`test_scripts.py`（生成脚本沙箱功能测试）；`test_jq.py`（jq 解释器与 jq 1.7.1 差分测试）。
