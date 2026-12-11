---
term: "响应式布局"
en: "Responsive Design"
category: "frontend"
aliases:
  - "Responsive Design"
  - "自适应"
  - "移动端适配"
definition: "使同一套网页界面根据设备屏幕尺寸、分辨率与视口方向自动调整排版和交互形态的设计方法。"
example: "同一份网页在桌面端显示为侧边栏加双列正文，在手机端浏览时则自动折叠侧边栏并重排为单列阅读视图，无需跳转至独立的移动版网址。"
order: 3
related:
  - "ui"
  - "component"
  - "prototype"
updated: "2026-12-12"
sources:
  - title: "Responsive web design · MDN"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design"
  - title: "CSS container queries · MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "2026-12-12 AI 核验对照 MDN，区分 Flexbox 与 Grid 两种布局方式，保留视口断点和容器尺寸的适用范围，待负责人复审。"
---

响应式布局使用弹性网格、相对尺寸等方法，让同一页面的[界面（UI）](/glossary/ui/)适配可用空间。例如，宽屏上的几张卡片可并排显示，窗口缩窄后则换行。

## 核心实现机制

- **弹性布局与网格布局**：用 Flexbox 安排一行或一列元素，或用 CSS Grid 同时控制行和列。配合百分比等相对单位，让[组件](/glossary/component/)根据可用空间伸缩或换行。
- **媒体查询与断点**（Breakpoints）：当可用的视口宽度达到布局所需的阈值时，切换相应样式。例如，只有在能放下两列内容时才从单列改为双列。
- **弹性媒体资源**：图片与视频可限制为容器宽度以内。列数很多的表格可在局部容器中滚动，避免整页横向溢出。

## 常见适配策略对比

| 策略维度 | 典型做法 | 适用场景 |
| --- | --- | --- |
| **移动优先**（Mobile-first） | 先编写窄屏单列样式，再逐步叠加宽屏规则 | 移动端访问占比高、需控制首屏复杂度的站点 |
| **桌面优先**（Desktop-first） | 先完成宽屏多列结构，再针对窄屏做删减或折行 | 信息密度高、以电脑端操作为主的工具型后台 |
| **容器尺寸查询**（Container Size Query） | 为后代元素按查询容器的尺寸设置样式 | 同一卡片用于侧边栏与主内容区时，可按各自空间调整 |

## 在 AI 辅助开发中的注意事项

借助[AI 编程助手](/glossary/coding-assistant/)生成页面后，可以分别检查窄屏、宽屏、长文本换行和弹窗是否遮挡内容。还应把触控操作和只靠悬停才能打开的菜单列入[验收](/glossary/acceptance/)场景。

## 概念边界

- **不等同于独立移动版站点**：响应式布局依靠同一套代码动态重构视图，而非通过服务器跳转向手机返回另一份完全分离的页面。
- **不只是等比缩放**：有效的响应式设计需要重新组织信息优先级与交互方式，而不是把桌面端页面简单缩小到手机屏幕里。
