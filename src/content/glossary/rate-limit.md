---
term: "速率限制"
en: "Rate Limit"
category: "cost"
aliases:
  - "Rate Limit"
  - "限流"
  - "请求频率限制"
definition: "服务对一段时间内可处理的请求数或用量设定的上限，例如每分钟请求数或输入 token 数。"
example: "同一组织的两个脚本同时发起请求，合计超过每分钟限额时，其中一个收到 HTTP 429，并按响应给出的等待时间重试。"
order: 4
related:
  - "usage-based-billing"
  - "token"
  - "trial-quota"
  - "truncation"
updated: "2026-11-28"
sources:
  - title: "Rate limits · Anthropic"
    url: "https://platform.claude.com/docs/en/api/rate-limits"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已按 Claude API 文档区分时间窗口、组织共享配额和并发数，修正 429 示例与重试条件，待负责人复审。"
---

在推理算力资源高度密集的 AI 服务中，速率限制是服务端维护系统稳定性与多租户公平性的核心流量控制机制。当单位时间内的请求密度超过分配阈值时，请求会被拒绝或进入排队延迟。

## 主要限制维度

先核对服务限制的是调用次数、处理的文本量，还是同时运行的任务数。

| 限制维度 | 常见指标 | 控制对象 |
| --- | --- | --- |
| **请求频次** | RPM / RPD（每分钟或每天请求数） | 短时间内的接口调用次数与高频轮询 |
| **吞吐量** | TPM / TPD（每分钟或每天 [token](/glossary/token/) 数） | 随输入与输出文本规模增长的算力负载 |
| **相关的并发限制** | 同时处理的最大请求数 | 限制某一时刻的在途任务，和单位时间的速率可分别设置 |

## 分级配额与触发场景

先确认服务按模型、组织、项目还是密钥计算用量。例如 Claude API 在组织层面设有限额，同一组织的脚本即使使用不同 [API](/glossary/api/) 密钥，也可能共用限额。网页[订阅](/glossary/subscription/)与 API 的限额分别看各自文档。

## 工程应对策略

出现临时限流时，可降低请求频率，将批量任务分散发送。服务端若提供 `retry-after` 响应头，按指定时长等待。如果错误信息指向消费额度或权限，则需处理对应原因。

## 概念边界

- **响应类型**：临时限流常以 HTTP 429 表示。判断何时重试要结合服务端的错误详情和响应头。
- **不同于容量或输出限制**：速率限制约束的是单位时间内的调用流量，而非单次请求的[上下文窗口](/glossary/context-window/)上限，也不同于因长度或策略导致的输出[截断](/glossary/truncation/)。
