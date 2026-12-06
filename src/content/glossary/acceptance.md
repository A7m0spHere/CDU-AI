---
term: "验收"
en: "Acceptance"
category: "product"
aliases:
  - "Acceptance"
  - "验收测试"
  - "交付检查"
definition: "由相关方依据约定标准判断是否接受交付成果的过程。验收测试可提供成果是否满足业务需要的证据。"
example: "团队约定看板导出的总数须与明细一致。验收人员用样例数据比对两处结果，再结合其他约定条件，决定是否接受这次交付。"
order: 3
related:
  - "requirements"
  - "test-case"
  - "prototype"
  - "bug"
updated: "2026-11-28"
sources:
  - title: "验收测试（§2.2.1）· ISTQB Foundation Level Syllabus v4.0.1"
    url: "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审核对了ISTQB 验收测试的业务目标，区分测试结果和接受决定，并核对看板教学示例，待负责人复审。"
---

团队可以对一次迭代的功能或完整产品做验收。[需求](/glossary/requirements/)中约定的使用目标提供判断依据，测试结果帮助相关方决定是否接受当前交付。

## 验收的常见维度

完整的验收过程通常围绕事前对齐的标准逐项核查，涵盖以下层面：

- **功能符合度**：核对核心流程是否完整实现，输入、处理与输出结果是否与预期一致。
- **边界与异常**：检验空输入、网络中断、重复提交或超长内容等非典型操作下的系统表现。
- **体验与兼容**：检查在不同屏幕尺寸下的[响应式布局](/glossary/responsive-design/)、文案清晰度及基础操作流畅度。
- **数据与安全基础**：确认敏感信息未被暴露，权限隔离与数据保存符合基本要求。

## 与需求及测试的关系

以看板导出为例，如果交付标准要求「总数与明细一致」，可编写[测试用例](/glossary/test-case/)检查这一条件。发现 [Bug](/glossary/bug/) 时，记录偏差和影响，由相关方决定修复、复测，或推迟接受该功能；具体的[部署](/glossary/deployment/)安排依项目而定。

## AI 辅助开发下的验收责任

AI 工具可以根据需求起草检查清单或脚本。验收人员需确认核查项对应约定的标准，查看实际结果，必要时安排[调试](/glossary/debugging/)和复测。

## 概念边界

- **不同于局部调试**：单次功能跑通只说明局部代码无报错，并不代表整体满足业务交付标准。
- **验收后仍需维护**：接受当前交付意味着相关方认可本次约定范围，后续仍可能需要迭代或排查故障。
