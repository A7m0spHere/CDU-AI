---
term: "沙盒"
en: "Sandbox"
category: "safety"
aliases:
  - "Sandbox"
  - "Sandboxing"
  - "沙箱"
  - "隔离环境"
definition: "由操作系统或运行时限制程序可访问资源的隔离机制。对 AI Agent，它可以限制特定工具能读写哪些文件、能连接哪些网络地址。"
example: "例如，把清理脚本放在只允许写入临时目录的沙盒里运行。若脚本尝试删除目录外的原稿，生效的文件写入规则会拒绝该操作。"
order: 7
related:
  - "excessive-agency"
  - "privacy"
  - "prompt-injection"
  - "ai-agent"
updated: "2026-11-28"
sources:
  - title: "Sandboxing · Claude Code 文档"
    url: "https://code.claude.com/docs/en/sandboxing"
basis: "desk-research"
aiUsage: "drafted"
contributors: ["A7m0spHere"]
reviewNote: "AI 初审按 Claude Code 文档核对文件和网络隔离、终端的覆盖范围；示例明确只读与可写配置，未实测具体沙盒，待负责人复审。"
---

沙盒（Sandbox / Sandboxing）是一种由操作系统或运行时提供的隔离机制，用于把程序、脚本或 [AI Agent](/glossary/ai-agent/) 的活动范围约束在预先划定的安全边界内。即使其中执行的代码出错、误判或受到恶意文本诱导，影响也会尽量被挡在隔离环境之中，难以波及宿主设备上的其他资料。

## 核心隔离维度

在本地开发与 Agent 运行工具中，常见的限制包括：

| 隔离层面 | 常见限制对象 | 典型防护作用 |
| --- | --- | --- |
| **文件系统隔离** | 读写目录、临时目录、用户凭证路径 | 限定可写目录；另设读取规则，限制访问敏感文件 |
| **网络访问隔离** | 出站域名、外部接口与本地网络请求 | 仅放行白名单域名，降低敏感内容随外部请求外泄的风险 |

以 Claude Code 的终端沙盒为例，它在 macOS 上使用 Seatbelt，在 Linux 和 WSL2 上使用 bubblewrap。具体限制要结合工具和本机配置判断。

## 与权限规则及提示词约束的关系

- **不同于口头提示词**：在[提示词](/glossary/prompt/)里写「不要访问其他目录」只是对模型的软引导，模型仍可能忽略或误解；沙盒则是在系统或进程层面生效的硬边界。
- **配合应用层权限规则使用**：部分工具中，操作系统沙盒只包裹终端命令的执行过程，而内置的文件读取工具或外部 [MCP](/glossary/mcp/) 服务可能运行在沙盒之外，因此仍需结合应用内的读写黑名单与人工确认机制。

## 概念边界

- **启用沙盒不等于绝对安全**：若用户将工作区本身设为过宽的目录（如整个个人主目录），或未对只读敏感文件设置屏蔽规则，模型仍可能在允许范围内读取[隐私](/glossary/privacy/)内容，或因[提示词注入](/glossary/prompt-injection/)在授权目录内造成破坏。
- **不代表无感运行一切工具**：部分依赖特定系统服务的命令在严格沙盒中可能失败，需要按实际需求谨慎调整放行范围，而不是直接关闭所有隔离保护。
