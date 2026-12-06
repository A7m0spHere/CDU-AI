---
term: "API"
en: "Application Programming Interface"
category: "tools"
aliases:
  - "接口"
  - "应用程序接口"
definition: "软件向其他程序开放功能或数据时约定的调用方式，例如浏览器提供的接口或模型服务的网络接口。"
example: "脚本从环境变量读取密钥，在请求头中完成认证，在消息正文中提交问题，再从返回的 JSON 对象取出回答。"
order: 2
related:
  - "chatbot"
  - "usage-based-billing"
  - "rate-limit"
  - "deployment"
updated: "2026-11-28"
sources:
  - title: "API · MDN Glossary"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/API"
  - title: "API overview · Anthropic"
    url: "https://platform.claude.com/docs/en/api/overview"
  - title: "Create a Message · Anthropic"
    url: "https://platform.claude.com/docs/en/api/messages/create"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已按 MDN 与 Messages API 核对接口、认证及请求示例，区分响应封装和模型生成内容，待负责人复审。"
---

API（Application Programming Interface，应用程序编程接口）约定了一个程序可以怎样调用另一个软件组件的功能。云端模型服务商可以通过网络 API 开放[大语言模型](/glossary/llm/)能力，让程序发送问题并取得回答。

## 请求构成与调用机制

以需要认证的云端模型 API 为例，一次调用涉及以下部分。

- **身份认证**：调用方需在请求头中附带 **API 密钥**（API Key）等凭证，用于校验权限、统计消耗并关联计费账户。密钥泄露可能导致未授权调用与额度损失。
- **请求参数**：程序按文档提交模型标识和消息。可选的[系统提示词](/glossary/system-prompt/)、[温度](/glossary/temperature/)或[输出格式](/glossary/output-format/)参数取决于模型与接口。响应外层使用 JSON 时，模型生成的回答仍可能是普通文本。
- **响应与状态**：服务端可以返回生成内容和用量统计，也可能以流式事件逐步返回。错误响应可用来区分参数有误、认证失败或[速率限制](/glossary/rate-limit/)等情况。

## 与网页端产品的差异

| 对比维度 | 网页端对话产品 | 模型 API 接口 |
| --- | --- | --- |
| **面向对象** | 终端用户直接通过图形界面操作 | 开发者与自动化程序通过代码集成 |
| **状态维护** | 产品按功能与设置管理历史 | 无状态接口需随请求提交必要历史，有会话功能的接口可由服务端管理 |
| **计费模式** | 多采用[订阅制](/glossary/subscription/)或[试用额度](/glossary/trial-quota/) | 多按输入与输出长度实行[按量计费](/glossary/usage-based-billing/) |
| **能力扩展** | 通过产品提供的功能使用工具 | 按接口能力使用托管工具或接入自定义[工具](/glossary/tool-use/) |

## 概念边界

- **模型选择**：网页产品和 API 可提供不同的模型、工具与默认指令。了解可用配置有助于解释同一道题为何得到不同回答。
- **应用集成**：开发者还需处理展示、数据管理和错误恢复，并核对接口已提供哪些能力。
