# 文档导航

第一次了解项目，请先看 [项目 README](../README.md)。贡献方式与审稿流程见 [CONTRIBUTING.md](../CONTRIBUTING.md)；贡献者名单及参考项目致谢统一放在 [CONTRIBUTORS.md](../CONTRIBUTORS.md)。

## 按任务查找

| 我想做什么 | 先看哪里 |
| --- | --- |
| 查看 M0 结项依据、AI 核验范围和 M1 首批任务 | [M0 结项与 M1 启动](records/m0-closeout.md) |
| 在 GitHub 网页改字、投稿文章或反馈错误 | [贡献指南](../CONTRIBUTING.md) |
| 新增指南、文章、术语或作品示例 | [内容维护规范](CONTENT-GUIDE.md) |
| 新增、更新或核对学习站导航条目 | [学习站数据规范](CONTENT-GUIDE.md#学习站数据) |
| 调整指南分组、阅读顺序或「可选读」标记 | [指南目录维护](CONTENT-GUIDE.md#目录归属srcdataguide-navts) |
| 调整正文右侧「本页目录」 | [阅读布局与显示规则](DESIGN-SYSTEM.md#3-信息密度与布局) · [浏览器验证](MAINTAINING.md#浏览器回归) |
| 核对来源、记录内容审核或真实经验 | [内容可信度与审校](CONTENT-REVIEW.md) |
| 新增、更新或核对工具条目 | [工具条目规范](CONTENT-GUIDE.md#6-工具数据) |
| 替换工具图标、追溯来源 | [工具图标来源与处理](TOOL-LOGOS.md) |
| 查看工具收录、旧名迁移、去重与暂缓收录依据 | [工具目录核对与取舍记录](records/tool-catalog-review.md) |
| 调整栏目、内容模型、构建或部署 | [架构说明](ARCHITECTURE.md) |
| 修改主题参数、编辑器、存储或导入导出 | [主题系统开发说明](modules/theme.md) |
| 修改工具分组、分类视图、筛选或手机端网格与抽屉 | [工具目录开发说明](modules/tool-catalog.md) |
| 修改搜索索引、匹配、弹层或失败重试 | [站内搜索开发说明](modules/search.md) |
| 调整视觉、组件与交互 | [设计系统](DESIGN-SYSTEM.md)；旧方案依据见[设计评审记录](records/design-review.md) |
| 查看官方教程嵌入方案的终止决策 | [嵌入式教程 NO-GO 决策](decisions/embedded-docs-no-go.md) |
| 补充或替换《第一次使用 Agent》的截图、维护文中交互 | [《第一次使用 Agent》素材与交互维护](CONTENT-GUIDE.md#第一次使用-agent素材与交互维护) |
| 查看术语两层分类体系与写作规范 | [术语表规范](CONTENT-GUIDE.md#5-术语表) |
| 查看术语词条 P0 / P1 / P2 审核范围、取舍与依据 | [术语词条审核记录](records/glossary-review.md) |
| 排查缓存、检查文档或管理仓库设置 | [维护者操作说明](MAINTAINING.md) |
| 补充或修改贡献记录、项目参考来源 | [贡献与致谢](../CONTRIBUTORS.md) |

## 内容与页面的对应关系

| 内容 | 源文件 | 维护要点 |
| --- | --- | --- |
| 学习指南（入门主线） | [`src/content/guide/`](../src/content/guide/) | 复制模板后，在 [`guide-nav.ts`](../src/data/guide-nav.ts) 登记 slug 和分组 |
| 文章与投稿 | [`src/content/articles/`](../src/content/articles/) | 复制 `_TEMPLATE.md` 后直接放入，支持内容形态筛选与工具直达，按 `updated` 倒序展示于 `/guide/articles/` |
| 学习站导航 | [`src/data/learning-links.ts`](../src/data/learning-links.ts) | 按方向分组维护中文学习站，配 16:10 首页截图（`public/images/learning-links/`） |
| 指南配图 | [`src/assets/guide/`](../src/assets/guide/) | 正文用相对路径引用，alt 必填；示意图优先 SVG，位图用 WebP |
| 术语 | [`src/content/glossary/`](../src/content/glossary/) | 分类取自 [`glossary.ts`](../src/data/glossary.ts)，审核结论按实际情况标注 |
| 作品示例 | [`src/content/works/`](../src/content/works/) | 保留 `status: example`，不虚构真实投稿 |
| 活动模板与参赛作品 | [`src/data/showcase.ts`](../src/data/showcase.ts)；模板演示在 [`public/templates/`](../public/templates/)，模板包在 [`public/downloads/templates/`](../public/downloads/templates/) | 模板随站托管并可在线体验；参赛作品只收作者外链、介绍与授权状态 |
| 工具目录 | [`src/data/tools.ts`](../src/data/tools.ts) | 官网和仓库入口分别维护，图标来源同步记录 |
| 赛事与作品集入口 | [`src/data/competitions.ts`](../src/data/competitions.ts) | 同步比赛时间、封面、详情和归档地址，有作品集时再登记入口 |
| 赛事赛程、报名与细则 | [`src/data/challenge.ts`](../src/data/challenge.ts) | 核对组委会通知，同步单届详情、报名状态和搜索摘要 |
| 项目路线 | [`src/data/events.ts`](../src/data/events.ts) | 阶段路线与当前赛事安排分开维护 |
| 赛事结项与手记 | [奖项名单](../src/data/challenge-awards-2026.ts) · [制作手记](../src/data/challenge-notes-2026.ts) | 分别核实名单和展示授权。仅保留脱敏后的介绍，不带参赛者姓名、队名、编号和私人链接 |
| 搜索索引 | [`src/pages/search-index.json.ts`](../src/pages/search-index.json.ts) | 构建时从内容与数据生成，不直接编辑构建产物 |

以 `_` 开头的 Markdown 文件不作为内容集合条目加载。`_TEMPLATE.md` 是写作模板。[`_HOME.md`](../src/content/guide/_HOME.md) 是「欢迎来到 CDU AI」正文，由页面直接导入并参与构建。欢迎页的审核记录方式见[内容审校规范](CONTENT-REVIEW.md#指南首页与独立页面正文)。

## 验证入口

本地安装依赖后运行 `npm run verify`，统一执行类型检查、内容与文档校验、构建、测试和站内链接检查。`npm run build` 只生成构建产物，单独运行页面测试前需要先构建。只检查说明文档可运行 `npm run check:docs`，覆盖范围见 [维护者操作说明](MAINTAINING.md#文档检查范围)。

文档或截图更新还需检查本地路径、标题锚点、图像引用及当前内容状态。页面视觉、可访问性与内容审核结论分别记录。AI 核验与工程检查不代替负责人签审。

## 文档职责

当前实现以源码、类型、内容 schema 和检查脚本为准。文档按以下职责维护，同一规则优先保留一个完整说明位置，其他入口链接引用。

| 状态 | 文档 | 维护职责 |
| --- | --- | --- |
| 现行规范 | [贡献指南](../CONTRIBUTING.md) | 参与、PR、审稿、合并和署名流程 |
| 现行规范 | [内容维护规范](CONTENT-GUIDE.md)、[审校规范](CONTENT-REVIEW.md) | 内容字段与写法、收录、来源和审核规则 |
| 当前实现与边界 | [架构说明](ARCHITECTURE.md) | 技术选择、页面/内容关系、整体边界、M1 当前任务与 M2 规划 |
| 现行设计要求 | [设计系统](DESIGN-SYSTEM.md) | 视觉令牌、用户可见的交互和可访问性要求 |
| 当前模块实现 | [主题](modules/theme.md)、[工具目录](modules/tool-catalog.md)、[搜索](modules/search.md) | 文件职责、数据流、关键行为、常见修改与测试对应关系 |
| 现行操作说明 | [维护说明](MAINTAINING.md) | 命令、环境、检查边界与排障；其中仓库设置快照仅表示当日状态 |
| 素材来源 | [主题素材](THEME-ASSETS.md)、[工具图标](TOOL-LOGOS.md) | 来源、署名、授权与处理方式，不推导为项目统一许可 |
| 历史记录 | [设计评审](records/design-review.md)、[工具目录核对](records/tool-catalog-review.md)、[术语审校记录](records/glossary-review.md)、[嵌入式教程 NO-GO 决策](decisions/embedded-docs-no-go.md) | 保留带日期的依据、范围与结论；当前状态仍需结合源码核实 |

### 代码变更时同步哪里

| 变更影响 | 优先更新 |
| --- | --- |
| 主题参数、存档、编辑会话或加载方式 | 主题模块说明；用户操作或视觉要求改变时再同步设计系统，素材变化另记来源 |
| 工具分类、分区、筛选、URL 或手机端展示 | 工具目录模块说明；收录与字段写法改变时同步内容规范 |
| 搜索来源、字段、匹配或弹层行为 | 搜索模块说明；用户操作要求改变时同步设计系统 |
| 指南分组、标记与翻页，或正文目录的标题、显示和跳转行为 | 目录配置更新内容维护规范，布局和交互更新设计系统 |
| 新手模板、参赛作品、启动提示词或作品广场卡片 | 架构说明；模板数据与模板包路径改变时同步内容规范 |
| 内容模型、路由、模块关系或阶段边界 | 架构说明；字段/审校规则分别更新内容规范和审校规范 |
| 检查命令、浏览器环境或排障方式 | 维护说明；模块文档只维护对应测试与需核对的行为 |
| 新增文档、入口迁移或对外功能状态变化 | 本导航；影响项目介绍时同步根 README |

PR 按[贡献流程](../CONTRIBUTING.md#7-审稿与合并维护者检查清单)说明更新位置或无需更新的原因，不要求每个组件、每次修复另建文档。重要技术选择涉及多方案取舍时，可另写决策记录，交代背景、备选、决策和后果；普通修复无需增加记录文件。

指南目录、术语、首页等模块由架构、设计系统和内容规范覆盖。历史记录用于追溯当时的方案与验收范围。

## 品牌、素材与截图

| 资源 | 位置与说明 |
| --- | --- |
| 站点 Logo | [`LogoMark.astro`](../src/components/LogoMark.astro)，使用 [`logo-160.png`](../public/brand/logo-160.png)，另保留 [`512px 版本`](../public/brand/logo-512.png) |
| 浏览器与 PWA 图标 | [`site.webmanifest`](../public/site.webmanifest)、[`favicon-32.png`](../public/favicon-32.png)、[`apple-touch-icon.png`](../public/apple-touch-icon.png) |
| 首页角色插画 | [`mascot.webp`](../public/brand/mascot.webp)；原始插画保存在 [`docs/design/brand/`](design/brand/) |
| 赛事页角色插画 | [`mascot-drawing-world.webp`](../public/images/events/mascot-drawing-world.webp)，以站内看板娘为原型，通过 ImageGen 生成羽毛笔与星空插画 |
| 赛事报名二维码 | [`tencent-docs-registration-qr.png`](../public/images/events/tencent-docs-registration-qr.png)，来源和报名链接见 [PR #43](https://github.com/A7m0spHere/CDU-AI/pull/43) |
| 文章交互图解配图 | [`namigpt-matrix-attention.gif`](../public/images/articles/namigpt-matrix-attention.gif)，来自 [aa1143/NamiGPT](https://github.com/aa1143/NamiGPT)（作者：纳米AI · [namiai.tech](https://namiai.tech)），按仓库 `LICENSE-docs` 沿用 CC BY-NC 4.0（署名、非商业使用） |
| 苹果订阅文章步骤图 | [`public/images/articles/iphone-subscribe-chatgpt/`](../public/images/articles/iphone-subscribe-chatgpt/)（`step-01.webp`～`step-07.webp`），由原公开图文教程（原作者：星环无限 Rinfinity）配图转制 WebP，文末以纯文字标注来源，版权归原作者所有 |
| 安卓订阅文章配图 | [`public/images/articles/android-subscribe-chatgpt/`](../public/images/articles/android-subscribe-chatgpt/)（`step-flow.webp`、`troubleshoot.webp`），本站原创绘制的流程总览与排查速查图，沿用仓库代码 MIT 许可 |
| 学习站首页截图 | [`public/images/learning-links/`](../public/images/learning-links/)（13 张 16:10 WebP 截图），采集于 2026-12-19 的对应公开学习网站与个人技术博客首页，仅用于 `/guide/links/` 导航预览，页面内容与版权归原站所有 |
| 作品封面组件 | [`WorkArt.astro`](../src/components/WorkArt.astro)，当前用于示例版式 |
| 工具品牌图标 | [`public/tool-logos/`](../public/tool-logos/)，来源与处理方式见 [TOOL-LOGOS.md](TOOL-LOGOS.md) |
| 主题图片、贴图与字体 | 来源、署名及各自许可见 [THEME-ASSETS.md](THEME-ASSETS.md) |
| README 界面预览 | [`docs/screenshots/`](screenshots/)（含 `home.png`、`mobile-preview.png`、`learning-links.png`、`tools.png`、`home-scenarios.png`、`home-explore.png`、`events-hero.png`），均于 2026-12-19 采集自本地生产构建 |

代码使用 [MIT License](../LICENSE)。角色插画由维护者提供，复用请先联系维护组；第三方工具品牌图标的出处与使用说明见 [TOOL-LOGOS.md](TOOL-LOGOS.md)。主题图片、像素贴图与字体按 [THEME-ASSETS.md](THEME-ASSETS.md) 中记录的来源、署名及各自许可使用，其中奶鲸为维护者确认的 AI 创作图，鲸鱼娘沿用上游标注的 CC BY-NC-SA 4.0；文章配图 `namigpt-matrix-attention.gif` 沿用上游 NamiGPT 标注的 CC BY-NC 4.0（署名「纳米AI」并附 [namiai.tech](https://namiai.tech)，禁止商用）。
