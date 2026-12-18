// Mihomo Party 覆写 / Clash Verge Rev 扩展脚本
// 参考 yy（@yyhhyyyyyy）&SakkuW（@SukkaW）的配置

function main (params) {
    if (!params.proxies) return params;
    overwriteBasicOptions (params);
    overwriteDns (params);
    overwriteFakeIpFilter (params);
    overwriteNameserverPolicy (params);
    overwriteTunnel (params);
    overwriteProxyGroups (params);
    overwriteRules (params);
    return params;
}

// 覆写Basic Options
function overwriteBasicOptions (params) {
    const otherOptions = {
        "mixed-port": 7897,
        "allow-lan": true,
        mode: "rule",
        "log-level": "warning",
        ipv6: true,
        "find-process-mode": "strict",
        profile: {
            "store-selected": true,
            "store-fake-ip": true,
        },
        "unified-delay": true,
        "tcp-concurrent": true,
        "global-client-fingerprint": "chrome",
        sniffer: {
            enable: true,
            sniff: {
                HTTP: {
                    ports: [80, "8080-8880"],
                    "override-destination": true,
                },
                TLS: {
                    ports: [443, 8443],
                },
                QUIC: {
                    ports: [443, 8443],
                },
            },
            "skip-domain": ["Mijia Cloud", "+.push.apple.com"]
        },
    };
    Object.keys (otherOptions).forEach ((key) => {
        params [key] = otherOptions [key];
    });
}

// 覆写DNS
function overwriteDns (params) {
    const dnsList = [
        "https://dns11.quad9.net/dns-query",
        "https://doh.pub/dns-query",
    ];

    const proxyDnsList = [
        "https://dns11.quad9.net/dns-query",
        "https://doh.pub/dns-query",
    ];

    const dnsOptions = {
        enable: true,
        "prefer-h3": true,
        ipv6: false,
        "enhanced-mode": "fake-ip",
        "fake-ip-range": "198.18.0.1/16",
        "respect-rules": true,
        nameserver: dnsList,
        "proxy-server-nameserver": proxyDnsList,
    };
    params.dns = { ...dnsOptions };
}

// 覆写DNS.Fake IP Filter
function overwriteFakeIpFilter (params) {
    const fakeIpFilter = [
        "*.lan",
        "*.direct",
        "cable.auth.com",
        "*.msftconnecttest.com",
        "*.msftncsi.com",
        "network-test.debian.org",
        "detectportal.firefox.com",
        "resolver1.opendns.com",
        "*.srv.nintendo.net",
        "*.stun.playstation.net",
        "xbox.*.microsoft.com",
        "*.xboxlive.com",
        "stun.*",
        "global.turn.twilio.com",
        "global.stun.twilio.com",
        "app.yinxiang.com",
        "injections.adguard.org",
        "local.adguard.org",
        "cable.auth.com",
        "localhost.*.qq.com",
        "localhost.*.weixin.qq.com",
        "*.logon.battlenet.com.cn",
        "*.logon.battle.net",
        "*.blzstatic.cn",
        "music.163.com",
        "*.music.163.com",
        "*.126.net",
        "musicapi.taihe.com",
        "music.taihe.com",
        "songsearch.kugou.com",
        "trackercdn.kugou.com",
        "*.kuwo.cn",
        "api-jooxtt.sanook.com",
        "api.joox.com",
        "joox.com",
        "y.qq.com",
        "*.y.qq.com",
        "streamoc.music.tc.qq.com",
        "mobileoc.music.tc.qq.com",
        "isure.stream.qqmusic.qq.com",
        "dl.stream.qqmusic.qq.com",
        "aqqmusic.tc.qq.com",
        "amobile.music.tc.qq.com",
        "*.xiami.com",
        "*.music.migu.cn",
        "music.migu.cn",
        "proxy.golang.org",
        "*.mcdn.bilivideo.cn",
        "*.cmpassport.com",
        "id6.me",
        "open.e.189.cn",
        "mdn.open.wo.cn",
        "opencloud.wostore.cn",
        "auth.wosms.cn",
        "*.jegotrip.com.cn",
        "*.icitymobile.mobi",
        "*.pingan.com.cn",
        "*.cmbchina.com",
        "*.10099.com.cn",
        "pool.ntp.org",
        "*.pool.ntp.org",
        "ntp.*.com",
        "time.*.com",
        "ntp?.*.com",
        "time?.*.com",
        "time.*.gov",
        "time.*.edu.cn",
        "*.ntp.org.cn",
        "PDC._msDCS.*.*",
        "DC._msDCS.*.*",
        "GC._msDCS.*.*"
    ];
    params.dns["fake-ip-filter"] = fakeIpFilter;
}

// 覆写DNS.Nameserver Policy
function overwriteNameserverPolicy (params) {
    // 仅保留必须使用系统 DNS 的本地域名（路由器管理页 / STUN）；
    // 原 GetSomeFries 域名 DNS 分流映射已移除。
    const nameserverPolicy = {
        "stun.l.google.com": ['system://', 'system', 'dhcp://system'],
        "stun?.l.google.com": ['system://', 'system', 'dhcp://system'],
        "unifi.local": ['system://', 'system', 'dhcp://system'],
        "amplifi.lan": ['system://', 'system', 'dhcp://system'],
        "router.synology.com": ['system://', 'system', 'dhcp://system'],
        "sila.razer.com": ['system://', 'system', 'dhcp://system'],
        "router.asus.com": ['system://', 'system', 'dhcp://system'],
        "routerlogin.net": ['system://', 'system', 'dhcp://system'],
        "orbilogin.com": ['system://', 'system', 'dhcp://system'],
        "www.LinksysSmartWiFi.com": ['system://', 'system', 'dhcp://system'],
        "LinksysSmartWiFi.com": ['system://', 'system', 'dhcp://system'],
        "myrouter.local": ['system://', 'system', 'dhcp://system'],
        "instant.arubanetworks.com": ['system://', 'system', 'dhcp://system'],
        "setmeup.arubanetworks.com": ['system://', 'system', 'dhcp://system'],
        "www.miwifi.com": ['system://', 'system', 'dhcp://system'],
        "miwifi.com": ['system://', 'system', 'dhcp://system'],
        "mediarouter.home": ['system://', 'system', 'dhcp://system'],
        "tplogin.cn": ['system://', 'system', 'dhcp://system'],
        "tplinklogin.net": ['system://', 'system', 'dhcp://system'],
        "tplinkwifi.net": ['system://', 'system', 'dhcp://system'],
        "melogin.cn": ['system://', 'system', 'dhcp://system'],
        "falogin.cn": ['system://', 'system', 'dhcp://system'],
        "tendawifi.com": ['system://', 'system', 'dhcp://system'],
        "leike.cc": ['system://', 'system', 'dhcp://system'],
        "zte.home": ['system://', 'system', 'dhcp://system'],
        "p.to": ['system://', 'system', 'dhcp://system'],
        "phicomm.me": ['system://', 'system', 'dhcp://system'],
        "hiwifi.com": ['system://', 'system', 'dhcp://system'],
        "peiluyou.com": ['system://', 'system', 'dhcp://system'],
        "_hotspot_.m2m": ['system://', 'system', 'dhcp://system'],
        "hotspot.cslwifi.com": ['system://', 'system', 'dhcp://system'],
    };
    params.dns["nameserver-policy"] = nameserverPolicy;
}

// 覆写Tunnel
function overwriteTunnel (params) {
    const tunnelOptions = {
        enable: true,
        stack: "system",
        device: "tun0",
        "dns-hijack": ["any:53", "tcp://any:53"],
        "auto-route": true,
        "auto-detect-interface": true,
        "strict-route": true,
        // 根据自己环境来看要排除哪些网段
        "route-exclude-address": [],
    };
    params.tun = { ...tunnelOptions };
}

// 覆写代理组
function overwriteProxyGroups (params) {
    // 所有代理
    const allProxies = "^(?=.*(.))(?!.*((?i)群|邀请|返利|循环|官网|客服|网站|网址|获取|订阅|流量|到期|机场|下次|版本|官址|备用|过期|已用|联系|邮箱|工单|贩卖|通知|倒卖|防止|国内|地址|频道|无法|说明|使用|提示|特别|访问|支持|教程|关注|更新|作者|加入|(\b(USE|USED|TOTAL|EXPIRE|EMAIL|Panel|Channel|Author)\b|(\d{4}-\d{2}-\d{2}|\dG)))).*$";
    // 公共的正则片段
    const excludeTerms = "剩余|到期|主页|官网|游戏|关注|网站|地址|有效|网址|禁止|邮箱|发布|客服|订阅|节点|问题|联系";
    // 包含条件：各个国家或地区的关键词
    const includeTerms = {
        HK: "(香港|HK|Hong|🇭🇰)",
        TW: "(台湾|TW|Taiwan|Wan|🇹🇼|🇨🇳)",
        SG: "(新加坡|狮城|SG|Singapore|🇸🇬)",
        JP: "(日本|JP|Japan|🇯🇵)",
        KR: "(韩国|韓|KR|Korea|🇰🇷)",
        US: "(美国|US|United States|America|🇺🇸)",
        UK: "(英国|UK|United Kingdom|🇬🇧)",
        FR: "(法国|FR|France|🇫🇷)",
        DE: "(德国|DE|Germany|🇩🇪)"
    };
    // 合并所有国家关键词，供"其它"条件使用
    const allCountryTerms = Object.values(includeTerms).join("|");
    // 自动代理组正则表达式配置
    const autoProxyGroupRegexs = [
        { name: "香港节点", regex: new RegExp(`^(?=.*${includeTerms.HK})(?!.*${excludeTerms}).*$`, "i") },
        { name: "台湾节点", regex: new RegExp(`^(?=.*${includeTerms.TW})(?!.*${excludeTerms}).*$`, "i") },
        { name: "狮城节点", regex: new RegExp(`^(?=.*${includeTerms.SG})(?!.*${excludeTerms}).*$`, "i") },
        { name: "日本节点", regex: new RegExp(`^(?=.*${includeTerms.JP})(?!.*${excludeTerms}).*$`, "i") },
        { name: "韩国节点", regex: new RegExp(`^(?=.*${includeTerms.KR})(?!.*${excludeTerms}).*$`, "i") },
        { name: "美国节点", regex: new RegExp(`^(?=.*${includeTerms.US})(?!.*${excludeTerms}).*$`, "i") },
        { name: "英国节点", regex: new RegExp(`^(?=.*${includeTerms.UK})(?!.*${excludeTerms}).*$`, "i") },
        { name: "法国节点", regex: new RegExp(`^(?=.*${includeTerms.FR})(?!.*${excludeTerms}).*$`, "i") },
        { name: "德国节点", regex: new RegExp(`^(?=.*${includeTerms.DE})(?!.*${excludeTerms}).*$`, "i") },
        // { name: "其它 - 自动选择", regex: new RegExp(`^(?!.*(?:${allCountryTerms}|${excludeTerms})).*$`, "i") }

    ];
        
    const autoProxyGroups = autoProxyGroupRegexs
        .map ((item) => ({
            name: item.name,
            type: "url-test",
            url: "http://latency-test.skk.moe/endpoint",
            interval: 300,
            tolerance: 50,
            proxies: getProxiesByRegex (params, item.regex),
            hidden: true,
        }))
        .filter ((item) => item.proxies.length > 0);

    const groups = [
        {
            name: "手动切换",
            type: "select",
            url: "http://latency-test.skk.moe/endpoint",
            icon: "https://github.com/chen08209/FlClash/raw/main/assets/images/icon.png",
            proxies: [
                "🛰️ 自动选择", 
                "香港节点", 
                "美国节点", 
                "韩国节点", 
                "狮城节点", 
                "日本节点", 
                "台湾节点", 
                "🔯 故障转移", 
                "🔮 负载均衡", 
                "DIRECT"
            ],
        },
        {
            name: "🛰️ 自动选择",
            type: "url-test",
            url: "http://latency-test.skk.moe/endpoint",
            interval: 300,
            tolerance: 50,
            hidden: true,
            icon: "https://raw.githubusercontent.com/lige47/QuanX-icon-rule/main/icon/quanqiu(3).png",
            proxies: allProxies,
        },

        {
            name: "🔯 故障转移",
            type: "fallback",
            url: "http://latency-test.skk.moe/endpoint",
            interval: 300,
            lazy: true,
            hidden: true,
            icon: "https://raw.githubusercontent.com/fmz200/wool_scripts/main/icons/apps/select.png",
            proxies: allProxies,
        },
        {
            name: "🔮 负载均衡",
            type: "load-balance",
            url: "http://latency-test.skk.moe/endpoint",
            interval: 300,
            lazy: true,
            hidden: true,
            icon: "https://github.com/shindgewongxj/WHATSINStash/raw/main/icon/loadbalance.png",
            proxies: allProxies,
        },
        {
            name: "✈️ 电报信息",
            type: "select",
            proxies: ["手动切换", "香港节点", "日本节点", "韩国节点", "狮城节点", "美国节点", "英国节点", "法国节点", "德国节点", "台湾节点"],
            // "include-all": true,
            icon: "https://github.com/tugepaopao/Image-Storage/raw/master/hand-painted/36.png"
        },
        {
            name: "🤖 AIGC",
            type: "select",
            proxies: ["美国节点", "手动切换", "香港节点", "日本节点", "韩国节点", "狮城节点", "英国节点", "法国节点", "德国节点", "台湾节点"],
            // "include-all": true,
            icon: "https://raw.githubusercontent.com/Orz-3/mini/master/Color/OpenAI.png"
        },
        {
            name: "🍎 苹果服务",
            type: "select",
            proxies: ["DIRECT", "手动切换", "香港节点", "日本节点", "韩国节点", "狮城节点", "美国节点", "英国节点", "法国节点", "德国节点", "台湾节点"],
            // "include-all": true,
            icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Social_Media/Apple.png"
        },
        {
            name: "Ⓜ️ 微软服务",
            type: "select",
            proxies: ["DIRECT", "手动切换", "香港节点", "日本节点", "韩国节点", "狮城节点", "美国节点", "英国节点", "法国节点", "德国节点", "台湾节点"],
            // "include-all": true,
            icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Universal/Microsoft.png"
        },
  {
            name: "漏网之鱼",
            type: "select",
            proxies: ["🔯 故障转移", "🔮 负载均衡", "手动切换", "DIRECT", "香港节点", "日本节点", "韩国节点", "狮城节点", "美国节点", "英国节点", "法国节点", "德国节点", "台湾节点"],
            // "include-all": true,
            icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Social_Media/Snapfish.png"
        },

    ];

    autoProxyGroups.length &&
        groups [2].proxies.unshift (...autoProxyGroups.map ((item) => item.name));
    groups.push (...autoProxyGroups);
    groups.push (...manualProxyGroupsConfig);
    params ["proxy-groups"] = groups;
}

// 覆写规则
function overwriteRules (params) {
    const adNonipRules = [
        "RULE-SET,reject_non_ip,REJECT",
        "RULE-SET,reject_domainset,REJECT",
        "RULE-SET,reject_non_ip_drop,REJECT-DROP",
        "RULE-SET,reject_non_ip_no_drop,REJECT"
    ];

    const customRules = [
        // 在此添加自定义规则，优先级次于ad。例子：
        // "DOMAIN,baidu.com,DIRECT",
  // Process 程序规则
  // Zoom
        "DOMAIN-SUFFIX,Zoom.us,手动切换",
        "DOMAIN-SUFFIX,deepl.com,DIRECT",
  // AdGuard
        "DOMAIN,injections.adguard.org,DIRECT",
        "DOMAIN,local.adguard.org,DIRECT",
  
  // Client
  // Proxy
        "PROCESS-NAME,*Clash*,DIRECT",
        "PROCESS-NAME,*clash*,DIRECT",
        "PROCESS-NAME,Surge*,DIRECT",
        "PROCESS-NAME,v2ray,DIRECT",
        "PROCESS-NAME,xray,DIRECT",
        "PROCESS-NAME,naive,DIRECT",
        "PROCESS-NAME,Trojan,DIRECT",
        "PROCESS-NAME,Trojan-go,DIRECT",
        "PROCESS-NAME,ss-local,DIRECT",
        "PROCESS-NAME,ssr-local,DIRECT",
        "PROCESS-NAME,privoxy,DIRECT",
        "PROCESS-NAME,leaf,DIRECT",
        "PROCESS-NAME,UUBooster,DIRECT",

  // Downloader
        "PROCESS-NAME,BaiduNetdisk,DIRECT",
        "PROCESS-NAME,*Folx*,DIRECT",
        "PROCESS-NAME,*Thunder*,DIRECT",
        "PROCESS-NAME,*DownloadService*,DIRECT",
        "PROCESS-NAME,*Soda*,DIRECT",
        "PROCESS-NAME,*p4pclient*,DIRECT",
        "PROCESS-NAME,aria2c,DIRECT",
        "PROCESS-NAME,fdm,DIRECT",
        "PROCESS-NAME,Folx,DIRECT",
        "PROCESS-NAME,NetTransport,DIRECT",
        "PROCESS-NAME,amuled,DIRECT",
        "PROCESS-NAME,Motrix.app,DIRECT",
        "DOMAIN-SUFFIX,smtp,DIRECT",
        "DOMAIN-KEYWORD,aria2,DIRECT",

  // Xunlei
        "PROCESS-NAME,Thunder,DIRECT",
        "PROCESS-NAME,ThunderVIP,DIRECT",
        "DOMAIN-SUFFIX,xunlei.com,DIRECT",

  // tailscale
        "PROCESS-NAME,tailscaled,DIRECT",
  // Parsec
        "PROCESS-NAME,parsecd,DIRECT",
  // 向日葵远程
        "PROCESS-NAME,SunloginClient_Desktop,DIRECT",
        "PROCESS-NAME,SunloginClient_Helper,DIRECT",
  // Todesk
        "DOMAIN-KEYWORD,todesk,DIRECT",
  // 百度网盘
        "PROCESS-NAME,BaiduNetdisk_mac,DIRECT",

  // BT
        "PROCESS-NAME,BitComet,DIRECT",
        "PROCESS-NAME,DownloadService,DIRECT",
        "PROCESS-NAME,qBittorrent,DIRECT",
        "PROCESS-NAME,qbittorrent-nox,DIRECT",
        "PROCESS-NAME,Transmission,DIRECT",
        "PROCESS-NAME,transmission-daemon,DIRECT",
        "PROCESS-NAME,transmission-qt,DIRECT",
        "PROCESS-NAME,uTorrent,DIRECT",
        "PROCESS-NAME,WebTorrent,DIRECT",
        "PROCESS-NAME,WebTorrent Helper,DIRECT",
        "DOMAIN-KEYWORD,announce,DIRECT",
        "DOMAIN-KEYWORD,torrent,DIRECT",
        "DOMAIN-KEYWORD,tracker,DIRECT",

  // Web Controller 网页控制器规则
  // Surge
        "DOMAIN,yasd.royli.dev,DIRECT",
  // Clash
        "DOMAIN,clash.razord.top,DIRECT",
        "DOMAIN,yacd.haishan.me,DIRECT",
  // BoxJs
        "DOMAIN,boxjs.com,DIRECT",
        "DOMAIN,boxjs.net,DIRECT",
  // Sub-Store
        "DOMAIN-SUFFIX,vercel.app,手动切换",

      ];

    const nonipRules = [
        "RULE-SET,cdn_domainset,手动切换",
        "RULE-SET,cdn_non_ip,手动切换",
        "RULE-SET,stream_non_ip,美国节点",
        "RULE-SET,telegram,✈️ 电报信息",
        "RULE-SET,apple_cdn,DIRECT",
        "RULE-SET,download_domainset,手动切换",
        "RULE-SET,download_non_ip,手动切换",
        "RULE-SET,microsoft_cdn_non_ip,DIRECT",
        "RULE-SET,apple_cn_non_ip,DIRECT",
        "RULE-SET,apple_services,🍎 苹果服务",
        "RULE-SET,microsoft_non_ip,Ⓜ️ 微软服务",
        "RULE-SET,ai_non_ip,🤖 AIGC",
        "RULE-SET,global_non_ip,手动切换",
        "RULE-SET,domestic_non_ip,DIRECT",
        "RULE-SET,direct_non_ip,DIRECT",
        "RULE-SET,lan_non_ip,DIRECT"
    ];

    const allNonipRules = [
        ...adNonipRules,
        ...customRules,
        ...nonipRules
    ];

    const ipRules = [
        "RULE-SET,reject_ip,REJECT",
        "RULE-SET,telegram_ip,✈️ 电报信息",
        "RULE-SET,stream_ip,美国节点",
        "RULE-SET,lan_ip,DIRECT",
        "RULE-SET,domestic_ip,DIRECT",
        "RULE-SET,china_ip,DIRECT",
        "IP-CIDR,0.0.0.0/32,REJECT,no-resolve", // 自动 REJECT 保护丢包，防止应用循环请求

        "DOMAIN-SUFFIX,direct,DIRECT",
        "DOMAIN-SUFFIX,wpad,DIRECT",
        "DOMAIN-SUFFIX,localhost,DIRECT",
        "DOMAIN-SUFFIX,invalid,DIRECT",
        "DOMAIN-SUFFIX,onion,DIRECT",
        "DOMAIN-SUFFIX,test,DIRECT",
        "DOMAIN-SUFFIX,lan,DIRECT",
        "DOMAIN-SUFFIX,intranet,DIRECT",
        "DOMAIN-SUFFIX,internal,DIRECT",
        "DOMAIN-SUFFIX,private,DIRECT",
        "DOMAIN-SUFFIX,home,DIRECT",
        "DOMAIN-SUFFIX,corp,DIRECT",
        "IP-CIDR,169.254.0.0/16,DIRECT",
        "IP-CIDR,224.0.0.0/4,DIRECT",
        "IP-CIDR,240.0.0.0/4,DIRECT",
        "IP-CIDR,255.255.255.255/32,DIRECT",
        "IP-CIDR6,fc00::/7,DIRECT",
        "IP-CIDR6,fd00::/8,DIRECT",
        "IP-CIDR6,ff00::/8,DIRECT",
        "IP-CIDR6,ff01::/16,DIRECT",
        "IP-CIDR6,ff02::/16,DIRECT",
        "IP-CIDR6,ff03::/16,DIRECT",
        "IP-CIDR6,ff04::/16,DIRECT",
        "IP-CIDR6,ff05::/16,DIRECT",
        "IP-CIDR6,2001:db8::/32,DIRECT",
        "IP-CIDR6,2002::/16,DIRECT",
        
        "GEOIP,CN,DIRECT",
        "MATCH,漏网之鱼"
    ];

    const rules = [
        // 非ip类规则
        ...allNonipRules,
        // ip类规则
        ...ipRules
    ];

    const ruleProviders = {
        // 去广告
        reject_non_ip_no_drop: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/non_ip/reject-no-drop.txt",
            path: "./rule_set/sukkaw_ruleset/reject_non_ip_no_drop.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        reject_non_ip_drop: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/non_ip/reject-drop.txt",
            path: "./rule_set/sukkaw_ruleset/reject_non_ip_drop.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        reject_non_ip: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/non_ip/reject.txt",
            path: "./rule_set/sukkaw_ruleset/reject_non_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        reject_domainset: {
            type: "http",
            behavior: "domain",
            url: "https://ruleset.skk.moe/Clash/domainset/reject.txt",
            path: "./rule_set/sukkaw_ruleset/reject_domainset.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        reject_ip: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/ip/reject.txt",
            path: "./rule_set/sukkaw_ruleset/reject_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        // 静态cdn
        cdn_domainset: {
            type: "http",
            behavior: "domain",
            url: "https://ruleset.skk.moe/Clash/domainset/cdn.txt",
            path: "./rule_set/sukkaw_ruleset/cdn_domainset.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        cdn_non_ip: {
            type: "http",
            behavior: "domain",
            url: "https://ruleset.skk.moe/Clash/non_ip/cdn.txt",
            path: "./rule_set/sukkaw_ruleset/cdn_non_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        // 流媒体
        stream_non_ip: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/non_ip/stream.txt",
            path: "./rule_set/sukkaw_ruleset/stream_non_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        stream_ip: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/ip/stream.txt",
            path: "./rule_set/sukkaw_ruleset/stream_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        // AIGC
        ai_non_ip: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/non_ip/ai.txt",
            path: "./rule_set/sukkaw_ruleset/ai_non_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        // telegram
        telegram: {
            type: "http",
            behavior: "classical",
            url: "https://github.com/LucaLin233/Luca_Conf/raw/main/Surge/Rule/Telegram.list?raw=true",
            path: "./rules/Telegram.list",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        telegram_ip: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/ip/telegram.txt",
            path: "./rule_set/sukkaw_ruleset/telegram_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        // apple
        apple_cdn: {
            type: "http",
            behavior: "domain",
            url: "https://ruleset.skk.moe/Clash/domainset/apple_cdn.txt",
            path: "./rule_set/sukkaw_ruleset/apple_cdn.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        apple_services: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/non_ip/apple_services.txt",
            path: "./rule_set/sukkaw_ruleset/apple_services.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        apple_cn_non_ip: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/non_ip/apple_cn.txt",
            path: "./rule_set/sukkaw_ruleset/apple_cn_non_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        // microsoft
        microsoft_cdn_non_ip: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/non_ip/microsoft_cdn.txt",
            path: "./rule_set/sukkaw_ruleset/microsoft_cdn_non_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        microsoft_non_ip: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/non_ip/microsoft.txt",
            path: "./rule_set/sukkaw_ruleset/microsoft_non_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        // 软件更新、操作系统等大文件下载
        download_domainset: {
            type: "http",
            behavior: "domain",
            url: "https://ruleset.skk.moe/Clash/domainset/download.txt",
            path: "./rule_set/sukkaw_ruleset/download_domainset.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        download_non_ip: {
            type: "http",
            behavior: "domain",
            url: "https://ruleset.skk.moe/Clash/non_ip/download.txt",
            path: "./rule_set/sukkaw_ruleset/download_non_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        // 内网域名和局域网 IP
        lan_non_ip: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/non_ip/lan.txt",
            path: "./rule_set/sukkaw_ruleset/lan_non_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        lan_ip: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/ip/lan.txt",
            path: "./rule_set/sukkaw_ruleset/lan_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        domestic_non_ip: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/non_ip/domestic.txt",
            path: "./rule_set/sukkaw_ruleset/domestic_non_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        direct_non_ip: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/non_ip/direct.txt",
            path: "./rule_set/sukkaw_ruleset/direct_non_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        global_non_ip: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/non_ip/global.txt",
            path: "./rule_set/sukkaw_ruleset/global_non_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        domestic_ip: {
            type: "http",
            behavior: "classical",
            url: "https://ruleset.skk.moe/Clash/ip/domestic.txt",
            path: "./rule_set/sukkaw_ruleset/domestic_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        },
        china_ip: {
            type: "http",
            behavior: "ipcidr",
            url: "https://ruleset.skk.moe/Clash/ip/china_ip.txt",
            path: "./rule_set/sukkaw_ruleset/china_ip.txt",
            interval: 43200,
            format: "text",
            proxy: "手动切换"
        }
    };
    
    params ["rule-providers"] = ruleProviders;
    params ["rules"] = rules;
}

function getProxiesByRegex (params, regex) {
    const matchedProxies = params.proxies.filter ((e) => regex.test (e.name)).map ((e) => e.name);
    return matchedProxies.length > 0 ? matchedProxies : ["COMPATIBLE"];
}

function getManualProxiesByRegex (params, regex) {
    const matchedProxies = params.proxies.filter ((e) => regex.test (e.name)).map ((e) => e.name);
    return matchedProxies.length > 0 ? matchedProxies : ["COMPATIBLE"];
}

/**
 * MyMihomo.js
 * 由 YAML 配置转换而来
 * 适用版本：Mihomo (Clash Meta) 核心
 */

const config = {
  // 核心配置
  mode: "rule",
  "mixed-port": 7897,
  "allow-lan": true,
  ipv6: true,
  "unified-delay": true,
  "tcp-concurrent": true,
  "log-level": "warning",
  "bind-address": "*",
  "find-process-mode": "always",
  "global-client-fingerprint": "chrome",
  "keep-alive-interval": 15,
  "keep-alive-idle": 600,

  // 实验性功能
  experimental: {
    "quic-go-disable-gso": true
  },

  // 认证配置
  authentication: ["mihomo:colinyycc"],
  "skip-auth-prefixes": [
    "192.168.1.0/24",
    "192.168.31.0/24",
    "192.168.100.0/24",
    "127.0.0.1/8"
  ],

  // 管理面板配置
  "external-ui-url": "https://mirror.ghproxy.com/https://github.com/Zephyruso/zashboard/releases/latest/download/dist.zip",
  "external-ui": "ui",
  "external-controller": "0.0.0.0:9988",
  secret: "colinyycc",

  // 配置存储
  profile: {
    "store-selected": true,
    "store-fake-ip": true
  },

  "geodata-mode": true,
  "geo-auto-update": true,
  "geo-update-interval": 24,
  "geox-url": {
    geoip: "https://github.com/xream/geoip/releases/latest/download/ipinfo.geoip.dat",
    mmdb: "https://github.com/xream/geoip/releases/latest/download/ipinfo.country.mmdb",
    asn: "https://github.com/xream/geoip/releases/latest/download/ipinfo.asn.mmdb"
  },

  // DNS配置
  dns: {
    enable: true,
    ipv6: true,
    "enhanced-mode": "fake-ip",
    "fake-ip-range": "198.18.0.1/16",
    "default-nameserver": ["119.29.29.29", "180.184.1.1", "223.5.5.5"],
    nameserver: [
      "https://dns.quad9.net/dns-query",
      "https://doh.pub/dns-query",
      "https://dns.alidns.com"
    ],
    "fake-ip-filter": [
      "*.127.*.*.*.nip.io",
      "*.127.*.*.*.sslip.io",
      "*.srv.nintendo.net",
      "*.stun.playstation.net",
      "*.stun.twilio.com",
      "*.turn.twilio.com",
      "*.xboxlive.com",
      "*-127-*-*-*.nip.io",
      "*-127-*-*-*.sslip.io",
      "+.bogon",
      "+.internal",
      "+.lan",
      "+.local",
      "+.localdomain",
      "+.m2m",
      "127-*-*-*.nip.io",
      "127-*-*-*.sslip.io",
      "127.*.*.*.nip.io",
      "127.*.*.*.sslip.io",
      "127.0.0.1.sslip.io",
      "127.atlas.skk.moe",
      "dns.msftncsi.com",
      "home.arpa",
      "injections.adguard.org",
      "local.adguard.org",
      "stun.*",
      "stun.syncthing.net",
      "xbox.*.microsoft.com"
    ]
  },

  // 域名嗅探
  sniffer: {
    enable: true,
    sniff: {
      HTTP: {
        ports: [80, "8080-8880"],
        "override-destination": true
      },
      TLS: {
        ports: [443, 8443]
      },
      QUIC: {
        ports: [443, 8443]
      }
    },
    "skip-domain": ["Mijia Cloud", "+.push.apple.com"]
  },

  // TUN配置
  tun: {
    enable: true,
    stack: "system",
    "dns-hijack": ["any:53", "tcp://any:53"],
    "auto-route": true,
    "auto-redirect": true,
    "auto-detect-interface": true,
    "strict-route": true,
    mtu: 1500
  },

  // 节点订阅
  "proxy-providers": {
    MyMihomo: {
      type: "http",
      interval: 86400,
      proxy: "DIRECT",
      url: "替换订阅链接", // 请在此处替换你的订阅链接
      "health-check": {
        enable: true,
        url: "www.v2ex.com/generate_204",
        interval: 300
      },
      filter: "^(?!.*(?:(?:群|邀请|返利|循环|官网|客服|网站|网址|获取|订阅|流量|到期|机场|下次|版本|官址|备用|过期|已用|联系|邮箱|工单|贩卖|通知|倒卖|防止|国内|地址|频道|无法|说明|使用|提示|特别|访问|支持)|(?i:\\b(?:USE|USED|COM|TOTAL|EXPIRE|EMAIL|Panel)\\b)|[\\p{Han}]\\.com)).*$"
    }
  },

  // 策略组
  "proxy-groups": [
    // 主要节点
    { name: "🛰️ 自动选择", type: "url-test", "include-all": true, url: "www.v2ex.com/generate_204", interval: 300, lazy: true, tolerance: 50, timeout: 2000, "max-failed-times": 3, filter: "^(?!.*(?:(?:群|邀请|返利|循环|官网|客服|网站|网址|获取|订阅|流量|到期|机场|下次|版本|官址|备用|过期|已用|联系|邮箱|工单|贩卖|通知|倒卖|防止|国内|地址|频道|无法|说明|使用|提示|特别|访问|支持)|(?i:\\b(?:USE|USED|TOTAL|EXPIRE|EMAIL|Panel)\\b)|[\\p{Han}]\\.com)).*$", icon: "https://raw.githubusercontent.com/lige47/QuanX-icon-rule/main/icon/quanqiu(3).png" },
    { name: "🔯 故障转移", type: "fallback", "include-all": true, url: "www.v2ex.com/generate_204", interval: 300, lazy: true, tolerance: 50, timeout: 2000, "max-failed-times": 2, filter: "^(?!.*(?:(?:群|邀请|返利|循环|官网|客服|网站|网址|获取|订阅|流量|到期|机场|下次|版本|官址|备用|过期|已用|联系|邮箱|工单|贩卖|通知|倒卖|防止|国内|地址|频道|无法|说明|使用|提示|特别|访问|支持)|(?i:\\b(?:USE|USED|TOTAL|EXPIRE|EMAIL|Panel)\\b)|[\\p{Han}]\\.com)).*$", icon: "https://raw.githubusercontent.com/fmz200/wool_scripts/main/icons/apps/select.png" },
    { name: "🔮 负载均衡", type: "load-balance", "include-all": true, url: "www.v2ex.com/generate_204", interval: 300, lazy: true, strategy: "consistent-hashing", timeout: 2000, "max-failed-times": 2, filter: "^(?!.*(?:(?:群|邀请|返利|循环|官网|客服|网站|网址|获取|订阅|流量|到期|机场|下次|版本|官址|备用|过期|已用|联系|邮箱|工单|贩卖|通知|倒卖|防止|国内|地址|频道|无法|说明|使用|提示|特别|访问|支持)|(?i:\\b(?:USE|USED|TOTAL|EXPIRE|EMAIL|Panel)\\b)|[\\p{Han}]\\.com)).*$", icon: "https://github.com/shindgewongxj/WHATSINStash/raw/main/icon/loadbalance.png" },
    { name: "手动切换", type: "select", proxies: ["🛰️ 自动选择", "🔮 负载均衡", "🔯 故障转移", "香港节点", "台湾节点", "日本节点", "韩国节点", "狮城节点", "美国节点", "DIRECT"], icon: "https://raw.githubusercontent.com/fmz200/wool_scripts/main/icons/apps/Loon_27.png" },
    { name: "漏网之鱼", type: "select", proxies: ["🔯 故障转移", "🛰️ 自动选择", "🔮 负载均衡", "香港节点", "台湾节点", "日本节点", "韩国节点", "狮城节点", "美国节点", "DIRECT"], icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Social_Media/Snapfish.png" },
    
    // 分流策略组
    { name: "国外网站", type: "select", proxies: ["🛰️ 自动选择", "🔮 负载均衡", "🔯 故障转移", "香港节点", "台湾节点", "日本节点", "韩国节点", "狮城节点", "美国节点", "DIRECT"], icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Social_Media/Twitter.png" },
    { name: "Telegram", type: "select", proxies: ["🛰️ 自动选择", "🔮 负载均衡", "🔯 故障转移", "香港节点", "台湾节点", "日本节点", "韩国节点", "狮城节点", "美国节点", "DIRECT"], icon: "https://raw.githubusercontent.com/ColinYYCC/Network-Tool/refs/heads/main/Resource/Logo/SVG/telegram.svg" },
    { name: "Apple Service", type: "select", proxies: ["DIRECT", "🛰️ 自动选择", "🔯 故障转移", "🔮 负载均衡", "香港节点", "美国节点", "狮城节点", "日本节点", "韩国节点", "台湾节点"], icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Social_Media/Apple.png" },
    { name: "AI", type: "select", proxies: ["美国节点", "香港节点", "台湾节点", "日本节点", "韩国节点", "狮城节点", "🛰️ 自动选择", "🔮 负载均衡", "🔯 故障转移", "DIRECT"], icon: "https://raw.githubusercontent.com/ColinYYCC/Network-Tool/refs/heads/main/Resource/Logo/SVG/qwen-color.svg" },
    
    // 媒体策略组
    { name: "Netflix", type: "select", proxies: ["狮城节点", "香港节点", "日本节点", "美国节点", "韩国节点", "台湾节点", "🛰️ 自动选择", "🔯 故障转移", "🔮 负载均衡"], icon: "https://github.com/ColinYYCC/Network-Tool/raw/main/Resource/Logo/SVG/netflix.svg" },
    { name: "YouTube", type: "select", proxies: ["香港节点", "美国节点", "狮城节点", "日本节点", "韩国节点", "台湾节点", "🛰️ 自动选择", "🔯 故障转移", "🔮 负载均衡"], icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Social_Media/YouTube.png" },
    { name: "Disney+", type: "select", proxies: ["狮城节点", "香港节点", "日本节点", "美国节点", "韩国节点", "台湾节点", "🛰️ 自动选择", "🔯 故障转移", "🔮 负载均衡"], icon: "https://github.com/ColinYYCC/Network-Tool/raw/main/Resource/Logo/SVG/disney-plus.svg" },
    { name: "Spotify", type: "select", proxies: ["香港节点", "美国节点", "狮城节点", "日本节点", "韩国节点", "台湾节点", "🛰️ 自动选择", "🔯 故障转移", "🔮 负载均衡"], icon: "https://github.com/tugepaopao/Image-Storage/raw/master/cartoon/Cute/spotify.png" },
    { name: "Emby", type: "select", proxies: ["香港节点", "美国节点", "狮城节点", "日本节点", "韩国节点", "台湾节点", "🛰️ 自动选择", "🔯 故障转移", "🔮 负载均衡"], icon: "https://raw.githubusercontent.com/ColinYYCC/Network-Tool/refs/heads/main/Resource/Logo/SVG/emby.svg" },
    
    // 游戏
    { name: "游戏", type: "select", proxies: ["DIRECT", "🛰️ 自动选择", "🔯 故障转移"], icon: "https://github.com/ColinYYCC/Network-Tool/raw/main/Resource/Logo/SVG/steam.svg" },
    
    // 自动选择（隐藏节点组）
    { name: "香港节点", type: "url-test", "include-all": true, url: "www.v2ex.com/generate_204", interval: 300, lazy: true, tolerance: 50, timeout: 2000, hidden: true, filter: "^(?=.*(香港|HK|Hong|🇭🇰))^(?!.*(网站|地址|剩余|过期|时间|有效|网址|禁止|邮箱|发布|客服|订阅|节点)).*$", icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/Hong_Kong.png" },
    { name: "日本节点", type: "url-test", "include-all": true, url: "www.v2ex.com/generate_204", interval: 300, lazy: true, tolerance: 50, timeout: 2000, hidden: true, filter: "^(?=.*(日本|JP|Japan|🇯🇵))^(?!.*(网站|地址|剩余|过期|时间|有效|网址|禁止|邮箱|发布|客服|订阅|节点)).*$", icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/Japan.png" },
    { name: "韩国节点", type: "url-test", "include-all": true, url: "www.v2ex.com/generate_204", interval: 300, lazy: true, tolerance: 50, timeout: 2000, hidden: true, filter: "^(?=.*(韩国|韓|KR|Korea|🇰🇷))^(?!.*(网站|地址|剩余|过期|时间|有效|网址|禁止|邮箱|发布|客服|订阅|节点)).*$", icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/South_Korea.png" },
    { name: "狮城节点", type: "url-test", "include-all": true, url: "www.v2ex.com/generate_204", interval: 300, lazy: true, tolerance: 50, timeout: 2000, hidden: true, filter: "^(?=.*(新加坡|狮城|SG|Singapore|🇸🇬))^(?!.*(网站|地址|剩余|过期|时间|有效|网址|禁止|邮箱|发布|客服|订阅|节点)).*$", icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/Singapore.png" },
    { name: "美国节点", type: "url-test", "include-all": true, url: "www.v2ex.com/generate_204", interval: 300, lazy: true, tolerance: 50, timeout: 2000, hidden: true, filter: "^(?=.*(美国|US|United States|America|🇺🇸))^(?!.*(网站|地址|剩余|过期|时间|有效|网址|禁止|邮箱|发布|客服|订阅|节点)).*$", icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/United_States.png" },
    { name: "英国节点", type: "url-test", "include-all": true, url: "www.v2ex.com/generate_204", interval: 300, lazy: true, tolerance: 50, timeout: 2000, hidden: true, filter: "^(?=.*(英国|UK|United Kingdom|🇬🇧))^(?!.*(网站|地址|剩余|过期|时间|有效|网址|禁止|邮箱|发布|客服|订阅|节点)).*$", icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/United_Kingdom.png" },
    { name: "法国节点", type: "url-test", "include-all": true, url: "www.v2ex.com/generate_204", interval: 300, lazy: true, tolerance: 50, timeout: 2000, hidden: true, filter: "^(?=.*(法国|FR|France|🇫🇷))^(?!.*(网站|地址|剩余|过期|时间|有效|网址|禁止|邮箱|发布|客服|订阅|节点)).*$", icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/France.png" },
    { name: "德国节点", type: "url-test", "include-all": true, url: "www.v2ex.com/generate_204", interval: 300, lazy: true, tolerance: 50, timeout: 2000, hidden: true, filter: "^(?=.*(德国|DE|Germany|🇩🇪))^(?!.*(网站|地址|剩余|过期|时间|有效|网址|禁止|邮箱|发布|客服|订阅|节点)).*$", icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/Germany.png" },
    { name: "台湾节点", type: "url-test", "include-all": true, url: "www.v2ex.com/generate_204", interval: 300, lazy: true, tolerance: 50, timeout: 2000, hidden: true, filter: "^(?=.*(台湾|TW|Taiwan|Wan|🇹🇼|🇨🇳))^(?!.*(网站|地址|剩余|过期|时间|有效|网址|禁止|邮箱|发布|客服|订阅|节点)).*$", icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/Taiwan.png" }
  ],

  // 分流规则
  rules: [
    "DOMAIN-SUFFIX,zoom.us,国外网站",
    "DOMAIN-KEYWORD,todesk,DIRECT",
    "DOMAIN-KEYWORD,AnyViewer,DIRECT",
    "DOMAIN-KEYWORD,DeepL,DIRECT",
    "AND,((DST-PORT,443),(NETWORK,UDP)),REJECT",
    "RULE-SET,sogouinput,REJECT",
    "RULE-SET,AWAvenue-Ads-Rule,REJECT",
    "RULE-SET,Adobe跟踪&SDK打点,REJECT-DROP",
    "RULE-SET,视频QUIC&PCDN,REJECT",
    "RULE-SET,内网非IP,DIRECT",
    "RULE-SET,国内域名非IP,DIRECT",
    "RULE-SET,直连非IP,DIRECT",
    "RULE-SET,苹果CDN域名集,DIRECT",
    "RULE-SET,苹果中国非IP,DIRECT",
    "RULE-SET,微软CDN非IP,DIRECT",
    "RULE-SET,微软服务非IP,DIRECT",
    "RULE-SET,苹果服务非IP,Apple Service",
    "RULE-SET,常见静态CDN域名集,手动切换",
    "RULE-SET,常见静态CDN非IP,手动切换",
    "RULE-SET,Netflix,Netflix",
    "RULE-SET,流媒体非IP,美国节点",
    "RULE-SET,Telegram,Telegram",
    "RULE-SET,下载域名集,手动切换",
    "RULE-SET,下载非IP,手动切换",
    "RULE-SET,人工智能非IP,AI",
    "RULE-SET,全球非IP,国外网站",
    "RULE-SET,内网IP,DIRECT",
    "RULE-SET,国内IP,DIRECT",
    "RULE-SET,中国IP段,DIRECT",
    "RULE-SET,流媒体IP,美国节点",
    "GEOIP,CN,DIRECT",
    "MATCH,漏网之鱼"
  ],

  // 规则集订阅
  "rule-providers": {
    sogouinput: { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/non_ip/sogouinput.txt", path: "./Rules/sukkaw_ruleset/sogouinput.txt" },
    "AWAvenue-Ads-Rule": { type: "http", behavior: "domain", interval: 43200, format: "yaml", url: "https://raw.githubusercontent.com/TG-Twilight/AWAvenue-Ads-Rule/main/Filters/AWAvenue-Ads-Rule-Clash.yaml", path: "./Rules/AWAvenue-Ads-Rule/AWAvenue-Ads-Rule-Clash.yaml" },
    "Adobe跟踪&SDK打点": { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/non_ip/reject-drop.txt", path: "./Rules/sukkaw_ruleset/reject_non_ip_drop.txt" },
    "视频QUIC&PCDN": { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/non_ip/reject-no-drop.txt", path: "./Rules/sukkaw_ruleset/reject_non_ip_no_drop.txt" },
    "常见静态CDN域名集": { type: "http", behavior: "domain", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/domainset/cdn.txt", path: "./Rules/sukkaw_ruleset/cdn_domainset.txt" },
    "常见静态CDN非IP": { type: "http", behavior: "domain", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/non_ip/cdn.txt", path: "./Rules/sukkaw_ruleset/cdn_non_ip.txt" },
    Netflix: { type: "http", behavior: "classical", interval: 43200, format: "yaml", url: "https://raw.githubusercontent.com/dler-io/Rules/main/Clash/Provider/Media/Netflix.yaml", path: "./Rules/Netflix.yaml" },
    "流媒体非IP": { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/non_ip/stream.txt", path: "./Rules/sukkaw_ruleset/stream_non_ip.txt" },
    Telegram: { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://github.com/LucaLin233/Luca_Conf/raw/main/Surge/Rule/Telegram.list", path: "./Rules/Telegram.txt" },
    "人工智能非IP": { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/non_ip/ai.txt", path: "./Rules/sukkaw_ruleset/ai_non_ip.txt" },
    "苹果CDN域名集": { type: "http", behavior: "domain", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/domainset/apple_cdn.txt", path: "./Rules/sukkaw_ruleset/apple_cdn.txt" },
    "苹果服务非IP": { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/non_ip/apple_services.txt", path: "./Rules/sukkaw_ruleset/apple_services.txt" },
    "苹果中国非IP": { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/non_ip/apple_cn.txt", path: "./Rules/sukkaw_ruleset/apple_cn_non_ip.txt" },
    "微软CDN非IP": { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/non_ip/microsoft_cdn.txt", path: "./Rules/sukkaw_ruleset/microsoft_cdn_non_ip.txt" },
    "微软服务非IP": { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/non_ip/microsoft.txt", path: "./Rules/sukkaw_ruleset/microsoft_non_ip.txt" },
    "下载域名集": { type: "http", behavior: "domain", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/domainset/download.txt", path: "./Rules/sukkaw_ruleset/download_domainset.txt" },
    "下载非IP": { type: "http", behavior: "domain", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/non_ip/download.txt", path: "./Rules/sukkaw_ruleset/download_non_ip.txt" },
    "内网非IP": { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/non_ip/lan.txt", path: "./Rules/sukkaw_ruleset/lan_non_ip.txt" },
    "国内域名非IP": { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/non_ip/domestic.txt", path: "./Rules/sukkaw_ruleset/domestic_non_ip.txt" },
    "直连非IP": { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/non_ip/direct.txt", path: "./Rules/sukkaw_ruleset/direct_non_ip.txt" },
    "全球非IP": { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/non_ip/global.txt", path: "./Rules/sukkaw_ruleset/global_non_ip.txt" },
    "流媒体IP": { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/ip/stream.txt", path: "./Rules/sukkaw_ruleset/stream_ip.txt" },
    "内网IP": { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/ip/lan.txt", path: "./Rules/sukkaw_ruleset/lan_ip.txt" },
    "国内IP": { type: "http", behavior: "classical", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/ip/domestic.txt", path: "./Rules/sukkaw_ruleset/domestic_ip.txt" },
    "中国IP段": { type: "http", behavior: "ipcidr", interval: 43200, format: "text", url: "https://ruleset.skk.moe/Clash/ip/china_ip.txt", path: "./Rules/sukkaw_ruleset/china_ip.txt" }
  }
};

module.exports = config;
