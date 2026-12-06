---
term: "Issue（议题）"
en: "Issue"
category: "git"
aliases:
  - "Issue"
  - "议题"
  - "问题单"
definition: "代码托管平台中用于记录缺陷、功能建议、讨论事项与待办任务的跟踪条目。"
example: "用户发现页面链接失效后新建一条 Issue 并附上访问路径与复现步骤，维护者据此分配任务并关联后续修复提交。"
order: 7
related:
  - "pull-request"
  - "bug"
  - "requirements"
  - "repository"
updated: "2026-11-28"
sources:
  - title: "About issues · GitHub Docs"
    url: "https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues"
  - title: "Linking a pull request to an issue · GitHub Docs"
    url: "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审核对了GitHub Issue 的可见范围、任务跟踪用途，以及关联 PR 自动关闭议题的条件，待负责人复审。"
---

Issue 用于记录、讨论与追踪项目事项。私有[仓库](/glossary/repository/)里的议题仅对有访问权限的人可见。在 GitHub 上可以用仓库内的编号引用议题，查看讨论并追踪处理状态。

## 主要用途与结构要素

围绕软件与文档项目的日常维护，Issue 通常承担三类核心职能：

| 常见用途 | 核心记录内容 | 后续流转方式 |
| --- | --- | --- |
| **缺陷报告** | 错误现象、运行环境、预期结果与复现步骤 | 定位 [Bug](/glossary/bug/) 原因并关联修复代码 |
| **需求与建议** | 新功能设想、文档补充方向或体验改进建议 | 讨论[需求](/glossary/requirements/)优先级后拆解排期 |
| **任务追踪** | 阶段性待办清单、版本发布检查项与分工记录 | 逐项核对完成状态并留存决策依据 |

GitHub 提供**标签**（Label）、**负责人**（Assignee）与**里程碑**（Milestone），便于筛选与分工。若修复问题的 [Pull Request](/glossary/pull-request/) 已按平台规则与 Issue 建立关闭关联，例如在 PR 描述中写明 `Closes #123`，将 PR [合并](/glossary/merge/)到默认分支时，GitHub 会自动关闭对应议题。

## AI 辅助整理与信息真实性

当遇到零散的报错日志、模糊的使用困惑或多条反馈时，借助[对话助手](/glossary/chatbot/)将口头描述整理为结构清晰的 Issue 草稿，能够显著提升维护者的排查效率。

但在使用 AI 整理内容时必须守住真实性底线：报错原文、访问路径、版本号以及已经验证过的复现步骤必须全部来自真实操作结果，绝不能让模型补充未经验证的猜测或虚构错误现象，否则反而会误导排查方向。

## 概念边界

- **事项与修改分开记录**：开启或关闭 Issue 可以更新跟踪状态。要修改仓库文件，仍需另行[提交](/glossary/commit/)相应改动。
- **不是即时聊天窗口**：高质量的 Issue 强调上下文自洽与长期可检索性，适合沉淀明确且可跟进的事项，而不宜充当缺乏背景说明的碎片化闲聊。
