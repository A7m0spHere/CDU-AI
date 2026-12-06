---
term: "AI 幻觉"
en: "AI Hallucination"
category: "basics"
aliases:
  - "模型幻觉"
  - "Hallucination"
  - "AI 编造"
definition: "生成式模型输出看似合理、语法流畅，但与客观事实不符、缺乏依据或完全虚构内容的现象。"
example: "向模型询问某条已废止政策的条款细节时，它可能拼凑出完整文号与具体日期，但官方公告中并不存在该条文。"
order: 1
related:
  - "llm"
  - "training-data"
  - "knowledge-cutoff"
  - "ai-search"
updated: "2026-11-28"
sources:
  - title: "为什么语言模型会产生幻觉 · OpenAI"
    url: "https://openai.com/index/why-language-models-hallucinate/"
  - title: "Generative Artificial Intelligence Profile（第 2.2 节）· NIST"
    url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已对照 OpenAI 研究与 NIST 风险说明，将来源不实、偏离材料与单纯算错区分，待负责人复审。"
---

[大语言模型](/glossary/llm/)基于概率分布逐个预测 [Token](/glossary/token/)，预训练时学习预测接下来的文本。若训练或评测奖励猜对答案，却不给承认不确定的回答计分，模型在缺少依据时也可能给出一个具体但错误的答案。

## 常见表现类型

| 类型 | 典型表现 | 常见诱因 |
| --- | --- | --- |
| **事实捏造** | 虚构不存在的日期、数据、人名、条文或文献引用 | 问题涉及冷门事实或超出[知识截止](/glossary/knowledge-cutoff/)范围 |
| **上下文偏离** | 忽略或篡改用户提供的原文，输出与给定材料矛盾的结论 | 输入过长、[上下文窗口](/glossary/context-window/)信息稀释或指令冲突 |
| **编造论据** | 在解释结论时引入原材料从未提到的实验结果 | 问题预设了某个结论，却没有提供支持它的材料 |

## 产生机制与诱因

- **概率补全机制**：模型从[训练数据](/glossary/training-data/)中习得语言统计规律，在证据不足时也可能给出与常见措辞相似、语气肯定的回答。
- **数据覆盖与时效局限**：训练语料未涵盖的私有信息、最新事件或低频知识，使模型难以可靠区分「已知」与「未知」。
- **提问中的假设**：如果[提示词](/glossary/prompt/)要求解释一项并不存在的研究，模型可能沿用题目中的错误前提，编造作者和论文标题。

## 缓解手段与验证边界

- **引入外部依据**：通过[AI 搜索](/glossary/ai-search/)或[工具调用](/glossary/tool-use/)接入实时检索与一手文档，将生成过程锚定在可查证的原始文本上。
- **约束输出与核验**：利用[系统提示词](/glossary/system-prompt/)要求模型在缺乏依据时明确拒答；涉及关键决策的数据、规则与引用，仍需人工回到原始信源复核。

## 概念边界

- **不等于所有输出错误**：程序逻辑漏洞、算术失误或检索工具返回过时页面导致的偏差，未必属于幻觉范畴；联网检索同样可能因信源过时或误读而出错。
- **不同于模型偏见**：[偏见](/glossary/bias/)体现为对特定群体的系统性倾向或刻板印象，而幻觉侧重于无依据地生成虚假事实或伪造细节。
