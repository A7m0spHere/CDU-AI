---
term: "按量计费"
en: "Usage-based Billing"
category: "cost"
aliases:
  - "Usage-based Billing"
  - "按量付费"
  - "按 token 计费"
definition: "按实际消耗的 token、调用次数或资源量动态结算费用的计费方式。"
example: "假设输入单价不变且没有缓存折扣，两个请求输出同样长，输入长文的请求会比输入一句话的请求多付输入费用。"
order: 1
related:
  - "token"
  - "subscription"
  - "rate-limit"
  - "context-window"
updated: "2026-12-12"
sources:
  - title: "Pricing · Claude Platform Docs"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
  - title: "Gemini API pricing · Google"
    url: "https://aistudio.google.com/docs/pricing"
  - title: "Rate limits and spend limits · Claude Platform Docs"
    url: "https://platform.claude.com/docs/en/api/rate-limits"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "2026-12-12 AI 核验对照 Claude API 限额文档，区分每分钟请求数、token 用量和消费上限，待负责人复审。"
---

开发者调用模型 [API](/glossary/api/) 时，平台可以根据记录到的用量和适用单价计费。账单取决于计价单位、阶梯、折扣和已含额度；同一服务也可以将[订阅费](/glossary/subscription/)与额外用量费结合。

## 计量维度与单价构成

不同能力形态的 AI 服务采用不同的计量单位，常见计费维度包括：

| 计量类别 | 常见计费单位 | 计费特点 |
| --- | --- | --- |
| **文本输入与输出** | 每千或每百万 [token](/glossary/token/) | 输出单价通常高于输入，部分服务为重复前缀提供缓存折扣 |
| **多模态处理** | 张数、分辨率、音频或视频时长 | [多模态](/glossary/multimodal/)媒体常先换算为等效 token 或独立按件计价 |
| **扩展能力调用** | 次、秒或执行步骤 | 启用联网检索或[工具调用](/glossary/tool-use/)时可能产生附加费用 |

## 累计消耗机制

单次接口调用的费用并非仅取决于用户最终看到的那几句回复，而是受完整请求生命周期影响：

- **上下文累计**：在多轮交互中，随请求再次送入的历史对话、系统规则与检索资料均会再次计入输入用量，长对话会使输入开销随轮次叠加。
- **推理与重试**：部分模型会计入思考所消耗的 token。发生重试时，查看各次请求实际记录的用量与服务端计费规则，再合计成本。
- **模型规格差异**：不同参数规模、推理能力或响应速度的模型单价差异显著，定价也会随产品迭代调整。

## 成本控制与适用场景

按量计费可用于程序化调用或按项目核算费用。[速率限制](/glossary/rate-limit/)可约束单位时间内的请求数或 token 用量。即使每分钟都在限额内，费用仍可能累积。要控制总支出，还要查看账单及平台提供的消费上限。

## 概念边界

- **不等于绝对低价**：低单价模型若伴随大量重试或冗长上下文，总成本仍可能高于高单价模型一次完成的效果。
- **不自动豁免限流**：按量计费解决的是额度结算方式，接口调用仍受平台配额与并发上限约束。
