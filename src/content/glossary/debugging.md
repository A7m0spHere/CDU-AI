---
term: "调试"
en: "Debugging"
category: "testing"
aliases:
  - "Debugging"
  - "排错"
  - "找 bug"
definition: "利用日志、断点等线索查明软件异常的原因，并修复引发异常的缺陷的过程。"
example: "页面按钮点击无响应时，通过查看控制台报错、设置断点观察变量状态并逐层排查调用栈来定位问题。"
order: 3
related:
  - "bug"
  - "test-case"
  - "code-generation"
  - "coding-assistant"
updated: "2026-11-28"
sources:
  - title: "Debug code with Visual Studio Code · VS Code"
    url: "https://code.visualstudio.com/docs/debugtest/debugging"
  - title: "测试与调试（§1.1.2）· ISTQB Foundation Level Syllabus v4.0.1"
    url: "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审核对了VS Code 的断点、变量与调用栈示例，并按 ISTQB 区分调试、确认测试与回归测试，待负责人复审。"
---

调试通常从一个可观察的异常开始。开发者收集线索，定位引发[缺陷](/glossary/bug/)的代码或配置，再检查修改是否解决了原问题。

## 基本流程

工程实践中，一次完整的调试通常包含四个阶段：

- **收集复现条件**：记录触发异常的输入、操作路径与运行环境。对偶发问题，可以先保存日志和发生时的状态。
- **缩小范围**：借助报错堆栈、运行日志、断点单步执行或二分排查法，将怀疑范围从整个系统收窄至具体模块与代码行。
- **分析根因与修复**：识别状态异常、逻辑分支遗漏或外部[API](/glossary/api/)返回格式不符等根本原因，而非仅掩盖表面报错。
- **验证修复**：再次执行原步骤，检查所报问题是否消失；按影响范围运行相关[测试用例](/glossary/test-case/)，检查是否出现回归。

## 常用观测手段

| 手段类别 | 核心作用 | 典型适用场景 |
| --- | --- | --- |
| **日志与堆栈跟踪** | 记录执行轨迹与异常抛出位置 | 接口请求失败、[服务器](/glossary/server/)异常与异步任务排查 |
| **断点与变量检查** | 暂停程序执行并实时查看内存状态 | 循环逻辑错误、条件分支判断异常 |
| **网络与状态监控** | 观测请求参数、响应体与状态变更 | 前后端联调、页面渲染与[数据库](/glossary/database/)读写异常 |

## 与 AI 辅助开发的关系

在[代码生成](/glossary/code-generation/)或使用[AI 编程助手](/glossary/coding-assistant/)时，可以提供报错信息、相关代码与复现条件，请它提出排查线索。助手能获得哪些运行时信息取决于接入的工具。采纳修改前，需核对[提交](/glossary/commit/)差异并验证原场景，防止通过跳过校验掩盖问题。

## 概念边界

- **不同于软件测试**：测试旨在系统性地发现并暴露潜在问题，调试则针对已发现的异常进行归因与修复。
- **不同于盲目重试**：不查看日志与状态、仅反复要求模型重新生成整段实现，无法保证定位真正根因，且容易累积冗余代码。
