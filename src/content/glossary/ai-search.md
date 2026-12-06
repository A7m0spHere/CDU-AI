---
term: "AI 搜索"
en: "AI Search"
category: "tools"
aliases:
  - "AI Search"
  - "AI 搜索引擎"
  - "联网搜索"
definition: "用 AI 辅助查找和整理资料的搜索方式。生成式搜索可依据检索结果组织回答并标注出处。"
example: "查询一项政策的修订内容时，可以让搜索助手列出相关条款，再打开所引官网核对生效日期和原文。"
order: 4
related:
  - "knowledge-cutoff"
  - "hallucination"
  - "chatbot"
  - "tool-use"
updated: "2026-11-28"
sources:
  - title: "Web search tool · Anthropic"
    url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已按 Claude 联网检索文档核对检索和引文流程，修订了默认命中最新官网的示例，待负责人复审。"
---

以生成式 AI 搜索为例，系统把检索到的网页或文档片段交给[大语言模型](/glossary/llm/)，供它回答用户的问题。模型可以由此引用[训练数据](/glossary/training-data/)以外的新资料，能否找到最新公告仍取决于检索范围、索引更新和实际命中的页面。

## 典型处理流程

不同产品的检索过程有所差异。一次带来源的联网问答可以分成三步。

1. **检索**：系统用原问题或改写后的关键词查询索引，也可能由模型通过[工具调用](/glossary/tool-use/)发起搜索。
2. **筛选材料**：系统将相关的网页内容或片段送入模型的[上下文窗口](/glossary/context-window/)。
3. **生成回答**：模型据此整理要点，并可在相关结论旁列出原文链接。

## 与传统搜索引擎的差异

| 对比维度 | 链接列表式搜索 | 生成式搜索 |
| --- | --- | --- |
| **主要交互方式** | 输入查询，筛选结果 | 描述问题，部分产品支持追问 |
| **结果呈现形式** | 呈现网页标题、摘要与链接列表 | 直接生成整合后的文字结论与内嵌引文 |
| **信息加工深度** | 由用户自行点开多个页面并总结 | 由模型预先完成跨页面的摘要、对比与归纳 |

## 概念边界

- **带有引用链接不等于绝对准确**：模型在整合多源文本时仍可能出现误读原意、张冠李戴或 [AI 幻觉](/glossary/hallucination/)，甚至将无直接支撑的链接附在结论之后。
- **无法突破原始信源的质量上限**：AI 搜索的准确性高度依赖检索命中的网页质量；若网络信源本身陈旧、包含商业软文或存在[偏见](/glossary/bias/)，生成结果也会受到污染。涉及政策法规、医疗建议或学术数据时，仍需点开原始链接核实发布时间与出处。
