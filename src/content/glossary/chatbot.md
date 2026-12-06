---
term: "对话助手"
en: "Chatbot"
category: "tools"
aliases:
  - "Chatbot"
  - "聊天机器人"
  - "AI 助手"
definition: "以自然语言多轮对话为主要交互形态、面向终端用户的人工智能应用产品。"
example: "在支持文件上传的对话助手里，附上一份公开活动通知，先请它列出报名条件，再追问截止时间并核对原文。"
order: 1
related:
  - "llm"
  - "api"
  - "system-prompt"
  - "ai-search"
updated: "2026-11-28"
sources:
  - title: "Get started with Claude · Anthropic"
    url: "https://support.claude.com/en/articles/8114491-get-started-with-claude"
  - title: "Upload files to Claude · Anthropic"
    url: "https://support.claude.com/en/articles/8241126-upload-files-to-claude"
  - title: "Cloud FAQ · Ollama"
    url: "https://docs.ollama.com/cloud/faq"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已核对对话与上传文件示例，明确历史保存和远程数据处理取决于产品配置，待负责人复审。"
---

对话助手通过聊天界面接收问题并作答。本文讨论基于[大语言模型](/glossary/llm/)的助手，用户可以用自然语言[提示词](/glossary/prompt/)请它起草文字、翻译或整理材料。传统聊天机器人也可以使用预设规则。

## 产品构成与运行机制

一款基于大语言模型的对话产品可以包含下列部分，文件上传、联网和历史保存等功能取决于产品与设置。

| 构成层级 | 核心职责 | 对使用体验的影响 |
| --- | --- | --- |
| **交互界面层** | 提供输入框、文件上传、多模态展示与历史会话管理 | 决定操作便捷性及代码块、表格等渲染效果 |
| **上下文与编排层** | 注入产品预设的[系统提示词](/glossary/system-prompt/)，拼接历史消息并控制[上下文窗口](/glossary/context-window/) | 影响回答风格、长对话连贯性与指令遵循稳定性 |
| **模型推理层** | 负责语义理解与内容生成，部分产品支持切换不同规格的模型 | 决定基础推理能力、响应速度与知识覆盖面 |
| **扩展工具层** | 集成[AI 搜索](/glossary/ai-search/)、代码运行环境、文件解析与[工具调用](/glossary/tool-use/) | 扩展实时信息获取、文档读取与复杂计算边界 |

## 常见部署与计费形态

- **云端网页与客户端**：由服务商托管算力与交互界面，通常采用免费体验与[订阅制](/glossary/subscription/)结合的模式，按周期限制可用模型、扩展功能或消息频次。
- **本地对话客户端**：可连接[本地部署](/glossary/local-deployment/)的模型，也可以通过 [API](/glossary/api/) 接入远程服务。选择远程模型时，请求内容会发送到服务端；历史会话保存在哪里取决于客户端设置。

## 概念边界

- **产品不等于底层模型**：同一底层模型在不同对话助手产品中，因系统提示词、联网检索策略与历史消息[截断](/glossary/truncation/)逻辑存在差异，实际回复表现往往不同。
- **不同于应用程序接口**：对话助手面向人工交互操作，侧重即开即用与会话管理；API 主要面向程序集成与自动化编排，通常按 [Token](/glossary/token/) 消耗实施[按量计费](/glossary/usage-based-billing/)。
