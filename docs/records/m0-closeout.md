# M0 结项与 M1 启动

2026-12-12 · M0 已结项 · M1 内容共建

按维护者决定，M0 采用 AI 核验和工程检查结项。原计划的人工终验与手机实机走查未作为本次结项依据。最终合并版本和 CI 记录见 [#9 整体验收](https://github.com/A7m0spHere/CDU-AI/issues/9)。[站点阶段](../../src/data/site.ts)和[路线图](../../src/data/events.ts)同步切换到 M1。

**AI 核验声明**　AI 辅助核对资料、修订词条、检查页面和整理本记录。AI 可能出错，本次未进行全站逐句事实核查或真人实机验收。项目结项不改变任何条目的人工审校结论、产品亲测状态或模板使用范围。

## 交付范围

| 模块 | 本次核对结果 | 收尾处理 |
| --- | --- | --- |
| [学习指南](../../src/data/guide-nav.ts) | 欢迎页另计。21 个目录章节有 7 篇正文，5 篇教学示例、2 篇资料整理，均有负责人签审记录 | 14 个占位章节继续标为待补充，按任务需求逐篇写 |
| [术语](../../src/content/glossary/) | 69 条定义、示例与审校字段已做 AI 核验，外部资料按样本核对。重构后 0 条有负责人签审 | 保持初稿与 AI 参与标注，负责人复审转入 M1。[旧批次记录](glossary-review.md)仅供追溯 |
| [工具目录](../../src/data/tools.ts) | 10 个分类、118 项工具与资源，均有 `verifiedOn` 和 `basis` | 维持 TypeScript 数据和工具建议表单，按使用场景抽查 |
| [作品与赛事](../../src/data/showcase.ts) | 第八届赛事已结束，8 个新手模板，公开参赛作品 0 件 | 8 个单独下载包均有演示文件、提示词及本届参赛者使用说明。真实作品须经审核和作者授权，按作者外链展示 |
| [共建](../../CONTRIBUTING.md) | 学生协会发起，非学校官方平台。已有 GitHub 纠错、经验投稿、工具建议入口 | 站内账号、论坛、评论和投稿表单仍未开放 |

## 工程复验

基线为 [main 的 2cd0da5](https://github.com/A7m0spHere/CDU-AI/commit/2cd0da55beba3e28a9391f4188d7fd9e76893ad4)。[该提交的 CI](https://github.com/A7m0spHere/CDU-AI/actions/runs/48539820870/job/149128697305) 常规检查通过，浏览器回归 75/76，触屏拖尾用例记录了 `Transition was skipped`。在本地模拟的 390 × 844 视口中，原点击坐标会触发「开始学习」并跳转。用例已改为轻触首页标题，并检查页面地址、拖尾和开关，仍会检查未处理的异常。光晕跟随用例改为等待实际位置到达目标，保留原位置误差要求。

候选版修正了触屏光效开关被后续样式重新显示、模板详情页赛后仍引导报名、工具分区和滚动表格重名、侧栏地标嵌套，以及术语计数和 404 数字对比度不足的问题。下表只记录基线加本地修改的结果。

| 检查 | 范围与结果 |
| --- | --- |
| `npm run verify` | Node.js 24.22.1。58 项测试通过，检查了 76 个内容文件，118 个 HTML 页面未发现失效站内链接 |
| `npm run test:browser` | Chrome 158.0.8127.108，76 项全部通过，含桌面与手机视口、键盘、减少动效、主题、搜索、筛选和赛事归档。随后仅调整术语分支计数的字色，常规检查和 3 项术语页专项回归再次通过 |
| axe-core 4.11.4 | 17 个页面或状态 × 2 种主题 × 2 种视口（1440 × 920、390 × 844）。含术语目录调色后的 4 项复测，汇总 68 组均未检出自动违规或整页横向溢出 |

抽样覆盖首页、指南首页、首次使用 Agent、课程学习占位、工具目录、术语目录及 AI Agent 词条、作品广场及闪卡详情、活动页、规则页、归档列表及当届归档、关于、社区、404 和首页搜索弹层。另在 820 像素宽度抽查首页、工具、首次使用 Agent、活动和作品广场，未发现整页横向溢出。扫描启用减少动效，规则包含 WCAG 2.0 和 2.1 的 A/AA、2.2 AA 与 best-practice。对比度、ARIA 等自动检查中仍有需人工判断的项目。手机和平板为浏览器模拟。

## 内容抽查

以下为公开资料抽查，未登录、安装或运行这些产品，也未替维护者签审。此次没有批量更新工具核对日期。

| 样本 | 对照资料 | 复核重点 |
| --- | --- | --- |
| Zotero | [收集文献](https://www.zotero.org/support/adding_items_to_zotero) · [文字处理软件集成](https://www.zotero.org/support/word_processor_integration) | 入口支持保存题录与可获取的附件、插入引文和更新参考文献。仍要核对作者、题名与引用格式 |
| MinerU | [项目说明](https://github.com/opendatalab/MinerU) · [许可原文](https://github.com/opendatalab/MinerU/blob/master/LICENSE.md) | 可提取表格和公式。要回看原始版面，并保留商业许可门槛与在线服务署名条件的提示 |
| Ollama | [快速入门](https://docs.ollama.com/quickstart) · [常见问题](https://docs.ollama.com/faq) | 本地模型需提前下载，能运行的规模受内存和显存限制。选择云端模型时仍需联网 |

## 术语核验与修订

核对 69 条术语的定义与示例是否一致、来源和 AI 参与字段是否齐全，并排查容易误导的绝对化表述。首批重点核对 AI 搜索的引用、AI 幻觉的事实边界、提示词与上下文、窗口容量和 Agent 的执行权限。另抽查开源模型、Skill、MCP、限额和网页布局等条目。来源见对应词条，未逐一验证全部外链和全部产品版本。

| 修订条目 | 核对结果 | 依据 |
| --- | --- | --- |
| [提示词](../../src/content/glossary/prompt.md) | 区分用户给出的指令、材料与应用组装的完整上下文，建议用可复算的步骤检查结果 | [Anthropic 上下文工程](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| [上下文窗口](../../src/content/glossary/context-window.md) | 用 Claude API 举例，区分窗口容量、单次输出限制和历史思考内容的保留条件 | [上下文文档](https://platform.claude.com/docs/en/build-with-claude/context-windows) · [长上下文实验](https://arxiv.org/abs/2307.03172) |
| [按量计费](../../src/content/glossary/usage-based-billing.md) | 按时间限制的对象可以是请求数或 token 用量，另需核对消费上限 | [速率和消费限制](https://platform.claude.com/docs/en/api/rate-limits) |
| [响应式布局](../../src/content/glossary/responsive-design.md) | 区分弹性布局和网格布局 | [MDN 响应式设计](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design) |

四条修订均只更新内容、日期、来源或核验说明，保留待负责人复审。7 篇指南的签审沿用原记录。

## 转入 M1 的复核事项

- 维护者在桌面和手机实机复看搜索、指南、工具筛选、活动归档和模板体验，检查键盘、主题和减少动效。
- 由负责人分批确认术语和代表性工具的事实依据，按[审校规范](../CONTENT-REVIEW.md)记录范围、日期与署名。
- 继续核对模板使用和作品授权说明。发布真实案例前由作者确认素材和展示范围。

## M1 首批任务

沿用[架构规划](../ARCHITECTURE.md#8-演进路线)中的内容共建方向。先做一篇校园任务指南，同步改进相关搜索结果，等第一篇可复现后再扩展。

1. **先做一篇可以验收的「课程学习」指南。** 用一份可公开使用的两页课件和一道故意给错的答案，演示怎样整理带页码的复习提纲、生成自测题、回到原文纠错。复用已登记的 `coursework-study` 路由。请一名没参与编写的同学独立复做，记录卡住的步骤和修改前后的结果。
2. **让学生用任务词找到内容。** 在桌面和手机模拟视口输入同一组 14 个自选查询，两端均有 8 个零结果。比如「查文献」为 0 条，「参考文献」为 4 条，首项是 Zotero。「做PPT」为 0 条，「PPT」为 7 条。这组词用于复现问题，不能推算实际用户的搜索失败率。 先在现有索引补任务别名和章节关键词，给空结果提供具体入口。用一组固定查询检查目标是否进入前三，并保留原有工具名和术语名的命中。未写完的占位页继续排除。
3. **用一份真实投稿验证共建流程。** 复用当时的经验投稿表单（后续已合并为[文章投稿表单](../../.github/ISSUE_TEMPLATE/article-submission.yml)），从复习资料整理或课程汇报中选一次真实经历，保留失败步骤与复现条件。由另一位同学复做，负责人核校、确认署名后通过 PR 入库。先记录哪里费时，再决定是否开发投稿后台。

首批术语建议随上述任务复审 [AI 搜索](../../src/content/glossary/ai-search.md)、[AI 幻觉](../../src/content/glossary/hallucination.md)、[提示词](../../src/content/glossary/prompt.md)、[上下文窗口](../../src/content/glossary/context-window.md) 和 [AI Agent](../../src/content/glossary/ai-agent.md)。赛事模板包保留当届参赛提示词和时间说明，日常教学建议另做可公开复用的样例。
