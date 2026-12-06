---
term: "仓库"
en: "Repository"
category: "git"
aliases:
  - "Repository"
  - "代码仓库"
  - "repo"
definition: "用来保存项目受版本控制的文件及其提交历史的地方。Git 仓库可以在本地，也可以托管在服务器上。"
example: "团队把服务代码和接口文档提交到同一个仓库。新成员克隆仓库后，可以查看文件，并用提交历史查询接口为何修改。"
order: 3
related:
  - "version-control"
  - "branch"
  - "fork"
  - "commit"
updated: "2026-11-28"
sources:
  - title: "About repositories · GitHub Docs"
    url: "https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories"
  - title: "git clone · Git"
    url: "https://git-scm.com/docs/git-clone"
  - title: "gitignore · Git"
    url: "https://git-scm.com/docs/gitignore"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审核对了GitHub 仓库、浅克隆及 gitignore；明确已跟踪文件及历史不会被忽略规则清除，待负责人复审。"
---

仓库（常简称为 Repo）是[版本控制](/glossary/version-control/)的管理单元。Git 用对象和引用记录文件快照、[提交](/glossary/commit/)及[分支](/glossary/branch/)，据此可以比较不同版本，也可追溯一次修改的记录。

## 本地仓库与远程仓库

| 类型 | 存放位置 | 主要职责 |
| --- | --- | --- |
| **本地仓库** | 开发者个人电脑的项目目录 | 支持日常编辑、查看历史与离线提交 |
| **远程仓库** | 代码托管平台或私有[服务器](/glossary/server/) | 用于交换提交。GitHub 等平台还提供 [Pull Request](/glossary/pull-request/) 与协作评审 |

通常的 Git 克隆会获取可访问分支的历史；若选择浅克隆，本地只保留指定深度等范围内的记录。外部协作者常先通过 [Fork](/glossary/fork/) 建立自己的远程仓库，再向原仓库提出修改建议。

## 常见目录构成与忽略机制

仓库中可包含源码、说明文档、[测试用例](/glossary/test-case/)及 [Issue](/glossary/issue/) 模板等协作配置。Git 可用 `.gitignore` 略过尚未跟踪的本地依赖和构建产物。添加规则不会停止跟踪已经入库的文件，也不会删除过去提交中的内容。

## 在 AI 辅助开发中的意义

对于[AI 编程助手](/glossary/coding-assistant/)而言，仓库既是读取项目结构、理解跨文件依赖的上下文来源，也是[代码生成](/glossary/code-generation/)后落地的目标位置。开发者在借助 AI 整理或提交仓库内容时，需自行核对忽略规则是否生效，避免将密钥、临时缓存或私密数据误提交到公开仓库中引发[隐私](/glossary/privacy/)或安全风险。

## 概念边界

- **不等同于普通项目文件夹**：普通文件夹只保存文件的当前状态，删除或覆盖即丢失历史；仓库则通过版本元数据保留可追溯的演进轨迹。
- **工作区编辑不会自动同步进远程**：本地未提交的修改既不会进入仓库历史，也不会自动上传至远程托管平台。
