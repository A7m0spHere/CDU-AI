---
term: "上下文窗口"
en: "Context Window"
category: "basics"
aliases:
  - "Context Window"
  - "上下文长度"
  - "窗口"
definition: "模型在单次推理请求中能够同时读取和生成的信息容量上限，通常以 token 数量作为计量单位。"
example: "把讲义全文和多轮问答一起提交时，若接口提示超过窗口上限，可以单独提供要讨论的章节，并为回答留出空间。"
order: 9
related:
  - "token"
  - "truncation"
  - "prompt"
  - "agent-memory"
updated: "2026-11-28"
sources:
  - title: "Context windows · Anthropic"
    url: "https://platform.claude.com/docs/en/build-with-claude/context-windows"
  - title: "Lost in the Middle: How Language Models Use Long Contexts"
    url: "https://arxiv.org/abs/2307.03172"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已对照 Claude 文档和长上下文实验，区分超限处理与窗口内的信息遗漏，待负责人复审。"
---

上下文窗口划定了模型单次推理的「工作记忆」范围，以[Token](/glossary/token/)为基本计量单位。模型在单次请求中只能基于当前窗口内的全部信息进行注意力计算与文本生成，窗口之外的内容无法被直接感知。

## 窗口内容的组成与占用

每次模型调用的上下文由应用程序负责组装，输入与输出共同分享同一个容量上限：

- **系统指令层**：包含[系统提示词](/glossary/system-prompt/)、角色约束、输出规范及内置工具定义。
- **历史对话与当前输入**：多轮会话中保留的过往消息、本轮[提示词](/glossary/prompt/)以及随请求附带的文档或代码片段。
- **工具与检索回传**：启用[工具调用](/glossary/tool-use/)或外部检索后，返回并注入当前上下文的查询结果。
- **模型输出与推理**：模型本次生成的最终回复，以及启用深度推理时产生的中间过程，同样计入窗口总消耗。

## 接近或超出上限的处理方式

当累计内容接近或达到窗口容量时，不同产品和接口会采取不同策略以维持运行：

| 处理方式 | 常见表现 | 潜在影响 |
| --- | --- | --- |
| **滑动窗口丢弃** | 自动移除最早的对话轮次 | 模型容易遗忘会话初期设定的长期规则 |
| **摘要压缩** | 将早期历史总结为简短文本后保留 | 可延续主线语境，但会损失原始细节 |
| **拒绝超限请求** | 接口在生成前提示输入超限 | 需要缩短输入才能重试；只有实际删去输入或中止输出时才涉及[截断](/glossary/truncation/) |

## 概念边界

- **窗口大小不等于理解深度**：能够将整份长文档放入窗口，不代表模型对所有段落具有同等关注度；在长文档问答与键值检索实验中，部分模型在答案位于文本中段时表现较差。若服务[按量计费](/glossary/usage-based-billing/)，还需考虑实际送入的 token 数。
- **非跨会话永久记忆**：上下文窗口仅针对单次无状态请求生效；新开对话能否读取历史记录，取决于应用是否额外构建了[Agent 记忆](/glossary/agent-memory/)或外接检索系统。
