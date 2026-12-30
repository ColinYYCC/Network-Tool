// Mihomo Party / Clash Verge Rev 覆写脚本（JavaScript）
// 配置作者：Colin(@ColinYYCC)
// 注释语法：JavaScript 注释（// 或 /* */）；main(params) 为覆写入口，文件末尾 module.exports 为可直接导入的完整配置
// 最近修订：2026-12-28

function main (params) {
    if (!params.proxies && !params["proxy-providers"]) return params;
    overwriteBasicOptions (params);
    overwriteDns (params);
    overwriteFakeIpFilter (params);
    overwriteNameserverPolicy (params);
    overwriteHosts (params);
    overwriteTunnel (params);
    overwriteProxyGroups (params);
    overwriteRules (params);
    return params;
}

// 覆写基础选项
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
            "skip-domain": ["Mijia Cloud", "+.push.apple.com", "+.mzstatic.com", "+.icloud.com", "+.icloud-content.com", "gamecenter.apple.com"]
        },
    };
    Object.keys (otherOptions).forEach ((key) => {
        params [key] = otherOptions [key];
    });
}

// 覆写 DNS
function overwriteDns (params) {
    params.dns = {
        enable: true,
        ipv6: true,
        "enhanced-mode": "fake-ip",
        "fake-ip-range": "198.18.0.1/16",
        "respect-rules": true,
        "default-nameserver": ["101.226.4.6", "223.6.6.6"],
        nameserver: ["https://doh.360.cn/dns-query", "https://dns.alidns.com/dns-query"],
        "proxy-server-nameserver": ["https://dns.alidns.com/dns-query", "https://doh.360.cn/dns-query"],
    };
}

// fake-ip 例外：黑名单通配（47 条 + FakeIPWild rule-set，覆盖 Loon 57 条；不使用 fake-ip-filter-mode: rule）
function overwriteFakeIpFilter (params) {
    params.dns["fake-ip-filter"] = [
        "+.lan",
        "+.local",
        "localhost",
        "cable.auth.com",
        "captive.apple.com",
        "e.crashlytics.com",
        "+.msftconnecttest.com",
        "+.msftncsi.com",
        "network-test.debian.org",
        "detectportal.firefox.com",
        "resolver1.opendns.com",
        "stun.*",
        "stun.syncthing.net",
        "+.srv.nintendo.net",
        "+.stun.playstation.net",
        "xbox.*.microsoft.com",
        "+.xboxlive.com",
        "+.stun.twilio.com",
        "+.turn.twilio.com",
        "pool.ntp.org",
        "+.pool.ntp.org",
        "+.ntp.org.cn",
        "ntp.*.com",
        "ntp.*.cn",
        "ntp.*.org",
        "ntp.*.gov",
        "time.*.com",
        "time.*.apple.com",
        "time.*.cn",
        "time.*.gov",
        "localhost.*.qq.com",
        "localhost.*.weixin.qq.com",
        "+.cmpassport.com",
        "id6.me",
        "open.e.189.cn",
        "opencloud.wostore.cn",
        "mdn.open.wo.cn",
        "+.wosms.cn",
        "+.jegotrip.com.cn",
        "+.icitymobile.mobi",
        "PDC._msDCS.*.*",
        "DC._msDCS.*.*",
        "GC._msDCS.*.*",
        "apple.com",
        "+.apple.com",
        "icloud.com",
        "+.icloud.com",
        "rule-set:FakeIPWild",
    ];
}

// 按域名指定 DNS（对齐 MyLoon [Host] 全部 196 条：186 条直接 + 6 个 rule-set 覆盖 10 条含 ? 模式）
function overwriteNameserverPolicy (params) {
    const nameserverPolicy = {

        "blog.google": "119.29.29.29",
        "googletraveladservices.com": "119.29.29.29",
        "dl.google.com": "119.29.29.29",
        "dl.l.google.com": "119.29.29.29",
        "clientservices.googleapis.com": "119.29.29.29",
        "update.googleapis.com": "119.29.29.29",
        "translate.googleapis.com": "119.29.29.29",
        "fonts.googleapis.com": "119.29.29.29",
        "fonts.gstatic.com": "119.29.29.29",
        "stun.l.google.com": "system",

        "+.id.ui.direct": "system",

        "unifi.local": "system",

        "amplifi.lan": "system",
        "router.synology.com": "system",
        "sila.razer.com": "system",
        "router.asus.com": "system",
        "routerlogin.net": "system",
        "orbilogin.com": "system",
        "www.LinksysSmartWiFi.com": "system",
        "LinksysSmartWiFi.com": "system",
        "myrouter.local": "system",
        "instant.arubanetworks.com": "system",
        "setmeup.arubanetworks.com": "system",
        "www.miwifi.com": "system",
        "miwifi.com": "system",
        "mediarouter.home": "system",
        "tplogin.cn": "system",
        "tplinklogin.net": "system",
        "tplinkwifi.net": "system",
        "melogin.cn": "system",
        "falogin.cn": "system",
        "tendawifi.com": "system",
        "leike.cc": "system",
        "zte.home": "system",
        "p.to": "system",
        "phicomm.me": "system",
        "hiwifi.com": "system",
        "peiluyou.com": "system",
        "_hotspot_.m2m": "system",
        "hotspot.cslwifi.com": "system",

        "networking.apple": "https://doh.dns.apple.com/dns-query",

        "+.icloud.com": "https://doh.dns.apple.com/dns-query",

        "+.alibaba.cn": "https://dns.alidns.com/dns-query",
        "+.alibaba.com.cn": "https://dns.alidns.com/dns-query",
        "+.china.alibaba.com": "https://dns.alidns.com/dns-query",
        "+.1688.com": "https://dns.alidns.com/dns-query",
        "+.taobao.com": "https://dns.alidns.com/dns-query",
        "+.tbcache.com": "https://dns.alidns.com/dns-query",
        "+.tmall.com": "https://dns.alidns.com/dns-query",
        "+.alicdn.com": "https://dns.alidns.com/dns-query",
        "+.alikunlun.com": "https://dns.alidns.com/dns-query",
        "+.aliapp.com": "https://dns.alidns.com/dns-query",
        "+.aliapp.org": "https://dns.alidns.com/dns-query",
        "+.alibabausercontent.com": "https://dns.alidns.com/dns-query",
        "+.mmstat.com": "https://dns.alidns.com/dns-query",
        "tb.cn": "https://dns.alidns.com/dns-query",

        "+.aliyun.*": "https://dns.alidns.com/dns-query",
        "+.aliyuncdn.*": "https://dns.alidns.com/dns-query",
        "+.aliyuncs.com": "https://dns.alidns.com/dns-query",
        "+.aliyundrive.com": "https://dns.alidns.com/dns-query",
        "+.aliyundun.com": "https://dns.alidns.com/dns-query",
        "+.aliyundunwaf.com": "https://dns.alidns.com/dns-query",
        "+.aliyun-inc.com": "https://dns.alidns.com/dns-query",

        "+.antgroup.com": "https://dns.alidns.com/dns-query",
        "+.antfin.com": "https://dns.alidns.com/dns-query",
        "+.antfinancial.com": "https://dns.alidns.com/dns-query",
        "+.alipay.com": "https://dns.alidns.com/dns-query",
        "+.alipay.com.cn": "https://dns.alidns.com/dns-query",
        "+.alipaydns.com": "https://dns.alidns.com/dns-query",
        "+.alipayeshop.com": "https://dns.alidns.com/dns-query",
        "+.alipaylog.com": "https://dns.alidns.com/dns-query",
        "+.alipayobjects.com": "https://dns.alidns.com/dns-query",
        "+.alipay-eco.com": "https://dns.alidns.com/dns-query",

        "+.tencent.com": "https://doh.pub/dns-query",
        "+.qcloud.com": "https://doh.pub/dns-query",
        "+.qcloudcdn.cn": "https://doh.pub/dns-query",
        "+.qcloudcdn.com": "https://doh.pub/dns-query",
        "+.qcloudcos.com": "https://doh.pub/dns-query",
        "+.qcloudimg.com": "https://doh.pub/dns-query",
        "+.qcloudcjgj.com": "https://doh.pub/dns-query",
        "+.qcloudwzgj.com": "https://doh.pub/dns-query",
        "+.qcloudzygj.com": "https://doh.pub/dns-query",
        "+.myqcloud.com": "https://doh.pub/dns-query",
        "+.tencent-cloud.net": "https://doh.pub/dns-query",
        "+.tencentcloud-aiot.com": "https://doh.pub/dns-query",
        "+.tencentcloudapi.com": "https://doh.pub/dns-query",
        "+.tencentcloudcr.com": "https://doh.pub/dns-query",
        "+.tencentcloudmarket.com": "https://doh.pub/dns-query",
        "+.qq.com": "https://doh.pub/dns-query",
        "+.qlogo.cn": "https://doh.pub/dns-query",
        "+.qpic.cn": "https://doh.pub/dns-query",
        "+.weixin.qq.com": "https://doh.pub/dns-query",
        "+.wx.qq.com": "https://doh.pub/dns-query",
        "+.weixin.com": "https://doh.pub/dns-query",
        "+.weixinbridge.com": "https://doh.pub/dns-query",
        "+.wechat.com": "https://doh.pub/dns-query",
        "+.servicewechat.com": "https://doh.pub/dns-query",
        "+.weiyun.com": "https://doh.pub/dns-query",
        "+.gtimg.cn": "https://doh.pub/dns-query",
        "+.idqqimg.com": "https://doh.pub/dns-query",
        "+.cdn-go.cn": "https://doh.pub/dns-query",
        "+.smtcdns.com": "https://doh.pub/dns-query",
        "+.smtcdns.net": "https://doh.pub/dns-query",
        "url.cn": "https://doh.pub/dns-query",

        "+.baidu": "180.76.76.76",
        "+.baidu.com": "180.76.76.76",
        "+.bdimg.com": "180.76.76.76",
        "+.bdstatic.com": "180.76.76.76",
        "+.baidupcs.*": "180.76.76.76",
        "+.baiduyuncdn.*": "180.76.76.76",
        "+.baiduyundns.*": "180.76.76.76",
        "+.bdydns.*": "180.76.76.76",
        "+.bdycdn.*": "180.76.76.76",
        "+.bdysite.com": "180.76.76.76",
        "+.bdysites.com": "180.76.76.76",
        "+.baidubce.*": "180.76.76.76",
        "+.bcedns.*": "180.76.76.76",
        "+.bcebos.com": "180.76.76.76",
        "+.bcevod.com": "180.76.76.76",
        "+.bceimg.com": "180.76.76.76",
        "+.bcehost.com": "180.76.76.76",
        "+.bcehosts.com": "180.76.76.76",
        "dwz.cn": "180.76.76.76",

        "+.360.cn": "https://doh.360.cn/dns-query",
        "+.360safe.com": "https://doh.360.cn/dns-query",
        "+.360kuai.com": "https://doh.360.cn/dns-query",
        "+.so.com": "https://doh.360.cn/dns-query",
        "+.360webcache.com": "https://doh.360.cn/dns-query",
        "+.qihuapi.com": "https://doh.360.cn/dns-query",
        "+.qhimg.com": "https://doh.360.cn/dns-query",
        "+.qhimgs.com": "https://doh.360.cn/dns-query",
        "+.qhmsg.com": "https://doh.360.cn/dns-query",
        "+.qhres.com": "https://doh.360.cn/dns-query",
        "+.dhrest.com": "https://doh.360.cn/dns-query",
        "+.qhupdate.com": "https://doh.360.cn/dns-query",
        "+.yunpan.cn": "https://doh.360.cn/dns-query",
        "+.yunpan.com.cn": "https://doh.360.cn/dns-query",
        "+.yunpan.com": "https://doh.360.cn/dns-query",
        "urlqh.cn": "https://doh.360.cn/dns-query",

        "+.amemv.com": "180.184.1.1",
        "+.bdxiguaimg.com": "180.184.1.1",
        "+.bdxiguastatic.com": "180.184.1.1",
        "+.byted-static.com": "180.184.1.1",
        "+.bytedance.*": "180.184.1.1",
        "+.bytedns.net": "180.184.1.1",
        "+.bytednsdoc.com": "180.184.1.1",
        "+.bytegoofy.com": "180.184.1.1",
        "+.byteimg.com": "180.184.1.1",
        "+.bytescm.com": "180.184.1.1",
        "+.bytetos.com": "180.184.1.1",
        "+.bytexservice.com": "180.184.1.1",
        "+.douyin.com": "180.184.1.1",
        "+.douyinpic.com": "180.184.1.1",
        "+.douyinstatic.com": "180.184.1.1",
        "+.douyinvod.com": "180.184.1.1",
        "+.feelgood.cn": "180.184.1.1",
        "+.feiliao.com": "180.184.1.1",
        "+.gifshow.com": "180.184.1.1",
        "+.huoshan.com": "180.184.1.1",
        "+.huoshanzhibo.com": "180.184.1.1",
        "+.ibytedapm.com": "180.184.1.1",
        "+.iesdouyin.com": "180.184.1.1",
        "+.ixigua.com": "180.184.1.1",
        "+.kspkg.com": "180.184.1.1",
        "+.pstatp.com": "180.184.1.1",
        "+.snssdk.com": "180.184.1.1",
        "+.toutiao.com": "180.184.1.1",
        "+.toutiao13.com": "180.184.1.1",
        "+.toutiaocloud.cn": "180.184.1.1",
        "+.toutiaocloud.com": "180.184.1.1",
        "+.toutiaopage.com": "180.184.1.1",
        "+.wukong.com": "180.184.1.1",
        "+.zijieapi.com": "180.184.1.1",
        "+.zijieimg.com": "180.184.1.1",
        "+.zjbyte.com": "180.184.1.1",
        "+.zjcdn.com": "180.184.1.1",

        "upos-sz-mirrorali.bilivideo.com": "https://dns.alidns.com/dns-query",
        "upos-sz-mirrorbos.bilivideo.com": "180.76.76.76",
        "upos-sz-mirrorcos.bilivideo.com": "https://doh.pub/dns-query",
        "upos-sz-upcdntx.bilivideo.com": "https://doh.pub/dns-query",

        "+.cht.com.tw": "https://dns.hinet.net/dns-query",
        "+.hinet.net": "https://dns.hinet.net/dns-query",
        "+.emome.net": "https://dns.hinet.net/dns-query",

        "+.tw": "https://dns.twnic.tw/dns-query",
        "+.taipei": "https://dns.twnic.tw/dns-query",

        "+.he.net": "https://ordns.he.net/dns-query",

        "rule-set:DNSPolicyWildSystem": "system",
        "rule-set:DNSPolicyWildAliDNS": "https://dns.alidns.com/dns-query",
        "rule-set:DNSPolicyWild360": "https://doh.360.cn/dns-query",
        "rule-set:DNSPolicyWildByteDance": "180.184.1.1",
        "rule-set:DNSPolicyWildDNSPod": "https://doh.pub/dns-query",
        "rule-set:DNSPolicyWildBaidu": "180.76.76.76",
    };
    params.dns["nameserver-policy"] = nameserverPolicy;
}

// 固定 IP 映射（对齐 MyLoon [Host] 的 29 条）
function overwriteHosts (params) {
    const hosts = {

        "ip6-localhost": "::1",
        "ip6-loopback": "::1",
        "ip6-localnet": "fe00::0",
        "ip6-mcastprefix": "ff00::0",
        "ip6-allnodes": "ff02::1",
        "ip6-allrouters": "ff02::2",
        "ip6-allhosts": "ff02::3",

        "dns.google": "8.8.8.8",
        "dns64.dns.google": "2001:4860:4860::6464",
        "cloudflare-dns.com": "104.16.249.249",
        "1dot1dot1dot1.cloudflare-dns.com": "1.1.1.1",
        "one.one.one.one": "1.1.1.1",
        "dns.alidns.com": "223.5.5.5",
        "doh.pub": "1.12.12.12",
        "dot.pub": "1.12.12.12",
        "doh.360.cn": "23.6.48.18",
        "dot.360.cn": "101.198.198.198",
        "dns.twnic.tw": "101.101.101.101",
        "ordns.he.net": "74.82.42.42",

        "talk.google.com": "108.177.125.188",
        "mtalk.google.com": "108.177.125.188",
        "alt1-mtalk.google.com": "3.3.3.3",
        "alt2-mtalk.google.com": "3.3.3.3",
        "alt3-mtalk.google.com": "74.125.200.188",
        "alt4-mtalk.google.com": "74.125.200.188",
        "alt5-mtalk.google.com": "3.3.3.3",
        "alt6-mtalk.google.com": "3.3.3.3",
        "alt7-mtalk.google.com": "74.125.200.188",
        "alt8-mtalk.google.com": "3.3.3.3",

    };
    params.hosts = hosts;
}

// 覆写 TUN
function overwriteTunnel (params) {
    params.tun = {
        enable: true,
        stack: "system",
        "dns-hijack": ["any:53", "tcp://any:53"],
        "auto-route": true,
        "auto-redirect": true,
        "auto-detect-interface": true,
        "strict-route": true,
        mtu: 1500,
        "route-exclude-address": [
            "10.0.0.0/8",
            "100.64.0.0/10",
            "127.0.0.0/8",
            "169.254.0.0/16",
            "172.16.0.0/12",
            "192.0.0.0/24",
            "192.0.2.0/24",
            "192.88.99.0/24",
            "192.168.0.0/16",
            "198.51.100.0/24",
            "203.0.113.0/24",
            "224.0.0.0/4",
            "255.255.255.255/32",
        ],
    };
}

// 覆写策略组
function overwriteProxyGroups (params) {
    const testUrl = "http://www.gstatic.com/generate_204";

    const gameFilter = "^(?=.*((?i)游戏|🎮|((?<![A-Za-z])GAME(?![A-Za-z]))))(?!.*((?i)回国|校园)).*$";
    const regionFilters = {
        HK: "^(?=.*((?i)🇭🇰|香港|((?<![A-Za-z])(HKG|HK|Hong ?Kong|HongKong|Hong)(?![A-Za-z]))))(?!.*((?i)回国|校园|游戏|🎮|((?<![A-Za-z])GAME(?![A-Za-z])))).*$",
        US: "^(?=.*((?i)🇺🇸|美国|波特兰|达拉斯|俄勒冈|凤凰城|费利蒙|硅谷|拉斯维加斯|洛杉矶|圣何塞|圣克拉拉|西雅图|芝加哥|((?<![A-Za-z])(USA|US|United ?States)(?![A-Za-z]))))(?!.*((?i)回国|校园|游戏|🎮|((?<![A-Za-z])GAME(?![A-Za-z])))).*$",
        SG: "^(?=.*((?i)🇸🇬|新加坡|狮|((?<![A-Za-z])(SGP|SG|Singapore)(?![A-Za-z]))))(?!.*((?i)回国|校园|游戏|🎮|((?<![A-Za-z])GAME(?![A-Za-z])))).*$",
        JP: "^(?=.*((?i)🇯🇵|日本|川日|东京|大阪|泉日|埼玉|((?<![A-Za-z])(JPN|JP|Japan)(?![A-Za-z]))))(?!.*((?i)回国|校园|游戏|🎮|((?<![A-Za-z])GAME(?![A-Za-z])))).*$",
        KR: "^(?=.*((?i)🇰🇷|韩国|韓|首尔|((?<![A-Za-z])(KOR|KR|Korea)(?![A-Za-z]))))(?!.*((?i)回国|校园|游戏|🎮|((?<![A-Za-z])GAME(?![A-Za-z])))).*$",
        TW: "^(?=.*((?i)🇹🇼|台湾|台灣|((?<![A-Za-z])(TWN|TW|Taiwan|Tai)(?![A-Za-z]))))(?!.*((?i)回国|校园|游戏|🎮|((?<![A-Za-z])GAME(?![A-Za-z])))).*$",
        UK: "^(?=.*((?i)🇬🇧|英国|((?<![A-Za-z])(GBR|UK|United ?Kingdom|Great ?Britain)(?![A-Za-z]))))(?!.*((?i)回国|校园|游戏|🎮|((?<![A-Za-z])GAME(?![A-Za-z])))).*$",
        FR: "^(?=.*((?i)🇫🇷|法国|((?<![A-Za-z])(FRA|FR|France)(?![A-Za-z]))))(?!.*((?i)回国|校园|游戏|🎮|((?<![A-Za-z])GAME(?![A-Za-z])))).*$",
        DE: "^(?=.*((?i)🇩🇪|德国|((?<![A-Za-z])(DEU|DE|Germany)(?![A-Za-z]))))(?!.*((?i)回国|校园|游戏|🎮|((?<![A-Za-z])GAME(?![A-Za-z])))).*$",
    };

    const regionDefs = [
        ["香港节点", "HK", "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/Hong_Kong.png"],
        ["美国节点", "US", "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/United_States.png"],
        ["狮城节点", "SG", "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/Singapore.png"],
        ["日本节点", "JP", "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/Japan.png"],
        ["韩国节点", "KR", "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/South_Korea.png"],
        ["台湾节点", "TW", "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/Taiwan.png"],

        ["英国节点", "UK", "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/United_Kingdom.png"],
        ["法国节点", "FR", "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/France.png"],
        ["德国节点", "DE", "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/Germany.png"],
    ];
    const allRegionNames = regionDefs.map(([name]) => name);
    const sixRegionNames = allRegionNames.slice(0, 6);

    const groups = [

        {
            name: "🥡 节点选择",
            type: "select",
            icon: "https://raw.githubusercontent.com/fmz200/wool_scripts/main/icons/apps/Loon_27.png",
            proxies: ["🎲 自动选择", "🔯 故障转移", "🔮 负载均衡", ...allRegionNames, "DIRECT"],
        },

        {
            name: "国外网站",
            type: "select",
            icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Social_Media/Twitter.png",
            proxies: ["🥡 节点选择", "🔯 故障转移", "🔮 负载均衡", ...allRegionNames, "DIRECT"],
        },
        {
            name: "Telegram",
            type: "select",
            icon: "https://github.com/ColinYYCC/Network-Tool/raw/main/Resource/Logo/PNG/telegram.png",
            proxies: ["🥡 节点选择", "🔯 故障转移", "🔮 负载均衡", ...allRegionNames, "DIRECT"],
        },
        {
            name: "Apple Service",
            type: "select",
            icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Social_Media/Apple.png",
            proxies: ["DIRECT", "🥡 节点选择", "🔯 故障转移", "🔮 负载均衡", ...sixRegionNames],
        },
        {
            name: "AI",
            type: "select",
            icon: "https://github.com/ColinYYCC/Network-Tool/raw/main/Resource/Logo/PNG/AutoClaw-108.png",
            proxies: ["美国节点", "日本节点", "狮城节点", "韩国节点", "台湾节点", "香港节点"],
        },
        {

            name: "Microsoft Service",
            type: "select",
            icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Universal/Microsoft.png",
            proxies: ["DIRECT", "🎲 自动选择", "🔯 故障转移", "🔮 负载均衡", ...sixRegionNames],
        },

        {
            name: "Netflix",
            type: "select",
            icon: "https://github.com/ColinYYCC/Network-Tool/raw/main/Resource/Logo/PNG/netflix.png",
            proxies: ["狮城节点", "香港节点", "台湾节点", "日本节点", "美国节点", "韩国节点", "DIRECT"],
        },
        {
            name: "YouTube",
            type: "select",
            icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Social_Media/YouTube.png",
            proxies: ["香港节点", "台湾节点", "狮城节点", "日本节点", "美国节点", "韩国节点", "DIRECT"],
        },
        {
            name: "Disney+",
            type: "select",
            icon: "https://github.com/ColinYYCC/Network-Tool/raw/main/Resource/Logo/PNG/disney.png",
            proxies: ["狮城节点", "香港节点", "台湾节点", "日本节点", "美国节点", "韩国节点", "DIRECT"],
        },
        {
            name: "Spotify",
            type: "select",
            icon: "https://github.com/ColinYYCC/Network-Tool/raw/main/Resource/Logo/PNG/spotify.png",
            proxies: ["香港节点", "美国节点", "狮城节点", "日本节点", "韩国节点", "台湾节点", "DIRECT"],
        },
        {
            name: "Emby",
            type: "select",
            icon: "https://github.com/ColinYYCC/Network-Tool/raw/main/Resource/Logo/PNG/emby.png",
            proxies: ["香港节点", "美国节点", "狮城节点", "日本节点", "韩国节点", "台湾节点", "DIRECT"],
        },
        {
            name: "游戏",
            type: "select",
            icon: "https://github.com/ColinYYCC/Network-Tool/raw/main/Resource/Logo/PNG/nintendoswitch.png",
            proxies: ["DIRECT", "Game", "🥡 节点选择", "🔯 故障转移", "🔮 负载均衡"],
        },

        {
            name: "漏网之鱼",
            type: "select",
            icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Social_Media/Snapfish.png",
            proxies: ["🥡 节点选择", "🔯 故障转移", "🔮 负载均衡", ...allRegionNames, "DIRECT"],
        },

        {
            name: "🎲 自动选择",
            type: "url-test",
            "include-all": true,
            filter: ALL_PROXIES_FILTER,
            url: testUrl,
            interval: 300,
            tolerance: 100,
            hidden: true,
            icon: "https://raw.githubusercontent.com/fmz200/wool_scripts/main/icons/group/GetSomeFries.png",
        },
        {
            name: "🔯 故障转移",
            type: "fallback",
            "include-all": true,
            filter: ALL_PROXIES_FILTER,
            url: testUrl,
            interval: 300,
            timeout: 3000,
            hidden: true,
            icon: "https://raw.githubusercontent.com/fmz200/wool_scripts/main/icons/apps/select.png",
        },
        {
            name: "🔮 负载均衡",
            type: "load-balance",
            "include-all": true,
            filter: ALL_PROXIES_FILTER,
            url: testUrl,
            interval: 300,
            timeout: 3000,
            strategy: "consistent-hashing",
            hidden: true,
            icon: "https://github.com/shindgewongxj/WHATSINStash/raw/main/icon/loadbalance.png",
        },
    ];

    for (const [name, key, icon] of regionDefs) {
        groups.push({
            name,
            type: "url-test",
            "include-all": true,
            filter: regionFilters[key],
            url: testUrl,
            interval: 300,
            tolerance: 100,
            hidden: true,
            icon,
        });
    }

    groups.push({
        name: "Game",
        type: "url-test",
        "include-all": true,
        filter: gameFilter,
        url: testUrl,
        interval: 300,
        tolerance: 100,
        hidden: true,
    });

    params ["proxy-groups"] = groups;
}

// 覆写规则
function overwriteRules (params) {

    const customRules = [

        "DST-PORT,25,DIRECT",
        "DST-PORT,110,DIRECT",
        "DST-PORT,143,DIRECT",
        "DST-PORT,465,DIRECT",
        "DST-PORT,587,DIRECT",

        "AND,((DOMAIN,time-ios.apple.com),(DST-PORT,123)),DIRECT",
        "AND,((DOMAIN,time.apple.com),(DST-PORT,123)),DIRECT",

        "DOMAIN-SUFFIX,zoom.us,国外网站",

        "DOMAIN-KEYWORD,todesk,DIRECT",

        "DOMAIN-KEYWORD,anyviewer,DIRECT",

        "DOMAIN-SUFFIX,globalwits.cn,DIRECT",

        "DOMAIN,yasd.royli.dev,DIRECT",

        "DOMAIN,clash.razord.top,DIRECT",
        "DOMAIN,yacd.haishan.me,DIRECT",

        "DOMAIN,boxjs.com,DIRECT",
        "DOMAIN,boxjs.net,DIRECT",

        "DOMAIN-SUFFIX,vercel.app,国外网站",

        "IP-CIDR,198.19.0.0/24,DIRECT,no-resolve",
        "IP-CIDR,240.0.0.0/4,DIRECT,no-resolve",
        "IP-CIDR6,100::/64,DIRECT,no-resolve",

        "DOMAIN,testflight.apple.com,🎲 自动选择",

        "DOMAIN-SUFFIX,deepl.com,DIRECT",

        "DOMAIN,injections.adguard.org,DIRECT",
        "DOMAIN,local.adguard.org,DIRECT",

        "PROCESS-NAME-WILDCARD,*Clash*,DIRECT",
        "PROCESS-NAME-WILDCARD,*clash*,DIRECT",
        "PROCESS-NAME-WILDCARD,Surge*,DIRECT",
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

        "PROCESS-NAME,BaiduNetdisk,DIRECT",
        "PROCESS-NAME-WILDCARD,*Folx*,DIRECT",
        "PROCESS-NAME-WILDCARD,*Thunder*,DIRECT",
        "PROCESS-NAME-WILDCARD,*DownloadService*,DIRECT",
        "PROCESS-NAME-WILDCARD,*Soda*,DIRECT",
        "PROCESS-NAME-WILDCARD,*p4pclient*,DIRECT",
        "PROCESS-NAME,aria2c,DIRECT",
        "PROCESS-NAME,fdm,DIRECT",
        "PROCESS-NAME,Folx,DIRECT",
        "PROCESS-NAME,NetTransport,DIRECT",
        "PROCESS-NAME,amuled,DIRECT",
        "PROCESS-NAME,Motrix.app,DIRECT",
        "DOMAIN-SUFFIX,smtp,DIRECT",
        "DOMAIN-KEYWORD,aria2,DIRECT",

        "PROCESS-NAME,Thunder,DIRECT",
        "PROCESS-NAME,ThunderVIP,DIRECT",
        "DOMAIN-SUFFIX,xunlei.com,DIRECT",

        "PROCESS-NAME,tailscaled,DIRECT",

        "PROCESS-NAME,parsecd,DIRECT",

        "PROCESS-NAME,SunloginClient_Desktop,DIRECT",
        "PROCESS-NAME,SunloginClient_Helper,DIRECT",

        "PROCESS-NAME,BaiduNetdisk_mac,DIRECT",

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
    ];

    const ruleProvider = (behavior, url, path, format) => ({
        type: "http",
        behavior,
        url,
        path,
        interval: 43200,
        format: format || "text",
        proxy: "🥡 节点选择",
    });

    const gameSets = [
        ["blizzard", "Blizzard"],
        ["classic", "Classic"],
        ["diablo3", "DiabloIII"],
        ["hearthstone", "Hearthstone"],
        ["heroes_storm", "HeroesoftheStorm"],
        ["rockstar", "Rockstar"],
        ["overwatch", "Overwatch"],
        ["starcraft2", "StarCraftII"],
        ["wild_rift", "WildRift"],
        ["wow", "WorldofWarcraft"],
        ["discord", "Discord"],
        ["ea", "EA"],
        ["epic", "Epic"],
        ["hoyoverse", "HoYoverse"],
        ["nintendo", "Nintendo"],
        ["origin", "Origin"],
        ["playstation", "PlayStation"],
        ["steam", "Steam"],
        ["supercell", "Supercell"],
        ["ubi", "UBI"],
        ["xbox", "Xbox"],
    ];

    const ruleProviders = {

        awa_ads: ruleProvider("domain", "https://cdn.jsdelivr.net/gh/TG-Twilight/AWAvenue-Ads-Rule@main/Filters/AWAvenue-Ads-Rule-Clash.yaml", "./rule_set/awa_ads.yaml", "yaml"),
        reject_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/reject.txt", "./rule_set/sukkaw_ruleset/reject_non_ip.txt"),
        reject_non_ip_no_drop: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/reject-no-drop.txt", "./rule_set/sukkaw_ruleset/reject_non_ip_no_drop.txt"),
        reject_non_ip_drop: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/reject-drop.txt", "./rule_set/sukkaw_ruleset/reject_non_ip_drop.txt"),
        reject_domainset: ruleProvider("domain", "https://ruleset.skk.moe/Clash/domainset/reject.txt", "./rule_set/sukkaw_ruleset/reject_domainset.txt"),
        reject_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/ip/reject.txt", "./rule_set/sukkaw_ruleset/reject_ip.txt"),

        cdn_domainset: ruleProvider("domain", "https://ruleset.skk.moe/Clash/domainset/cdn.txt", "./rule_set/sukkaw_ruleset/cdn_domainset.txt"),
        cdn_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/cdn.txt", "./rule_set/sukkaw_ruleset/cdn_non_ip.txt"),

        download_domainset: ruleProvider("domain", "https://ruleset.skk.moe/Clash/domainset/download.txt", "./rule_set/sukkaw_ruleset/download_domainset.txt"),
        download_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/download.txt", "./rule_set/sukkaw_ruleset/download_non_ip.txt"),

        apple_cdn: ruleProvider("domain", "https://ruleset.skk.moe/Clash/domainset/apple_cdn.txt", "./rule_set/sukkaw_ruleset/apple_cdn.txt"),
        apple_cn_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/apple_cn.txt", "./rule_set/sukkaw_ruleset/apple_cn_non_ip.txt"),

        apple_tv: ruleProvider("classical", "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/AppleTV/AppleTV.list", "./rule_set/blackmatrix7/apple_tv.list"),
        disney: ruleProvider("classical", "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Disney/Disney.list", "./rule_set/blackmatrix7/disney.list"),
        emby: ruleProvider("classical", "https://raw.githubusercontent.com/Repcz/Tool/X/Surge/Rules/Emby.list", "./rule_set/emby.list"),
        netflix: ruleProvider("classical", "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Netflix/Netflix.list", "./rule_set/blackmatrix7/netflix.list"),
        youtube: ruleProvider("classical", "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/YouTube/YouTube.list", "./rule_set/blackmatrix7/youtube.list"),
        youtube_music: ruleProvider("classical", "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/YouTubeMusic/YouTubeMusic.list", "./rule_set/blackmatrix7/youtube_music.list"),
        spotify: ruleProvider("classical", "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Spotify/Spotify.list", "./rule_set/blackmatrix7/spotify.list"),

        stream_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/stream.txt", "./rule_set/sukkaw_ruleset/stream_non_ip.txt"),

        ai_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/ai.txt", "./rule_set/sukkaw_ruleset/ai_non_ip.txt"),

        telegram: ruleProvider("classical", "https://raw.githubusercontent.com/LucaLin233/Proxy/refs/heads/main/surge/rules/telegram.list", "./rule_set/telegram.list"),

        apple_services: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/apple_services.txt", "./rule_set/sukkaw_ruleset/apple_services.txt"),

        microsoft_cdn_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/microsoft_cdn.txt", "./rule_set/sukkaw_ruleset/microsoft_cdn_non_ip.txt"),
        microsoft_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/microsoft.txt", "./rule_set/sukkaw_ruleset/microsoft_non_ip.txt"),

        linkedin: ruleProvider("classical", "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/LinkedIn/LinkedIn.list", "./rule_set/blackmatrix7/linkedin.list"),

        lan_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/lan.txt", "./rule_set/sukkaw_ruleset/lan_non_ip.txt"),
        lan_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/ip/lan.txt", "./rule_set/sukkaw_ruleset/lan_ip.txt"),

        domestic_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/domestic.txt", "./rule_set/sukkaw_ruleset/domestic_non_ip.txt"),
        direct_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/direct.txt", "./rule_set/sukkaw_ruleset/direct_non_ip.txt"),
        domestic_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/ip/domestic.txt", "./rule_set/sukkaw_ruleset/domestic_ip.txt"),

        global_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/global.txt", "./rule_set/sukkaw_ruleset/global_non_ip.txt"),

        stream_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/ip/stream.txt", "./rule_set/sukkaw_ruleset/stream_ip.txt"),
        china_ip: ruleProvider("ipcidr", "https://ruleset.skk.moe/Clash/ip/china_ip.txt", "./rule_set/sukkaw_ruleset/china_ip.txt"),

        FakeIPWild: {type: "inline", behavior: "classical", payload: [
            "DOMAIN-WILDCARD,ntp?.*.com",
            "DOMAIN-WILDCARD,time?.*.com",
            "DOMAIN-WILDCARD,127.*.*.*.sslip.io",
            "DOMAIN-WILDCARD,127-*-*-*.sslip.io",
            "DOMAIN-WILDCARD,*.127.*.*.*.sslip.io",
            "DOMAIN-WILDCARD,*-127-*-*-*.sslip.io",
            "DOMAIN-WILDCARD,127.*.*.*.nip.io",
            "DOMAIN-WILDCARD,127-*-*-*.nip.io",
            "DOMAIN-WILDCARD,*.127.*.*.*.nip.io",
            "DOMAIN-WILDCARD,*-127-*-*-*.nip.io",
        ]},
        DNSPolicyWildSystem: {type: "inline", behavior: "classical", payload: ["DOMAIN-WILDCARD,stun?.l.google.com"]},
        DNSPolicyWildAliDNS: {type: "inline", behavior: "classical", payload: ["DOMAIN-WILDCARD,*.aliyunddos????.com", "DOMAIN-WILDCARD,upos-sz-mirrorali?.bilivideo.com", "DOMAIN-WILDCARD,upos-sz-mirrorali??.bilivideo.com"]},
        DNSPolicyWild360: {type: "inline", behavior: "classical", payload: ["DOMAIN-WILDCARD,*.qhimgs?.com", "DOMAIN-WILDCARD,*.qhres?.com"]},
        DNSPolicyWildByteDance: {type: "inline", behavior: "classical", payload: ["DOMAIN-WILDCARD,*.toutiao???.???"]},
        DNSPolicyWildDNSPod: {type: "inline", behavior: "classical", payload: ["DOMAIN-WILDCARD,upos-sz-mirrorcos?.bilivideo.com", "DOMAIN-WILDCARD,upos-sz-mirrorcos??.bilivideo.com"]},
        DNSPolicyWildBaidu: {type: "inline", behavior: "classical", payload: ["DOMAIN-WILDCARD,upos-sz-upcdnbd??.bilivideo.com"]},
    };

    for (const [key, name] of gameSets) {
        ruleProviders[key] = ruleProvider("classical", `https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/${name}/${name}.list`, `./rule_set/blackmatrix7/${key}.list`);
    }

    const rules = [

        ...customRules,

        "RULE-SET,awa_ads,REJECT",
        "RULE-SET,reject_non_ip,REJECT",
        "RULE-SET,reject_non_ip_no_drop,REJECT",
        "RULE-SET,reject_non_ip_drop,REJECT-DROP",
        "RULE-SET,reject_domainset,REJECT",

        "RULE-SET,cdn_domainset,国外网站",
        "RULE-SET,cdn_non_ip,国外网站",

        "RULE-SET,download_domainset,🥡 节点选择",
        "RULE-SET,download_non_ip,🥡 节点选择",

        "RULE-SET,apple_cdn,DIRECT",
        "RULE-SET,apple_cn_non_ip,DIRECT",

        "RULE-SET,apple_tv,国外网站",
        "RULE-SET,disney,Disney+",
        "RULE-SET,emby,Emby",
        "RULE-SET,netflix,Netflix",
        "RULE-SET,youtube,YouTube",
        "RULE-SET,youtube_music,YouTube",
        "RULE-SET,spotify,Spotify",

        "RULE-SET,stream_non_ip,国外网站",

        "RULE-SET,ai_non_ip,AI",

        "RULE-SET,telegram,Telegram",

        "RULE-SET,apple_services,Apple Service",

        "RULE-SET,microsoft_cdn_non_ip,DIRECT",
        "RULE-SET,microsoft_non_ip,Microsoft Service",

        ...gameSets.map(([key]) => `RULE-SET,${key},游戏`),

        "RULE-SET,linkedin,国外网站",

        "RULE-SET,lan_non_ip,DIRECT",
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

        "RULE-SET,domestic_non_ip,DIRECT",
        "RULE-SET,direct_non_ip,DIRECT",

        "RULE-SET,global_non_ip,🥡 节点选择",

        "RULE-SET,reject_ip,REJECT,no-resolve",
        "RULE-SET,lan_ip,DIRECT,no-resolve",
        "RULE-SET,stream_ip,国外网站,no-resolve",
        "RULE-SET,domestic_ip,DIRECT,no-resolve",
        "RULE-SET,china_ip,DIRECT,no-resolve",

        "IP-CIDR,192.0.2.0/24,DIRECT,no-resolve",
        "IP-CIDR,198.51.100.0/24,DIRECT,no-resolve",
        "IP-CIDR,203.0.113.0/24,DIRECT,no-resolve",
        "IP-CIDR,255.255.255.255/32,DIRECT,no-resolve",
        "IP-CIDR6,fd00::/8,DIRECT,no-resolve",
        "IP-CIDR6,ff00::/8,DIRECT,no-resolve",
        "IP-CIDR6,2001:db8::/32,DIRECT,no-resolve",
        "IP-CIDR6,2002::/16,DIRECT,no-resolve",

        "MATCH,漏网之鱼",
    ];

    params ["rule-providers"] = ruleProviders;
    params ["rules"] = rules;
}

const ALL_PROXIES_FILTER = "^(?=.*(.))(?!.*((?i)群|邀请|返利|循环|官网|客服|网站|网址|获取|订阅|流量|到期|机场|下次|版本|官址|备用|过期|已用|联系|邮箱|工单|贩卖|通知|倒卖|防止|国内|地址|频道|无法|说明|使用|提示|特别|访问|支持|教程|关注|更新|作者|加入|超时|收藏|福利|邀请|好友|失联|(\\b(USE|USED|TOTAL|EXPIRE|EMAIL|Panel|Channel|Author|Traffic)(\\d+)?\\b|(\\d{4}-\\d{2}-\\d{2}|\\dG)))).*$";

// 可直接导入的完整配置（订阅链接请自行替换）
const config = {

  mode: "rule",
  "mixed-port": 7897,
  "allow-lan": true,
  ipv6: true,
  "unified-delay": true,
  "tcp-concurrent": true,
  "log-level": "warning",
  "bind-address": "*",
  "find-process-mode": "strict",
  "keep-alive-interval": 15,
  "keep-alive-idle": 600,

  experimental: {
    "quic-go-disable-gso": true
  },

  // 安全提示：本文件位于公开仓库，凭据不具保密性；管理接口仅监听本机，按需在本地替换为强密码
  authentication: ["mihomo:colinyycc"],
  "skip-auth-prefixes": [
    "192.168.1.0/24",
    "192.168.31.0/24",
    "192.168.100.0/24",
    "127.0.0.1/8"
  ],

  "external-ui-url": "https://github.com/Zephyruso/zashboard/releases/latest/download/dist.zip",
  "external-ui": "ui",
  "external-controller": "127.0.0.1:9988",
  secret: "colinyycc",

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

  dns: {},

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
    "skip-domain": ["Mijia Cloud", "+.push.apple.com", "+.mzstatic.com", "+.icloud.com", "+.icloud-content.com", "gamecenter.apple.com"]
  },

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

  "proxy-providers": {
    MyMihomo: {
      type: "http",
      interval: 86400,
      proxy: "DIRECT",
      url: "替换订阅链接",
      "health-check": {
        enable: true,
        url: "http://www.gstatic.com/generate_204",
        interval: 300
      },
      filter: ALL_PROXIES_FILTER
    }
  },

  "proxy-groups": [],
  "rule-providers": {},
  rules: []
};

overwriteDns (config);
overwriteFakeIpFilter (config);
overwriteNameserverPolicy (config);
overwriteHosts (config);
overwriteTunnel (config);
overwriteProxyGroups (config);
overwriteRules (config);

module.exports = config;
