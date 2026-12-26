// Mihomo Party / Clash Verge Rev 覆写脚本（JavaScript）
// 配置作者：Colin(@ColinYYCC)
// 注释语法：JavaScript 注释（// 或 /* */）；main(params) 为覆写入口，文件末尾 module.exports 为可直接使用的完整配置
// 最近修订：2026-12-27
//
// 同一个文件有两段用途相同、数据同源的配置：
//   1. main(params)：Mihomo Party / Clash Verge Rev 的 JS 覆写脚本，按 MyLoon 蓝本覆写传入的 params；
//   2. module.exports：直接导入的完整 Mihomo 配置，DNS / hosts / 策略组 / 规则复用 main() 同款函数生成，避免两套数据漂移。

function main (params) {
    if (!params.proxies) return params;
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
        // 注：mihomo 已移除 global-client-fingerprint，client-fingerprint 只能按节点单独设置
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

// 覆写DNS（对齐 MyLoon：只使用 360 + AliDNS；respect-rules 保留）
function overwriteDns (params) {
    const dnsOptions = {
        enable: true,
        ipv6: true,
        // 官方 respect-rules 文档“强烈不建议和 prefer-h3 一起使用”，故不启用 prefer-h3
        "enhanced-mode": "fake-ip",
        "fake-ip-range": "198.18.0.1/16",
        // DNS 服务器自身的连接遵循分流规则；必须同时配置 proxy-server-nameserver
        "respect-rules": true,
        // 用于引导解析下面 DoH 服务器的域名，只能写 IP
        "default-nameserver": ["223.5.5.5", "101.226.4.6"],
        // 只使用 360 + AliDNS（MyLoon 的明文 101.226.4.6 / 223.6.6.6、DoQ quic://223.6.6.6:853 同源，这里统一用 DoH）
        nameserver: ["https://doh.360.cn/dns-query", "https://dns.alidns.com/dns-query"],
        // 解析节点服务器域名必须直连，使用 360 + AliDNS
        "proxy-server-nameserver": ["https://dns.alidns.com/dns-query", "https://doh.360.cn/dns-query"],
    };
    params.dns = { ...dnsOptions };
}

// 覆写DNS.Fake IP Filter（对齐 MyLoon real-ip 的完整域名集合：去掉银行域名，补 *.lan / *.local / localhost / captive.apple.com 等）
function overwriteFakeIpFilter (params) {
    // fake-ip 例外：完整对齐 MyLoon real-ip 的 57 条模式。
    // mihomo 默认 blacklist 模式只认 `+.` 与整个标签的 `*`（且只匹配一级），无法表达 Loon 的 glob；
    // 这里与 MyMihomo.yaml 一致，改用 fake-ip-filter-mode: rule + DOMAIN-WILDCARD（`*` 可跨点、`?` 匹配一个字符）。
    params.dns["fake-ip-filter-mode"] = "rule";
    params.dns["fake-ip-filter"] = [
        "DOMAIN-WILDCARD,*.lan,real-ip",
        "DOMAIN-WILDCARD,*.local,real-ip",
        "DOMAIN-WILDCARD,localhost,real-ip",
        "DOMAIN-WILDCARD,cable.auth.com,real-ip",
        "DOMAIN-WILDCARD,captive.apple.com,real-ip",
        "DOMAIN-WILDCARD,e.crashlytics.com,real-ip",
        "DOMAIN-WILDCARD,*.msftconnecttest.com,real-ip",
        "DOMAIN-WILDCARD,*.msftncsi.com,real-ip",
        "DOMAIN-WILDCARD,network-test.debian.org,real-ip",
        "DOMAIN-WILDCARD,detectportal.firefox.com,real-ip",
        "DOMAIN-WILDCARD,resolver1.opendns.com,real-ip",
        "DOMAIN-WILDCARD,stun.*,real-ip",
        "DOMAIN-WILDCARD,stun.syncthing.net,real-ip",
        "DOMAIN-WILDCARD,*.srv.nintendo.net,real-ip",
        "DOMAIN-WILDCARD,*.stun.playstation.net,real-ip",
        "DOMAIN-WILDCARD,xbox.*.microsoft.com,real-ip",
        "DOMAIN-WILDCARD,*.xboxlive.com,real-ip",
        "DOMAIN-WILDCARD,*.stun.twilio.com,real-ip",
        "DOMAIN-WILDCARD,*.turn.twilio.com,real-ip",
        "DOMAIN-WILDCARD,pool.ntp.org,real-ip",
        "DOMAIN-WILDCARD,*.pool.ntp.org,real-ip",
        "DOMAIN-WILDCARD,*.ntp.org.cn,real-ip",
        "DOMAIN-WILDCARD,ntp.*.com,real-ip",
        "DOMAIN-WILDCARD,ntp?.*.com,real-ip",
        "DOMAIN-WILDCARD,ntp.*.cn,real-ip",
        "DOMAIN-WILDCARD,ntp.*.org,real-ip",
        "DOMAIN-WILDCARD,ntp.*.gov,real-ip",
        "DOMAIN-WILDCARD,time.*.com,real-ip",
        "DOMAIN-WILDCARD,time?.*.com,real-ip",
        "DOMAIN-WILDCARD,time.*.apple.com,real-ip",
        "DOMAIN-WILDCARD,time.*.cn,real-ip",
        "DOMAIN-WILDCARD,time.*.gov,real-ip",
        "DOMAIN-WILDCARD,localhost.*.qq.com,real-ip",
        "DOMAIN-WILDCARD,localhost.*.weixin.qq.com,real-ip",
        "DOMAIN-WILDCARD,*.cmpassport.com,real-ip",
        "DOMAIN-WILDCARD,id6.me,real-ip",
        "DOMAIN-WILDCARD,open.e.189.cn,real-ip",
        "DOMAIN-WILDCARD,opencloud.wostore.cn,real-ip",
        "DOMAIN-WILDCARD,mdn.open.wo.cn,real-ip",
        "DOMAIN-WILDCARD,*.wosms.cn,real-ip",
        "DOMAIN-WILDCARD,*.jegotrip.com.cn,real-ip",
        "DOMAIN-WILDCARD,*.icitymobile.mobi,real-ip",
        "DOMAIN-WILDCARD,PDC._msDCS.*.*,real-ip",
        "DOMAIN-WILDCARD,DC._msDCS.*.*,real-ip",
        "DOMAIN-WILDCARD,GC._msDCS.*.*,real-ip",
        "DOMAIN-WILDCARD,apple.com,real-ip",
        "DOMAIN-WILDCARD,*.apple.com,real-ip",
        "DOMAIN-WILDCARD,icloud.com,real-ip",
        "DOMAIN-WILDCARD,*.icloud.com,real-ip",
        "DOMAIN-WILDCARD,127.*.*.*.sslip.io,real-ip",
        "DOMAIN-WILDCARD,127-*-*-*.sslip.io,real-ip",
        "DOMAIN-WILDCARD,*.127.*.*.*.sslip.io,real-ip",
        "DOMAIN-WILDCARD,*-127-*-*-*.sslip.io,real-ip",
        "DOMAIN-WILDCARD,127.*.*.*.nip.io,real-ip",
        "DOMAIN-WILDCARD,127-*-*-*.nip.io,real-ip",
        "DOMAIN-WILDCARD,*.127.*.*.*.nip.io,real-ip",
        "DOMAIN-WILDCARD,*-127-*-*-*.nip.io,real-ip",
    ];
}

// 覆写DNS.Nameserver Policy
function overwriteNameserverPolicy (params) {
    const nameserverPolicy = {
        // > Modify Contents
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

        // > Router Admin Panel
        "+.id.ui.direct": "system",
        // "unifi.ui.com": "system",
        "unifi.local": "system",
        // "network.unifi.ui.com": "system",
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

        // > Apple
        // refer: https://support.apple.com/zh-cn/HT210060
        "networking.apple": "https://doh.dns.apple.com/dns-query",
        // "+.apple.com": "https://doh.dns.apple.com/dns-query", // MyLoon 已注释，保持一致
        "+.icloud.com": "https://doh.dns.apple.com/dns-query",

        // > Alphabet
        // refer: https://developers.google.com/speed/public-dns/docs/doh?hl=zh-cn
        // "+.google": "https://dns.google/dns-query",
        // "+.google.com": "https://dns.google/dns-query",
        // "+.google.com.??": "https://dns.google/dns-query",
        // "+.goog": "https://dns.google/dns-query",
        // "+.gstatic.com": "https://dns.google/dns-query",
        // "+.ggpht.com": "https://dns.google/dns-query",
        // "+.googleusercontent.com": "https://dns.google/dns-query",
        // "+.googleapis.com": "https://dns.google/dns-query",
        // "+.1e100.net": "https://dns.google/dns-query",
        // "+.youtube": "https://dns.google/dns-query",
        // "+.youtube.com": "https://dns.google/dns-query",
        // "+.ytimg.com": "https://dns.google/dns-query",
        // "+.googlevideo.com": "https://dns.google/dns-query",
        // "+.gvt?.com": "https://dns.google/dns-query",
        // "+.recaptcha.net": "https://dns.google/dns-query",
        // "+.gmail.com": "https://dns.google/dns-query",
        // "+.googlesource.com": "https://dns.google/dns-query",
        // "+.googleadservices.com": "https://dns.google/dns-query",
        // "+.doubleclick.net": "https://dns.google/dns-query",
        // "+.adsense.com": "https://dns.google/dns-query",
        // "+.adsensecustomsearchads.com": "https://dns.google/dns-query",
        // "+.adsenseformobileapps.com": "https://dns.google/dns-query",
        // "+.gle": "https://dns.google/dns-query",
        // "goo.gl": "https://dns.google/dns-query",

        // > Cloudflare
        // refer: https://developers.cloudflare.com/1.1.1.1/encryption/dns-over-https/make-api-requests/
        // "+.cloudflare.com": "https://cloudflare-dns.com/dns-query",
        // "+.cloudflarestream.com": "https://cloudflare-dns.com/dns-query",
        // "+.cloudflareclient.com": "https://cloudflare-dns.com/dns-query",
        // "+.cloudflareinsights.com": "https://cloudflare-dns.com/dns-query",
        // "+.every1dns.net": "https://cloudflare-dns.com/dns-query",
        // "+.cloudflaressl.com": "https://cloudflare-dns.com/dns-query",
        // "+.cloudflare-dns.com": "https://cloudflare-dns.com/dns-query",
        // "+.workers.dev": "https://cloudflare-dns.com/dns-query",

        // > 阿里巴巴
        // refer: https://www.alidns.com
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

        // > 阿里云
        "+.aliyun.*": "https://dns.alidns.com/dns-query",
        "+.aliyuncdn.*": "https://dns.alidns.com/dns-query",
        "+.aliyuncs.com": "https://dns.alidns.com/dns-query",
        "+.aliyundrive.com": "https://dns.alidns.com/dns-query",
        "+.aliyundun.com": "https://dns.alidns.com/dns-query",
        "+.aliyundunwaf.com": "https://dns.alidns.com/dns-query",
        "+.aliyun-inc.com": "https://dns.alidns.com/dns-query",

        // > 蚂蚁集团
        // refer: https://www.alidns.com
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

        // > 腾讯
        // refer: https://www.dnspod.cn/products/publicdns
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

        // > 百度
        // refer: https://dudns.baidu.com/support/localdns/Address/index.html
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

        // >360
        // refer: https://sdns.360.net/dnsPublic.html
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

        // > Bytedance
        // refer: https://www.volcengine.com/docs/6758/179060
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

        // > BiliBili
        "upos-sz-mirrorali.bilivideo.com": "https://dns.alidns.com/dns-query",
        "upos-sz-mirrorbos.bilivideo.com": "180.76.76.76",
        "upos-sz-mirrorcos.bilivideo.com": "https://doh.pub/dns-query",
        "upos-sz-upcdntx.bilivideo.com": "https://doh.pub/dns-query",

        // > 🇨🇳 CHN
        // CNNIC SDNS
        // "+.gov.cn": "1.2.4.8",
        // "+.政务": "1.2.4.8",

        // > 🇭🇰 HKG
        // PCCW Enterprises Limited
        // "+.pccw.com": "dns1.pccw.com",
        // "+.1010.com.hk": "dns1.pccw.com",
        // "+.hkcsl.com": "dns1.pccw.com",
        // "+.theclub.com.hk": "dns1.pccw.com",
        // "+.now.com": "dns2.pccw.com",
        // "+.nowe.com": "dns2.pccw.com",
        // "+.now-tv.com": "dns2.pccw.com",
        // "+.moov.hk": "dns3.pccw.com",
        // "+.viu.com": "dns3.pccw.com",
        // "+.viu.tv": "dns3.pccw.com",
        // Hong Kong Cable Television Limited
        // "+.hkcable.com.hk": "dns1.hkcable.com.hk",
        // "+.i-cable.com": "dns2.hkcable.com.hk",
        // "+.cabletv.com.hk": "dns2.hkcable.com.hk",
        // KDDI Hong Kong Limited
        // "+.hk.kddi.com": "apple.kdd.net.hk",

        // > 🇹🇼 TWN
        // 中华电信
        "+.cht.com.tw": "https://dns.hinet.net/dns-query",
        "+.hinet.net": "https://dns.hinet.net/dns-query",
        "+.emome.net": "https://dns.hinet.net/dns-query",
        // So-net
        // "so-net.net.tw": "ns1.so-net.net.tw",
        // "so-net.tw": "ns1.so-net.net.tw",
        // Taiwan Network Information Center
        "+.tw": "https://dns.twnic.tw/dns-query",
        "+.taipei": "https://dns.twnic.tw/dns-query",

        // > 🇺🇸 USA
        // Hurricane Electric
        "+.he.net": "https://ordns.he.net/dns-query",

        // > DNS 策略通配（mihomo 域名 trie 不支持 ? / 段内 *；改用内联 rule-set + DOMAIN-WILDCARD 精确表达，同 MyMihomo）
        "rule-set:DNSPolicyWildSystem": "system",
        "rule-set:DNSPolicyWildAliDNS": "https://dns.alidns.com/dns-query",
        "rule-set:DNSPolicyWild360": "https://doh.360.cn/dns-query",
        "rule-set:DNSPolicyWildByteDance": "180.184.1.1",
        "rule-set:DNSPolicyWildDNSPod": "https://doh.pub/dns-query",
        "rule-set:DNSPolicyWildBaidu": "180.76.76.76"
    };
    params.dns["nameserver-policy"] = nameserverPolicy;
}

// 覆写hosts（只放固定 IP 映射；DNS 服务器地址属于 nameserver-policy，不再错误地写进 hosts）
function overwriteHosts (params) {
    const hosts = {
        // > IPv6
        "ip6-localhost": "::1",
        "ip6-loopback": "::1",
        "ip6-localnet": "fe00::0",
        "ip6-mcastprefix": "ff00::0",
        "ip6-allnodes": "ff02::1",
        "ip6-allrouters": "ff02::2",
        "ip6-allhosts": "ff02::3",

        // > Encrypted DNS（MyLoon [Host] 的固定 IP 映射）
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

        // > Modify Contents
        // Firebase Cloud Messaging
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
        // Google CDN（MyLoon 已注释，保持注释）
        // "dl.google.com": "180.163.151.161",
        // "dl.l.google.com": "180.163.151.161",
    };
    params.hosts = hosts;
}

// 覆写Tunnel
function overwriteTunnel (params) {
    const tunnelOptions = {
        enable: true,
        stack: "system",
        // 不显式写 device：macOS 使用 utun<N>，让 mihomo 自动选择接口（官方 tun.device 文档）
        "dns-hijack": ["any:53", "tcp://any:53"],
        "auto-route": true,
        "auto-detect-interface": true,
        "strict-route": true,
        // 根据自己环境来看要排除哪些网段
        "route-exclude-address": [],
    };
    params.tun = { ...tunnelOptions };
}

// 覆写代理组（名称、候选顺序、测速参数、图标对齐 MyLoon；保留 Myparty 原有的英国 / 法国 / 德国节点组）
function overwriteProxyGroups (params) {
    const testUrl = "http://www.gstatic.com/generate_204";

    // 节点筛选正则：直接沿用 MyLoon [Remote Filter] 的 lookbehind 边界版（mihomo 的 regexp2 支持）。
    // 英国 / 法国 / 德国为 Myparty 客户端保留的地区组，按同样的写法补充。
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
        // Myparty 客户端特有地区组（MyLoon 无）
        ["英国节点", "UK", "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/United_Kingdom.png"],
        ["法国节点", "FR", "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/France.png"],
        ["德国节点", "DE", "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Rounded_Rectangle/Germany.png"],
    ];
    const allRegionNames = regionDefs.map(([name]) => name);
    const sixRegionNames = allRegionNames.slice(0, 6);

    const groups = [
        // > 配置分流
        {
            name: "🥡 节点选择",
            type: "select",
            icon: "https://raw.githubusercontent.com/fmz200/wool_scripts/main/icons/apps/Loon_27.png",
            proxies: ["🎲 自动选择", "🔯 故障转移", "🔮 负载均衡", ...allRegionNames, "DIRECT"],
        },
        // > 分流策略组
        {
            name: "国外网站",
            type: "select",
            icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Social_Media/Twitter.png",
            proxies: ["🎲 自动选择", "🔯 故障转移", "🔮 负载均衡", ...allRegionNames, "DIRECT"],
        },
        {
            name: "Telegram",
            type: "select",
            icon: "https://github.com/ColinYYCC/Network-Tool/raw/main/Resource/Logo/PNG/telegram.png",
            proxies: ["🎲 自动选择", "🔯 故障转移", "🔮 负载均衡", ...allRegionNames, "DIRECT"],
        },
        {
            name: "Apple Service",
            type: "select",
            icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Social_Media/Apple.png",
            proxies: ["DIRECT", "🎲 自动选择", "🔯 故障转移", "🔮 负载均衡", ...sixRegionNames],
        },
        {
            name: "AI",
            type: "select",
            icon: "https://github.com/ColinYYCC/Network-Tool/raw/main/Resource/Logo/PNG/AutoClaw-108.png",
            proxies: ["美国节点", "日本节点", "狮城节点", "韩国节点", "台湾节点", "香港节点"],
        },
        {
            // MyLoon 无微软专属组；Myparty 原有，保留为客户端特有组，候选顺序与 Apple Service 一致
            name: "Microsoft Service",
            type: "select",
            icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Universal/Microsoft.png",
            proxies: ["DIRECT", "🎲 自动选择", "🔯 故障转移", "🔮 负载均衡", ...sixRegionNames],
        },
        // > 媒体策略组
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
            proxies: ["DIRECT", "Game", "🎲 自动选择", "🔯 故障转移", "🔮 负载均衡"],
        },
        // > 白名单模式 PROXY, 黑名单模式 DIRECT
        {
            name: "漏网之鱼",
            type: "select",
            icon: "https://raw.githubusercontent.com/Semporia/Hand-Painted-icon/master/Social_Media/Snapfish.png",
            proxies: ["🎲 自动选择", "🔯 故障转移", "🔮 负载均衡", ...allRegionNames, "DIRECT"],
        },
        // > 自动选择（隐藏组；include-all + MyLoon 的 All 正则，等价于旧版的「全部节点」）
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

    // > 地区策略组（隐藏；url-test 300s / tolerance 100，对齐 MyLoon）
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

    // > 游戏节点（MyLoon [Remote Filter] Game；供「游戏」组候选 Game 使用）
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

// 覆写规则（顺序对齐 MyLoon：自定义 → ADs → CDN → Apple CN → 海外媒体 → Streaming → AI → Telegram → Apple 服务 → 游戏 → 社交 → 内网 → 中国直连 → 国外网站 → IP 规则 → MATCH）
function overwriteRules (params) {
    // ---- 1. 自定义规则（本地规则优先，对应 MyLoon [Rule]）----
    const customRules = [
        // 邮件服务默认端口
        "DST-PORT,25,DIRECT",
        "DST-PORT,110,DIRECT",
        "DST-PORT,143,DIRECT",
        "DST-PORT,465,DIRECT",
        "DST-PORT,587,DIRECT",
        // NTP 服务默认端口
        "AND,((DOMAIN,time-ios.apple.com),(DST-PORT,123)),DIRECT",
        "AND,((DOMAIN,time.apple.com),(DST-PORT,123)),DIRECT",
        // Zoom
        "DOMAIN-SUFFIX,zoom.us,国外网站",
        // Todesk
        "DOMAIN-KEYWORD,todesk,DIRECT",
        // AnyViewer
        "DOMAIN-KEYWORD,anyviewer,DIRECT",
        // 环球慧思
        "DOMAIN-SUFFIX,globalwits.cn,DIRECT",
        // Web Controller 网页控制器规则
        // > Surge
        "DOMAIN,yasd.royli.dev,DIRECT",
        // > Clash
        "DOMAIN,clash.razord.top,DIRECT",
        "DOMAIN,yacd.haishan.me,DIRECT",
        // > BoxJs
        "DOMAIN,boxjs.com,DIRECT",
        "DOMAIN,boxjs.net,DIRECT",
        // > Sub-Store
        "DOMAIN-SUFFIX,vercel.app,国外网站",
        // 保留地址兜底：LAN / 组播 / 本机段已由远程规则 lan_ip → DIRECT 覆盖，以下 3 条 Sukka 未收录
        "IP-CIDR,198.19.0.0/24,DIRECT,no-resolve",
        "IP-CIDR,240.0.0.0/4,DIRECT,no-resolve",
        "IP-CIDR6,100::/64,DIRECT,no-resolve",
        // TestFlight：插件「自动加入TestFlight」的 PROXY 未指定会回落全局首节点，本地规则优先接管
        "DOMAIN,testflight.apple.com,🎲 自动选择",

        // ---- 以下为 Myparty 原有的本地规则（保留）----
        "DOMAIN-SUFFIX,deepl.com,DIRECT",
        // AdGuard
        "DOMAIN,injections.adguard.org,DIRECT",
        "DOMAIN,local.adguard.org,DIRECT",
        // Client / Proxy（进程名含 * 须用 PROCESS-NAME-WILDCARD：mihomo 的 PROCESS-NAME 只做精确匹配）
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
        // Downloader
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
    ];

    // ---- 规则集与规则 ----
    // 规则集统一通过 🥡 节点选择 下载（原「手动切换」改名）；拉取失败时可在面板切换该组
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
        // > ADs
        awa_ads: ruleProvider("domain", "https://cdn.jsdelivr.net/gh/TG-Twilight/AWAvenue-Ads-Rule@main/Filters/AWAvenue-Ads-Rule-Clash.yaml", "./rule_set/awa_ads.yaml", "yaml"),
        reject_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/reject.txt", "./rule_set/sukkaw_ruleset/reject_non_ip.txt"),
        reject_non_ip_no_drop: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/reject-no-drop.txt", "./rule_set/sukkaw_ruleset/reject_non_ip_no_drop.txt"),
        reject_non_ip_drop: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/reject-drop.txt", "./rule_set/sukkaw_ruleset/reject_non_ip_drop.txt"),
        reject_url_regex: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/reject-url-regex.txt", "./rule_set/sukkaw_ruleset/reject_url_regex.txt"),
        reject_domainset: ruleProvider("domain", "https://ruleset.skk.moe/Clash/domainset/reject.txt", "./rule_set/sukkaw_ruleset/reject_domainset.txt"),
        reject_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/ip/reject.txt", "./rule_set/sukkaw_ruleset/reject_ip.txt"),

        // > CDN 静态资源
        cdn_domainset: ruleProvider("domain", "https://ruleset.skk.moe/Clash/domainset/cdn.txt", "./rule_set/sukkaw_ruleset/cdn_domainset.txt"),
        cdn_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/cdn.txt", "./rule_set/sukkaw_ruleset/cdn_non_ip.txt"),

        // > 软件更新 / 操作系统下载（Myparty 原有分类）
        download_domainset: ruleProvider("domain", "https://ruleset.skk.moe/Clash/domainset/download.txt", "./rule_set/sukkaw_ruleset/download_domainset.txt"),
        download_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/download.txt", "./rule_set/sukkaw_ruleset/download_non_ip.txt"),

        // > Apple CN 域名
        apple_cdn: ruleProvider("domain", "https://ruleset.skk.moe/Clash/domainset/apple_cdn.txt", "./rule_set/sukkaw_ruleset/apple_cdn.txt"),
        apple_cn_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/apple_cn.txt", "./rule_set/sukkaw_ruleset/apple_cn_non_ip.txt"),

        // > 海外媒体
        apple_tv: ruleProvider("classical", "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/AppleTV/AppleTV.list", "./rule_set/blackmatrix7/apple_tv.list"),
        disney: ruleProvider("classical", "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Disney/Disney.list", "./rule_set/blackmatrix7/disney.list"),
        emby: ruleProvider("classical", "https://raw.githubusercontent.com/Repcz/Tool/X/Surge/Rules/Emby.list", "./rule_set/emby.list"),
        netflix: ruleProvider("classical", "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Netflix/Netflix.list", "./rule_set/blackmatrix7/netflix.list"),
        youtube: ruleProvider("classical", "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/YouTube/YouTube.list", "./rule_set/blackmatrix7/youtube.list"),
        youtube_music: ruleProvider("classical", "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/YouTubeMusic/YouTubeMusic.list", "./rule_set/blackmatrix7/youtube_music.list"),
        spotify: ruleProvider("classical", "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Spotify/Spotify.list", "./rule_set/blackmatrix7/spotify.list"),

        // > Streaming 国际流媒体
        stream_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/stream.txt", "./rule_set/sukkaw_ruleset/stream_non_ip.txt"),

        // > AI
        ai_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/ai.txt", "./rule_set/sukkaw_ruleset/ai_non_ip.txt"),

        // > Telegram（LucaLin233 新源，TEXT 格式；文件内已包含 IP / IP-ASN / PROCESS-NAME 规则，旧 telegram_ip 已删除）
        telegram: ruleProvider("classical", "https://raw.githubusercontent.com/LucaLin233/Proxy/refs/heads/main/surge/rules/telegram.list", "./rule_set/telegram.list"),

        // > Apple 服务
        apple_services: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/apple_services.txt", "./rule_set/sukkaw_ruleset/apple_services.txt"),

        // > 微软服务（Myparty 原有分类）
        microsoft_cdn_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/microsoft_cdn.txt", "./rule_set/sukkaw_ruleset/microsoft_cdn_non_ip.txt"),
        microsoft_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/microsoft.txt", "./rule_set/sukkaw_ruleset/microsoft_non_ip.txt"),

        // > 社交
        linkedin: ruleProvider("classical", "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/LinkedIn/LinkedIn.list", "./rule_set/blackmatrix7/linkedin.list"),

        // > 内网 / 局域网
        lan_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/lan.txt", "./rule_set/sukkaw_ruleset/lan_non_ip.txt"),
        lan_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/ip/lan.txt", "./rule_set/sukkaw_ruleset/lan_ip.txt"),

        // > 中国直连
        domestic_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/domestic.txt", "./rule_set/sukkaw_ruleset/domestic_non_ip.txt"),
        direct_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/direct.txt", "./rule_set/sukkaw_ruleset/direct_non_ip.txt"),
        domestic_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/ip/domestic.txt", "./rule_set/sukkaw_ruleset/domestic_ip.txt"),

        // > 国外网站
        global_non_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/non_ip/global.txt", "./rule_set/sukkaw_ruleset/global_non_ip.txt"),

        // > IP 规则
        stream_ip: ruleProvider("classical", "https://ruleset.skk.moe/Clash/ip/stream.txt", "./rule_set/sukkaw_ruleset/stream_ip.txt"),
        china_ip: ruleProvider("ipcidr", "https://ruleset.skk.moe/Clash/ip/china_ip.txt", "./rule_set/sukkaw_ruleset/china_ip.txt"),

        // > DNS 策略通配（仅被 nameserver-policy 的 rule-set: 引用，不进入路由 rules；同 MyMihomo）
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
        // ---- 自定义规则 ----
        ...customRules,

        // ---- ADs（不再保留 QUIC 拦截：改由节点参数 block-quic 处理）----
        "RULE-SET,awa_ads,REJECT",
        "RULE-SET,reject_non_ip,REJECT",
        "RULE-SET,reject_non_ip_no_drop,REJECT",
        "RULE-SET,reject_non_ip_drop,REJECT-DROP",
        "RULE-SET,reject_url_regex,REJECT",
        "RULE-SET,reject_domainset,REJECT",

        // ---- CDN ----
        "RULE-SET,cdn_domainset,国外网站",
        "RULE-SET,cdn_non_ip,国外网站",

        // ---- 软件更新 / 系统下载 ----
        "RULE-SET,download_domainset,🥡 节点选择",
        "RULE-SET,download_non_ip,🥡 节点选择",

        // ---- Apple CN ----
        "RULE-SET,apple_cdn,DIRECT",
        "RULE-SET,apple_cn_non_ip,DIRECT",

        // ---- 海外媒体 ----
        "RULE-SET,apple_tv,国外网站",
        "RULE-SET,disney,Disney+",
        "RULE-SET,emby,Emby",
        "RULE-SET,netflix,Netflix",
        "RULE-SET,youtube,YouTube",
        "RULE-SET,youtube_music,YouTube",
        "RULE-SET,spotify,Spotify",

        // ---- Streaming 国际流媒体 ----
        "RULE-SET,stream_non_ip,国外网站",

        // ---- AI ----
        "RULE-SET,ai_non_ip,AI",

        // ---- Telegram ----
        "RULE-SET,telegram,Telegram",

        // ---- Apple 服务 ----
        "RULE-SET,apple_services,Apple Service",

        // ---- 微软服务（Myparty 原有）----
        "RULE-SET,microsoft_cdn_non_ip,DIRECT",
        "RULE-SET,microsoft_non_ip,Microsoft Service",

        // ---- 游戏 ----
        ...gameSets.map(([key]) => `RULE-SET,${key},游戏`),

        // ---- 社交 ----
        "RULE-SET,linkedin,国外网站",

        // ---- 内网 / 局域网（非 IP 部分）----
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

        // ---- 中国直连 ----
        "RULE-SET,domestic_non_ip,DIRECT",
        "RULE-SET,direct_non_ip,DIRECT",

        // ---- 国外网站 ----
        "RULE-SET,global_non_ip,🥡 节点选择",

        // ---- IP 规则（全部排在非 IP 规则之后）----
        "RULE-SET,reject_ip,REJECT,no-resolve",
        "RULE-SET,lan_ip,DIRECT,no-resolve",
        "RULE-SET,stream_ip,国外网站,no-resolve",
        "RULE-SET,domestic_ip,DIRECT,no-resolve",
        "RULE-SET,china_ip,DIRECT,no-resolve",
        // 保留地址兜底（MyLoon 的 198.19.0.0/24、240.0.0.0/4、100::/64 已放在自定义规则；以下沿用 Myparty 原有）
        "IP-CIDR,192.0.2.0/24,DIRECT,no-resolve",
        "IP-CIDR,198.51.100.0/24,DIRECT,no-resolve",
        "IP-CIDR,203.0.113.0/24,DIRECT,no-resolve",
        "IP-CIDR,255.255.255.255/32,DIRECT,no-resolve",
        "IP-CIDR6,fd00::/8,DIRECT,no-resolve",
        "IP-CIDR6,ff00::/8,DIRECT,no-resolve",
        "IP-CIDR6,2001:db8::/32,DIRECT,no-resolve",
        "IP-CIDR6,2002::/16,DIRECT,no-resolve",

        // ---- FINAL ----
        "MATCH,漏网之鱼",
    ];

    params ["rule-providers"] = ruleProviders;
    params ["rules"] = rules;
}

/**
 * 以下是可直接导入的完整 Mihomo 配置（module.exports）
 * 由旧版「YAML 配置转换」而来；DNS / hosts / 策略组 / 规则改为复用 main() 的同一套覆写函数生成，
 * 因此与 JS 覆写脚本保持同源。订阅链接等个人信息仍需自行替换。
 */

// 节点筛选：MyLoon [Remote Filter] 的 All 正则（lookbehind 版，mihomo regexp2 支持）
const ALL_PROXIES_FILTER = "^(?=.*(.))(?!.*((?i)群|邀请|返利|循环|官网|客服|网站|网址|获取|订阅|流量|到期|机场|下次|版本|官址|备用|过期|已用|联系|邮箱|工单|贩卖|通知|倒卖|防止|国内|地址|频道|无法|说明|使用|提示|特别|访问|支持|教程|关注|更新|作者|加入|超时|收藏|福利|邀请|好友|失联|(\\b(USE|USED|TOTAL|EXPIRE|EMAIL|Panel|Channel|Author|Traffic)(\\d+)?\\b|(\\d{4}-\\d{2}-\\d{2}|\\dG)))).*$";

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
  "find-process-mode": "strict",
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

  // DNS / hosts：由下方复用的 overwriteDns / overwriteFakeIpFilter / overwriteNameserverPolicy / overwriteHosts 填充
  dns: {},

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

  // 节点订阅（请把 url 换成自己的订阅链接）
  "proxy-providers": {
    MyMihomo: {
      type: "http",
      interval: 86400,
      proxy: "DIRECT",
      url: "替换订阅链接", // 请在此处替换你的订阅链接
      "health-check": {
        enable: true,
        url: "http://www.gstatic.com/generate_204",
        interval: 300
      },
      filter: ALL_PROXIES_FILTER
    }
  },

  // 以下四块由 main() 同款覆写函数填充，见文件末尾
  "proxy-groups": [],
  "rule-providers": {},
  rules: []
};

// 与 main(params) 复用同一套覆写逻辑，保证导出配置与 JS 覆写脚本一致
overwriteDns (config);
overwriteFakeIpFilter (config);
overwriteNameserverPolicy (config);
overwriteHosts (config);
overwriteProxyGroups (config);
overwriteRules (config);

module.exports = config;
