---
term: "组件"
en: "Component"
category: "frontend"
aliases:
  - "Component"
  - "组件化"
  - "UI 组件"
definition: "在界面代码中独立定义、可组合和复用的单元。组件可以只展示内容，也可以管理状态并响应操作。"
example: "页面中的多张活动卡片共享同一个卡片组件模板，只需传入不同标题与图片数据即可渲染，修改卡片样式时也只需调整一处定义。"
order: 2
related:
  - "ui"
  - "responsive-design"
  - "code-generation"
updated: "2026-11-28"
sources:
  - title: "Your First Component · React"
    url: "https://react.dev/learn/your-first-component"
  - title: "Passing Props to a Component · React"
    url: "https://react.dev/learn/passing-props-to-a-component"
  - title: "State: A Component's Memory · React"
    url: "https://react.dev/learn/state-a-components-memory"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审核对了React 组件与 props、state 的适用条件，保留传入不同内容复用卡片的示例，待负责人复审。"
---

开发者可以把[界面（UI）](/glossary/ui/)拆成多个职责明确的组件，再组合成完整页面。展示卡片可以只负责排版，搜索框则可能还要处理文本输入。即使没有交互逻辑，一个展示单元也可以独立复用。

## 构成要素与数据传递

- **视图与样式**（Template & Style）：定义组件在页面上的结构与外观，并可配合[响应式布局](/glossary/responsive-design/)适配不同屏幕尺寸。
- **属性**（Props）：以 React 为例，父组件可以通过属性向子组件传入配置或数据，例如按钮文字或禁用状态。
- **状态**（State）：如果 React 组件需要记住会变化的信息，例如当前选中的页签，可以使用状态。更新状态会触发重新渲染。

## 常见粒度与组合方式

| 层级 | 典型示例 | 主要职责 |
| --- | --- | --- |
| **基础控件** | 按钮、输入框、图标、标签 | 承担单一交互或展示功能，跨页面高频复用 |
| **复合区块** | 搜索栏、表单项、内容卡片 | 组合多个基础控件，形成特定业务片段 |
| **容器与页面** | 导航栏、侧边栏、完整视图 | 编排页面布局、统筹数据获取与区块间协作 |

## 在 AI 辅助开发中的作用

请[AI 编程助手](/glossary/coding-assistant/)进行[代码生成](/glossary/code-generation/)时，可以把[需求](/glossary/requirements/)限定为一个组件，并给出输入数据和预期界面。若多个卡片要共享选中状态，还要约定由哪个组件管理这个状态。

## 概念边界

- **从设计图到实现**：设计稿中的一组元素可以成为拆分组件的线索，开发者仍需决定代码里如何组织和复用它。
- **外观相同不等于同一组件**：两个视觉样式一致的按钮若在代码中分别独立编写、未抽离公共定义，修改其中一处时另一处不会同步更新。
