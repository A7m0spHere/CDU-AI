# 内容审校与溯源规范

[M0 结项记录](records/m0-closeout.md)单独列出 AI 核验的范围和限制。M1 延续下列内容审校标准，项目阶段变化不自动改变任何条目的审核状态。

> 本文定义站点内容的「状态、依据、审校与署名」规则。字段实现见 [`src/content.config.ts`](../src/content.config.ts)，展示规则见 [`src/data/content-status.ts`](../src/data/content-status.ts) 与 [`src/components/ContentStatus.astro`](../src/components/ContentStatus.astro)。

## 1. 适用范围

| 内容 | 是否适用 | 说明 |
| --- | --- | --- |
| 学习指南 `guide` | ✅ | 状态保留在 frontmatter 与 GitHub 记录中，阅读页不展示状态栏 |
| 术语表 `glossary` | ✅ | 每个词条在页面底部展示内容状态 |
| 作品广场 `works` | ✅ | 策划示例默认按「初稿 + 教学示例」展示 |
| 工具目录 `tools` | 独立规则 | 继续维护 TypeScript 数据，由维护者核对后入库；使用 `verifiedOn` 与工具自身的 `basis`，不套用本文的 frontmatter，也不显示「亲测」「已审核无误」。见 [工具条目规范](CONTENT-GUIDE.md#6-工具数据) |
| 社区 | — | 功能已关闭，页面仅提示暂不开放 |
| 活动 | — | 赛程、报名入口与细则由 [`src/data/challenge.ts`](../src/data/challenge.ts) 维护，不套用本文审校状态 |

**总原则**：开发者可以使用 AI 初审、查证和辅助审核，并负责确认最终结论。「已审核无误」表示在记录的审核范围与日期下未发现问题，不表示完全由人工审核，也不保证内容永远正确；没有亲测，就不能写成「亲测」。

## 2. 状态模型

内容状态由 frontmatter 字段**推导**，不需要单独写一个 `status` 字段，避免状态与事实不一致；术语与作品在页面展示，指南保留在源码与 GitHub 记录中：

| 页面展示状态 | 触发条件 | 页面文案 |
| --- | --- | --- |
| 初稿（默认） | 未填写完整的审核日期与负责人，且 `needsUpdate` 不为 true | 「初稿 · 尚未审核」 |
| 已审核无误 | 同时有 `reviewed` 日期与 `reviewedBy`，且 `needsUpdate` 不为 true | 「已审核无误」+ 审核负责人 / 日期 |
| 待更新 | `needsUpdate: true`（优先级最高） | 「待更新」+ 原因 / 上次审校日期 |

规则：

- **未审核条目默认不得显示成「已审核」**：缺失字段一律按初稿展示。
- **存量内容不需要一次性迁移**：所有字段都有保守默认值。
- **撤销审校**：同时删除 `reviewed` 与 `reviewedBy`，可保留 `reviewNote` 说明原因；也可保留上次审校记录，设置 `needsUpdate: true` 并写明原因，页面会优先显示「待更新」。
- **实质改动重新审校**：修改数据、结论、步骤、工具能力/价格等事实内容后，先同时移除 `reviewed` / `reviewedBy`，或标记 `needsUpdate: true`；复审完成后填写新的审校日期与署名，再清除待更新标记。

## 3. 两个维度：内容依据（basis）与审核结论（reviewed）

「确认审核结论」与「亲自实测」不是一回事，因此分成两组字段：

### 3.1 内容依据 `basis`

| 值 | 含义 | 附加要求 |
| --- | --- | --- |
| `first-hand` | 真实使用经验（本人实际做过、用过） | **必须**填写 `testedOn`（亲测日期）与 `testedEnvironment`（设备 / 平台 / 版本等） |
| `desk-research` | 资料整理（依据官方文档、论文等公开来源） | 建议填写 `sources` |
| `teaching-example`（默认） | 教学示例 / 推演，不是实测 | 不得表述为亲测 |

### 3.2 审核结论 `reviewed` / `reviewedBy`

- `reviewed`：开发者或受委托的审核负责人确认审核结论的日期（`YYYY-MM-DD`）。可以采用 AI 初审与辅助审核，检查范围见第 5 节。
- `reviewedBy`：确认结论的审核负责人，可用笔名或明确填写的匿名代称；必须与 `reviewed` 同时填写，不自动补出负责人。
- `needsUpdate` / `reviewNote`：内容已发现过期或问题、等待更新时使用；`reviewNote` 写原因或审校范围（≤200 字）。

项目维护者 A7m 本人上传用于入库的正文，默认通过其人工审阅。以投稿或提交记录为依据，同时填写 `reviewed` 和 `reviewedBy: A7m`，并在 `reviewNote` 记录审阅范围。后续实质改动按复审流程处理。亲测依据仍按第 3.1 节记录。

### 3.3 AI 参与 `aiUsage`

| 值 | 含义 |
| --- | --- |
| `none` | 未使用 AI 辅助 |
| `assisted` | AI 用于提纲、润色、翻译、校对等，正文由人撰写 |
| `drafted`（默认） | 较大段落由 AI 起草，作者已核对内容并承担责任 |

默认值是保守的：不写就按「AI 辅助起草」展示。使用 AI 不丢人，冒充原创或伪造亲测才是问题。

`aiUsage` 记录正文的写作方式；只在审核中使用 AI，不必把人工撰写的正文改标为 AI 起草。AI 初审与辅助审核的用途、发现的问题和采用情况记录在 PR / Issue 或仓库文档中，不为此新增页面字段。

### 3.4 贡献者 `contributors`

- 最多 5 个代称，用于展示参与者；**不写真实姓名、学号、手机号、聊天记录**。
- 允许笔名或「某专业同学」这类代称；需要可追溯时，维护组通过 GitHub 账号联系，不公开个人信息。
- 这个字段只负责**单篇内容的署名**；站点级名单（谁参与过、具体做了什么、对应哪个 PR / Issue）记在 [`CONTRIBUTORS.md`](../CONTRIBUTORS.md)，两处不要重复维护。

### 3.5 完整字段示例

以下均为字段写法示例，不代表实际审校记录；请按真实情况填写。标有 `review-fields` 的代码块由 `npm run check:docs` 复用内容检查器验证。

资料整理：不填写亲测日期与环境。

```yaml review-fields
reviewed: "2026-10-21"        # 仅在审核负责人确认结论后填写
reviewedBy: "小林"             # 审核负责人（可笔名）
needsUpdate: false            # 发现过期或问题、等待更新时改 true
reviewNote: "核对了事实与链接，未实测付费额度"  # 可选，≤200 字
basis: "desk-research"
aiUsage: "assisted"           # none | assisted | drafted
contributors: ["小林", "阿哲"] # 可选，≤5 个代称
```

真实使用经验：必须同时提供亲测日期与环境；亲测不等于已经完成内容审核。

```yaml review-fields
basis: "first-hand"
testedOn: "2026-10-21"
testedEnvironment: "网页版，Chrome，个人账号"
aiUsage: "assisted"
```

撤销审校后可保留原因，`reviewed` 与 `reviewedBy` 均不保留：

```yaml review-fields
basis: "desk-research"
aiUsage: "assisted"
reviewNote: "正文步骤已调整，等待重新审核"
```

## 4. 页面展示规则

- 术语、作品详情页展示「内容状态」区块（`data-content-status` 便于测试）。指南文章标题旁展示署名与最后更新时间，审校信息保留在源码与 GitHub 记录中。
- 展示内容：状态（初稿 / 已审核无误 / 待更新）、内容依据、AI 参与、审核负责人与日期（若有）、贡献者（若有）。
- 状态为「待更新」时提示交叉核对；状态为「初稿」时明确写「尚未审核」。
- 搜索索引保持原有字段，不把内容状态当作排序或可信度信号；术语与作品的状态可在详情页查看，指南的状态与审核记录从源码和 GitHub 查阅。
- 状态由 frontmatter 推导，不在页面里手工维护，避免「页面写已审核、数据没审校」。

### 指南首页与独立页面正文

欢迎页正文 [`src/content/guide/_HOME.md`](../src/content/guide/_HOME.md) 由页面直接导入，frontmatter 记录作者署名，独立页面的审核结论与过程在 GitHub 记录。

指南正文有外部依据时保留参考来源。普通文章的审核字段和贡献者在 frontmatter 中维护，审核完成以审校记录为准。「可选读」是阅读提示，与审校状态无关。

修改知识解释、事实或操作步骤时，在对应 GitHub PR / Issue 中使用第 6 节模板，记录变更范围、来源、AI 初审或辅助审核的用途、结论与负责人；直接提交时，将同样的记录写入仓库文档并关联提交。维护者上传的正文按第 3.2 节记录，其他尚待负责人确认的内容标为「待确认」。用户可通过 GitHub 仓库文档、PR / Issue 与文件历史查阅这些记录。

其他未使用内容集合的知识性页面沿用此方式；纯排版修改只需记录修改和验证结果，不补写审核结论。

## 5. 审校清单（逐项过）

1. **事实与来源**：每条外部事实有可打开的官方文档 / 原始论文；来源支持正文结论，而不只是同名；没有依据的表述标注「待核实」。
2. **实测证据**：`basis: first-hand` 必须有 `testedOn` / `testedEnvironment`；步骤、截图、失败情况能复现；不能把他人经验写成自己的亲测。
3. **版权与引用**：文字、图片、截图、提示词能说明来源或授权；不整段搬运；引用遵循原站许可。
4. **隐私脱敏**：不出现姓名、学号、联系方式、聊天记录、未公开数据；截图打码。
5. **误导性描述**：不写「最强」「第一」「官方推荐」「必备」；收录不等于推荐。
6. **过期条件**：价格、额度、版本、地区可用性写明核对时间；易变信息不写死。
7. **AI 声明**：`aiUsage` 与实际一致；AI 初稿不得标成人工撰写或亲测。
8. **内容边界**：示例作品保留「策划示例」标注；活动不虚构日期、场地与人数；不写学校授权或官方合作。
9. **配图与替代文本**：正文图片填写描述性 alt，说明图里表达的内容而不是「图片」；纯装饰图才留空。示意图与截图要对应正文步骤，不把关键信息只放在图里。

## 6. 角色与责任

- **贡献者**：在 PR / issue 里声明 AI 用途与内容依据；提供可打开的来源；不虚构经历、访谈、数据与评价。可使用笔名，但需保留与维护组联系的 GitHub 账号。
- **开发者 / 审核负责人**：可以安排 AI 初审、来源查证、交叉比对与辅助审核；结合检查结果确认最终结论，再填写 `reviewed`、`reviewedBy`。在 GitHub 记录审核方式与范围，可在 `reviewNote` 写明未覆盖的部分（例如「未实测付费额度」）。
- **维护组**：合并前确认字段与页面展示一致；定期抽查；发现事实问题先把内容置为 `needsUpdate`，再修订和复审。

**红线**：

- Agent 可以执行开发者安排的初审和辅助审核，并整理审核记录；未经审核负责人确认，不自行冒用其署名或补写通过结论。AI 输出与 CI 结果都是审核依据，不自动等于最终结论。
- 不能批量伪造贡献者或审校人。
- 不能为了让页面「好看」而提前填审校日期。

### 审核记录模板（复制到 PR / Issue 或仓库文档）

```text
内容：/guide/… 或 /glossary/… 或 /works/…
版本：对应 PR / 提交链接
范围：事实与来源 / 链接与可复现性 / 隐私与版权 / 误导性描述 / 过期条件
依据：支持本次修改的来源链接或实测记录
审核方式：人工审核 / AI 初审后确认 / AI 辅助审核（写明用途与发现的问题）
结论：待确认 / 已审核无误 / 需修改（列出 1–3 条）
审核负责人：笔名或匿名代称；尚未确认时留空，不代签
日期：YYYY-MM-DD
未覆盖：例如未实测付费额度、未验证地区可用性
```

审核负责人确认结论后，在内容集合条目的 frontmatter 中同时填写 `reviewed`、`reviewedBy`（必要时补 `reviewNote` 说明未覆盖范围），术语与作品页面会自动从「初稿」切换为「已审核无误」。指南章节保留字段与 GitHub 记录，指南首页等独立页面保留 GitHub 记录，均不追加页面审核信息。

## 7. 内容生命周期

| 操作 | 要求 |
| --- | --- |
| 新增内容 | 按第 3.2 节记录审校结果，待审内容显示为初稿；PR 中写清依据与 AI 参与；有外部依据时补 `sources` |
| 小改动（错别字、链接、排版） | 可保留原 `reviewed`；若改动涉及事实，按下一条处理 |
| 实质改动（数据、结论、步骤、工具能力/价格） | 同时移除 `reviewed` / `reviewedBy`，或设置 `needsUpdate: true`；重新审校后填写新的日期与署名，再清除待更新标记 |
| 合并 / 拆分条目 | 保留旧 URL 的跳转（M1 需要时）；更新引用与搜索索引；在 PR 说明迁移关系 |
| 撤下内容 | 先置 `needsUpdate` 并在 issue/PR 记录原因，避免无说明的死链；彻底删除需维护组确认 |
| 撤销审校 | 同时移除 `reviewed` / `reviewedBy`，可保留 `reviewNote`；页面回退为初稿，若 `needsUpdate: true` 则显示待更新 |

复核周期建议：工具与价格类内容 3–6 个月；基础概念 12 个月；发现错误随时置为 `needsUpdate`。

## 8. 兼容与迁移

- 未填写审核字段或已完整记录审核日期与负责人的存量 Markdown **不需要迁移**；只填其中一项的记录需补全真实依据，或移除不完整记录。未写其他字段时按 `basis: teaching-example`、`aiUsage: drafted`、`needsUpdate: false` 处理。
- Schema 会拒绝以下不合法组合（构建直接失败，错误信息指出字段）：
  - `reviewedBy` 与 `reviewed` 只填写其中一项；
  - `basis: first-hand` 缺少 `testedOn` 或 `testedEnvironment`；
  - 非 `first-hand` 却填写了亲测字段；
  - 日期不是 `YYYY-MM-DD` 格式；
  - `contributors` 重复或超过 5 个。
- 验证命令：`npm run verify`（类型检查、内容与文档校验、构建、测试、站内链接检查）。

## 9. 后续工作

- 工具目录当前继续使用 TypeScript 数据，不以迁移 Markdown 作为接入前提。未来若统一展示审校状态，需先明确字段含义与迁移方案，避免与工具现有的 `basis: official | docs | community` 混用。
- 内容与页面数量的回归检查已从内容目录推导；后续新增集合或字段时，同步维护 schema、内容检查器与测试。
- GitHub 可通过文章投稿表单接收实用教程与真实实践投稿。将来如开放站内作品投稿，再补充作者授权与撤稿流程等字段，不提前收集个人信息。

## 10. 指南录入记录

### 2026-11-14 AI 使用常见问题

- 内容为 `/guide/ai-faq/`。维护者提供完整正文，Agent 按原文录入，补齐元信息、参考来源和提示词代码块格式，同步目录提示与内容维护说明。[源文件](../src/content/guide/ai-faq.md)
- 正文与本记录随同一提交入库，具体版本可从文件提交历史查阅。[提交历史](https://github.com/A7m0spHere/CDU-AI/commits/main/src/content/guide/ai-faq.md)
- 依据包括维护者提供的原文与两条社区原帖。已核对原帖与文中案例描述相符，案例保留发帖者自述的表述。[Reddit 原帖](https://www.reddit.com/r/ClaudeCode/comments/1ul904x/my_claude_code_agents_kept_saying_done_all_tests/)、[V2EX 原帖](https://global.v2ex.com/t/1233011)
- AI 用于内容录入、格式与元信息整理、原帖核对和项目验证。验证时发现现有测试将指南中对免费工具的一般讨论判成工具价格承诺，已将该检查限定到工具目录及其搜索条目。
- 类型、内容、文档、构建、47 项自动测试与站内链接检查均通过。整体内容审核与作者使用经历核查待负责人确认，审核负责人留空，条目按初稿记录。

### 2026-11-14 从 Chat AI 到 Agent

- 内容为 `/guide/chat-ai-to-agent/`。维护者提供完整正文，Agent 按原文录入，补齐元信息、参考来源与提示词代码块格式，原占位章节转为正式文章。[源文件](../src/content/guide/chat-ai-to-agent.md)
- 正文与本记录随同一提交入库，具体版本可从文件提交历史查阅。[提交历史](https://github.com/A7m0spHere/CDU-AI/commits/main/src/content/guide/chat-ai-to-agent.md)
- 依据包括维护者提供的原文与文中引用的两条官方介绍页。已打开 Grok Bot 与 Muse 的官方页面，核对产品名称、个人智能体定位、自有计算机（Muse 为独立安全虚拟机）、WhatsApp 入口与重要操作前确认等描述相符。[Grok Bot 介绍](https://x.ai/news/introducing-grok-bot)、[Muse 介绍](https://ai.meta.com/muse/)
- 配图使用维护者提供的 `agent-harness-flow.svg`（1700×960，自包含，无外部字体或图片引用），插入「认识 Harness」的工具调用与反馈流程处，替代原「配图占位」注释。
- AI 用于内容录入、格式与元信息整理、官方页面核对和项目验证。
- 类型、内容、文档、构建、47 项自动测试与站内链接检查均通过。整体内容审核待负责人确认，审核负责人留空，条目按初稿记录。

### 2026-11-18 维护者上传正文的审阅确认

按 A7m 当日确认的规则补记以下四篇指南的原文审阅，审阅日期统一记录为规则确认日。各篇内容依据及实测范围见正文元数据和对应录入记录。

| 指南 | 录入依据 | 后续处理 |
| --- | --- | --- |
| [这份指南适合谁](../src/content/guide/who-is-this-for.md) | [原文录入提交 `2cbbe83`](https://github.com/A7m0spHere/CDU-AI/commit/2cbbe83) | 保留为导读 |
| [AI 使用常见问题](../src/content/guide/ai-faq.md) | 本文 2026-11-14 的录入记录 | 保留为可选读的问答与案例引用 |
| [从 Chat AI 到 Agent](../src/content/guide/chat-ai-to-agent.md) | 本文 2026-11-14 的录入记录及后续正文提交 | 保留为概念入门 |
| [第一次使用 Agent](../src/content/guide/first-agent.md) | [正文录入与素材维护说明](CONTENT-GUIDE.md#第一次使用-agent素材与交互维护) | 补齐真实操作记录与产品信息核对 |

### 2026-11-21 指南与核心术语增补（PR #47）

- 本批通过 [PR #47](https://github.com/A7m0spHere/CDU-AI/pull/47) 新增两篇指南与 5 条核心术语，涉及外部权威来源（OpenAI / Anthropic / Google Gemini / Prompt Engineering Guide / OWASP LLM06:2025 / GitHub Docs）及社区自述案例；正文与元数据均保留为未审核初稿状态（不填写 `reviewed` / `reviewedBy`），待负责人核对后补签。
- **新增指南**：[提示词撰写思路](../src/content/guide/task-description.md)（`/guide/task-description/`）、[权限与结果检查](../src/content/guide/permissions-and-review.md)（`/guide/permissions-and-review/`），字段均标注 `basis: "teaching-example"`、`aiUsage: "drafted"`。
- **新增术语**：[沙盒](../src/content/glossary/sandbox.md)（`sandbox`）、[过度授权](../src/content/glossary/excessive-agency.md)（`excessive-agency`）、[Harness](../src/content/glossary/harness.md)（`harness`）、[Skill](../src/content/glossary/skill.md)（`skill`）与[生成式 AI](../src/content/glossary/generative-ai.md)（`generative-ai`），均保留为初稿状态。
- **同日配图更新**：[第一次使用 Agent](../src/content/guide/first-agent.md) 的全部 10 处实操与修改前后对比截图已于同日补齐并按原比例自适应渲染（见[素材与交互维护说明](CONTENT-GUIDE.md#第一次使用-agent素材与交互维护)）；该篇先前的原文审阅记录范围不含本次新增截图。

### 2026-11-22 资料检索

- [资料检索：从 AI 回答找到原始依据](../src/content/articles/research-and-sources.md) 原上线于 `/guide/research-and-sources/`（后迁入文章区 `/guide/articles/research-and-sources/`），原归入 `make` 阶段，集合顺序为 7。正文署名为 `A7m0spHere`，AI 协作标注为 `GPT`。
- 文章以公开教学通知为检索练习，示范核对发布单位、日期和原文依据。正文链接到成都大学官网，`sources` 为空。元信息记录为 `basis: teaching-example`、`aiUsage: drafted`。
- 以初稿入库。正文范围与示例待负责人核对后补签。

### 2026-11-22 AI 使用常见问题复审签审

- 内容为 `/guide/ai-faq/`（[源文件](../src/content/guide/ai-faq.md)）。本次补充 [OpenAI · Why language models hallucinate](https://openai.com/index/why-language-models-hallucinate/) 作为“AI 幻觉与概率预测”段一手依据；
- 审核方式：AI 辅助初审并核对第一人称段落位置，由审核负责人 `A7m` 确认文中第一人称使用、解题与软件开发经历均为本人撰写并确认复核通过；
- 结论：已审核无误（`reviewed: "2026-11-22"`、`reviewedBy: "A7m"`）；
- 未覆盖范围：未独立复现所引 Reddit / V2EX 社区案例，亦未核查具体课程或赛事的 AI 使用细则。

### 2026-11-22 其余四篇指南复审签审

以下四篇指南在 AI 辅助初审与定点修订后，由审核负责人 `A7m` 于 `2026-11-22` 统一确认复核通过（`reviewed: "2026-11-22"`、`reviewedBy: "A7m"`），至此 M0 已上线 7 篇指南全部完成签审：

| 指南 | 修订与审核方式 | 未覆盖范围 |
| --- | --- | --- |
| [第一次使用 Agent](../src/content/guide/first-agent.md) | 中性化工具比较与额度说明，补充 DSH 与 ZCode 安全确认来源及权限说明抽屉，A7m 确认现行正文与全部实操截图复核通过 | 未在目标环境重新逐一实机安装；工具额度与安装步骤以官方最新说明为准 |
| [提示词撰写思路](../src/content/guide/task-description.md) | AI 辅助初审，更新 OpenAI 官方指南链接并收窄表述边界，A7m 确认复核通过 | 未逐一实测不同模型对示例提示词的执行成功率 |
| [权限与结果检查](../src/content/guide/permissions-and-review.md) | AI 辅助初审，修正 Git 分支存档、`.gitignore` 与历史敏感数据检查说明并补充 Git / GitHub 官方来源，A7m 确认复核通过 | 未覆盖所有操作系统与工具版本的具体权限行为 |
| [资料检索](../src/content/articles/research-and-sources.md) | AI 辅助初审并抽查成都大学官网公开入口，A7m 按教学练习范围确认复核通过（后迁入文章区待复审） | 未覆盖需登录访问的课程材料，未做多模型检索对照 |
