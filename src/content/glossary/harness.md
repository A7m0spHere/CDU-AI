---
term: "Harness"
en: "Agent Harness"
category: "agents"
aliases:
  - "Agent Harness"
  - "运行框架"
  - "执行控制层"
definition: "包围模型、组织智能体执行任务的运行框架，可负责提供工具、保存进度、限制权限和回传检查结果。"
example: "例如，一个编码 Agent 每完成一项修改就把测试结果写进进度文件。新会话先读这份文件，再决定从哪一步继续。"
order: 8
related:
  - "ai-agent"
  - "tool-use"
  - "task-planning"
  - "agent-memory"
updated: "2026-11-28"
sources:
  - title: "Effective harnesses for long-running agents · Anthropic"
    url: "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents"
  - title: "Harness engineering: leveraging Codex in an agent-first world · OpenAI"
    url: "https://openai.com/index/harness-engineering/"
basis: "desk-research"
aiUsage: "drafted"
contributors: ["A7m0spHere"]
reviewNote: "AI 初审核对 Anthropic 与 OpenAI 的长任务工程案例，以进度文件说明跨会话接续；各实现的组件与成效有别，待负责人复审。"
---

本文把 Harness 称为 Agent 运行框架。它指包裹在[大语言模型](/glossary/llm/)外围的一整套软件基础设施与控制逻辑，用来组织模型与外部环境之间的持续交互，使单纯输出文本的模型能够真正作为 [AI Agent](/glossary/ai-agent/) 执行多步骤任务。

## 核心职责与常见构成

模型本身主要负责根据输入信息进行推理与决策，而将决策转成实际操作所需的控制工作则由 Harness 承担：

| 职责模块 | 核心作用 | 常见工程手段 |
| --- | --- | --- |
| **上下文与状态管理** | 跨轮次或跨会话保持进度与环境感知 | 裁剪和摘要[上下文窗口](/glossary/context-window/)、维护任务清单与进度文件 |
| **工具调度与执行** | 将模型输出解析为实际操作并回传结果 | 对接[工具调用](/glossary/tool-use/)、本地命令、浏览器或 [MCP](/glossary/mcp/) |
| **权限与安全约束** | 防止模型越权修改或破坏环境 | 结合[沙盒](/glossary/sandbox/)、目录白名单与高危操作人工确认 |
| **测试与反馈闭环** | 检验结果是否达到预期并触发纠偏 | 运行自动检查、端到端[验收](/glossary/acceptance/)或借助版本控制回溯 |

## 为什么同一个模型表现差异很大

例如，上一轮已经改过代码，却没有留下测试结果，下一轮可能要重新排查。运行框架若能保存进度、提供测试工具并将错误回传，模型就多了判断下一步的依据。跨轮次记录也可构成[Agent 记忆](/glossary/agent-memory/)的一部分。

## 概念边界

- **不等同于模型或提示词本身**：Harness 负责组织执行。其组件可以包括固定规则、外部工具，也可以包括其他模型调用。
- **尚属演进中的工程术语**：业界对 Harness 的边界划分仍在发展中，不同产品可能侧重编排循环、沙盒隔离或长期状态存储中的某几部分，阅读具体产品说明时应先核对它包含哪些组件。
- **反馈仍需核验**：进度文件可能过时，自动检查也可能漏掉缺陷，Agent 仍需结合当前任务核对记录。
