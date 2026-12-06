---
term: "部署"
en: "Deployment"
category: "backend"
aliases:
  - "Deployment"
  - "上线"
  - "发布"
definition: "把软件安装、配置或发布到指定环境，使预定用户或其他程序能够在那里使用它的过程。目标可以是测试环境、内网或公网。"
example: "开发者将工具网页的构建产物传到静态托管平台，取得预览链接。有访问权限的同伴用链接查看它，再决定是否公开发布。"
order: 3
related:
  - "server"
  - "local-deployment"
  - "version-control"
  - "api"
updated: "2026-11-28"
sources:
  - title: "Deploying to Vercel · Vercel"
    url: "https://vercel.com/docs/deployments"
  - title: "Deployment Protection · Vercel"
    url: "https://vercel.com/docs/deployment-protection"
  - title: "Environment variables · Vercel"
    url: "https://vercel.com/docs/environment-variables"
  - title: "Publishing your website · MDN"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Publishing_your_website"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审核对了MDN 静态网站发布、Vercel 预览部署、访问控制与环境配置，校正公网访问前提，待负责人复审。"
---

在本地计算机完成代码编写与初步[调试](/glossary/debugging/)后，程序通常只能在开发者的本机环境中运行。部署解决的是将软件从开发状态推向可访问运行状态的问题，涵盖依赖安装、构建打包、环境变量注入、进程托管以及网络入口配置等一系列环节。

## 常见部署方式

前两种例子说明程序放在哪里，最后一项说明如何触发部署，二者可以组合使用。

| 部署形式 | 运行特征 | 常见适用对象 |
| --- | --- | --- |
| **静态站点托管** | 预先构建为 HTML、CSS 与脚本文件后分发，无需维护常驻后端 | 展示页面、文档站点与纯前端网页工具 |
| **云主机与容器部署** | 在远程[服务器](/glossary/server/)或容器平台中持续运行后端进程，可灵活配置运行环境 | 需要常驻服务、[数据库](/glossary/database/)连接或自定义运行时 |
| **自动化持续部署** | 与[仓库](/glossary/repository/)及[分支](/glossary/branch/)联动，代码合并后自动触发构建、检查并更新线上版本 | 团队协作开发与需要高频迭代的在线项目 |

## 与 AI 应用及辅助开发的关系

- **上线 AI 辅助产物**：通过[代码生成](/glossary/code-generation/)或 [Vibe Coding](/glossary/vibe-coding/) 快速完成原型后，仍需经历正式部署才能脱离本机临时端口供他人使用；静态页面与全栈应用所需的托管条件并不相同。
- **密钥与环境配置**：第三方模型 [API](/glossary/api/) 的服务凭据应留在服务端。可通过平台的密钥管理功能或受保护的环境变量提供给程序，避免写入公开源码或打包到浏览器可下载的资源里。
- **私有化与本地运行**：若对数据合规或离线可用性有严格要求，服务也可不发布至公网，而是以[本地部署](/glossary/local-deployment/)或内网部署的形式运行在受控主机中。

## 概念边界

- **后续运维**：一次部署成功后，团队仍需观察服务是否可用。若新版本出现问题，可以根据[版本控制](/glossary/version-control/)记录或平台保存的部署产物恢复合适版本。
- **发布范围由配置决定**：完成部署并不自动意味着向全网公开，服务可以通过访问鉴权、白名单或内网隔离策略限定仅对特定用户群体开放。
