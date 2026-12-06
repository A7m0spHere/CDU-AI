---
term: "服务器"
en: "Server"
category: "backend"
aliases:
  - "Server"
  - "主机"
  - "服务端"
definition: "向客户端程序提供数据或功能的软件，也可指运行这类软件的物理机或虚拟主机。"
example: "浏览器请求社团网站的首页时，负责该网站的 Web 服务器可以返回 HTML 文件；开发中的本地预览服务器也能响应同类请求。"
order: 1
related:
  - "api"
  - "database"
  - "deployment"
  - "local-deployment"
updated: "2026-11-28"
sources:
  - title: "Server · MDN Glossary"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Server"
  - title: "API introduction · Ollama"
    url: "https://docs.ollama.com/api/introduction"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审核对了MDN 的服务程序与主机定义，结合 Ollama API 区分本地与远端推理服务，待负责人复审。"
---

在客户端—服务器（Client-Server）网络架构中，浏览器、桌面软件或移动应用属于发起请求的一端，而负责接收请求、执行业务规则并返回数据的后端部分则统称为服务器。日常技术语境中，该词既指代提供特定服务的软件进程，也常用来指代承载这些进程的硬件设备或云端主机。

## 软件进程与运行载体

理解服务器概念时，通常需要区分逻辑层面的服务程序与物理层面的运行载体：

- **服务程序**（Software Server）：长期在后台监听网络端口的程序进程，按约定协议解析客户端请求，并协调文件读写、[数据库](/glossary/database/)访问或逻辑运算。
- **计算宿主**（Host Machine）：指运行上述程序的物理机、数据中心主机或云端虚拟实例；同一台性能充足的主机上，往往可以同时运行多个相互隔离的服务进程。
- **本地与远端**：开发时可以在本机启动服务，验证后再[部署](/glossary/deployment/)到内网或公网主机。

## 与 AI 应用及辅助开发的关系

- **在线推理**：如果应用通过远程 [API](/glossary/api/) 请求推理，客户端负责发送输入和接收结果。账号校验和计费可由服务提供方在服务端处理。
- **本地推理**：在[本地部署](/glossary/local-deployment/)模型的场景中，应用可以请求同一台计算机上的推理服务。数据是否还会传给外部，取决于模型选择与应用接入的其他服务。
- **AI 辅助编写服务端**：借助[AI 编程助手](/glossary/coding-assistant/)可以快速生成服务端路由与接口框架，但端口暴露范围、并发承载能力及访问控制策略仍需开发者核查确认。

## 概念边界

- **故障归因区分**：界面提示「服务器错误」通常反映后端程序异常、配置有误或下游依赖超时，并不等同于机房断电或物理硬件损坏。
- **与数据库的关系**：数据库可以由专门的服务程序管理。业务服务器既可以调用数据库服务，也可以只提供静态文件等无须数据库的功能。
