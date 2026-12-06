---
term: "合并"
en: "Merge"
category: "git"
aliases:
  - "Merge"
  - "合并分支"
  - "代码合并"
definition: "在版本控制中将一个分支上的提交历史与文件修改整合进另一个目标分支的操作。"
example: "功能分支经审阅和测试后合入主分支。若采用合并提交，可以从这个新提交分别追溯到合并前的两条分支。"
order: 8
related:
  - "branch"
  - "pull-request"
  - "commit"
  - "version-control"
updated: "2026-11-28"
sources:
  - title: "Pull request merges · GitHub Docs"
    url: "https://docs.github.com/en/pull-requests/reference/pull-request-merges"
  - title: "git merge · Git"
    url: "https://git-scm.com/docs/git-merge"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审核对了Git 快进、合并提交与 GitHub 压缩合并产生的不同历史，校正无冲突的含义，待负责人复审。"
---

在 Git 的[版本控制](/glossary/version-control/)流程中，两条[分支](/glossary/branch/)如果分别有了新[提交](/glossary/commit/)，常规合并会参考共同祖先整合双方的改动；如果目标分支指向的提交已经包含在来源分支历史中，还可以直接快进。

## 常见合并方式

以下列出 Git 与托管平台中常见的三种合入方式：

| 合并方式 | 历史记录形态 | 适用场景 |
| --- | --- | --- |
| **常规合并**（Merge Commit） | 生成新的汇聚提交，完整保留分支分叉轨迹 | 需要保留完整开发过程与阶段节点的协作项目 |
| **快进合并**（Fast-Forward） | 目标分支指针直接前移，不产生额外合并节点 | 目标分支在此期间无新提交，追求线性历史 |
| **压缩合并**（Squash and Merge） | 将来源分支多次零碎提交合并为单个提交合入 | 清理试错提交，常用于 [Pull Request](/glossary/pull-request/) 合入主线 |

## 合并冲突与人工决策

两条分支写入了互不兼容的改动时，例如把同一行改成不同内容，或一方修改了另一方删除的文件，Git 可能报告**合并冲突**（Merge Conflict）并暂停操作，等待解决。

在排查冲突时，[AI 编程助手](/glossary/coding-assistant/)能够快速解释冲突标记上下两段代码的差异并提出整合建议。但最终保留哪一版实现、多处逻辑如何衔接属于业务判断与代码责任，不能盲目采用 AI 给出的覆盖方案；完成冲突解决后，仍需重新执行[调试](/glossary/debugging/)与[测试用例](/glossary/test-case/)，确认合并后的整体行为符合预期。

## 概念边界

- **变基**（Rebase）：把一组提交的修改逐个重新应用到新的基点。常规合并提交则保留双方原来的提交关系，压缩合并只在目标分支上记录合起来的修改。
- **合并后的行为**：自动合并成功说明 Git 已经得到了合并结果。双方修改在业务逻辑上是否兼容，仍需检查和测试。
