---
term: "微调"
en: "Fine-tuning"
category: "basics"
aliases:
  - "Fine-tuning"
  - "模型微调"
  - "指令微调"
definition: "在预训练模型基础上使用特定任务数据继续训练，以调整其行为倾向、输出风格或领域适配性的技术。"
example: "团队希望模型稳定输出固定格式的周报或遵循内部术语规范，当提示词与少样本示例仍无法保证一致性时，可通过整理高质量样本进行微调。"
order: 7
related:
  - "llm"
  - "training-data"
  - "few-shot"
  - "output-format"
updated: "2026-11-28"
sources:
  - title: "Finetuned Language Models Are Zero-Shot Learners（指令微调）"
    url: "https://arxiv.org/abs/2109.01652"
  - title: "LoRA: Low-Rank Adaptation of Large Language Models"
    url: "https://arxiv.org/abs/2106.09685"
  - title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks"
    url: "https://arxiv.org/abs/2005.11401"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已对照指令微调、LoRA 与检索增强论文，修正配对样本和低秩适配的适用范围，待负责人复审。"
---

通用[大语言模型](/glossary/llm/)在完成海量[训练数据](/glossary/training-data/)的预训练后，具备广泛的语言理解与生成能力，但未必契合特定业务的语气、专业术语或结构化需求。微调通过在已有权重基础上继续训练特定任务样本，定向调整模型的行为倾向与输出特征。

## 训练机制与常见方式

微调会根据任务数据更新一部分或全部参数。训练目标和更新哪些参数是两个独立的选择，例如：

- **指令微调**（Instruction Tuning / SFT）：使用高质量问答或任务示范样本进行有监督训练，强化模型对特定指令和[输出格式](/glossary/output-format/)的遵循能力。
- **全参数微调**（Full Fine-tuning）：训练时更新全部模型参数。模型较大时，保存梯度和优化器状态需要较多显存。
- **参数高效微调**（PEFT）：只训练一小部分参数。例如 LoRA 冻结原始权重，训练附加的低秩矩阵，同一个基座可以搭配不同的适配器。

## 与提示词、检索增强的对比

在实际应用中，调整模型表现通常有三种主流路径，各自适用边界不同：

| 方案 | 改变对象 | 适用目标 | 灵活度与成本 |
| --- | --- | --- | --- |
| **提示工程**（[提示词](/glossary/prompt/)与[少样本示例](/glossary/few-shot/)） | 单次输入上下文 | 快速验证想法、临时调整风格或简单任务 | 随时修改，无训练成本，受上下文长度限制 |
| **检索增强生成**（RAG） | 外部挂载知识库 | 引入最新资料、私有文档与可追溯事实 | 更新索引后可检索新资料，无需为此重训生成模型 |
| **微调** | 模型自身参数 | 固化复杂格式、行业表达习惯或小模型能力专精 | 需准备标注数据与训练开销，迭代周期较长 |

## 概念边界

- **不等同于知识库存储**：微调改变的是模型生成习惯与任务模式，无法像数据库一样精确记住不断更新的事实信息；动态知识通常仍需结合检索增强方案实现。
- **数据质量优先于数量**：整理周报样本时，应先检查字段与标注是否一致，再用未参与训练的周报检验格式与内容。
- **无法根除幻觉**：经过微调的模型在面对未覆盖领域或超出边界的问题时，依然可能产生[AI 幻觉](/glossary/hallucination/)。
