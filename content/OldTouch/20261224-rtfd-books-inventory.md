---
title: "钩陈/ 俺在 RTFD.org 上的那些在线图书"
summary: "顺着《乱入 OpenResty 手册!》重查当年发布到 ReadTheDocs (RTFD.org) 的全部图书: 逐一核实维护者与源仓库, 找出 14 本至今仍可直接在线阅读的图书, 以及失效的 Bitbucket/Google Code 仓库对应的 GitHub 存档"
date: "2026-12-24"
tags:
  - "OldTouch"
  - "RTFD"
  - "Sphinx"
  - "reStructuredText"
  - "OpenResty"
  - "OBP"
---

# 钩陈/ 俺在 RTFD.org 上的那些在线图书
> 从 2012 年的《乱入 OpenResty 手册!》出发, 把散落在 RTFD 上的个人图书全部翻出来对了一遍账

最近聊起能用 Lua 做动态配置和动态业务的 Web 服务器, 忽然想起 12 年前后俺给 OpenResty 写的那本入门小册子:

- 《乱入 OpenResty 手册!》 (`chaos2openresty`)
- 在线地址: https://chaos2openresty.readthedocs.io/zh-cn/latest/

有意思的一点: 它到现在居然还能直接打开, 版本号还停在 `2.1.130619`, 页面上清清楚楚写着 Sphinx 生成的文档信息;

顺手顺着这条线索, 把俺当年发布到 RTFD.org (也就是 Read the Docs) 的所有图书全部挖了一遍;

## RTFD.org 是啥, 为啥老码农叫它 RTFD

很多人只记得 `readthedocs.org` 这个正名, 其实它早年有个极简短域名: **RTFD.org**;

在俺 2014 年写的《迁出RTFD.org》 (https://blog.zoomquiet.io/jump-into-7niu.html) 里还专门给它正过名:

- 正名 `readthedocs.org`
- 别名儿 `RTFD.org`

为啥对它感情这么深? 用现在的眼光看, 它就是最早期的"文档即代码"云服务:

- 自动绑定任意一个 Git/Mercurial 仓库里的 Sphinx 工程;
- 通过提交 webhook 事件自动同步, 自动编译;
- 自动发布 HTML (甚至当时还能自动编出 epub);
- 完全 0 服务器运维, 免费, 还支持绑自有域名;

对于 2010 年代初想用 **reStructuredText + Sphinx** 写书的人来说, 这就是梦中情站; 当年俺在 OBP (OpenBookProjects, 开放图书计划) 里推动的多人协同写书流程, 整套都是围着它搭起来的:

- 主仓库放 Bitbucket (当年 Mercurial 大本营, Git 支持早期不如 Bitbucket 普及);
- 定制 Sphinx 模板, 在每页段落旁边放可点击的小气泡图标 (`comment.js`), 点一下就跳到 issue 收集平台提勘误;
- 每页尾部再挂 Disqus 做读者评注;
- 左侧用思维导图 (`obp.zoomquiet.org` 的 Graphviz 索引图) 把原创和翻译书目串成一张大地图;

## 当年为啥"迁出 RTFD"

既然这么好用, 为啥后来写了篇《迁出RTFD.org》?

2013 年底到 2014 年初, RTFD 出了大规模构建故障: 所有新书推送后, 构建任务全卡在 `triggered` 状态不动弹了 (对应上游 issue #435 和 #592);

俺当时去 ECUG 2013 年会 (无责任报道活动现场) 听说了七牛云存储, 就顺势折腾了一轮搬家:

1. 开七牛 bucket, 本地编译 Sphinx HTML 后用脚本自动同步上去;
2. 生成的是 `chaos2.qiniudn.com`, `rtfd.qiniudn.com` 这类二级域名;
3. 想绑自己的域名 (比如 `chaos.zoomquiet.io`), 结果卡在备案审核失败 (没 ICP 备案号七牛不让绑);
4. 最后没办法, 只能在自个儿的服务器上用 Nginx 做反向代理, 后来也用过 `chaos2.zoomquiet.top/<子目录>/build/html/` 这类路径分发;

不过 RTFD 那边虽然后续构建停了, **已经编译出来的旧版本静态 HTML 一直留在它的 CDN 上**; 所以十多年后的今天, 大部分老书居然还活着;

## 盘点结果: 14 本至今可以直接阅读的图书

这次核查没有靠转载列表瞎猜, 而是按三条证据链交叉对过:

1. **维护者归属**: 确认 RTFD 项目维护者包含俺的 RTFD 账号 `ZoomQuiet` (内部用户 ID `719`); 通过 RTFD API v2 的 `users` 字段, 以及 Wayback Machine 存档的 RTFD 项目页 `/profiles/ZoomQuiet/` 链接核实;
2. **源仓库**: 直接读 RTFD 项目配置里真实绑定的 `repo` 字段, 而不是只找同名仓库 (好几个仓库在组织名下, 不在个人名下);
3. **在线可读性**: 逐个请求 `*.readthedocs.io` 上的实际页面确认能正常打开;

下面按原创和翻译两大类, 把全部 14 本列出来;

### 一, 原创图书 (7 本)

#### 1. 乱入 OpenResty 手册! (`chaos2openresty`)
- 在线阅读: https://chaos2openresty.readthedocs.io/zh-cn/latest/
- RTFD 绑定仓库: https://github.com/OpenBookProjects/chaos2openresty
- 备注: 俺个人名下也有一份同名仓库 https://github.com/ZoomQuiet/chaos2openresty ; 书里的实战是把金山网址云安全 API 包装成 Nginx 接口服务, 配套代码在 https://github.com/ZoomQuiet/urisaok/tree/openresty

#### 2. 42分钟乱入 GAE (with go1) (`chaos2go1`)
- 在线阅读: https://chaos2go1.readthedocs.io/en/latest/
- RTFD 绑定仓库: https://github.com/ZoomQuiet/chaos2go1
- 备注: OBP 组织下还有一份副本 https://github.com/OpenBookProjects/chaos2go1

#### 3. 乱入 node.js 手册! (`chaos2node`)
- 在线阅读: https://chaos2node.readthedocs.io/en/latest/
- RTFD 绑定仓库: https://github.com/ZoomQuiet/chaos2node

#### 4. 42分钟乱入 SAE 手册! (`chaos2sae`)
- 在线阅读: https://chaos2sae.readthedocs.io/en/latest/
- RTFD 绑定仓库: https://github.com/ZoomQuiet/chaos2sae
- 备注: 讲的是用 Bottle 框架快速开发部署到新浪 SAE

#### 5. 42分钟乱入 wechat 手册! (`chaos2wechat`)
- 在线阅读: https://chaos2wechat.readthedocs.io/en/latest/
- RTFD 绑定仓库: https://github.com/ZoomQuiet/chaos2wechat
- 备注: 2013 年写的 42 分钟快速实现微信自动应答服务

#### 6. 乱入 crx 手册! (`chaos2crx`)
- 在线阅读: https://chaos2crx.readthedocs.io/en/latest/
- RTFD 绑定仓库: https://github.com/lb-crx/chaos2crx
- 备注: 42 分钟完成猎豹浏览器插件 (crx) 开发, 放在 `lb-crx` 组织下

#### 7. 可爱的Python (`lovelypython`)
- 在线阅读: https://lovelypython.readthedocs.io/en/latest/
- RTFD 原绑定仓库: `https://bitbucket.org/ZoomQuiet/obp.lovelypython` (Bitbucket 已失效, 返回 404)
- 现存 GitHub 相关仓库: https://github.com/OpenBookProjects/LovelyPython (这是当年的课程内容与练习仓库, 包含 `CDays`/`KDays`/`PCS`/`exercise` 等目录, 不是 RTFD 原 Sphinx 工程本身)

### 二, 文档翻译, 参考手册与工具书 (7 本)

#### 8. Sphinx 手册中文版 (`sphinx-doc-zh`)
- 在线阅读: https://sphinx-doc-zh.readthedocs.io/en/latest/
- RTFD 原绑定仓库: `http://bitbucket.org/ZoomQuiet/sphinx_zh` (分支 `doc-zh`, Bitbucket 仓库已不可公开访问)
- 现存 GitHub 镜像: https://github.com/ZoomQuiet/sphinx-doc-zh (以及组织副本 https://github.com/OpenBookProjects/sphinx-doc-zh )

#### 9. Leo 用户指南中文版 (`leo-doc-zh`)
- 在线阅读入口: https://leo-doc-zh.readthedocs.io/en/latest/leo_toc.html
- RTFD 绑定仓库: https://github.com/ZoomQuiet/leo-doc-zh
- 注意: 这本书的目录主文档是 `leo_toc.html`, 直接访问根路径会报 404, 点上面的入口链接就能正常读 (Leo 4.9 文档);

#### 10. PyMOTW 中文版 (Python 标准库手册) (`pymotwcn`)
- 在线阅读: https://pymotwcn.readthedocs.io/en/latest/
- RTFD 原绑定仓库: `http://code.google.com/p/pymotwcn/` (Google Code 早已关停)
- 现存 GitHub 存档: https://github.com/ZoomQuiet/pymotwcn (当年从 Google Code 自动导出到 GitHub 的完整仓库)

#### 11. 社区的艺术 (TAoC) 中文版 (`taoc-zh`)
- 在线阅读: https://taoc-zh.readthedocs.io/en/latest/
- RTFD 原绑定仓库: `http://bitbucket.org/ZoomQuiet/the-art-of-community-zh` (书页左侧栏里至今还挂着这个链接, 但 Bitbucket 仓库已无法公开访问)
- 现存 GitHub 相关存档: https://github.com/ZoomQuiet/the-art-of-community-chinese-translation (同名翻译工程从 Google Code 导入的 GitHub 仓库)

#### 12. Python 3 文档 (简体中文) (`docspy3zh`)
- 在线阅读: https://docspy3zh.readthedocs.io/en/latest/
- RTFD 原绑定仓库: `http://bitbucket.org/ZoomQuiet/obp.docs-py3-zh` (Bitbucket 已不可公开访问, 没找到同名的 GitHub Sphinx 源仓库)
- 参考线索: 俺另有一个从 Google Code 导出的 Python 文档翻译工程 https://github.com/ZoomQuiet/python-doc-translation , 但和这本 RTFD 构建的精确对应关系还需要再翻源码核对;

#### 13. Chrome 扩展技术手册 (`crxdoczh`)
- 在线阅读: https://crxdoczh.readthedocs.io/en/latest/
- RTFD 绑定仓库: https://github.com/lb-crx/doc (仓库至今还健在, 与在线书页里的源码链接一致)

#### 14. PyBlosxom 手册 (`pyblosxom-doc-zh`)
- 在线阅读: https://pyblosxom-doc-zh.readthedocs.io/en/latest/
- RTFD 原绑定仓库: `http://bitbucket.org/ZoomQuiet/obp.pyblosxom_zh` (Bitbucket 仓库已不可公开访问, 暂未找到同名 GitHub 镜像; 说来惭愧, 俺最早的博客系统就是 PyBlosxom, 还专门给它翻过手册)

## 那些已经 404 或者不在 RTFD 上的老熟人

核查时也碰到几本历史思维导图里出现过, 但现在 RTFD 已经打不开的:

- **TPiPy 中文版** (`tpipyzh`): 导图里进度标的是 `0%`, 目前 `https://tpipyzh.readthedocs.io/` 返回 404, 项目页也没留下 Wayback 快照, 基本等于当年只建了个坑位;
- **Web2py 手册** (`web2pybookzh`): 导图里进度标的是 `15%`, 目前 `https://web2pybookzh.readthedocs.io/` 同样返回 404;
- **chaos2py4scientist** (乱入 Python 科学计算): 仓库还在 https://github.com/OpenBookProjects/chaos2py4scientist , 但对应的 RTFD 子站是 404;
- **Hg 妙招** (`hgtip`): 当年是直接发布在 GitHub Pages (`http://zoomquiet.github.com/hgtip/`) 上的, 没走 RTFD; 仓库还在 https://github.com/ZoomQuiet/hgtip ;

## 一点感慨

十年后再回头看这份书单, 最能说明问题的其实是一堆死掉的域名:

- `code.google.com` 没了, 好在有当年同步到 GitHub 的自动导出仓库兜底;
- `bitbucket.org` 上的个人仓库 (`ZoomQuiet` 这个公开命名空间下的一批老库) 也不可公开访问了, 其中没留 GitHub 镜像的几本 (`lovelypython`, `docspy3zh`, `pyblosxom-doc-zh`), 就只剩下 RTFD 上那份最后的编译快照;
- 反而当年只是顺手把静态 HTML 编译产物丢在 RTFD CDN 上的动作, 成了最长寿的一份"免费云备份";

所以说, 写作时的工具链会过时, 托管平台会更迭, 源码仓库也会丢; 只有生成出来的, 能被浏览器直接打开的静态网页, 才是真正容易跨越时间的东西;

-------------

>> 是也乎, 整理于 2026-12-24

ZoomQuiet/**大妈**


```
NN 6428

       _~`~`~_
   \) /  ♡ #  \ (/
     '_   ⎵   _'
     | '--#--' /

...act by ferris-actor v0.2.4 (built on 23.0303.201916)
```


