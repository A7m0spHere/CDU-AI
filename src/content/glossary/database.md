---
term: "数据库"
en: "Database"
category: "backend"
aliases:
  - "Database"
  - "DB"
  - "数据库系统"
definition: "按一定方式组织并保存的数据集合，供程序查询和更新。管理这组数据的软件称为数据库管理系统。"
example: "在一个假设的成绩查询系统中，后端可按课程和学期从数据库取出相应的成绩记录，再返回给有权查看的用户。"
order: 2
related:
  - "server"
  - "api"
  - "privacy"
  - "deployment"
updated: "2026-11-28"
sources:
  - title: "What Is a Database? · Oracle"
    url: "https://www.oracle.com/database/what-is-database/"
  - title: "Database · MDN Glossary"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Database"
  - title: "pgvector · PostgreSQL 向量检索扩展项目"
    url: "https://github.com/pgvector/pgvector"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审核对了数据库与管理系统的区别、关系型和向量检索，以及成绩查询示例的适用条件，待负责人复审。"
---

应用程序可以把业务记录保存在数据库中。例如，数据库管理系统可帮助应用按条件检索或更新记录。持久化、并发控制与访问权限的具体能力取决于所用系统。

## 常见数据组织形态

根据数据结构特点与访问模式的不同，工程实践中常选用不同类型的数据库系统：

| 类型 | 数据组织方式 | 典型适用场景 |
| --- | --- | --- |
| **关系型数据库** | 以二维表、行和列存储，支持严格的字段约束与跨表关联 | 账号体系、订单记录、成绩与财务等强一致性数据 |
| **非关系型数据库** | 采用键值对、文档或图结构存储，字段模式较为灵活 | 会话缓存、动态配置、嵌套文档与高频日志数据 |
| **向量检索** | 保存向量并按距离或相似度查询，向量可由外部模型生成 | 对文本或图像做近似匹配；关系型数据库也可通过扩展提供这一能力 |

## 应用交互与 AI 集成机制

- **经由后端间接读写**：出于安全与并发控制考虑，前端[界面（UI）](/glossary/ui/)通常不会直接连接数据库，而是由[服务器](/glossary/server/)提供的 [API](/glossary/api/) 校验用户权限与参数后，再代为执行增删改查。
- **为模型提供业务数据**：例如，可以先按权限检索某门课的公开介绍，再将结果填入[提示词](/glossary/prompt/)交给[大语言模型](/glossary/llm/)摘要。检查输出时可对照检索记录，发现可能的[AI 幻觉](/glossary/hallucination/)。
- **AI 辅助设计与规范**：AI 工具能够协助起草表结构设计与查询语句，但涉及真实数据的索引性能、备份策略以及[隐私](/glossary/privacy/)脱敏边界仍需由人工审慎把关。

## 概念边界

- **与电子表格的区别**：二者都可以保存表格数据。数据库管理系统通常还提供查询接口，可按项目需要选择支持并发控制、事务或权限管理的系统。
- **慎用模型直接写库**：直接赋予 AI 无约束的数据库写入或删除权限存在极高风险，异常输出或[提示词注入](/glossary/prompt-injection/)可能导致不可逆的数据损毁。
