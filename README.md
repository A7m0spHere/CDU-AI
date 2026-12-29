<img src="public/brand/logo-160.png" width="72" height="72" align="right" alt="CDU AI 角色标识">

# CDU AI

面向成都大学全校同学的开放 AI 学习站与共建项目。由成都大学计算机协会 AI 方向发起，**非学校官方平台**。

**在线访问：[wiki.cduai.top](https://wiki.cduai.top/)**

[参与共建](CONTRIBUTING.md) · [文档导航](docs/README.md) · [贡献与致谢](CONTRIBUTORS.md) · [反馈问题](https://github.com/A7m0spHere/CDU-AI/issues)

> **当前阶段：M1 · 内容共建** — 持续完善校园实践内容，通过 GitHub 接收文章与实践投稿；站内不设账号、评论、广告或第三方追踪。
>
> [M0 结项记录](docs/records/m0-closeout.md)采用 AI 核验与自动化检查，术语及未签审内容仍待负责人复审。

![CDU AI 首页：品牌角色、学习入口与常用任务](docs/screenshots/home.png)

## 当前可以看什么

| 板块 | 内容与边界 |
| --- | --- |
| **学习指南/文章** | 分为「入门」主线、支持形态筛选、任务词搜索与工具直达的「文章」区（`/guide/articles/`），以及带首页预览的中文「学习站」导航（`/guide/links/`），支持 GitHub 网页投稿。 |
| **工具资源** | 按主要用途整理的工具、项目与开源资源索引，支持分类筛选、关键词搜索与本地收藏。收录不等于推荐，暂不收录独立模型。 |
| **AI 术语表** | 分 AI 基础与 Vibe Coding 延伸分支的词典目录与详情页，提供白话解释、来源与词条互链；AI 初审不等同于人工复审。 |
| **作品广场与活动** | 展示往届赛事归档、规则、新手模板及经作者授权的参赛作品；社区功能暂不开放。 |
| **搜索与阅读体验** | 支持全站快捷键搜索（`Ctrl / Cmd + K`）、多套与自定义主题，以及桌面端页内目录与移动端快捷导航。 |

<details>
<summary>查看更多界面截图（桌面端与手机端）</summary>

![手机端浏览界面：首页、工具 App 网格与作品单列卡片](docs/screenshots/mobile-preview.png)

![学习站中文资源导航与首页预览](docs/screenshots/learning-links.png)

![工具资源目录界面](docs/screenshots/tools.png)

![首页应用场景与任务入口](docs/screenshots/home-scenarios.png)

![首页探索入口与主图书馆线稿](docs/screenshots/home-explore.png)

![第八届 AI 创作挑战赛详情页](docs/screenshots/events-hero.png)

</details>

## 参与共建

不需要会写代码，有 GitHub 账号即可在网页参与：

- **投稿文章与实践**：用 [文章投稿表单](https://github.com/A7m0spHere/CDU-AI/issues/new?template=article-submission.yml) 分享实用教程、工具心得、真实校园实践或踩坑复盘（可先交提纲），审核后发布到文章区。
- **纠错与补充**：用 [文档编辑表单](https://github.com/A7m0spHere/CDU-AI/issues/new?template=doc-correction.yml) 指出错误、过期信息或提出改写建议。
- **推荐或更新工具**：用 [工具建议表单](https://github.com/A7m0spHere/CDU-AI/issues/new?template=tool-suggestion.yml) 提交官方入口，由维护者核对入库。
- **代码、样式与文档 PR**：阅读 [贡献指南](CONTRIBUTING.md)，按 PR 模板提交。

内容原则：**不编造经历或数据、收录不等于推荐、内容类贡献需声明 AI 用途**，署名方式见 [贡献指南第 8 节](CONTRIBUTING.md#8-署名与致谢)。

## 本地运行

需要 **Node.js ≥ 22**。项目基于 Astro 5、TypeScript 与原生 CSS 构建为纯静态站点，无需数据库或模型 API Key。

```bash
npm ci
npm run dev           # 启动本地预览 http://localhost:4321
npm run verify        # 类型检查 + 内容与文档校验 + 构建 + 测试 + 站内链接检查
npm run test:browser  # Playwright 浏览器回归（需先 npm run build）
```

## 维护文档

- [文档导航](docs/README.md)：按维护任务查找对应规范与模块开发说明
- [贡献指南](CONTRIBUTING.md)：GitHub 网页共建、审稿清单与署名规则
- [内容维护规范](docs/CONTENT-GUIDE.md) · [内容可信度与审校](docs/CONTENT-REVIEW.md)：模板、字段与审校状态
- [架构说明](docs/ARCHITECTURE.md) · [设计系统](docs/DESIGN-SYSTEM.md)：内容模型、路由与视觉约定

## 许可与素材

[代码许可（MIT）](LICENSE) · [品牌、素材与截图](docs/README.md#品牌素材与截图) · [贡献与致谢](CONTRIBUTORS.md)
