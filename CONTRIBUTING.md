# 参与共建

这是一个开放共建的站点，**不需要会写代码**也能参与：在 GitHub 网页上点几下，就能改一个错别字、指出一处错误，或分享一次真实使用经验。本文说明网页贡献、本地验证、审稿与署名流程；字段细节和维护操作通过链接查阅。

贡献者名单和参考项目统一收录在 [贡献与致谢](CONTRIBUTORS.md)，技术文档入口见 [文档导航](docs/README.md)。

## 1. 入口一览

| 我想…… | 从哪里开始 | 需要什么 |
| --- | --- | --- |
| 投稿文章或分享真实使用经验 | [文章投稿表单](https://github.com/A7m0spHere/CDU-AI/issues/new?template=article-submission.yml)（或点文章页「投稿文章」） | GitHub 账号 |
| 建议修改或补充指南 / 文章 | 点击标题旁的「建议修改」或「补充本页」，打开预填页面路径的「文档编辑」Issue | GitHub 账号 |
| 改术语或作品里的文字 | 对应页面底部的 GitHub 编辑链接 | GitHub 账号 |
| 建议纠错、更新、改写或补充其他文档 | [文档编辑表单](https://github.com/A7m0spHere/CDU-AI/issues/new?template=doc-correction.yml) | GitHub 账号 |
| 推荐或更新工具 | [工具建议 issue](https://github.com/A7m0spHere/CDU-AI/issues/new?template=tool-suggestion.yml) | GitHub 账号 |
| 改代码、样式或测试 | 读第 6 节，按 PR 流程提交 | Node.js ≥ 22（可选） |
| 想改名或撤下署名 | 见第 8 节；默认提交 PR 即署名，名单在 [CONTRIBUTORS.md](CONTRIBUTORS.md) | 一个 GitHub 账号 |

所有贡献默认按仓库 [LICENSE](LICENSE)（MIT）发布。通过 GitHub 贡献需要账号，站内暂不开放匿名投稿。

## 2. 提交指南或文章修改

欢迎页、已发布指南和文章的标题旁有「建议修改」，待补充章节的标题旁有「补充本页」。这些入口都会直接打开「文档编辑」表单，并带入页面标题和路径。填写修改类型、原因和 AI 辅助情况，确认公开提交后即可发布，也可附上建议文字和参考依据。维护者会在 Issue 里讨论并处理建议。

如果已经准备好具体改动，可以提交 Pull Request：

1. Fork 仓库，在自己的分支上修改 [`src/content/guide/`](src/content/guide/) 或 [`src/content/articles/`](src/content/articles/) 下对应的 Markdown。欢迎页对应 `_HOME.md`，各内容字段见[内容维护规范](docs/CONTENT-GUIDE.md)。术语和作品页也可从页底进入 GitHub，使用分支提交改动。
2. 提交改动后，在 GitHub 原仓库选择 **Compare & pull request**。将合入目标设为原仓库的 `main`，比较分支设为包含改动的分支。跨 Fork 时使用 **compare across forks**。
3. 按 PR 模板说明改了什么、如何验证，并提供事实来源、署名和 AI 辅助声明。维护者审阅并合并后，站点在下次构建时更新。

小提示：

- 一次 PR 只改一件事，不要顺手重排无关段落或改动其他文件。
- 只改文字时不需要本地环境，GitHub 网页足够。
- 涉及事实、数据、价格、工具能力时先看 [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md)；没有依据的内容标注「待核实」，不要写成亲测。
- 不要编辑生成的 `dist/`、`.astro/` 或搜索结果文件，它们是构建产物。

## 3. 什么时候用 issue 表单

Issue 表单用于向维护者反馈、建议具体修改或分享经验：

- **文章投稿**：分享 AI 实用教程、工具心得、工作流、外文干货整理，或你亲自用 AI 解决校园/学习问题的真实实践（原「经验投稿」已合并到此入口）。优先真实经历，包括失败和返工，也可先交提纲；AI 虚构的案例、访谈和「同学评价」不接受。
- **文档编辑**：指出错误、更新信息、改写或补充内容。填写页面或文件路径、修改类型、原因及必填的 AI 辅助情况。有具体改法时可附原文位置、建议文字和参考依据。每条 Issue 尽量只提一项改动。从指南或文章页进入时会自动带入页面路径。
- **工具建议**：推荐收录或更新工具信息。只收官方入口，不收聚合站、网盘和邀请码；收录不等于推荐。
- **其他问题**：可以开空白 Issue。能归入以上类型时优先使用对应表单。

提交前请确认：不要把真实姓名、学号、手机号、聊天记录、未公开数据粘贴到公开 issue 里。

## 4. 内容放在哪里

| 要改什么 | 文件 |
| --- | --- |
| 学习指南正文（入门主线） | [`src/content/guide/`](src/content/guide/)，一篇 Markdown = 一个模块 |
| 随时更新的文章与投稿 | [`src/content/articles/`](src/content/articles/)，支持内容形态筛选与工具直达，按 `updated` 倒序展示于 `/guide/articles/` |
| 学习站中文导航 | [`src/data/learning-links.ts`](src/data/learning-links.ts)，配合 `public/images/learning-links/` 的 16:10 首页截图展示于 `/guide/links/` |
| 指南侧栏分组名称与说明 | [`src/data/guide-nav.ts`](src/data/guide-nav.ts) 中 `guideNavGroups` 的 `label` 与 `description` |
| 指南阶段与排序 | frontmatter 的 `stage` 决定阶段归属，`order` 用于集合排序；章节翻页按 `guide-nav.ts` 的目录顺序 |
| 指南目录条目与占位章节 | [`src/data/guide-nav.ts`](src/data/guide-nav.ts) 中各分组的 `items`；新增指南必须登记对应 slug |
| 作品示例 | [`src/content/works/`](src/content/works/) |
| 活动模板与参赛作品 | [`src/data/showcase.ts`](src/data/showcase.ts)；模板演示在 `public/templates/`，模板包在 `public/downloads/templates/` |
| AI 术语正文 | [`src/content/glossary/`](src/content/glossary/)，一个词一篇 Markdown（含白话详解） |
| 术语分类 | [`src/data/glossary.ts`](src/data/glossary.ts) 中的 `glossaryCategories` |
| 工具目录 | [`src/data/tools.ts`](src/data/tools.ts)；社区通过工具建议 Issue 提供线索，由维护者核对后入库，暂不迁移 Markdown |
| 活动赛程、报名入口、细则及首页赛事横幅 | [`src/data/challenge.ts`](src/data/challenge.ts) |
| 全站搜索索引 | [`src/pages/search-index.json.ts`](src/pages/search-index.json.ts)，构建时生成，不要手工编辑 |
| 技术与维护文档 | [`docs/`](docs/)：架构、内容规范、设计系统、模块开发说明与维护操作 |
| 内容状态与审校规范 | [`docs/CONTENT-REVIEW.md`](docs/CONTENT-REVIEW.md)：状态模型、审校清单、署名与迁移规则 |
| 内容与页面测试 | [`tests/site.test.mjs`](tests/site.test.mjs) |
| 内容一致性检查 | [`scripts/check-content.mjs`](scripts/check-content.mjs) 与 `tests/fixtures/content/`（合法 / 错误条目样例） |
| 写作模板 | `src/content/{guide,articles,works,glossary}/_TEMPLATE.md`，以 `_` 开头，不参与构建 |
| 协作模板与 CI | [`.github/`](.github/)：Issue 表单、PR 模板、CODEOWNERS、工作流 |

## 5. 各内容类型的字段与写法

从对应目录的 `_TEMPLATE.md` 复制文件，去掉文件名开头的下划线，再填写正文与 frontmatter。模板不参与站点构建；正式内容逐步补充即可。

| 内容 | 按哪份规范填写 |
| --- | --- |
| 学习指南 | [指南字段与新增流程](docs/CONTENT-GUIDE.md#3-学习指南-frontmatter)：登记目录 slug；`stage` 负责阶段归属，`order` 在指南集合内全局唯一 |
| 文章与投稿 | [文章区字段与写法](docs/CONTENT-GUIDE.md#文章区-frontmatter)：放进 `src/content/articles/`，无需登记目录，按 `updated` 倒序展示 |
| 学习站 | [学习站数据与截图约定](docs/CONTENT-GUIDE.md#学习站数据)：维护 `src/data/learning-links.ts` 并附 16:10 首页截图 |
| 作品 | [作品示例规范](docs/CONTENT-GUIDE.md#4-作品示例-frontmatter)：仍保留 `status: example`，不写成真实学生投稿 |
| 术语 | [术语写作规范](docs/CONTENT-GUIDE.md#5-术语表)：区分 AI 与延伸分支，正文由人规划起草；可选交互区块见模板 |
| 工具 | [工具数据规范](docs/CONTENT-GUIDE.md#6-工具数据)：维护 TypeScript 数组，核对官方入口、来源与图标 |
| 内容状态 | [审校规范](docs/CONTENT-REVIEW.md)：依据、AI 参与、亲测环境与审校记录按实际填写；审核负责人确认结论前保留初稿状态 |

外链协议、来源格式、目录标记和提交前检查见[内容维护规范](docs/CONTENT-GUIDE.md)。已发布文章见[项目 README](README.md#当前可以看什么)，各批次审核范围与方式见[文档导航](docs/README.md)。

## 6. 本地开发与验证（可选）

环境：Node.js ≥ 22。只改文字可以使用 GitHub 网页，CI 会在 PR 上执行同样的检查。

```bash
npm ci
npm run dev        # http://localhost:4321
npm run verify     # 类型检查、内容与文档校验、构建、测试、站内链接检查
```

快速检查：`npm run check:content` 检查内容字段与引用；`npm run check:docs` 检查文档链接、图片、锚点和 YAML 示例。完整验证使用 `npm run verify`，单独运行页面测试前先构建。

缓存排障、检查器维护和各命令的边界见 [维护者操作说明](docs/MAINTAINING.md)；内容如何生成导航与搜索见 [架构说明](docs/ARCHITECTURE.md#4-内容模型)。

修改模块前，可从[文档导航](docs/README.md#代码变更时同步哪里)找到主题、工具目录和搜索的开发说明。代码变更影响职责、数据流、字段、操作或验证方式时，同步对应文档；无需更新时，在 PR 的“文档影响”中说明具体原因。不要求每次修改另建一份文档。

## 7. 审稿与合并：维护者检查清单

**角色**：贡献者写内容；审阅人核对事实、隐私与版权；合并人（协会维护组成员）负责最终合并。目前后两个角色由维护组承担。

**合并标准**（四项缺一不可）：

1. CI 的 `verify` 通过；
2. PR 模板填写完整（来源、隐私版权；文档 / 内容类修改需 AI 辅助声明）；
3. 至少一位维护者按下面的清单确认；
4. 没有未解决的讨论。

**审稿清单**：

- **事实与来源**：外部事实是否有可打开的依据；没有依据的表述是否标注「待核实」。
- **真实经历**：是否存在编造的经历、访谈、数据、同学评价；AI 生成内容是否被写成「亲测」。
- **隐私与版权**：姓名、学号、联系方式、聊天记录、未公开数据；图片与引文是否有来源或授权。
- **内容边界**：示例作品保留「策划示例」标注；活动不写未确认的日期、场地与人数；不写学校授权或合作。
- **状态与 AI 声明**：页面「内容状态」是否与 frontmatter 一致（未审校不得显示已审核）；`basis`、`aiUsage` 是否如实；文档 / 内容类 PR 是否声明 AI 用途。规则见 [`docs/CONTENT-REVIEW.md`](docs/CONTENT-REVIEW.md)。
- **链接与页面**：站内链接与外链可达，无占位文字，移动端不溢出。
- **文档影响**：PR 已列出同步的文档与内容，或说明无需更新的原因；模块说明与本次代码行为一致，迁移后入口和锚点仍有效，历史记录保留日期与语境。

**处理方式**：不达标时请求修改；长期无响应可关闭并说明；已合并内容发现事实问题，用 revert 或后续 PR 修正并留下说明。

**合并之后**：把贡献者记进 [CONTRIBUTORS.md](CONTRIBUTORS.md)（默认用 GitHub 账号并加链接，也可用笔名或匿名），规则见第 8 节。

**节奏建议**：错别字与死链可以当天合；事实类内容必须核实来源再合；结构与视觉改动先说明方案，按[现行设计系统](docs/DESIGN-SYSTEM.md)评审，并提供相关截图，不要用内容 PR 顺带改版。

## 8. 署名与致谢

被记录的贡献会写进 [CONTRIBUTORS.md](CONTRIBUTORS.md)。**提交 PR 即视为同意署名**，不需要单独申请；这一节说明「记什么、记在哪、用什么名字、怎么改」。

### 8.1 哪些贡献会被记录

代码与测试、文档与指南、内容校对与审校、视觉与插画、真实使用经验、有效建议与 Bug 反馈、社区答疑与组织。**不是只有合并的代码才算**：指出一处错误、补一条来源、提一次有效反馈，都可以记名。

### 8.2 记在哪里

| 位置 | 内容 | 谁维护 |
| --- | --- | --- |
| [CONTRIBUTORS.md](CONTRIBUTORS.md) | 站点级贡献名单与参考项目：记录参与方向、具体成果及来源 | 维护组，随贡献与资料更新 |
| 指南 / 文章 frontmatter `author` | 欢迎页、指南与文章标题旁的公开作者署名，可用笔名 | 作者与维护者 |
| 内容页 frontmatter `contributors` | 单篇指南 / 文章 / 术语 / 作品的贡献者代称（≤ 5 个）；术语与作品在页面底部显示，指南与文章保留在源码中 | 该内容的贡献者与审校人 |

字段规则见 [docs/CONTENT-REVIEW.md](docs/CONTENT-REVIEW.md) 第 3.4 节。

### 8.3 用什么名字

默认用 **GitHub 账号**，并在名单里做成指向个人主页的链接（如 [@A7m0spHere](https://github.com/A7m0spHere)）；如果更愿意用昵称、笔名或「某专业同学」这类匿名代称，就只写文字、不放链接。**不要求公开真实姓名、学号、专业或联系方式**；需要联系时维护组通过你的 GitHub 账号沟通，不把个人信息写进仓库或页面。

### 8.4 怎么申请或修改署名

- **提交 PR 即视为同意署名**：维护者合并时会把你的 GitHub 账号记进 `CONTRIBUTORS.md` 并链接到个人主页，不需要单独申请。
- 想换个名字（昵称 / 笔名 / 匿名代称）：在 PR 描述里写一句「署名用 XXX」即可；不希望在名单里出现，也直接说。
- 已经合并但没被记录：开一个空白 issue（或在任意 issue 里留言），说明你做了什么并附上 PR / Issue 链接，维护组核对后补记。
- 想改名或撤下：同样说一声即可，不需要理由。

### 8.5 GitHub 以外的贡献

线下或群里的建议、Bug 反馈、帮忙校对也可以记名，但需要满足两点：**贡献事实可确认**（维护者能复述具体内容或结果）、**本人同意署名**。没有确认前不写进名单，也不替别人认领贡献。

### 8.6 几条底线

- 不按提交次数、代码行数或时间排名，也不做贡献排行榜。
- 不虚构贡献者或贡献记录；没有实际参与的署名会被撤下。
- 不因为署名要求贡献者公开个人信息。

## 9. AI 辅助贡献的规则

- **适用范围**：仅文档、内容与文案类贡献需要在 PR / issue 中声明 AI 辅助情况；纯工程、样式、测试、构建与配置类 PR 不要求填写 AI 声明。
- **允许**：一般内容可用 AI 做提纲、润色、翻译、校对或起草初稿。术语库按[专属写作规范](docs/CONTENT-GUIDE.md#5-术语表)由人规划起草，AI 协助查证、润色与工程校验。
- **必须（文档 / 内容类）**：在 issue 或 PR 模板里声明具体用途；较大篇幅由 AI 起草时，写清哪一部分。
- **禁止**：虚构经历、访谈、数据、评价；把 AI 生成内容写成「亲测」；把未经确认的 AI 初审结果当作最终审核结论；批量生成低质量词条充数量。
- **责任**：真实性与版权由贡献者和审阅人承担。AI 不是作者，CI 绿灯也不等于内容可信。
- 开发者可以使用 AI 初审、来源查证与辅助审核，审核方式和发现的问题记录在 GitHub PR / Issue 或仓库文档中。指南 / 术语 / 作品在审核负责人确认结论前均按初稿处理；确认后同时填写 `reviewed` 与 `reviewedBy`。术语与作品页面显示相应状态，指南保留简约阅读界面，字段与记录从源码和 GitHub 查阅。该状态不表示完全由人工审核；不因 AI 自评或 CI 通过自动补写结论。

## 10. 仓库管理设置（需要管理员权限）

分支保护、Rulesets、Actions 权限、合并方式和只读核对命令见 [维护者操作说明](docs/MAINTAINING.md#仓库管理设置)；使用前需重新核实远端状态。

## 11. 提交信息规范

提交主题使用 `类型: 中文说明`，类型前缀保留英文：

```text
feat: 新增第一次对话指南
fix: 修复移动端正文溢出
docs: 补充内容维护说明
test: 增加内容清单校验
chore: 更新依赖
```

描述要说明「改了什么、为什么改」，避免只写 `update`、`changes` 或「修改」。

## 12. 资料与阶段边界

参考项目与借鉴范围集中记录在 [贡献与致谢](CONTRIBUTORS.md#参考项目与资料)。内容的事实依据仍需逐篇写进 `sources`，不能用项目致谢代替引用。

M1 先通过 GitHub 文章投稿表单接收实用教程与真实实践，核对复现步骤和署名后再入库。站内尚未开放投稿、评论或成员工作台，不把生成文本冒充真实经验。
