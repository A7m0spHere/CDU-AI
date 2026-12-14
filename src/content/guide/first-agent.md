---
title: "第一次使用 Agent"
summary: "选择 WorkBuddy 或 ZCode，让 Agent 在你的电脑上制作一个介绍成都大学的网页。"
stage: "start"
order: 4
level: "零基础"
outcome: "选择一款 Agent，完成一个网页任务，并亲自打开、检查和修改结果。"
forWho: "第一次使用 Agent，希望从一个具体任务开始的同学。"
author: "A7m0spHere"
aiAssistant: "GPT、Gemini"
updated: "2026-12-14"
tools: ["WorkBuddy", "ZCode"]
tags: ["入门", "Agent", "网页", "实践"]
sources:
  - title: "DeepSeek Harness（DSH）官网"
    url: "https://deepseek.com/harness/"
  - title: "ZCode · 安全操作确认"
    url: "https://zcode.z.ai/cn/docs/safety-confirm"
basis: "teaching-example"
aiUsage: "assisted"
reviewed: "2026-11-22"
reviewedBy: "A7m"
reviewNote: "2026-11-22 中性化工具表述并补充 DSH 与 ZCode 权限说明来源及抽屉指引，A7m 确认正文与实操截图复核通过；工具额度与安装步骤以官方最新说明为准。"
---

在这篇教程中，你不需要掌握编程，也不需要提前理解复杂的技术原理。我们会选择一个 Agent 工具，完成安装，然后让它亲自在你的电脑上制作一个介绍成都大学的网页。

## 01. 先选择一个 Agent

现在已经有不少可以实际执行任务的 Agent 工具。它们的使用方式、擅长领域和学习成本各不相同。

第一次使用，我们主要介绍两个国产Agent。

### WorkBuddy：适用于小白

如果你从来没有接触过这种Agent，建议优先尝试 WorkBuddy。

它偏向于日常办公和文件处理。

它的使用场景容易理解，适合从日常任务开始熟悉 Agent。如果你主要想做开发项目，可以先看看下面的 ZCode。

### ZCode：侧重项目与开发任务的国产 Agent

如果你对使用 AI 创建网页、编写程序或者开发小工具感兴趣，可以尝试 ZCode。

它更侧重项目文件和开发任务，提供工作区管理、工具调用、文件修改与结果审查等能力。

即使你完全不会写代码，也可以通过自然语言提出开发需求。不过，与 WorkBuddy 相比，你可能需要逐渐理解更多有关文件、项目和运行环境的知识。ZCode 可以接入受支持的第三方模型服务，额度和费用取决于所选服务。

### 还有其他选择吗？

当然有，但这些就看个人需求选择了。

还可以了解开源项目 [DeepSeek Harness（DSH）](https://deepseek.com/harness/)，它采用插件化架构，能够通过扩展机制增加 Agent 的能力。

DSH 官网将其标为预览版，兼容性可能随版本变化。第一次做本教程的练习，可以先用下文有完整操作步骤的 WorkBuddy 或 ZCode。

本教程不会要求你安装所有工具，**选择其中一个就行了。**

<!-- first-agent:selector -->

## 02. 下载、安装与首次配置

先打开工具的官方网站。

<!-- first-agent:choices -->
<!-- first-agent:tool workbuddy -->

**WorkBuddy**

- [官方网站](https://www.workbuddy.cn/)
- [官方图文教程：开启你的第一个任务](https://www.workbuddy.cn/docs/workbuddy/FirstTask)

根据你的操作系统下载安装包，按照安装向导完成安装，然后登录账号。可用积分、领取条件和额度以官方说明及账号界面为准。

进入应用后，找到「新建任务」。后面我们将从这里开始操作。

<!-- first-agent:media M01 -->
<!-- first-agent:tool zcode -->

**ZCode**

- [官方安装指南](https://zcode.z.ai/cn/docs/install)
- [官方模型连接指南](https://zcode.z.ai/cn/docs/configuration)

安装并启动 ZCode，完成首次启动设置。

如果界面提示尚未连接模型，可以按照官方指南连接 BigModel、Z.ai 或其他受支持的模型服务。请留意相应的体验额度和计费规则。

配置完成后，准备进入工作区。

<!-- first-agent:media M02 -->
<!-- first-agent:endchoices -->

## 03. 为 Agent 准备一个开发文件夹

在开始之前，先给 Agent 一个明确的工作范围。

（这是一种推荐的开发方式，具体原因，我在后文再解释）

在电脑桌面或其他方便找到的位置，新建一个文件夹，命名为：

`CDU-介绍网站`

这个文件夹就是我们接下来的练习区域。

请在工具中选择它作为本次任务的工作目录，或按照软件提供的方式授权访问该文件夹。

<!-- first-agent:choices -->
<!-- first-agent:tool workbuddy -->

WorkBuddy 可以在新建任务时选择工作目录。

<!-- first-agent:media M03-W -->
<!-- first-agent:tool zcode -->

ZCode 则可以打开这个目录作为项目工作区。

<!-- first-agent:media M03-Z -->
<!-- first-agent:endchoices -->

为什么要单独创建一个文件夹？

因为 Agent 会实际读取、创建或者修改文件。使用一个独立的工作区，方便管理，也能减少开发中的风险。

## 04. 第一次任务：让 Agent 制作一个网页

现在，我们正式开始第一次实践。

任务是：**制作一个介绍成都大学的网页。**

找到 Agent 的对话输入框，复制下面的任务要求并发送。

<!-- first-agent:copy task -->

> 请帮我制作一个介绍成都大学的网页。
>
> 具体要求：
>
> 1. 网页包含成都大学的介绍、校园生活等内容，整体美观、简洁，适合大学生阅读。
> 2. 相关布局，主题可以先询问我具体设计，再开发。
> 3. 请生成一个名为 `CDU.html` 的文件，保存在当前工作区中。
> 4. 网页应该可以直接通过浏览器打开，不需要安装额外软件或运行服务器。
> 5. 涉及学校的具体信息，请尽量依据[成都大学官方网站](https://www.cdu.edu.cn/)核实；无法核实的内容不要编造。
> 6. 仅在当前工作区内工作，不要修改其他文件。
> 7. 网页布局和样式可以使用写在 `CDU.html` 内的 CSS。需要配图时，优先选择来源清楚、允许使用的素材，注明出处；如果希望离线打开，尽量把图片保存在当前工作区内，不要依赖容易失效的外部图片链接。
>
> 完成后，请告诉我如何打开这个网页。

发送后，你可能会看到 Agent 分析需求、创建文件和编写网页代码。

如果出现文件写入或命令执行权限请求，请先查看具体操作内容，再决定是否批准。初次练习建议先沿用 ZCode 默认的「变更前确认」模式；如需了解四档权限模式与安全确认详情，可打开下方说明抽屉或查阅 [ZCode 安全操作确认文档](https://zcode.z.ai/cn/docs/safety-confirm)。

<!-- first-agent:permission-guide -->

<!-- first-agent:choices -->
<!-- first-agent:tool workbuddy -->
<!-- first-agent:media M04-W -->
<!-- first-agent:tool zcode -->
<!-- first-agent:media M04-Z -->
<!-- first-agent:endchoices -->

## 05. 打开你的第一个网页

Agent 告诉你任务完成后，先别急着结束。

现在找到刚才创建的 `CDU-介绍网站` 文件夹。

如果任务执行成功，你应该能看到：

`CDU.html`

这是一个 HTML 文件。HTML 是网页使用的一种基础标记语言。

**双击打开这个文件。**

正常情况下，它会使用系统默认浏览器打开，展示 Agent 为你制作的成都大学介绍页面。

<!-- first-agent:media M05 -->
<!-- first-agent:media M06 -->

如果双击后没有使用浏览器打开，可以右键点击文件，选择「打开方式」，再选择 Chrome、Edge 或其他浏览器。

现在观察一下你的网页吧！

### 如果没能成功打开呢？

第一次使用 Agent 遇到问题很正常，不需要立刻删掉整个文件夹重来。先判断是哪一种情况：

- **找不到 `CDU.html`**：检查 Agent 实际使用的工作区、文件名，以及是否有写入失败或等待授权的提示。
- **文件存在，但打开后是空白或布局不正常**：先刷新页面，看看图片等资源是否依赖网络；把实际现象告诉 Agent，请它只检查并修改相关文件。
- **Agent 卡住或报错**：先看错误信息、权限请求和额度提示。原始报错可以留在本地。需要问 AI 时，先遮掉密钥、账号信息和私人文件路径，再发错误码和相关几行。看清 Agent 要做什么，再决定是否批准。

不必现在学会所有排障技巧。关键是先弄清楚：**任务要求没说清、操作没成功，还是结果本身有问题？** 带着具体症状继续和 AI 协作，往往比一句「再试一次」更有用。

但我们还可以继续尝试一件事。

## 06. 不喜欢这个设计？让 Agent 再修改一次

刚才的网页，是 Agent 根据你的要求设计的。

如果你不喜欢，可以描述这些需求进行更改。

现在，重新回到 Agent 的对话界面，告诉它哪里需要改进。

下面三条提示词是简单示例。实际使用时，请根据自己的需求撰写，说明要改哪里、希望改成什么样，以及哪些内容需要保留。

<!-- first-agent:revisions -->
<!-- first-agent:revision visual -->

**调整视觉风格**

> 我希望这个网页更有现代感。请优化配色、排版和视觉层次，但保留已有内容。

<!-- first-agent:revision content -->

**优化页面内容**

> 我希望增加一个介绍校园学习与生活的板块，设计成卡片布局。请不要编造学校的具体信息。

<!-- first-agent:revision mobile -->

**改进手机体验**

> 请优化这个网页在手机屏幕上的显示效果，让文字、图片和卡片布局能够适应较小的屏幕。

<!-- first-agent:endrevisions -->

Agent 完成修改后，重新打开网页，或者在浏览器中刷新页面，看看发生了什么变化。

<!-- first-agent:comparison -->

你会发现，我们并不需要重新制作整个网页，而是可以让 Agent 在已有成果上继续工作。

这正是 Agent 很实用的一点：**它不仅可以执行一次任务，还可以根据后续要求不断修改和完善成果。**

## 07. 简单总结

回顾一下这次操作：

你提出需求，让 Agent 制作一个网页。

Agent 尝试理解你的意图，通过工具创建和编辑文件，最终生成了一个可以用浏览器打开的页面。

随后，你还可以根据自己的判断要求它继续修改。

不过，这并不代表 Agent 生成的结果一定正确。或许给你做出来的东西还存在一些BUG，或者信息编造。

因此，我们仍然需要亲自打开、检查和判断最终成果。

**Agent 可以替你执行任务，但你仍然负责明确目标、判断结果是否符合预期。**

这只是一个开始。

接下来，我们会继续学习[提示词撰写思路](/guide/task-description/)、[管理 Agent 的操作权限](/guide/permissions-and-review/)，以及利用它完成更复杂的实际工作。

---

文中演示网页由 GLM-5.3-Flash 制作。
