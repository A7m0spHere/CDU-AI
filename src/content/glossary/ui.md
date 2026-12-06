---
term: "界面（UI）"
en: "User Interface"
category: "frontend"
aliases:
  - "UI"
  - "用户界面"
  - "界面"
definition: "用户与系统交换信息、发出指令并接收反馈的方式和手段。软件界面可以是网页、图形控件，也可以是命令行。"
example: "表单提交失败时，页面在对应输入框旁提示「请输入有效的电子邮箱地址」，让用户知道哪一项需要修改。"
order: 1
related:
  - "component"
  - "responsive-design"
  - "prototype"
  - "code-generation"
updated: "2026-11-28"
sources:
  - title: "UI · MDN Glossary"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/UI"
  - title: "User Notifications · W3C WAI Forms Tutorial"
    url: "https://www.w3.org/WAI/tutorials/forms/notifications/"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审核对了MDN 中图形界面和命令行的范围，以及 W3C 对错误提示位置和措辞的说明，待负责人复审。"
---

在命令行里，用户输入命令并读取输出；在网页的图形界面里，用户点击控件并查看反馈。下文以网页的图形界面为例。

## 核心构成要素

网页的图形界面通常包含以下元素：

- **信息层级与排版**：通过布局结构、字号对比、留白与色彩系统引导用户视线，区分核心内容与次要提示。
- **基础交互控件**：包含按钮、输入框、下拉菜单、开关与弹窗等标准元素，承担指令触发与数据录入职责。
- **动态状态反馈**：针对加载中、操作成功、校验失败或空数据等中间状态提供即时提示，减少用户对系统运行情况的误判。

## 前端实现与协作机制

在软件工程实践中，界面通常以[组件](/glossary/component/)为单位进行模块化拆分与复用，并借助[响应式布局](/glossary/responsive-design/)适配不同分辨率与屏幕尺寸。在团队协作流程里，产品与设计阶段常先产出低保真或交互[原型](/glossary/prototype/)以对齐页面流转逻辑，随后再由前端开发将视觉规范与状态控制落为实际代码。

## 与 AI 辅助开发的关系

在 [Vibe Coding](/glossary/vibe-coding/) 等辅助开发模式下，界面往往是最直观的迭代入口：

- **自然语言与草图驱动**：开发者可通过文本描述或上传手绘草图、设计截图，借助[多模态](/glossary/multimodal/)能力与[代码生成](/glossary/code-generation/)快速得到可预览的页面骨架与样式代码。
- **局部微调**：可以请 [AI 编程助手](/glossary/coding-assistant/)调整间距、配色或交互状态，再在预览中核对显示结果。

## 概念边界

- **界面与体验**：界面提供直接操作和感知系统的手段。用户体验（UX）还包括整个流程中的理解成本、等待时间和任务完成情况。
- **美观不等于可用**：AI 生成的界面在视觉排版上常显得完整齐整，但无障碍访问支持、极端屏幕适配、异常表单校验以及真实业务流程顺畅度，仍需人工实操验证与产品[验收](/glossary/acceptance/)。
