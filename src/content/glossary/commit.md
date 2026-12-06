---
term: "提交（Commit）"
en: "Commit"
category: "git"
aliases:
  - "Commit"
  - "提交记录"
  - "存档"
definition: "把选定的项目状态记录到版本历史中。在 Git 中，一次提交通常保存暂存区的快照、作者和变更说明。"
example: "修复登录表单校验漏洞后，开发者将相关改动打成一个提交并附注修复原因，以便团队在历史记录中快速定位这次变更。"
order: 2
related:
  - "version-control"
  - "repository"
  - "branch"
  - "pull-request"
updated: "2026-11-28"
sources:
  - title: "git commit · Git"
    url: "https://git-scm.com/docs/git-commit"
  - title: "git commit-tree · Git"
    url: "https://git-scm.com/docs/git-commit-tree"
  - title: "git push · Git"
    url: "https://git-scm.com/docs/git-push"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审核对了Git 快照、父提交、暂存区和远程推送；哈希能标识内容，历史仍可重写，待负责人复审。"
---

在[版本控制](/glossary/version-control/)流程中，编辑文件只是工作区的本地变化，并不会自动进入项目档案。提交负责把开发者明确挑选出来的一组更改正式写入[仓库](/glossary/repository/)历史，生成一个带有唯一校验标识的快照节点，作为后续代码审查、问题回溯与版本回退的最小锚点。

## 一次提交包含的信息

| 组成要素 | 说明 | 核心作用 |
| --- | --- | --- |
| **项目快照** | 本次提交时项目中已跟踪文件的状态 | 可据此比较两个版本的差异 |
| **父节点引用** | 首次提交可以没有父节点，普通提交通常有一个，合并提交有多个 | 串联[分支](/glossary/branch/)的历史 |
| **作者与时间** | 作者、提交者及相应时间 | 结合提交的哈希标识定位这条记录。改写内容会产生另一个提交 |
| **提交说明**（Commit Message） | 描述「改了什么」以及「为何修改」的文本 | 帮助协作者与未来的自己理解变更意图 |

## 工作区、暂存区与提交的关系

在 Git 中，开发者通常把与本次任务有关的改动放入暂存区，再创建提交。例如，可将「修复 [Bug（缺陷）](/glossary/bug/)」与「格式化样式」分开提交，方便审阅。

## 与 AI 辅助开发的配合

在让[AI 编程助手](/glossary/coding-assistant/)执行连续多轮修改前，先建立一个干净的提交点能够有效隔离风险；每完成一项经过验证的[代码生成](/glossary/code-generation/)或[调试](/glossary/debugging/)任务，也应及时提交分段成果。AI 可以根据代码差异自动草拟提交说明，但哪些改动应当纳入本次提交、变更意图是否准确，仍需由开发者确认。

## 概念边界

- **发布本地提交**：Git 在本地创建提交。推送后远端分支才会收到这些记录；[Pull Request](/glossary/pull-request/) 用于提议合并远端已有的改动。
- **未保存入提交的修改不受版本历史保护**：直接删除或覆盖未提交的工作区内容，无法通过常规的提交历史记录直接还原。
