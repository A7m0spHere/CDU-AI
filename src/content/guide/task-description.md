---
title: "提示词撰写思路"
summary: "给 Agent 下达指令时，交代清目标、边界、验收标准与确认节点，复杂任务先让 AI 反问对齐，并管好对话上下文。"
stage: "start"
order: 5
level: "零基础"
outcome: "能写出目标明确、带边界和确认节点的 Agent 指令，并懂得用反问对齐和管理上下文。"
forWho: "已经跑通第一次 Agent 实践，准备把文件整理、资料汇总或小工具任务交给它的同学。"
author: "A7m0spHere"
aiAssistant: "Gemini"
updated: "2026-12-17"
tools: []
tags: ["入门", "Agent", "提示词", "任务描述", "上下文"]
sources:
  - title: "Anthropic · Effective context engineering for AI agents"
    url: "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"
  - title: "OpenAI · Prompt engineering"
    url: "https://developers.openai.com/api/docs/guides/prompt-engineering"
  - title: "Anthropic · Prompt engineering overview"
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
  - title: "Google Gemini · Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
  - title: "Prompt Engineering Guide（中文版）"
    url: "https://www.promptingguide.ai/zh"
basis: "teaching-example"
aiUsage: "drafted"
reviewed: "2026-12-17"
reviewedBy: "A7m"
reviewNote: "2026-12-17 精简重写，保留四要素、先反问对齐与上下文管理要点，由 A7m 审阅确认文字通过。"
---

在[第一次使用 Agent](/guide/first-agent/) 里，你发给 Agent 的是几条具体要求：写什么内容、先问设计、生成哪个文件、别编造学校信息、别动工作区外的文件。

和普通聊天 AI 对话时问得笼统，顶多换个说法重来；但换成能直接操作文件、跑命令的 Agent，只发一句“帮我把这个复习文件夹整理一下”，它就只能自己猜——是直接移动还是复制？旧草稿算不算垃圾文件？一旦放行权限，改乱了再恢复反而更费劲。

## 动手前顺口交代四件事

现在的模型理解力已经很强，平时派活不用背固定模板，动手前把下面四点说清楚就够用：

- 做什么、看哪些材料：写清最终产物（比如一个 `index.html`、一份 Markdown 提纲，还是分类后的文件夹）和参考来源，避免它漫无目的地翻找或凭印象补写。
- 不能动什么：划好范围红线，比如“只操作当前文件夹”“不要删除或覆盖原文件，新建输出目录存放”“查不到的事实标「待核实」”。
- 做到什么样算通过：给出具体的[输出格式](/glossary/output-format/)或验收标准，比如“网页双击即可打开、手机也能看清”，或者“汇总表包含文件名、课程名、主题三列，并单独列出没看懂的文件”。
- 什么时候先停下来问你：涉及批量改文件、覆盖原内容或有多种做法时，顺手加一句“先给我看方案，等我确认再动手”。

拿整理期末复习文件夹举例，直接这样发就行：

```text
请先只读查看当前文件夹里的复习资料，不要移动或删除原文件。
先给我一份按课程分类的方案，并标出文件名模糊、需要我确认归属的文件。
等我确认后，再新建一个「整理后」文件夹把文件复制进去，并生成一份只基于现有文件内容的「复习索引.md」。
```

## 自己也没想清楚时，先让 AI 反问

做稍复杂一点的任务时，与其憋半天凑一段几百字的长指令，不如把第一轮变成对齐需求——先让 AI 读完材料，向你提 3 到 5 个还不清晰的问题（比如页面结构、重点范围或风格偏好），你答完后再让它给两三个方案来选。这样省事，也能立刻看出它有没有理解偏。

## 比起背“提示词咒语”，更要管好上下文

早年网上流传过不少固定话术，比如开头必须写“你是拥有 20 年经验的专家”，或者每句结尾都加“请一步步思考”。对现在自带推理和工具调用能力的模型来说，这类空话作用很有限；真正拉高效果的，往往是送进[上下文窗口](/glossary/context-window/)的信息干不干净（社区常叫上下文管理，Context Engineering）。

日常用记住三个习惯就行：

- 换一个新任务，就新开一个对话：在同一个窗口里先改简历、又写作业、再调报错，前面无关的聊天记录和报错会一直干扰后面的判断，模型越聊越容易忘掉新要求。
- 只喂这一步真正需要的材料：别把整个盘的文件一股脑全塞进去，无关信息太多既稀释注意力，也多耗额度。
- 长期项目的约定存成文件：同一个项目要连着做好几天，把目标、目录结构和禁止事项写成一份简短的 Markdown 放在工作区里，下次新开对话让 Agent 先读它，比翻几十页旧记录靠谱得多。

## 用的时候留心三件事

- 第一轮先说清核心目标和红线，视觉和措辞微调放到第二轮；一次塞十几条细碎要求，模型容易漏掉中间几条。
- 想要特定风格或格式，直接贴一个例子，比写“简洁一点”“规范一点”管用得多。
- 提示词写得再细，模型依然可能看漏要求或产生[AI 幻觉](/glossary/hallucination/)，安全不能全靠嘴上叮嘱。怎么限制权限、怎么验收结果，下一章[权限与结果检查](/guide/permissions-and-review/)会接着讲。

## 延伸阅读

如果想进一步了解如何组织上下文和[提示词](/glossary/prompt/)（例如用[少样本示例](/glossary/few-shot/)对齐格式，或理解[思维链](/glossary/chain-of-thought/)的适用边界），可以参考这几份一手资料：

- [Anthropic · Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)（英文）：讲清为什么对 Agent 而言，整理有效上下文比堆长提示词更关键。
- [Anthropic · Prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview)（英文）：直接、少歧义的指令写法与输入输出示例组织方式。
- [OpenAI · Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering)（英文）：指令边界、提供参考材料与拆分子步骤的做法。
- [Google Gemini · Prompt design strategies](https://ai.google.dev/gemini-api/docs/prompting-strategies)（英文）：目标、上下文与输出约束的整理思路。
- [Prompt Engineering Guide（中文版）](https://www.promptingguide.ai/zh)：按需查阅基础提示词概念的中文开源参考。
