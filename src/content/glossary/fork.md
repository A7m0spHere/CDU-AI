---
term: "Fork（派生）"
en: "Fork"
category: "git"
aliases:
  - "Fork"
  - "派生"
  - "复刻仓库"
definition: "在代码托管平台上，从现有仓库派生出一个新仓库。新仓库可在个人或组织账号下独立开发，并保留与上游的关联。"
example: "外部贡献者没有原开源仓库的写入权限，通常会先 Fork 到个人账号，在副本中完成修改后再向上游发起合并请求。"
order: 5
related:
  - "repository"
  - "pull-request"
  - "branch"
  - "version-control"
updated: "2026-11-28"
sources:
  - title: "Fork a repository · GitHub Docs"
    url: "https://docs.github.com/en/pull-requests/how-tos/work-with-forks/fork-a-repo"
  - title: "Forks · GitHub Docs"
    url: "https://docs.github.com/en/pull-requests/reference/forks"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审核对了GitHub 可选择只派生默认分支；区分个人或组织仓库、上游权限及本地克隆，待负责人复审。"
---

Fork 是在自己的账号或组织名下从原[仓库](/glossary/repository/)（上游仓库，Upstream）派生新仓库的机制。在 GitHub 上可以只复制默认分支，也可选择全部分支。写入派生仓库的[提交](/glossary/commit/)不会自动进入上游。

## 核心作用与协作模式

在开源协作与跨团队开发中，Fork 主要解决权限隔离与自由演化两类需求：

- **跨权限贡献改动**：外部参与者通常没有原仓库的直接写入权限。通过先 Fork 到个人账号，在副本中建立[分支](/glossary/branch/)并完成修改，再向上游发起 [Pull Request](/glossary/pull-request/)，维护者即可在审阅后决定是否接纳该改动。
- **独立实验与二次衍生**：开发者可以基于既有项目探索新思路、调整技术选型或长期独立维护衍生版本，而不必担心干扰原项目主线。

## 与分支、克隆的区分

在日常使用[版本控制](/glossary/version-control/)时，Fork 常与分支和本地克隆混淆，三者的作用位置与隔离层级各不相同：

| 概念 | 所在位置 | 隔离与权限范围 | 主要用途 |
| --- | --- | --- | --- |
| **Fork**（派生） | 托管平台上的个人或组织账号下 | 独立仓库，访问权限也受仓库可见性和组织策略约束 | 向上游贡献改动或维护衍生版本 |
| **分支**（Branch） | 同一仓库内部 | 共用仓库，特定分支可设写入限制 | 并行开发与功能拆分 |
| **克隆**（Clone） | 新建的本地仓库 | 获取指定范围的项目历史，在本地编辑和提交 | 在本机运行、检查与修改项目 |

## 同步机制与 AI 协作注意

Fork 创建之后即与上游仓库各自演化，原仓库的新提交不会自动同步到个人副本中。若长期未同步上游变更，后续向上游提交合并请求时更容易产生冲突，因此通常需要定期从上游拉取最新历史。

借助[AI 编程助手](/glossary/coding-assistant/)辅助改造派生项目时，应注意区分当前本地工作区指向的远程地址是个人 Fork 还是上游仓库，并先查阅原项目的 [Issue](/glossary/issue/) 记录与贡献规范，确认相关改动方向是否符合上游维护预期。

## 概念边界

- **属于平台功能而非 Git 原生命令**：底层 Git 工具本身并没有「Fork」操作，它是 GitHub、GitLab 等托管平台构建的账号级复制与关联追踪机制。
- **派生项目的许可**：对外分发修改后的代码时，还需查阅上游的许可与[版权](/glossary/copyright/)声明，确认署名等具体要求。
