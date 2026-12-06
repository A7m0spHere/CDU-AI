---
term: "思维链"
en: "Chain-of-Thought"
category: "prompt"
aliases:
  - "Chain-of-Thought"
  - "CoT"
  - "逐步推理"
definition: "模型在给出答案前生成的一系列中间推理步骤。通过指令或示例引导模型生成这些步骤，称为思维链提示。"
example: "核对多笔活动开销时，要求模型先逐项列出计算式与小计，再汇总总金额，以便逐行定位可能出错的步骤。"
order: 4
related:
  - "prompt"
  - "few-shot"
  - "hallucination"
updated: "2026-11-28"
sources:
  - title: "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models"
    url: "https://arxiv.org/abs/2201.11903"
  - title: "Measuring Faithfulness in Chain-of-Thought Reasoning · Anthropic"
    url: "https://www.anthropic.com/research/measuring-faithfulness-in-chain-of-thought-reasoning"
  - title: "Extended thinking（推理摘要）· Anthropic"
    url: "https://platform.claude.com/docs/en/build-with-claude/extended-thinking"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已对照原论文、忠实性实验和推理摘要说明，区分可检查的步骤与模型内部过程，待负责人复审。"
---

面对多步算术、逻辑推导或条件判断等复杂任务时，直接要求[大语言模型](/glossary/llm/)输出最终答案往往容易出错。通过[提示词](/glossary/prompt/)或[少样本示例](/glossary/few-shot/)引导模型先展开中间推理过程，可将复杂问题拆解为连续的子步骤，使后续结论建立在前序生成的中间文本之上。

## 核心机制与常见形式

原始论文在部分模型的算术与逻辑任务中观察到，提供分步示例可以改善答题表现。使用产品时可以区分两种情况：

- **提示词引导**：通过「请一步步分析」等零样本指令，或提供包含推导过程的少样本样例，触发模型按步骤输出。
- **原生推理过程**：某些模型会在给出回答前生成推理内容。产品可以只展示摘要，不能据此认定用户看到了完整过程。

## 适用场景与优势

- **多步计算与条件推理**：如税费核算、日程冲突排查、多条件筛选等需要连续依赖前一步结果的问题。
- **辅助过程复核**：要求回答列出算式和依据后，使用者可以逐行检查列式、假设或逻辑跳跃，定位具体出错环节，而不必只面对单一结论。

## 局限与概念边界

- **过程合理不代表事实正确**：生成的中间步骤同样可能包含编造的前提或计算失误，仍可能出现 [AI 幻觉](/glossary/hallucination/)，关键数字与逻辑仍需人工核验。
- **未必忠实反映内部计算**：研究表明，模型写出的推理文本有时只是对答案的事后解释，并不总是严格对应其神经网络内部的真实决策路径。
- **增加输出开销**：展开中间步骤会显著增加生成长度与 [Token](/glossary/token/) 消耗，在简单事实查询中反而造成响应变慢与信息冗余。
