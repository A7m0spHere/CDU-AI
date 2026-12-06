---
term: "多模态"
en: "Multimodal"
category: "basics"
aliases:
  - "Multimodal"
  - "多模态模型"
definition: "能够同时理解、关联或生成文本、图像、音频及视频等多种信息形态的人工智能模型能力或架构。"
example: "把设备铭牌的照片和「请列出额定电压与功率」一起发给支持图像输入的模型，就是图文问答。读出的数值可以逐项对照照片。"
order: 8
related:
  - "llm"
  - "token"
  - "copyright"
  - "deepfake"
updated: "2026-11-28"
sources:
  - title: "Images and vision · Anthropic"
    url: "https://platform.claude.com/docs/en/build-with-claude/vision"
  - title: "Visual Instruction Tuning（LLaVA）"
    url: "https://arxiv.org/abs/2304.08485"
  - title: "Gemini 1.5（音视频等多模态输入）"
    url: "https://arxiv.org/abs/2403.05530"
  - title: "Generative Artificial Intelligence Profile（媒介形态和风险）· NIST"
    url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已对照 LLaVA 论文与 Claude 图像输入说明，将跨模态编码机制限定为一种实现，待负责人复审。"
---

「模态」指信息呈现与感知的不同形态，如文本、图像、音频、视频或传感器数据。在文本之外，多模态模型还可处理其他形态的数据。例如，支持图像输入的[大语言模型](/glossary/llm/)可根据照片和提问生成文字回答。

## 模态编码与融合机制

以图文助手 LLaVA 为例，图像和问题经过以下处理：

- **跨模态编码**：视觉编码器从图像提取特征，再通过连接层变换成语言模型能够接收的表示。
- **结合提问作答**：语言模型综合图像表示和文本[提示词](/glossary/prompt/)，生成针对这张图的回答。其他多模态模型可以采用不同结构。

## 常见能力类型

多模态并非单一模型的固定规格，不同产品与开源架构支持的输入输出方向存在差异：

| 能力方向 | 输入形态 | 输出形态 | 典型应用 |
| --- | --- | --- | --- |
| **多模态理解** | 文本与图像、音视频组合 | 文本 | 识图解析、界面截图排错、文档版面读取 |
| **跨模态生成** | 文本或参考图像 | 图像、音频或视频 | 文生图、语音合成、短视频生成 |
| **音视频理解** | 带声音的视频与问题 | 文本 | 根据视频内容概括场景或定位某一段对话 |

## 概念边界

- **是能力描述而非单一架构**：具备多模态能力并不意味着模型支持所有媒体形式；部分模型仅支持单向图像输入，无法解析视频或生成音频。
- **细粒度识别存在精度上限**：受图像分辨率、压缩率与编码切分方式影响，小字号文本、密集数据表格、复杂公式或手写笔迹仍可能出现误识或漏读。
- **伴生合规与伪造风险**：跨模态生成的素材可能涉及训练数据[版权](/glossary/copyright/)与肖像授权问题，高拟真音视频合成也存在被用于[深度伪造](/glossary/deepfake/)的安全风险。
