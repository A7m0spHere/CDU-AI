---
term: "知识截止"
en: "Knowledge Cutoff"
category: "basics"
aliases:
  - "Knowledge Cutoff"
  - "训练截止"
  - "知识有效期"
definition: "描述一个模型版本内置知识时效的参考日期。厂商可标注训练数据截止日期，也可标注可靠知识截止日期，二者含义有别。"
example: "某模型的知识截止时间为去年年底，当被问及今年新发布的软件版本特性时，应提供新版发布说明，让模型据此回答，并核对它引用的条目。"
order: 5
related:
  - "llm"
  - "training-data"
  - "hallucination"
  - "ai-search"
updated: "2026-11-28"
sources:
  - title: "Models overview（可靠知识截止日期）· Anthropic"
    url: "https://platform.claude.com/docs/en/models/overview"
  - title: "Dated Data: Tracing Knowledge Cutoffs in Large Language Models"
    url: "https://arxiv.org/abs/2403.12958"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已对照厂商的可靠知识日期和分主题测量研究，修正训练语料硬边界的说法，待负责人复审。"
---

同一个[大语言模型](/glossary/llm/)的[训练数据](/glossary/training-data/)可以来自不同时期。标注日期要结合厂商的说明来读。研究者按资料来源和主题测量模型能回答到哪个时期，发现实际表现可能偏离公布的日期。

## 形成原因与跨版本差异

- **训练周期的滞后**：从语料抓取、清洗过滤到正式训练与安全对齐需要时间，模型发布时，近期变化可能尚未反映在回答中。
- **版本与厂商差异**：不同模型系列乃至同一系列的不同迭代版本，其知识截止时间各不相同，通常会在官方模型说明页中明确标注。

## 对实际使用的影响

- **时效性问题盲区**：面对截止日期后的新闻事件、最新政策变动或刚更新的技术文档，模型可能直接声明不知情，也可能依据历史规律进行推测，从而引发[AI 幻觉](/glossary/hallucination/)。
- **联网与外部检索的补足**：现代对话产品常为模型配置[AI 搜索](/glossary/ai-search/)或[工具调用](/glossary/tool-use/)能力，在回答前实时拉取最新网页或知识库片段，以此绕开静态权重的时间限制。
- **上下文注入**：用户也可在[提示词](/glossary/prompt/)或附件中直接提供最新公告与参考资料，让模型基于当前[上下文窗口](/glossary/context-window/)内的材料进行分析整理。

## 概念边界

- **不代表截止前无所不知**：标注日期不能保证模型掌握此前的所有事实；冷门或非公开信息同样可能缺失。
- **检索不等于模型重训**：通过外部搜索获取到最新信息后，模型可依据检索结果回答本轮问题，这次读取本身不会更新模型权重或改变该版本标注的日期。
