---
term: "版权"
en: "Copyright"
category: "safety"
aliases:
  - "Copyright"
  - "著作权"
  - "AI 版权"
definition: "版权（著作权）保护作品的原创表达，并赋予权利人控制特定使用方式等权利。在 AI 场景中，需要分别判断输入材料、人的创作贡献和输出的使用方式。"
example: "例如，社团想把生成的插画印成海报，可以先查工具条款是否允许这类使用，再核对画面有无复制其他作品的具体图案。"
order: 4
related:
  - "training-data"
  - "open-source-model"
  - "privacy"
  - "deepfake"
updated: "2026-11-28"
sources:
  - title: "Generative AI: Navigating intellectual property · WIPO"
    url: "https://www.wipo.int/edocs/mdocs/mdocs/en/wipo_webinar_ft_24_1/wipo_webinar_ft_24_1_guidelines.pdf"
  - title: "Copyright and Artificial Intelligence, Part 2: Copyrightability · 美国版权局"
    url: "https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审按 WIPO 指引区分平台许可与第三方作品；可版权性援引美国版权局报告并限定法域，海报为教学情境，待负责人复审。"
---

生成式 AI 依托海量既有作品进行参数学习并产出新内容，使传统著作权制度面临训练合规性与产出归属的双重讨论。围绕图像、文本与[代码生成](/glossary/code-generation/)等不同载体，各国法律实践、司法判例及平台授权协议目前仍处于持续演进阶段。

## 核心争议维度

AI 版权议题通常拆解为输入端、输出端与侵权比对三个层面：

- **输入端训练授权**：模型构建依赖大规模[训练数据](/glossary/training-data/)，其中常包含受版权保护的文本、图像、音视频与代码仓库；这些材料可否用于训练，需要结合适用法律、授权及法定例外判断。
- **输出端可版权性**：以美国版权局的报告为例，作品中可辨认的人类原创表达、创造性的选择编排或修改可能获得保护。其他地区应按当地规则判断。
- **实质性相似风险**：若生成内容在构图、旋律、文字段落或代码结构上与特定受保护作品高度近似，即便经由模型重新生成，使用者仍可能面临侵权争议。

## 不同场景下的权利特征

| 内容类型 | 主要合规关注点 | 权属与使用参考 |
| --- | --- | --- |
| **图文与视听生成** | 输出复现某幅既有作品的具体图案或画面 | 核对平台商用条款，避免复刻受保护的专有元素 |
| **代码辅助产出** | 生成片段可能复用有许可证要求的既有代码 | 结合来源检测工具核查，遵守对应开源协议要求 |
| **可下载模型的输出** | 发布者对权重和生成结果的条款可能不同 | 查阅实际使用的模型许可，区分[开源模型与开放权重](/glossary/open-source-model/) |

## 使用实践与概念边界

- **平台授权不等于绝对免责**：服务商在用户协议中声明将生成物的使用权授予用户，这项约定处理的是平台与用户之间的权利关系。若输出复制第三方作品的受保护表达，还需要核对第三方授权。
- **表层修改不消除侵权风险**：对存在权属争议的生成内容仅作配色调整、局部裁剪或同义词替换，在法律评估中仍可能构成实质性相似。
- **与相关安全议题的区分**：版权聚焦作品的财产权利与署名边界，而[隐私](/glossary/privacy/)关注个人数据收集与保护，[深度伪造](/glossary/deepfake/)则主要涉及肖像权、声音权益及虚假信息传播风险。
