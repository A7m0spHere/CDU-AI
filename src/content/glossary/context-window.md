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
updated: "2026-12-12"
sources:
  - title: "Context windows · Anthropic"
    url: "https://platform.claude.com/docs/en/build-with-claude/context-windows"
  - title: "Lost in the Middle: How Language Models Use Long Contexts"
    url: "https://arxiv.org/abs/2307.03172"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "2026-12-12 AI 核验对照 Claude 文档与长上下文实验，明确输出上限、推理用量和历史消息的差异，待负责人复审。"
---

上下文窗口决定模型在一次调用中能使用多少信息，通常用 [Token](/glossary/token/) 计量。上传过的文件、以前的对话和应用保存的笔记，只有被应用选取并送入本轮请求的部分，才会出现在当前上下文中。

## 窗口内容的组成与占用

以 Claude API 为例，输入和本次生成的内容共同占用窗口，单次输出还有独立上限。估算可用空间时，要结合具体模型的说明，考虑以下内容。

- **系统指令层**：包含[系统提示词](/glossary/system-prompt/)、角色约束、输出规范及内置工具定义。
- **历史对话与当前输入**：多轮会话中保留的过往消息、本轮[提示词](/glossary/prompt/)以及随请求附带的文档或代码片段。
- **工具与检索回传**：启用[工具调用](/glossary/tool-use/)或外部检索后，返回并注入当前上下文的查询结果。
- **模型输出与推理**：为回答预留空间。启用扩展思考时，本轮思考 token 也占用输出预算。后续轮次是否保留之前的思考内容，取决于模型和接口设置。

## 接近或超出上限的处理方式

当累计内容接近或达到窗口容量时，不同产品和接口会采取不同策略以维持运行：

| 处理方式 | 常见表现 | 潜在影响 |
| --- | --- | --- |
| **滑动窗口丢弃** | 自动移除最早的对话轮次 | 模型容易遗忘会话初期设定的长期规则 |
| **摘要压缩** | 将早期历史总结为简短文本后保留 | 可延续主线语境，但会损失原始细节 |
| **拒绝超限请求** | 接口在生成前提示输入超限 | 需要缩短输入才能重试；只有实际删去输入或中止输出时才涉及[截断](/glossary/truncation/) |

## 概念边界

- **窗口大小不等于理解深度**：能够将整份长文档放入窗口，不代表模型对所有段落具有同等关注度；在长文档问答与键值检索实验中，部分模型在答案位于文本中段时表现较差。若服务[按量计费](/glossary/usage-based-billing/)，还需考虑实际送入的 token 数。
- **跨会话记忆**：新开对话能否用到旧记录，取决于应用如何保存和调取信息。即使应用提供了 [Agent 记忆](/glossary/agent-memory/)，本轮能处理的信息量仍受窗口限制。
