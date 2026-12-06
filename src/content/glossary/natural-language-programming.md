---
term: "自然语言编程"
en: "Natural Language Programming"
category: "vibecoding"
aliases:
  - "Natural Language Programming"
  - "用说话编程"
definition: "用日常语言表达程序应完成的任务，由系统把描述转成代码或其他可执行表示的编程方式。"
example: "向助手描述「统计这份模拟成绩表中不低于 60 分的比例」，得到脚本后，用四行已知结果的数据运行并核对。"
order: 2
related:
  - "vibe-coding"
  - "code-generation"
  - "prompt"
  - "llm"
updated: "2026-11-28"
sources:
  - title: "NoviCode: Generating Programs from Natural Language Utterances by Novices"
    url: "https://aclanthology.org/2024.tacl-1.73/"
  - title: "Evaluating Large Language Models Trained on Code"
    url: "https://arxiv.org/abs/2107.03374"
  - title: "Overview · Claude Code Docs"
    url: "https://code.claude.com/docs/en/overview"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已对照 NoviCode 与 Codex 论文，区分描述意图、生成程序和运行验证，待负责人复审。"
---

自然语言编程以中文、英文等日常语言表达计算意图。例如，「每组保留日期最晚的一行」说明了要取得的结果，具体的比较和筛选交给系统转换为代码。基于[大语言模型](/glossary/llm/)的工具是其中一种实现。

## 实现路径与交互形态

自然语言编程并非单一技术，在实践中通常表现为以下几种实现层次：

- **指令转译**：用户以[提示词](/glossary/prompt/)描述单次任务（如数据清洗、格式转换或正则匹配），由模型生成脚本供本地或沙箱执行。
- **对话式迭代**：借助[对话助手](/glossary/chatbot/)或[AI 编程助手](/glossary/coding-assistant/)，通过多轮追问不断补充条件与修改结果，逐步逼近目标程序。
- **工具执行**：具备[工具调用](/glossary/tool-use/)能力且获准执行的 [AI Agent](/glossary/ai-agent/)还可以读取文件、运行程序，并根据报错修改实现。

## 与代码生成及 Vibe Coding 的关系

自然语言编程常与以下概念并提，但侧重点各不相同：

| 概念 | 核心定位 | 人的主要职责 |
| --- | --- | --- |
| **自然语言编程** | 强调以自然语言作为表达程序意图的媒介 | 清晰阐述目标、约束条件与业务规则 |
| [代码生成](/glossary/code-generation/) | 关注模型自动产出源码片段或项目的能力 | 审查、集成并验证生成的代码质量 |
| [Vibe Coding](/glossary/vibe-coding/) | 一种高度依赖对话引导、少读底层源码的开发方式 | 通过描述结果与观察运行效果持续调优 |

## 局限与概念边界

- **不等于消除需求分析**：自然语言本身具有歧义与省略特性。如果原始[需求](/glossary/requirements/)界定模糊，模型往往会自行补全默认假设，导致产出与预期偏离。
- **仍需验证与维护**：由自然语言转译出的程序同样可能包含逻辑缺陷或安全隐患，在正式使用前仍需经过[测试用例](/glossary/test-case/)验证与人工[调试](/glossary/debugging/)，而非“说一句即可直接上线”。
