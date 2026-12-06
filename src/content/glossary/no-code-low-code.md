---
term: "无代码/低代码"
en: "No-code / Low-code"
category: "vibecoding"
aliases:
  - "No-code"
  - "Low-code"
  - "零代码"
  - "低代码"
definition: "用平台提供的组件和规则搭建应用。无代码可通过配置完成，低代码还可用公式或代码扩展。"
example: "运营人员在可视化平台中配置表单字段、审批流和数据视图，无需编写后端代码即可发布一套活动报名工具。"
order: 4
related:
  - "vibe-coding"
  - "workflow"
  - "deployment"
  - "natural-language-programming"
updated: "2026-11-28"
sources:
  - title: "What is Power Apps? · Microsoft Learn"
    url: "https://learn.microsoft.com/en-us/power-apps/powerapps-overview"
  - title: "Canvas apps overview · Microsoft Learn"
    url: "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/getting-started"
  - title: "Share a canvas app · Microsoft Learn"
    url: "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已按 Power Apps 文档核对表单示例、数据连接和代码扩展，收窄对托管与导出的概括，待负责人复审。"
---

无代码与低代码（No-code / Low-code）是一类以图形化配置与模块化组装为核心的软件构建方法。平台将常见的页面[组件](/glossary/component/)、数据存储和业务规则封装为可复用的可视化积木，使非技术背景人员或工程师能够以极少的手工编码完成应用搭建，近年来也常与[自然语言编程](/glossary/natural-language-programming/)结合以进一步简化配置。

## 无代码与低代码的差异

两者均以可视化构建为核心，但在代码扩展深度上有所区分：

| 类型 | 构建方式 | 扩展能力 | 常见适用场景 |
| --- | --- | --- | --- |
| **无代码**（No-code） | 通过预设表单、规则或拖拽界面配置 | 使用平台提供的组件与连接器 | 收集表、展示页、轻量[工作流](/glossary/workflow/) |
| **低代码**（Low-code） | 可视化主体加局部脚本 | 支持自定义函数与外部 [API](/glossary/api/) | 内部管理系统、审批看板 |

## 常见构成与运行机制

无代码/低代码平台通常围绕三类能力提供支持：

- **界面编排**：在画布中拖拽表单、表格与图表，快速形成可交互的 [UI](/glossary/ui/) 或[原型](/glossary/prototype/)。
- **数据与逻辑连接**：内置轻量[数据库](/glossary/database/)或外部数据源连接器，并通过条件分支编排业务规则。
- **发布与访问**：以 Power Apps 为例，应用搭建完成后可分享给组织中的用户，访问范围同时受应用与数据源权限约束。

## 与 AI 辅助开发的关系

部分平台集成了[大语言模型](/glossary/llm/)。例如，用户可以用自然语言描述想做的应用，再在 Power Apps 中编辑生成结果。后续能修改哪些组件、接入哪些数据源，取决于平台提供的能力。

## 局限与概念边界

- **迁移成本**：迁移前要分别检查页面、规则和数据的导出方式。将应用配置移到同一平台的另一个环境，与导出可在其他环境独立运行的源码，是两种不同的能力。
- **并非零门槛**：构建稳定应用仍需清晰的数据建模思维、权限意识及对[需求](/glossary/requirements/)的准确拆解；数据托管位置与导出权限也需按实际方案核实。
