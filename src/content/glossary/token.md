---
term: "Token"
en: "Token"
category: "basics"
aliases: ["token", "词元"]
definition: "大语言模型进行文本切分、内部表示和用量计量的基本单位。"
example: "同一段中文用两个模型各自的分词器计数，结果可能不同。估算本轮输入量时，还要算入实际发送的指令和历史消息。"
order: 3
related: ["llm", "context-window", "usage-based-billing"]
updated: "2026-11-28"
sources:
  - title: "Token counting · Anthropic"
    url: "https://platform.claude.com/docs/en/build-with-claude/token-counting"
  - title: "Tokenization algorithms · Hugging Face Transformers"
    url: "https://huggingface.co/docs/transformers/tokenizer_summary"
  - title: "Models overview（输入与输出的计价示例）· Anthropic"
    url: "https://platform.claude.com/docs/en/models/overview"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已对照分词器和 token 计数文档，删除固定中文换算、统一价格及网页配额推断，待负责人复审。"
---

在文本进入[大语言模型](/glossary/llm/)计算之前，输入内容会先经由**分词器**（Tokenizer）拆分为离散的编号片段，每个片段即为一个 token。模型后续的注意力计算、输出生成以及接口用量统计，均以 token 序列而非原始字符数为基础。

## 切分粒度与词表差异

Token 并不固定对应单个汉字或单个英文单词，其实际粒度由模型采用的词表（Vocabulary）与子词切分算法（如 BPE）共同决定：

- **英文与代码**：高频短词或常见关键字可能对应一个 token，较少见的词则可能被拆成多个片段。
- **中文文本**：单个字可能被拆开，多个字也可能合成一个 token，具体取决于分词器的词表和算法。
- **跨模型差异**：不同模型在训练分词器时使用的语料分布与词表规模不同，同一段文本在不同模型下切出的 token 数量往往存在差异。

## 计量范围与构成

单次模型请求消耗的 token 并非仅包含用户当前输入的提示词，而是涵盖完整进入本轮上下文的全部内容：

| 构成项 | 包含内容 | 计量归属 |
| --- | --- | --- |
| **系统与历史上下文** | 系统提示词、前置规则与多轮对话保留的历史消息 | 计入输入（Input） |
| **当前输入与附件** | 本轮提问文本及随请求送入的文档、代码片段 | 计入输入（Input） |
| **模型生成内容** | 返回给用户的全部文本与结构化内容 | 计入输出（Output） |
| **推理与工具回传** | 启用推理过程或工具调用时进入上下文的中间结果 | 视产品实现计入相应额度 |

## 上下文窗口与计费

Token 将模型的容量限制与资源消耗统一起来：

- **上下文窗口**：[上下文窗口](/glossary/context-window/)定义单次请求能够容纳的 token 总上限（输入与输出之和）。当累计长度接近或达到上限时，系统会触发截断、压缩或拒绝请求。
- **按量计费与额度**：在[按量计费](/glossary/usage-based-billing/)的接口中，输入和输出可以分别计价；估算一次调用的费用时，应结合该模型的计价说明和接口实际返回的用量。

## 概念边界

- **不等于字数或字符数**：中文不存在统一的「1 字 = N token」换算比例，实际消耗需以对应模型的官方计数工具或接口返回为准。
- **不代表输出质量**：token 数量仅反映文本长度与计算开销，与回答的准确度、推理深度没有直接因果关系。
