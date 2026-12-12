---
term: "提示词"
en: "Prompt"
category: "prompt"
aliases:
  - "Prompt"
  - "提问词"
  - "指令"
definition: "用来引导模型完成任务的指令和材料，可以包含目标、背景、示例和对输出的要求。"
example: "「帮我润色这段文字」往往只能得到泛泛修改；而「保留原有实验数据，将语气调整为正式摘要并控制在三百字内」则能更精准地引导输出。"
order: 1
related:
  - "system-prompt"
  - "context-window"
  - "few-shot"
  - "output-format"
updated: "2026-12-12"
sources:
  - title: "Prompt engineering overview · Anthropic"
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
  - title: "Effective context engineering for AI agents · Anthropic"
    url: "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "2026-12-12 AI 核验对照 Anthropic 文档，区分用户提示词与完整上下文，待负责人复审。"
---

例如，请[对话助手](/glossary/chatbot/)把活动通知整理成表格时，可以写明要提取的字段，并附上通知原文。这些指令和材料构成了你的提示词。应用还可能把系统指令、对话历史或检索结果一同交给模型。写清任务能减少歧义，表格中的日期和地点仍需对照原文。

## 提示词的核心要素

一条结构清晰的提示词不必冗长，但通常包含若干关键组成部分：

| 要素 | 作用说明 | 常见写法举例 |
| --- | --- | --- |
| **任务指令** | 明确希望模型执行的动作 | 总结、改写、分类、提取字段 |
| **背景上下文** | 补充受众、用途与相关素材 | 面向非技术读者的产品更新说明 |
| **输出约束** | 限制篇幅、语气或[输出格式](/glossary/output-format/) | 使用 Markdown 表格、不超过 200 字 |
| **参考示例** | 通过样例直观对齐预期标准 | 给出 1 至 2 组输入与理想输出对 |

## 常用提示词策略

用[少样本示例](/glossary/few-shot/)展示你需要的格式和风格。遇到多步计算时，可以要求列出算式和小计，方便逐项复算。模型给出的解释未必忠实反映它的[思维链](/glossary/chain-of-thought/)。重复做同类任务时，可以把固定要求写成[提示词模板](/glossary/prompt-template/)，每次替换材料。

## 在消息层级中的位置

在实际对话产品或接口调用中，用户输入的提示词只是完整请求的一部分。它常与开发者预设的[系统提示词](/glossary/system-prompt/)及历史对话一并切分为 [Token](/glossary/token/)，共同占用模型的[上下文窗口](/glossary/context-window/)。此外，面对复杂任务时，通过多轮对话逐步补充细节和修正偏差，往往比试图在单次提示词中穷举所有规则更为有效。

## 概念边界

- **并非越长越好**：堆砌无关信息或相互矛盾的规则会稀释模型注意力，反而降低关键指令的执行率。
- **不能替代事实核验**：即使提示词要求严格基于事实回答，模型仍可能产生错误或编造内容，关键结论仍需人工核对。
