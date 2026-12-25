# 站点架构说明

本文维护整体技术关系、内容模型与阶段边界。主题、工具目录和搜索的内部实现分别见[主题系统](modules/theme.md)、[工具目录](modules/tool-catalog.md)、[站内搜索](modules/search.md)；文档分工见[文档导航](README.md#文档职责)。

## 1. 目标与边界

M0 于 2026 年 12 月 12 日结项，交付了可持续维护的静态站点。[结项记录](records/m0-closeout.md)说明 AI 核验范围与遗留项。M1 延续静态架构，重点是校园实践指南、按任务查找资料和真实经验共建。

范围内：

- 品牌与信息架构、全站导航、响应式布局、深浅色主题
- 首页、学习指南（列表 + 详情）、术语表、工具目录、作品广场（列表 + 详情）、社区（暂不开放）、活动、关于/共建、404
- 章节级站内搜索、内容更新时间、参考来源与 GitHub 共建入口
- 活动页保留已确认的赛事安排和归档。第八届挑战赛通过站外腾讯文档报名，现已结束
- 学习指南正文采用 Notion 风格排版，保留目录、阅读路径与页内锚点
- 内容与代码分离：Markdown 内容集合 + TypeScript 数据模块
- 基础工程保障：类型检查、构建、内容边界测试、内部链接检查、可访问性与无 JS 降级

当前范围外的功能包括

- 登录、用户资料、发帖、评论、点赞、投稿表单、后台审核
- 数据库与 API、服务端全文检索与中文分词、站内活动报名与通知
- 未经审核或授权的学生作品展示、以学校官方名义发布内容

## 2. 技术决策

### 为什么是 Astro

1. **内容型站点**：绝大多数页面是长文与目录，静态生成比 SPA 更合适。
2. **默认静态 HTML，交互渐进增强**：学习指南在弱网、旧设备上也能读；搜索、筛选、主题与菜单由原生脚本增强，禁用 JS 时核心内容仍可阅读。
3. **内容集合**：frontmatter 由 Zod 校验，字段写错会在构建时失败，适合多人协作。
4. **扩展路径清楚**：未来加评论/投稿时，可保留 Astro 前端，接 Server Islands 或独立 API；无需推倒重来。

不选 Next.js / Vue SPA 的原因：M0 没有复杂状态与登录需求，引入框架运行时和更多配置只会增加维护成本。不选纯手写 HTML 的原因：内容一多就会出现重复导航与样式漂移。

### 渲染与部署

- `output: 'static'`，构建产物是纯静态文件。
- 可部署到任意静态托管（校内服务器 + Nginx、Cloudflare Pages、Vercel、Netlify）。
- 不依赖 Node 运行时、数据库或环境变量。
- 公开部署地址通过 `astro.config.mjs` 的 `site` 配置（当前为 `https://wiki.cduai.top`），公开索引页面据此生成 `<link rel="canonical">` 与 `og:url`（`noindex` 页面不输出）；当前未引入 sitemap 生成器。

## 3. 信息架构

```text
/
├── guide/                  欢迎页与学习指南入门主线
│   ├── [slug]/             入门主线章节，标题旁提供文档编辑 Issue 入口
│   ├── articles/           文章与同学投稿列表（支持形态筛选、标题搜索与工具直达）
│   │   └── [slug]/         单篇文章阅读页（Notion 风格排版 + 本页目录 + 相关文章）
│   └── links/              中文学习站导航（按方向筛选 + 16:10 首页预览）
├── glossary/               术语表（分支树筛选 + 现代词典目录，条目由内容集合生成）
│   └── [id]/               单个术语的极简维基详解（定义、机制、边界与词条互链）
├── tools/                  工具资源（桌面侧栏筛选 + 目录搜索；手机端 App 图标网格与底部详情抽屉）
├── works/                  作品广场，按比赛展示封面
│   ├── 2026-ai-challenge/  第八届赛事作品集、手记与新手模板
│   ├── template/[slug]/    模板详情：在线体验、模板包下载与启动提示词
│   └── project/[slug]/     参赛作品详情：作者外链、介绍与授权说明
├── search-index.json       构建时生成的章节级站内搜索索引
├── community/              社区（暂不开放，仅保留提示页）
├── events/                 赛事总览，可筛选进行中与已归档的比赛
│   ├── 2026-ai-challenge/  第八届 AI 创作挑战赛的赛程、报名与作品要求
│   ├── rules/              完整赛事细则与分组评分表
│   └── archive/            分届保留赛事要求与独立的结项名单
├── about/                  项目定位、透明说明、共建方式
└── 404                     兜底页
```

顶栏提供学习指南、术语表、工具资源、作品广场、活动及关于与共建入口，首页由品牌标识返回；全局搜索（Ctrl/Cmd + K）与主题切换位于顶栏，移动端提供底部快捷栏（`MobileDock`）、文章「本页小节」抽屉与工具页 App 图标网格/底部抽屉（收藏与最近使用仅存本地）。学习指南正文采用 Notion 风格排版，不另建独立文档站；社区暂不开放，仅保留提示页。

赛事与作品展示的数据边界（均以静态数据驱动，不托管外部作品源码，不入库参赛者私人信息）：

| 数据模块 | 职责与边界 |
| --- | --- |
| [`competitions.ts`](../src/data/competitions.ts) · [`challenge-phase.ts`](../src/lib/challenge-phase.ts) | 登记赛事与作品集入口；按时间自动更新阶段状态，无 JS 保留原生链接 |
| [`challenge-2026.ts`](../src/data/challenge-2026.ts) · [`challenge-archive.ts`](../src/data/challenge-archive.ts) · [`challenge-awards-2026.ts`](../src/data/challenge-awards-2026.ts) | 分别维护当届规则、历史归档与脱敏获奖名单；合议稿不进入生产构建 |
| [`showcase.ts`](../src/data/showcase.ts) · [`template-start-prompt.ts`](../src/lib/template-start-prompt.ts) | 新手模板（`public/templates/` 与 `public/downloads/templates/`）随站托管并生成启动提示词；参赛作品只记录授权外链 |
| [`challenge-notes-2026.ts`](../src/data/challenge-notes-2026.ts) · [`src/assets/works/2026/`](../src/assets/works/2026/) | 仅发布脱敏制作手记与公开页面截图；标有 `data-zoomable` 的图片共用[图片灯箱](../src/scripts/image-lightbox.ts) |

### 关键用户路径

1. **零基础第一次来**：首页「开始学习」→ 学习指南（已阅读过时由 `last-guide.ts` 读取本机记录直达上次章节）
2. **带着具体任务来**：首页「探索工具」或应用场景卡片 → 对应指南或工具目录筛选 → 官方站点
3. **想找灵感**：作品广场 → 选择赛事 → 浏览参赛作品、制作手记或体验新手模板
4. **已知关键词**：顶栏全局搜索 → 指南章节 / 术语 / 工具 / 作品 / 学习站
5. **想参与**：关于与共建 → GitHub 网页投稿或纠错 → 维护者核对后入库

首页由「Hero 引导」「应用场景展台（`home-scenarios.ts`）」「轻量探索区（`HomeExploreMenu.astro` + `CduLibraryLineArt.astro`）」组成：所有交互动效均属渐进增强，触屏、减少动效与无 JS 时仍可直接通过原生链接导航。

## 4. 内容模型

### Markdown 内容集合

| 集合 | 路径 | 用途 | 关键字段 |
| --- | --- | --- | --- |
| `guide` | `src/content/guide/*.md` | 入门主线模块 | title, summary, stage, order, outcome, forWho, author, aiAssistant, updated, sources, tools, tags, reviewed, reviewedBy, needsUpdate, basis, aiUsage, testedOn, testedEnvironment, contributors |
| `articles` | `src/content/articles/*.md` | 文章与同学投稿 | title, summary, kind, community, featured, interactive, author, aiAssistant, updated, sources, tools, tags, 以及通用审校字段（无需登记目录） |
| `works` | `src/content/works/*.md` | 作品示例/未来投稿 | title, summary, category, format, tools, prompt, effort, status, updated, 以及通用审校字段 |
| `glossary` | `src/content/glossary/*.md` | 术语词条 | term, en, category, definition, example, order, related, sources, updated, 以及通用审校字段 |

四个集合共用一组内容状态字段（`reviewed` / `reviewedBy` / `needsUpdate` / `basis` / `aiUsage` / `testedOn` / `testedEnvironment` / `contributors`），内容状态由字段推导：缺少 `reviewed` 或 `reviewedBy` 时为初稿，同时填写且未标记待更新才为已审核。术语与作品在页面展示状态，指南保留在 frontmatter 和 GitHub 记录中。指南标题旁展示作者 `author`、参与写作的 AI `aiAssistant` 和更新时间 `updated`。审核可使用 AI 初审与辅助审核，由审核负责人确认结论；过程记录保存在 GitHub。字段与流程规范见 [`CONTENT-REVIEW.md`](CONTENT-REVIEW.md)。

内容重建始于 2026-10-20。现有正文与栏目状态见[项目 README](../README.md#当前可以看什么)，术语各批次的审校范围和方式见[文档导航](README.md)。

各目录保留写作模板。glob 模式为 `**/[!_]*.md`，以 `_` 开头的文件不作为内容集合条目加载。`_HOME.md` 由 `/guide/` 直接导入为欢迎页，欢迎页的署名、日期与审核记录见[内容维护规范](CONTENT-GUIDE.md)和[内容审校规范](CONTENT-REVIEW.md#指南首页与独立页面正文)。作品与术语集合为空时仍显示占位，测试与检查器支持空集合。

正文配图保存在 `src/assets/guide/`，Markdown 用相对路径引用；构建时由 Astro 图片管线输出到 `_astro/`，SVG 原样复制，页面保留 `width` / `height` 属性用于预留比例，样式统一按原始比例缩放。

指南的 `stage` 决定学习阶段，`order` 是指南集合内全局唯一的正整数，用于集合排序；`src/data/guide-nav.ts` 决定入门主线的目录分组（当前分为「入门起点」「上手与核验」两组）与章节阅读顺序。共享 `GuidePager.astro` 按目录连接欢迎页和已发布正文，跳过仅登记 slug 的占位章节；规划条目仍保留侧边栏入口和可访问的占位路由，资源入口不参与章节翻页。已登记但尚无 Markdown 的章节生成可访问的占位路由，标注正文待补充，不计入正式文章与搜索索引；补上同名 Markdown 后自动显示正文。新增指南需要同时创建 Markdown 并登记 slug，不在新阶段重置 `order`。

正文详情通过 Astro 的 `render(entry)` 获取小节标题和锚点，交给共享的 [`ArticleToc.astro`](../src/components/ArticleToc.astro) 生成「本页目录」（桌面端右侧目录与手机端「本页小节」抽屉）。布局和显示条件由 `reading.css` 管理，见[设计系统](DESIGN-SYSTEM.md#3-信息密度与布局)。目录与站内搜索共用 Astro 生成的锚点，各自选择要收录的标题。

frontmatter 的字段定义、默认值与审校跨字段规则集中在 [`src/lib/content-rules.mjs`](../src/lib/content-rules.mjs)，[`src/content.config.ts`](../src/content.config.ts) 负责注册集合并在构建期应用 schema 校验；两者分工互补：`astro build` 通过 Zod 严格校验字段类型、枚举与长度/跨字段约束，`npm run check:content` 复用同一份字段清单补充检查未知字段（防止拼错或废弃字段被 Zod 静默丢弃）、审校字段规范以及工具/术语跨文件引用，任一环节不合法都会直接失败。

### 结构化数据

`src/data/*.ts` 承载工具、活动、导航等短内容，由 `src/data/types.ts` 约束。术语的词条正文改为 content collection（`src/content/glossary/*.md`）：frontmatter 存结构、别名和一句话释义，正文写白话详解；分类仍由 `src/data/glossary.ts` 维护，搜索索引与详情页都从同一份内容生成。未来接 CMS 或 API 时，页面只改数据获取层，UI 不动。

### 工具目录的数据模型

工具条目保存在 `src/data/tools.ts`，由 `Tool` 类型约束；场景分类、页内分区、资源形态和技术类型分别表达不同维度。页面从数据生成卡片和视图，浏览器再增强筛选、折叠与手机端 App 网格/底部详情抽屉。

字段、收录依据、官网/仓库入口与图标规则统一见[工具数据规范](CONTENT-GUIDE.md#6-工具数据)。分区覆盖、关联栏目、旧分类别名、客户端生命周期和新增分类的影响面见[工具目录开发说明](modules/tool-catalog.md)。

### 内容与页面解耦的边界

- **同学维护内容不需要改页面代码**：指南、示例写 Markdown；工具与活动改数据数组。
- **页面只负责展示与组合**：不为每个条目写死版式或手工复制导航。
- **类型先行**：将来如接入投稿后台，沿用 `Tool`、`Work` 等结构或做一次显式迁移，避免字段随意漂移。

## 5. 设计系统

- 视觉方向：跟随浅色、深色与自定义主题的语义配色、目录式信息密度；不复制任何第三方项目的代码、品牌或页面。
- 语义化 CSS 令牌：颜色、字体、间距、圆角、阴影、动效时长集中管理。
- 支持内置深浅色、预设和本浏览器自定义主题；主题面板提供默认关闭的可选「鼠标光效」与「光效拖尾」开关，颜色跟随当前主题强调色 `--brand` / `--brand-rgb`。首屏、参数推导、按需加载、编辑会话及各类存储失败的实际行为见[主题系统开发说明](modules/theme.md)。禁用 JS 时默认浅色且内容完整可读。
- 首页、工具、作品详情与作品广场、活动、关于、社区和错误页的专属样式放在 `src/styles/routes/`，由对应页面导入。指南和术语共用的阅读布局整理到 `reading.css`，与目录筛选布局保留在全站共享样式中，维持原有覆盖顺序；指南和术语仍按页加载 `notion.css`、`glossary.css`。全站基础、导航、搜索、光效和共享组件样式由 `global.css` 及 `BaseLayout.astro` 加载，保持语义令牌与减少动效支持。
- 断点：480 / 760 / 1020 / 1180（组件内部另有 700 / 900 / 1120 / 1279 的局部切换）；主要按钮 ≥ 42px，移动菜单 48px。
- 动效只做辅助：搜索框淡入、卡片抬升、筛选过渡与可选指针光效；全部受 `prefers-reduced-motion`（及光效的触屏条件）控制。
- 站点预设字体和素材自托管，不依赖外部字体服务、追踪脚本或 CDN；自定义主题可由用户填写外部图片或 https 字体地址。外部工具和参考资料依赖各自的网络访问条件。
- 工具页桌面端为「左筛选栏 + 右卡片网格」，移动端（≤ 760px）切换为横向分类条 + App 图标网格与底部详情抽屉（无 JS 或打印时恢复完整卡片）。

详见 [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md)。

## 6. 可访问性

- 语义化 landmark、跳转链接、唯一 h1、可见焦点环。
- 移动菜单使用原生 `<details>`，无 JS 也可打开。
- 筛选用 `aria-pressed` 与实时结果计数；空结果有明确提示。
- 全局搜索由 `src/scripts/search.ts` 管理，使用原生 `<dialog>`，支持 Ctrl/Cmd + K、↑/↓、Enter、Esc；输入法组词期间不拦截按键。索引按需加载并在成功后复用，失败可以点击重试或重新打开搜索。最多展示前 10 条，同时显示实际匹配总数；搜索结果不离开浏览器。
- 颜色对比达到 WCAG AA；状态不只靠颜色表达。
- 浅色、深色主题及搜索弹层应分别检查 WCAG A/AA 与 best-practice；扫描结果需按实际版本记录。
- 尊重减少动效偏好。

## 7. 迭代扩展点

| 扩展方向 | 预留方式 |
| --- | --- |
| 作品投稿 | 扩展 `works` schema（作者、授权、封面、链接），页面增加状态与来源字段；投稿先通过表单收集到后台审核 |
| 评论与点赞 | 详情页预留讨论容器；接服务端 API 或轻量评论服务，不改变内容页 URL |
| 用户与登录 | 导航右侧预留账户位置；先做只读游客体验，再引入认证 |
| 活动报名 | M0 沿用站外表单。若后续接入站内报名或通知，再扩展活动数据和服务端能力 |
| 全文搜索 | 已有静态索引和锚点跳转。M1 优先补任务别名与章节关键词，按查询样例评估匹配效果 |
| 内容审核 | 继续按 `reviewed` 和 `reviewedBy` 推导内容状态。AI 核验范围另行记录，负责人分批复审 |

## 8. 演进路线

### M0（已结项）

- 静态框架、内容模型、设计系统、6 个一级内容区
- 章节级全局搜索、AI 术语表、学习指南 Notion 风格正文、工具侧栏筛选、作品类别筛选、深浅色主题
- 欢迎页与指南章节共用简约阅读排版，正式指南、术语和作品详情支持桌面端页内目录。有外部依据时展示参考来源。
- 作品示例明确标注，赛事只公布已确认的安排
- 构建、类型、内容测试、锚点与链接检查纳入统一验证；视觉和可访问性检查单独执行与记录

### M1（当前）内容共建与校园实践

1. 计划招募 3–5 名内容维护者，分批复审术语并记录事实依据。
2. 先补课程学习指南，按真实任务改进搜索。跨专业示例保留 8–12 个的规划目标。
3. 用 GitHub 文章投稿表单接收实用教程与真实实践素材，复做步骤，核对署名与授权后通过 PR 入库。
4. 社区功能继续关闭，后续根据内容和维护条件评估。

### M2：社区试运行

1. 引入账号与作品详情页的讨论能力
2. 完善活动排期与报名维护流程，明确负责人
3. 增强站内搜索（分词、相关度排序与空结果引导）与必要的内容统计（不加入第三方追踪）
4. 根据真实使用反馈重做首页信息优先级，而不是继续加卡片

## 9. 验证与质量

`npm run verify` 依次执行类型检查、内容与文档校验、生产构建、自动测试和站内链接检查。命令、检查范围与排障集中在[维护说明](MAINTAINING.md#验证入口)；各模块说明列出对应测试和关键行为。

内容检查以 schema、引用、日期、排序和审校字段组合为边界，合法/错误样例放在 `tests/fixtures/content/`。页面与索引检查从实际内容生成清单，不把历史条目数作为当前验收依据。文档链接检查只能验证结构，不能证明说明与实现语义一致。

视觉验收覆盖手机、平板和桌面断点；可访问性检查覆盖深浅主题及搜索弹层，结果与工程检查分别记录。用于长期说明的少量截图放在 `docs/screenshots/`，临时 QA 资料放入已忽略的 `work/`。M0 按 AI 核验和工程检查结项，手机实机和人工复审的覆盖范围另行记录。

## 10. 已知限制

- 当前社区功能暂不开放。第八届 AI 创作挑战赛已结束，活动页保留赛程，作品广场提供 8 个新手模板。经审核和作者授权的参赛作品可在作品广场展示。站内暂未提供报名与评论系统。
- 全局搜索使用构建时静态索引，不做中文分词、相关度学习或跨站搜索；来源、章节门槛、排序和失败重试见[站内搜索开发说明](modules/search.md)。
- 静态站点的内容更新需要重新构建。自动部署和 CMS 仍是备选方案。
- 外部工具链接可能随工具官网调整而变化，需要定期维护。
