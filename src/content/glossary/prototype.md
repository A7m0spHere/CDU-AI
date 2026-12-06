---
term: "原型"
en: "Prototype"
category: "product"
aliases:
  - "Prototype"
  - "样品"
  - "低保真原型"
definition: "为探索或验证某个产品想法而制作的样品，可以是一张纸面草图，也可以是可操作的模型。"
example: "用几句话让 AI 生成一个可点击的网页草图，先拿给潜在用户试用流程是否顺畅，这一版本即属于原型。"
order: 2
related:
  - "requirements"
  - "acceptance"
  - "ui"
  - "vibe-coding"
updated: "2026-11-28"
sources:
  - title: "Making prototypes · GOV.UK Service Manual"
    url: "https://www.gov.uk/service-manual/design/making-prototypes"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审核对了GOV.UK 原型指南中的纸面与代码原型、迭代时机和生产使用边界，待负责人复审。"
---

原型让团队在投入完整实现前，把准备检验的想法做成可以观察或试用的形式。例如，几张[界面](/glossary/ui/)草图就能帮助讨论页面顺序。

## 主要类型与保真度

保真度描述原型与目标成品的接近程度；能否运行是另一项特征。以下几种形态可以重叠。

| 类型 | 常见形式 | 核心用途 |
| --- | --- | --- |
| **低保真原型** | 纸面草图、线框图、流程示意 | 快速对齐信息架构与页面跳转逻辑 |
| **高保真原型** | 贴近成品视觉的可点击交互稿 | 验证视觉层级、细节体验与操作路径 |
| **功能性原型** | 含基础代码或模拟数据的可运行网页 | 测试技术方案可行性与真实交互反馈 |

## 在开发协作中的作用

梳理[需求](/glossary/requirements/)时，可以借助原型探索方向。在已有产品上尝试新功能时，也可使用原型。记录用户实际遇到的困难，再决定是否把某项设计写入后续开发与[验收](/glossary/acceptance/)标准。

## AI 时代的原型构建

借助[代码生成](/glossary/code-generation/)、[无代码/低代码](/glossary/no-code-low-code/)平台或 [Vibe Coding](/glossary/vibe-coding/)，可以为交互流程制作示例网页。试用时应明确哪些数据、权限和异常响应只是模拟的。

## 概念边界

- **原型不等于成品**：原型通常忽略性能、安全性与高并发稳定性，直接将其作为线上版本交付容易引发运行故障。
- **重点在验证而非完美**：过度打磨早期原型的配色或局部代码，会削弱其低成本快速试错的核心价值。
