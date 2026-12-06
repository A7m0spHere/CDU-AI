---
term: "训练数据"
en: "Training Data"
category: "basics"
aliases:
  - "训练集"
  - "预训练数据"
definition: "在训练过程中用于调整模型参数的样本集合，可包含原始文本、处理后的图像、任务示范或偏好标注，影响模型学到的规律。"
example: "模型可从公开代码样本中学习常见写法。若要它调用团队内部的接口，可以把接口说明作为本次输入，另行测试生成的代码。"
order: 4
related:
  - "llm"
  - "bias"
  - "knowledge-cutoff"
  - "fine-tuning"
updated: "2026-11-28"
sources:
  - title: "LLaMA: Open and Efficient Foundation Language Models（预训练数据）"
    url: "https://arxiv.org/abs/2302.13971"
  - title: "Training language models to follow instructions with human feedback（示范与偏好数据）"
    url: "https://arxiv.org/abs/2203.02155"
  - title: "Dated Data: Tracing Knowledge Cutoffs in Large Language Models"
    url: "https://arxiv.org/abs/2403.12958"
  - title: "Extracting Training Data from Large Language Models（样本记忆现象）"
    url: "https://arxiv.org/abs/2012.07805"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已依训练与偏好对齐论文区分训练样本和权重，并修正知识截止和私有接口示例，待负责人复审。"
---

训练数据是构建[大语言模型](/glossary/llm/)与[多模态](/glossary/multimodal/)系统的基础原料，涵盖网页文本、书籍、开源代码、对话记录以及图像和音频等多类资料。训练算法根据样本更新神经网络权重，从中学习统计规律。模型有时也可能记住并复述部分训练片段。

## 阶段划分与数据形态

| 训练阶段 | 常见数据形态 | 主要作用 |
| --- | --- | --- |
| **预训练阶段** | 大规模网页、百科、学术文献与代码仓库语料 | 建立通用语言能力、基础事实记忆与世界知识 |
| **指令微调阶段** | 人工编写或筛选的高质量问答对与任务示范 | 通过[微调](/glossary/fine-tuning/)教会模型遵循指令格式与完成特定任务 |
| **偏好对齐阶段** | 针对同一问题的多组回答及人类偏好排序标注 | 引导输出更符合安全性、诚实性与有用性标准 |

## 数据质量与模型表现的关联

- **能力边界与时效**：资料覆盖的领域和时间会影响模型的回答；不同来源更新时间各异，同一个[知识截止](/glossary/knowledge-cutoff/)日期不能概括每个话题。
- **质量与去重的重要性**：筛除低质量文本、去重和调整不同来源的采样比例，都会改变模型在训练中接触到的样本。
- **统计倾向的继承**：如果语料中存在失衡观点、刻板印象或错误信息，模型往往会在生成阶段复现出相应的[偏见](/glossary/bias/)或错误模式。

## 概念边界与合规问题

- **非可追溯的知识库**：模型输出是基于参数分布的概率重组，通常无法准确指出某句话具体源自哪一条训练样本，语料覆盖不足时则易引发[AI 幻觉](/glossary/hallucination/)。
- **隐私与版权风险**：公开抓取的语料若未经严格过滤，可能夹带个人敏感信息或受保护作品，从而牵涉[隐私](/glossary/privacy/)合规与[版权](/glossary/copyright/)归属争议。
- **不等于运行期上下文**：训练会改变模型参数，日常推理则把[提示词](/glossary/prompt/)及附件用作本次输入。仅仅发送材料不会在这次推理中训练模型。
