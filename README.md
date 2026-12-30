# 宜德道善官网 · 数字健康云连锁

**线上地址（GitHub Pages，永久链接）**：https://jingjunbiao-jpg.github.io/yidedaoshan/ ｜ 仓库：https://github.com/jingjunbiao-jpg/yidedaoshan （`main` 分支根目录即站点，已开启 Pages 与 HTTPS，含 `.nojekyll`）

静态多页品牌官网：纯 HTML / CSS / JS，无构建依赖，可直接双击 `yidedaoshan.html` 在浏览器打开。字体已本地自托管（`assets/fonts/` + `assets/css/fonts.css`），**离线也能保持一致的标题排版**，不再依赖 Google Fonts。

## 页面结构

| 页面 | 路径 | 说明 |
|---|---|---|
| 首页 | `yidedaoshan.html` | Hero 三卡舞台、跑马灯、品牌主张、六个项目索引（悬停切换预览图）、生态图谱、协作方式、内容现场、合作 CTA |
| 首页跳转壳 | `index.html` | 仅 meta refresh / `location.replace` 到 `yidedaoshan.html`，兼容直接访问目录或旧链接 |
| 项目详情 | `projects/andun.html` | 安顿 · 智能健康手表与趋势监测（蓝白医疗科技风） |
|  | `projects/yuexiaoling.html` | 跃小灵 · AI 家庭守护机器人（暖奶油、圆角、橙色） |
|  | `projects/heaters.html` | 移动热能 · 半导体智能取暖穿戴（瑞士平面风、克莱因蓝、直角） |
|  | `projects/tenmiles.html` | 十英里 · 16.093 公里城市路跑（黑底、橙、衬线） |
|  | `projects/markool.html` | 漫酷未来 · 原创潮流 IP（深紫、荧光绿） |
|  | `projects/zizai.html` | 自在招聘 · 效果付费招聘（米橙 + 辅蓝、蜂小搭） |
| 内容档案 | `projects/andun-content.html` | 安顿内容档案：8 篇得物图文、2 组科普漫画、4 个内容栏目 |
|  | `projects/yuexiaoling-content.html` | 跃小灵内容档案：4 篇公众号图文、动画与 4 张家庭题卡、8 页共读漫画、4 个栏目 |
|  | `projects/heaters-content.html` | 移动热能产品与内容档案：6 款单品、两套电压配置、4 个栏目 |
|  | `projects/tenmiles-content.html` | 十英里赛事内容档案：4 张现场图、9 场案例、4 类合作方式、2027 规划 |
|  | `projects/markool-content.html` | 漫酷 IP 内容档案：4 个代表 IP、3 类场景、4 个栏目 |
|  | `projects/zizai-content.html` | 自在招聘内容档案：蜂小搭 IP、2 组条漫、3 款红娘座谈会视觉、4 个栏目 |
| 关于 | `about.html` | 品牌名字「宜、德、道、善」、品牌角色、网络、表达原则 |
| 合作对接 | `contact.html` | 合作需求整理器（方向 / 项目 / 文本 → 生成摘要并可复制）、推进步骤、常见问题 |

每个项目详情页结构一致：Hero → 关键信息条 → 亮点 / 系统 → 产品与内容 → 内容栏目 → 合作方向 → 表述边界 → 下一项目。各项目页的「内容现场 / 内容栏目」板块带 `.arc-inline-link` 行内链接与 `.arc-entry` 入口卡，可二次跳转到对应的内容档案页，档案页底部再互链或回到项目页。

## 目录

```
宜德道善官网/
├─ yidedaoshan.html / index.html（跳转壳）/ about.html / contact.html
├─ projects/*.html           六个项目页 + 六个 *-content.html 内容档案页
└─ assets/
   ├─ css/style.css          全局与首页、关于、联系页样式（含响应式）
   ├─ css/projects.css       六个项目主题变量、详情页与内容档案页样式
   ├─ css/fonts.css          本地字体 @font-face（拉丁 + 中文子集，含 unicode-range）
   ├─ fonts/*.woff2          Manrope / IBM Plex Mono / Noto Serif SC / Noto Sans SC 子集
   ├─ js/main.js             导航、渐显、项目预览切换、FAQ、Lightbox、需求整理器
   └─ img/{brand,andun,yuexiaoling,heaters,tenmiles,markool,zizai}/
```

## 如何修改

- **文案与板块**：先改 `tmp/site_build/pages/*.html` 片段（项目详情、内容档案、关于、联系页），再执行 `python tmp/site_build/build.py`，脚本会把统一页头 / 页脚模板注入并覆盖生成到本目录。首页 `yidedaoshan.html` 是完整独立文件，直接编辑。
- **项目主题色 / 字体 / 圆角**：改 `assets/css/projects.css` 顶部 `.theme-*` 变量；内容档案页复用同一主题类。
- **字体**：站点已改为本地自托管。若新增了中文文案导致个别字缺字（回退系统字体），运行 `python tmp/site_build/build_fonts.py` 重新按站点用字抓取子集并重写 `assets/css/fonts.css`，再用 `python tmp/site_build/check_fonts.py` 校验覆盖率（`✦` 装饰符号不在 Noto CJK 中，按预期回退）。
- **图片**：全部是 webp / png，来自项目资料裁切、去底与合成，来源不新增虚构素材；替换时保持文件名即可。
- **校验**：`python tmp/site_build/check_site.py` 可检查站内链接、锚点、CSS `url()` 与资源是否存在。

## 内容口径与待补信息

- 健康类项目均为消费级产品、非医疗器械，不做诊断与疗效承诺；价格、参数、权益、合作条件以项目方最新说明为准。各详情页底部均有「表述边界」模块。
- 公司注册全称、办公地址、统一对外电话 / 邮箱与公众号二维码在现有资料中缺失，**站内未虚构任何联系方式**；`contact.html` 采用「生成并复制对接摘要」的方式，由访客通过已有沟通渠道发送。信息确认后可在 `contact.html` 的 FAQ 与页脚补充。
- 项目详情页的图片为资料图与设计合成图（如漫酷「IP × 十英里」已标注为合成视觉），不代表已落地联名或现场实拍。
