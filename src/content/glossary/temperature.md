---
term: "温度"
en: "Temperature"
category: "basics"
aliases:
  - "Temperature"
  - "随机性"
  - "采样温度"
definition: "控制模型生成文本时随机性与多样性强弱的采样参数，数值越低输出越趋于确定，越高则越发散。"
example: "若接口支持调节温度，用同一条提示词生成多组活动标题时，可尝试提高温度，再比较措辞的变化。"
order: 6
related:
  - "llm"
  - "token"
  - "output-format"
  - "hallucination"
updated: "2026-11-28"
sources:
  - title: "TemperatureLogitsWarper 与 TopPLogitsWarper · Hugging Face Transformers"
    url: "https://huggingface.co/docs/transformers/internal/generation_utils#transformers.TemperatureLogitsWarper"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已按 Transformers 的采样定义区分温度与 Top-p，删除跨平台固定阈值，待负责人复审。"
---

在[大语言模型](/glossary/llm/)逐个预测下一个 [Token](/glossary/token/) 的解码阶段，模型会为词表中的所有候选词元计算概率分布。温度（Temperature）用于调节这一分布的陡峭程度，从而决定最终结果是严格偏向最高概率词，还是为低概率的候选词留出被选中的机会。

## 概率调节机制

- **低温区间**（趋近于 0）：放大高概率词元与次高概率词元之间的差距，使采样过程高度集中在最常见或最符合常规模式的选项上，整体输出更加稳定、可预测。
- **调高温度**：相对于同一模型的较低设置，候选词的概率分布变平，原本不太可能的词更有机会被选中，使措辞、句式与切入角度更具多样性，但连贯性与准确度可能随之波动。

## 常见参数取向与适用场景

| 设定取向 | 输出特征 | 典型适用场景 |
| --- | --- | --- |
| **极低或 0** | 确定性强、措辞保守、重复度高 | 信息抽取、分类标注、[输出格式](/glossary/output-format/)严格受限的任务及[代码生成](/glossary/code-generation/) |
| **中等默认档** | 兼顾逻辑连贯与表达自然度 | 日常问答、文本摘要、翻译与通用对话 |
| **偏高档位** | 联想丰富、用词多变、偏离风险升高 | 头脑风暴、故事创作、营销文案多版本构思 |

## 使用入口与配套参数

- **入口差异**：是否开放温度设置、允许哪些数值，取决于模型、[API](/glossary/api/)和生成方式。例如 Transformers 的温度设置作用于随机采样。
- **协同采样控制**：在接口配置中，温度改变候选词之间的相对概率。Top-p（核采样）按累计概率选取候选范围，两者可以配合使用。

## 概念边界

- **低温不等于绝对正确或完全一致**：较低的正温度仍可能抽到较低概率的词。缺乏依据时，模型也可能重复给出同一个[错误答案](/glossary/hallucination/)。
- **高温不等于更高智能**：提高温度只是增加表面用词与路径的随机性，并不能突破模型本身的推理能力上限。
