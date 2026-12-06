---
term: "截断"
en: "Truncation"
category: "basics"
aliases:
  - "Truncation"
  - "输出截断"
  - "回答被切断"
definition: "为符合长度上限而删去部分输入，或在输出尚未完成时停止生成的现象。"
example: "调用 Claude API 生成报告时，末段尚未写完，响应中 stop_reason 为 max_tokens，说明本轮生成触及了输出长度上限。"
order: 10
related:
  - "context-window"
  - "token"
  - "rate-limit"
updated: "2026-11-28"
sources:
  - title: "Stop reasons and fallback · Anthropic"
    url: "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"
  - title: "Padding and truncation · Hugging Face Transformers"
    url: "https://huggingface.co/docs/transformers/main/pad_truncation"
  - title: "Context windows · Anthropic"
    url: "https://platform.claude.com/docs/en/build-with-claude/context-windows"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已按分词器和 Claude 停止原因文档区分输入裁剪、输出达限与网络中断，待负责人复审。"
---

[大语言模型](/glossary/llm/)在生成文本时，通常会在模型主动输出结束标记，或累计长度触及预设边界时停止。当模型尚未完成完整表达便因触及长度上限而被迫中止时，即发生截断，常导致语句未完、代码块缺少闭合括号或[输出格式](/glossary/output-format/)破损。

## 常见触发原因

截断主要源自请求参数配置或模型容量约束，具体可分为三类情况：

- **单次输出上限**：调用接口时配置的 `max_tokens` 参数，或模型本身允许的最大输出 [Token](/glossary/token/) 数，会限制本次生成长度。
- **总上下文空间不足**：当历史消息、附带文档等输入占据了绝大部分[上下文窗口](/glossary/context-window/)时，剩余空间可能不足以生成完整回答；有些接口会在请求超限时直接报错。
- **输入前置裁剪**：部分客户端或接入网关在发送请求前，会自动丢弃超出窗口容量的早期历史对话或长文本末端内容，造成输入侧的信息截断。

## 对使用的影响与应对

- **结构化解析失效**：当模型生成 JSON、XML 或编程代码时发生输出截断，缺失的闭合符号会直接导致下游程序解析报错。
- **直接续写易产生偏差**：向模型发送「继续」指令虽然可以接续生成，但因上下文重新组装或边界衔接差异，续写内容可能出现段落重复、格式错乱或风格偏移。
- **分段任务拆分**：面对长篇报告或大型代码文件时，通常先输出结构提纲，再按章节分次请求生成；接口调用方可通过检查返回元数据中的停止原因（如 Claude API 的 `max_tokens`）识别是否发生了截断。

## 概念边界

- **不同于网络中断或限流**：输入被裁剪时，模型可能仍会正常答完。若输出突然中断，应查看停止原因或连接错误，单凭半句话无法区分长度上限、网络中断等情况。
- **并非无限调高上限即可避免**：单次允许的最大输出长度同时受制于模型架构上限与服务方配额策略，调整上限前应先核对模型允许的最大值及输入已占用的空间。
