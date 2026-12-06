---
term: "版本控制"
en: "Version Control"
category: "git"
aliases:
  - "Version Control"
  - "版本管理"
  - "版本库"
definition: "系统化记录文件历史变更、支持版本对比与回退以及多人并行协作的软件管理机制。"
example: "项目代码在一次功能重构后出现异常，开发者通过版本控制工具比对历史变更记录，将受损文件精确恢复到前一个稳定版本。"
order: 1
related:
  - "repository"
  - "commit"
  - "branch"
  - "merge"
updated: "2026-11-28"
sources:
  - title: "About Version Control · Pro Git"
    url: "https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control"
  - title: "git clone · Git"
    url: "https://git-scm.com/docs/git-clone"
  - title: "git stash · Git"
    url: "https://git-scm.com/docs/git-stash"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审核对了集中式与分布式版本控制、Git 浅克隆和 stash；收窄对历史恢复能力的描述，待负责人复审。"
---

在软件与文档的持续迭代中，版本控制记录已纳入历史的变化。开发者可以据此追踪改动来源、恢复文件到指定版本，并协调多人对同一项目的修改。

## 核心机制与主要模式

- **快照与历史追踪**：以[仓库](/glossary/repository/)为管理单元，每次执行[提交（Commit）](/glossary/commit/)都会将选定更改保存为不可变的历史节点，同时记录修改人、时间戳与变更说明，支持随时对比任意两个版本的差异。
- **分支与合并协作**：开发者可以基于主线开辟独立的[分支](/glossary/branch/)进行新功能试验或[调试](/glossary/debugging/)，验证无误后再通过[合并](/glossary/merge/)整合回主线，避免未完成的代码干扰他人工作。
- **集中式与分布式架构**：集中式系统由中央服务器管理版本历史。Git 等分布式系统支持本地保存历史、离线提交；浅克隆只下载指定范围的历史。

## 与 AI 辅助开发的协同

在使用[AI 编程助手](/glossary/coding-assistant/)进行跨文件修改或[代码生成](/glossary/code-generation/)前，可先把需要保留的稳定版本提交到仓库。如果新改动引入 [Bug（缺陷）](/glossary/bug/)，就能比较差异，并按需恢复文件。

## 概念边界

- **工作区与历史**：尚未提交的修改不会自动成为分支上可追溯的版本。在 Git 中，可用 `stash` 临时保存工作区和暂存区的改动，稍后再取回。
- **不等同于云端自动备份网盘**：网盘通常仅按时间覆盖文件副本，缺乏逻辑变更分组、分支隔离与冲突合并能力。
