# 工具目录核对与取舍记录

> 本文归档 [`src/data/tools.ts`](../../src/data/tools.ts) 各批次（2026-10-23 至 2026-12-22）的官方入口核对依据、名称/仓库迁移、许可边界与暂缓/不收录取舍；现行分类与字段规则见[内容维护规范](../CONTENT-GUIDE.md#6-工具数据)，视图与分区实现见[工具目录开发说明](../modules/tool-catalog.md)，图标来源见[工具图标记录](../TOOL-LOGOS.md)。
>
> 各批次核对范围为官网、官方文档、仓库 README、许可证与维护状态，未逐个平台注册账号、配置密钥或执行真实模型任务测试；价格仅记录模式或使用条件，不写具体金额。

## 1. Agent 与 Personal Agent 核对记录（2026-10-24、2026-11-15）

### 1.1 主流与社区 Agent（2026-10-24）

| 工具 | 官方入口 | 代码仓库 / 性质 |
| --- | --- | --- |
| GitHub Copilot | [官网 / 官方介绍](https://github.com/features/copilot) | 闭源产品，不附实现仓库（卡片以是否与显式 `githubUrl` 相同判断仓库入口） |
| TRAE | [官网 / 官方介绍](https://www.trae.cn/) | 闭源产品，不附实现仓库 |
| Qwen Code | [官网 / 官方介绍](https://qwenlm.github.io/qwen-code-docs/en/users/overview/) | [仓库](https://github.com/QwenLM/qwen-code) |
| Google Antigravity | [官网 / 官方介绍](https://antigravity.google/) | 闭源产品，不附实现仓库 |
| Manus | [官网 / 官方介绍](https://manus.im/) | 闭源产品（[官方公告](https://manus.im/blog/manus-joins-meta-for-next-era-of-innovation)说明加入 Meta 并继续从新加坡运营，按海外产品展示） |
| OpenClaw | [官网 / 官方介绍](https://openclaw.ai/) | [仓库](https://github.com/openclaw/openclaw) |
| OpenHands | [官网 / 官方介绍](https://www.openhands.dev/) | [仓库](https://github.com/OpenHands/OpenHands) |
| Devin Desktop | [官网 / 官方介绍](https://devin.ai/desktop) | 闭源产品，不附实现仓库 |
| Pi | [官网 / 官方介绍](https://pi.dev/) | [仓库](https://github.com/earendil-works/pi) |
| Oh My Pi | [官网 / 官方介绍](https://omp.sh/) | [仓库](https://github.com/can1357/oh-my-pi) |
| Goose | [官网 / 官方介绍](https://goose-docs.ai/) | [仓库](https://github.com/aaif-goose/goose) |
| Hermes Agent | [官网 / 官方介绍](https://hermes-agent.nousresearch.com/) | [仓库](https://github.com/NousResearch/hermes-agent) |
| Aider | [官网 / 官方介绍](https://aider.chat/) | [仓库](https://github.com/Aider-AI/aider) |
| Open Interpreter | [官网 / 官方介绍](https://www.openinterpreter.com/cli) | [仓库](https://github.com/openinterpreter/openinterpreter) |
| mini-SWE-agent | [官网 / 官方介绍](https://mini-swe-agent.com/latest/) | [仓库](https://github.com/SWE-agent/mini-swe-agent) |
| LangGraph | [官网 / 官方介绍](https://www.langchain.com/langgraph) | [仓库](https://github.com/langchain-ai/langgraph) |

### 1.2 模型厂商自家 Agent（2026-10-24）

| 工具 | 厂商 | 官方入口 | 代码仓库 | 与同厂商聊天产品的区别 |
| --- | --- | --- | --- | --- |
| ZCode | Z.ai（智谱 / BigModel） | [zcode.z.ai](https://zcode.z.ai/) | [zai-org/ZCode](https://github.com/zai-org/ZCode)（Apache-2.0） | 编程 Harness，不是聊天入口；聊天产品是 `chat.z.ai` |
| WorkBuddy | 腾讯 | [workbuddy.cn](https://www.workbuddy.cn/) | 未找到产品源码仓库 | 办公 Agent 工作台；聊天产品是腾讯元宝 |
| Qoder | 阿里云 | [qoder.com](https://qoder.com/)（中国站 `qoder.com.cn`） | 官方组织 [QoderAI](https://github.com/QoderAI)，未见 CLI / 桌面端产品源码（未填 `githubUrl`） | 智能体工作台；聊天产品是 Qwen Chat，Qwen Code 是另一个开源终端 Agent；条目 `caution` 写明国际站与中国站入口分开 |
| Kimi Code | 月之暗面 | [kimi.com/code](https://www.kimi.com/code/zh) | [MoonshotAI/kimi-code](https://github.com/MoonshotAI/kimi-code)（MIT，CLI） | 同一会员体系下的编程服务，与 Kimi 网页/App 共享额度 |
| MiniMax Code | MiniMax | [agent.minimax.cn](https://agent.minimax.cn/) | [MiniMax-AI/minimax-code](https://github.com/MiniMax-AI/minimax-code)（MIT，CLI） | 桌面 Agent，不是 MiniMax 开放平台；CLI 名为 MCode |

> 说明：DSH（DeepSeek Harness）与 Qwen Code 属于厂商官方开源工具，分别依据 [DSH 官网](https://deepseek.com/harness/)、[Qwen Code 官方文档](https://qwenlm.github.io/qwen-code-docs/en/index) 归入国内工具，补充 `DSH` 搜索别名；Hermes Agent 依据[官方文档](https://hermes-agent.nousresearch.com/docs/)归入海外工具；社区开源项目默认展示名单集中在 [`src/data/tool-sections.mjs`](../../src/data/tool-sections.mjs) 的 `collapse.featuredIds` 维护。

### 1.3 Personal Agent · 个人助理（2026-11-15）

在「Agent 与 Harness」新增个人助理分区，除已有 OpenClaw、Hermes Agent 移入外，新增 4 项入口：

| 条目 | 本轮核对的能力与接入条件 | 官方依据 |
| --- | --- | --- |
| Grok Bot | 持续云电脑、跨设备任务、Skills 与定时流程；长期使用依赖支持该产品的付费方案，部分账号提供试用 | [产品入口](https://x.ai/bot)、[官方 FAQ](https://docs.x.ai/grok-bot/faq) |
| Meta Muse | 个人目标、邮件与日历、云电脑和 WhatsApp 入口；开放地区、账号资格与订阅按实际入口核对 | [产品官网](https://muse.ai/)、[Meta 产品介绍](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/) |
| OpenAI Dots | ChatGPT 记忆、应用连接、云电脑与跨对话持续工作；当前向支持地区的 Pro、Business Premium、Enterprise 开放 | [产品介绍](https://chatgpt.com/features/dots/) |
| Claude Duet | 连接应用、每日简报、邮件日程和后台任务；美国 Pro、Max、Ultra 用户通过邀请进入研究预览 | [产品介绍](https://claude.com/resources/articles/claude-duet)、[接入说明](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) |

## 2. 通用工具与 API 平台增补依据（2026-10-24—2026-10-28）

### 2.1 对话、创作、科研、客户端与本地工具

| 条目 | 官方核对入口 | 核对要点与说明 |
| --- | --- | --- |
| Grok / 智谱清言 / 腾讯元宝 | [grok.com](https://grok.com/) / [chatglm.cn](https://chatglm.cn/) / [yuanbao.tencent.com](https://yuanbao.tencent.com/) | 对话与任务入口；`ChatGLM` 别名归智谱清言，Z.ai 保留其现有入口 |
| Civitai / RunningHub / AutoDL 算力云 / Google Colab | [civitai.com](https://civitai.com/) / [runninghub.cn](https://www.runninghub.cn/) / [autodl.com](https://www.autodl.com/) / [colab.research.google.com](https://colab.research.google.com/) | 创作资源社区、云端 ComfyUI 工作流、GPU 实例与托管 Notebook（Colab 不是模型下载社区） |
| Cherry Studio / RikkaHub | [cherryai.com](https://cherryai.com/)（[仓库](https://github.com/CherryHQ/cherry-studio)） / [rikka-ai.com](https://rikka-ai.com/)（[仓库](https://github.com/rikkahub/rikkahub)） | 多模型客户端（均为 AGPL-3.0）；RikkaHub 为 Android 多模型聊天客户端，需自行配置模型服务，不标 `local` |
| Gamma / Canva AI / 万相 Wan / 海螺 AI | [gamma.app](https://gamma.app/) / [canva.com](https://www.canva.com/canva-ai/) / [wan.video](https://wan.video/) / [hailuoai.video](https://hailuoai.video/) | 演示文稿、设计与视频创作；即梦（[jimeng.jianying.com](https://jimeng.jianying.com/)）、可灵（[kling.ai](https://kling.ai/)）、Runway（[runway.com](https://runway.com/)）与万相按主用途归类并在简介保留多模态创作能力 |
| 沉浸式翻译 / 通义听悟 / Consensus / MinerU | [immersivetranslate.com](https://immersivetranslate.com/zh-Hans/) / [tingwu.aliyun.com](https://tingwu.aliyun.com/) / [consensus.app](https://consensus.app/) / [mineru.net](https://mineru.net/)（[仓库](https://github.com/opendatalab/MinerU)） | 对照阅读、录音转写、论文检索与结构化文档解析；MinerU 依据官网范围独立归入 `ocr` |
| WPS AI / Notion AI / Zotero / Obsidian | [x.wps.cn](https://x.wps.cn/)（[功能介绍](https://plus.wps.cn/blog/p109234.html)） / [notion.com](https://www.notion.com/zh-cn/product/ai) / [zotero.org](https://www.zotero.org/)（[仓库](https://github.com/zotero/zotero)） / [obsidian.md](https://obsidian.md/) | 办公文档归 AIGC；知识库与文献管理归搜索科研。Zotero 使用 AGPL-3.0；Obsidian 依据[许可说明](https://obsidian.md/license)不标开源，Zotero 联动需[社区插件](https://community.obsidian.md/plugins/obsidian-zotero-desktop-connector) |
| RAGFlow | [官网](https://ragflow.io/) / [源码仓库](https://github.com/infiniflow/ragflow) | 本批核对为 Apache-2.0 |
| Browser Use | [官网](https://browser-use.com/) / [源码仓库](https://github.com/browser-use/browser-use) | 本批核对为 MIT |
| CrewAI | [官网](https://crewai.com/) / [源码仓库](https://github.com/crewAIInc/crewAI) | 本批核对为 MIT |
| llama.cpp | [官网](https://llama.app/) / [源码仓库](https://github.com/ggml-org/llama.cpp) | 本批核对为 MIT。条目介绍推理引擎，官网同时提供桌面应用 |

### 2.2 API 与开发平台

| 平台 | 官方核对依据 | 说明 |
| --- | --- | --- |
| Google AI Studio / 阿里云百炼 / 硅基流动 / OpenRouter / 火山方舟 | [AI Studio](https://ai.google.dev/gemini-api/docs/ai-studio-quickstart) / [百炼说明](https://help.aliyun.com/zh/model-studio/what-is-model-studio) / [SiliconFlow](https://www.siliconflow.cn/) / [OpenRouter](https://openrouter.ai/) / [火山方舟](https://www.volcengine.com/product/ark) | 模型工作台、聚合与推理平台；百炼归国内聚合与推理平台 |
| DeepSeek / 智谱 BigModel / Kimi / MiniMax 开放平台 | [DeepSeek](https://platform.deepseek.com/) / [BigModel](https://bigmodel.cn/) / [Kimi](https://platform.kimi.com/) / [MiniMax](https://platform.minimax.cn/) | 厂商接口与开发平台；与同厂商聊天产品分开维护 |
| 腾讯云 TokenHub / 百度千帆 / 阶跃星辰 / 讯飞星火 / 小米 MiMo / Qwen API | [TokenHub 简介](https://cloud.tencent.com/document/product/1823/130050)（[迁移公告](https://cloud.tencent.com/announce/detail/2287)） / [千帆文档](https://cloud.baidu.com/doc/Qianfan/index.html) / [阶跃星辰](https://platform.stepfun.com/) / [星火 API](https://xinghuo.xfyun.cn/sparkapi)（[HTTP 文档](https://www.xfyun.cn/doc/spark/HTTP调用文档.html)） / [MiMo 文档](https://mimo.mi.com/docs/zh-CN/quick-start/summary/first-api-call) / [Qwen API](https://qwen.ai/apiplatform)（[百炼调用文档](https://help.aliyun.com/zh/model-studio/first-api-call-to-qwen)） | Qwen API 作为厂商官方接入指引展示，实际凭证、地区与计费按百炼接入平台核对 |
| OpenAI / Claude / Grok / Mistral Studio / Cohere 开发平台 | [OpenAI](https://developers.openai.com/api/reference/overview) / [Claude](https://platform.claude.com/docs/en/api/overview) / [Grok](https://docs.x.ai/overview) / [Mistral Studio](https://docs.mistral.ai/getting-started/platform-overview) / [Cohere](https://docs.cohere.com/) | 海外模型厂商开发平台 |
| Tavily / fal.ai | [tavily.com](https://www.tavily.com/) / [fal.ai](https://fal.ai/) | 专用接口（Tavily 明确为搜索服务 API）；n8n 运营方归属依据[公司信息](https://n8n.io/imprint/)归海外 |

### 2.3 存量条目元数据对齐补录（2026-11-22）

按主栏目补录 33 条存量工具。§1–2 原已列出 77 条的核对依据，另有 31 条尚无明确条目记录，Qwen Chat 与 Dify 此前仅有产品区分、标签或许可说明，两者也在本节单列。合计覆盖当时目录的 110 条工具（后续批次增补见 §6–9，当前目录共 131 条）。

以下 `url`、`githubUrl`、`verifiedOn` 与 `basis` 沿用数据源中的登记值。`—` 表示数据未填写 `githubUrl`。原核对范围限于官网、公开文档或仓库资料，未逐个开户、配置密钥或执行真实任务测试。2026-11-22 为台账补录日期，各条目的核对日期仍以表内记录为准。

#### 语言模型与对话（8 条）

| 工具 | 官方入口 `url` | 仓库 `githubUrl` | 核对日期 `verifiedOn` | 依据 `basis` |
| --- | --- | --- | --- | --- |
| ChatGPT (`chatgpt`) | <https://chatgpt.com/> | — | 2026-10-23 | `official` |
| Claude (`claude`) | <https://claude.ai/> | — | 2026-10-23 | `official` |
| Gemini (`gemini`) | <https://gemini.google.com/> | — | 2026-10-23 | `official` |
| DeepSeek (`deepseek`) | <https://chat.deepseek.com/> | — | 2026-10-23 | `official` |
| Kimi (`kimi`) | <https://www.kimi.com/> | — | 2026-10-23 | `official` |
| Qwen Chat (`qwen-chat`) | <https://chat.qwen.ai/> | — | 2026-10-23 | `official` |
| 豆包 (`doubao`) | <https://www.doubao.com/> | — | 2026-10-23 | `official` |
| Z.ai (`zai`) | <https://chat.z.ai/> | — | 2026-10-23 | `official` |

#### Agent 与 Harness（6 条）

| 工具 | 官方入口 `url` | 仓库 `githubUrl` | 核对日期 `verifiedOn` | 依据 `basis` |
| --- | --- | --- | --- | --- |
| Codex (`codex`) | <https://openai.com/codex/> | <https://github.com/openai/codex> | 2026-10-23 | `official` |
| Claude Code (`claude-code`) | <https://claude.com/product/claude-code> | <https://github.com/anthropics/claude-code> | 2026-10-24 | `official` |
| Gemini CLI (`gemini-cli`) | <https://geminicli.com/> | <https://github.com/google-gemini/gemini-cli> | 2026-10-24 | `official` |
| OpenCode (`opencode`) | <https://opencode.ai/> | <https://github.com/anomalyco/opencode> | 2026-10-23 | `official` |
| Cursor (`cursor`) | <https://cursor.com/> | — | 2026-10-23 | `official` |
| Cline (`cline`) | <https://cline.bot/> | <https://github.com/cline/cline> | 2026-10-23 | `official` |

#### AIGC（2 条）

| 工具 | 官方入口 `url` | 仓库 `githubUrl` | 核对日期 `verifiedOn` | 依据 `basis` |
| --- | --- | --- | --- | --- |
| Midjourney (`midjourney`) | <https://www.midjourney.com/> | — | 2026-10-24 | `official` |
| ComfyUI (`comfyui`) | <https://comfy.org/> | <https://github.com/comfy-org/ComfyUI> | 2026-10-23 | `official` |

#### 语音与音频（4 条）

| 工具 | 官方入口 `url` | 仓库 `githubUrl` | 核对日期 `verifiedOn` | 依据 `basis` |
| --- | --- | --- | --- | --- |
| ElevenLabs (`elevenlabs`) | <https://elevenlabs.io/> | — | 2026-10-23 | `official` |
| FunASR (`funasr`) | <https://www.funasr.com/> | <https://github.com/modelscope/FunASR> | 2026-10-23 | `official` |
| Suno (`suno`) | <https://suno.com/> | — | 2026-10-23 | `official` |
| Udio (`udio`) | <https://www.udio.com/> | — | 2026-10-23 | `official` |

#### AI 搜索与科研（4 条）

| 工具 | 官方入口 `url` | 仓库 `githubUrl` | 核对日期 `verifiedOn` | 依据 `basis` |
| --- | --- | --- | --- | --- |
| Perplexity (`perplexity`) | <https://www.perplexity.ai/> | — | 2026-10-23 | `official` |
| NotebookLM (`notebooklm`) | <https://notebook.google.com/> | — | 2026-10-23 | `official` |
| 秘塔 AI 搜索 (`metaso`) | <https://metaso.cn/> | — | 2026-10-23 | `official` |
| Elicit (`elicit`) | <https://elicit.com/> | — | 2026-10-23 | `official` |

#### 本地运行与部署（3 条）

| 工具 | 官方入口 `url` | 仓库 `githubUrl` | 核对日期 `verifiedOn` | 依据 `basis` |
| --- | --- | --- | --- | --- |
| Ollama (`ollama`) | <https://ollama.com/> | <https://github.com/ollama/ollama> | 2026-10-23 | `official` |
| LM Studio (`lmstudio`) | <https://lmstudio.ai/> | — | 2026-10-23 | `official` |
| vLLM (`vllm`) | <https://vllm.ai/> | <https://github.com/vllm-project/vllm> | 2026-10-23 | `official` |

#### 模型与数据社区（4 条）

| 工具 | 官方入口 `url` | 仓库 `githubUrl` | 核对日期 `verifiedOn` | 依据 `basis` |
| --- | --- | --- | --- | --- |
| Hugging Face (`hugging-face`) | <https://huggingface.co/> | — | 2026-10-24 | `official` |
| ModelScope 魔搭社区 (`modelscope`) | <https://modelscope.cn/> | — | 2026-10-24 | `official` |
| Kaggle (`kaggle`) | <https://www.kaggle.com/> | — | 2026-10-24 | `official` |
| 飞桨 AI Studio 星河社区 (`ai-studio`) | <https://aistudio.baidu.com/> | — | 2026-10-24 | `official` |

#### API 与开发平台（2 条）

| 工具 | 官方入口 `url` | 仓库 `githubUrl` | 核对日期 `verifiedOn` | 依据 `basis` |
| --- | --- | --- | --- | --- |
| Dify (`dify`) | <https://dify.ai/> | <https://github.com/langgenius/dify> | 2026-10-23 | `official` |
| 扣子 Coze (`coze`) | <https://www.coze.cn/> | — | 2026-10-23 | `official` |

## 3. 名称迁移、去重与许可边界

- **名称与仓库迁移**：
  - **Pi**：使用官网 [pi.dev](https://pi.dev/) 与当前仓库 [earendil-works/pi](https://github.com/earendil-works/pi)；保留 `pi-mono`、`badlogic/pi-mono` 搜索别名（指编码 Agent Harness）。
  - **Goose**：加入 Agentic AI Foundation，使用 [goose-docs.ai](https://goose-docs.ai/) 与 [aaif-goose/goose](https://github.com/aaif-goose/goose)；保留 `Block Goose` 及旧仓库名作为别名。
  - **Open Interpreter**：使用当前 CLI 架构与仓库 [openinterpreter/openinterpreter](https://github.com/openinterpreter/openinterpreter)。
  - **Devin Desktop**：原 Windsurf 现名，旧名保留为搜索别名，不重复建条目。
  - **Qoder**：CN 系列原名「通义灵码」（2026-05-20 更名），保留旧名别名。
  - **MiniMax Code**：口语称呼「Mini Code」无同名官方产品，以官方名称入库并保留 `Mini Code`（及 CLI 名 `MCode`）作为别名。
  - **其他别名与域名跳转**：`TokenHub` 保留旧混元名称为别名；`Mistral Studio` 保留 `La Plateforme` 为别名；`platform.moonshot.cn` 跳转至 `platform.kimi.com`，`platform.minimaxi.com` 跳转至 `platform.minimax.cn` 文档入口，均采用当前域名；同一平台的登录页、密钥页与文档页不重复入库。
  - **同类延伸产品拆分**：`OpenCode Go`（模型聚合订阅）与 `OpenCode`（开源编程 Agent）、`CodeBuddy`（编程助手 IDE/CLI）与 `WorkBuddy`（办公工作台）按使用场景分别收录，不合并混写。
- **开源与本地部署标签边界**：
  - 源码可获取但含附加限制条款的项目省略 `open-source` 能力标签，在 `caution` 说明边界：例如 [MinerU LICENSE.md](https://github.com/opendatalab/MinerU/blob/master/LICENSE.md)（含商业门槛与在线服务标识义务）、[n8n LICENSE.md](https://github.com/n8n-io/n8n/blob/master/LICENSE.md)、[Dify LICENSE](https://github.com/langgenius/dify/blob/main/LICENSE)。
  - 在线对话产品（如 Qwen Chat）不借用关联模型开放权重的标签；客户端在本地运行但需连接云端模型时（如 RikkaHub）不标为 `local`；软件开源或本地运行不代表云端模型调用免费或完全离线。

## 4. 暂缓、移除与未收录依据

- **未作为活跃工具收录（维护状态）**：
  - [Continue](https://github.com/continuedev/continue)：README 明确说明仓库不再积极维护、对用户只读并发布最终版本，因此不新增。
  - [Roo Code](https://github.com/RooCodeInc/Roo-Code)：核对时仓库已归档，不作为活跃工具新增。
- **复看移除或停止服务（2026-10-24、2026-11-15）**：
  - **QClaw**：[官网公告](https://claw.guanjia.qq.com/)已停止新用户注册与订阅购买，计划于 2026-12-24 停止服务并引导迁移至 WorkBuddy，未保留为新增项。
  - **AutoClaw / LobsterAI / QwenPaw**：Personal Agent 批次复看页面后按维护者要求移除。
  - **Open WebUI**：按维护者要求在 2026-10-24 目录精简时移除（其 [LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE) 含品牌保留条件）。
  - **11 个独立模型条目**：为保持目录聚焦可直接使用的产品与平台入口，于 2026-10-24 移除 FLUX、Stable Diffusion、Qwen-Image、Nano Banana、Veo、LTX-Video、CosyVoice、Fish Speech、IndexTTS、Whisper、Qwen3-ASR；万相仅保留网页创作入口，移除模型下载仓库。
- **早期书签筛选暂缓项（2026-10-24）**：
  - **RWKV、updream、NovelAI、互动文字游戏页、OpenCode Zen**：场景较专门或先由同类代表覆盖，待后续有明确使用场景再补。
  - **Dots API、Home**：仅凭截图无法确认唯一官方网址，不猜测入库。
  - **AutoDL.ART**：不与 AutoDL GPU 实例平台混为同一条目，创作需求先由已有工作流工具覆盖。

## 5. 现有条目复核（2026-12-04）

| 条目 | 本次调整与依据 |
| --- | --- |
| Grok Build（原 Cursor） | 按[更名公告](https://grok.com/news/cursor-is-now-grok-build)更新[主入口](https://grok.com/product/build)与产品介绍，沿用 `cursor` ID 并保留旧名用于搜索。 |
| Gemini CLI | [个人账号迁移说明](https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals?hl=en)明确旧服务范围，引导读者查看已收录的 Google Antigravity 或 [Gemini API Key 接入](https://geminicli.com/docs/get-started/authentication/)。 |
| OpenAI Dots | 按[当前帮助文档](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)更新 Plus、Pro、Business 和组织工作区的资格说明。 |
| FunASR | 原官网在 2026-12-04 的 TLS 检查中返回证书过期，主入口改为可访问的[官方文档](https://modelscope.github.io/FunASR/)，保留源码仓库。 |
| Udio | 按[官方公告](https://help.udio.com/en/articles/12683565-changes-associated-with-the-universal-music-group-umg-partnership)在摘要提示音频、视频和分轨下载限制。 |
| Runway | 按[商用说明](https://help.runwayml.com/hc/en-us/articles/21668707517587-Can-I-use-the-content-I-made-in-Runway-for-commercial-purposes)修正商用描述，水印与升频依据[套餐说明](https://help.runwayml.com/hc/en-us/articles/21664961171475-Which-plan-is-right-for-me)。 |
| Qoder | 按[国际站定价](https://docs.qoder.com/account/pricing)记录基础档与自带密钥选项，[中国站](https://qoder.com.cn/)的账号与订阅按其自身规则。 |
| Codex | 按[入口与套餐文档](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)补充桌面、IDE 与云端任务，开源范围写为 [CLI](https://github.com/openai/codex)。 |
| Claude Code | 按[官方概览](https://code.claude.com/docs/en/overview)补充桌面和网页入口，并注明桌面订阅及终端、部分 IDE 的第三方模型接入条件。 |
| Cline | 按[官方概览](https://docs.cline.bot/cline-overview)补充终端、JetBrains，以及官方、第三方或本地模型接入方式。 |
| Kimi Code | 按[桌面端文档](https://www.kimi.com/resources/kimi-code-desktop)补充第三方模型和官方模型的会员条件，开源范围写为 [CLI](https://github.com/MoonshotAI/kimi-code)。 |
| MiniMax Code | 区分[桌面端](https://agent.minimax.cn/download)与 MIT 许可的 [MCode CLI](https://github.com/MiniMax-AI/minimax-code)。 |
| ElevenLabs | 按[官方计量说明](https://elevenlabs.io/docs/help-center/account/general/have-characters-changed)改用积分（credits）。 |
| vLLM | 按[安装文档](https://docs.vllm.ai/en/latest/getting_started/installation/)补充 AMD ROCm 和 CPU 等硬件路径。 |
| 百度千帆 | 主入口改为[跳转后的官方产品页](https://cloud.baidu.com/product/qianfan.html)。 |

## 6. Agent 与 Harness 增补记录（2026-12-04）

| 条目 | 官方入口 | 代码仓库 / 性质 | 核对要点 |
| --- | --- | --- | --- |
| Mistral Vibe (`mistral-vibe`) | [官方文档](https://docs.mistral.ai/vibe/code) | [mistralai/mistral-vibe](https://github.com/mistralai/mistral-vibe)（Apache-2.0） | Mistral 官方开源终端编程 Agent，归入海外工具并标注 `open-source`。 |
| Kiro (`kiro`) | [官网](https://kiro.dev/) | 闭源产品，不附实现仓库 | AWS 的 Spec 驱动 AI IDE 与 CLI；依据[定价页](https://kiro.dev/pricing/)注明月度积分制度与额度共用范围。 |
| CodeBuddy (`codebuddy`) | [官网](https://www.codebuddy.cn/) | 闭源产品，不附实现仓库 | 腾讯云编程助手（覆盖插件、IDE 与 CLI），与办公工作台 WorkBuddy 分开维护。 |
| Step Code (`step-code`) | [官方概述](https://platform.stepfun.com/docs/zh/step-code/overview) | [stepfun-ai/Step-Code](https://github.com/stepfun-ai/Step-Code)（MIT，CLI） | 阶跃星辰桌面与终端编程 Agent，支持 `/goal` 长任务托管与 StepPage 发布；桌面端闭源故不标整项 `open-source`，以标签标注 `开源 CLI`。 |

## 7. API 与开发平台分组整理及聚合平台增补（2026-12-04）

- **聚合平台归组整理**：将同时提供第三方或跨厂商多模型聚合接入的云开发平台——`火山方舟`（`volcengine-ark`）、`腾讯云 TokenHub`（`tencent-tokenhub`）、`百度千帆`（`baidu-qianfan`）从 `domestic-vendors` 移入 `domestic-aggregators`（与 `阿里云百炼`、`硅基流动 SiliconFlow` 同组）；`domestic-vendors` 与 `overseas-vendors` 聚焦各模型厂商自家官方 API 入口。
- **新增海外聚合平台**：
  - `OpenCode Go`（`opencode-go`）：依据 [OpenCode Go 入口](https://opencode.ai/console/go) 与 [Go 文档](https://opencode.ai/docs/console/go/) 归入 `overseas-aggregators`，说明按动态时间窗口计量的多模型聚合订阅服务。
  - `CommandCode Goat`（`commandcode-goat`）：依据 [Command Code GOAT 入口](https://commandcode.ai/goat)、[GOAT 文档](https://commandcode.ai/docs/plans/goat) 与 [Provider API 文档](https://commandcode.ai/docs/provider) 归入 `overseas-aggregators`，说明涵盖开放权重与商业模型的多模型聚合订阅及兼容网关。

## 8. 国内 Personal Agent 补录（2026-12-14）

在「Agent 与 Harness → Personal Agent · 个人助理」增补 2 项国内入口（补录台账）：

| 条目 | 官方入口 | 核对要点 |
| --- | --- | --- |
| 千问 Go (`qianwen-go`) | [qianwen.com](https://www.qianwen.com/) | 阿里千问生态内的个人智能体，归入 `personal` 分区，`catalogGroup: 'domestic'`；标注需在千问官方应用内授权及核对权限与额度。 |
| 小豆 (`xiaodou`) | [doubao.com/xiaodou](https://www.doubao.com/xiaodou) | 字节豆包推出的独立个人 AI 助理 App，归入 `personal` 分区，`catalogGroup: 'domestic'`；标注公测阶段邀请资格与跨应用授权边界。 |

## 9. 现有条目复核与稀薄分区增补（2026-12-22）

### 9.1 现有条目复核与更新

| 条目 | 本次调整与核对依据 |
| --- | --- |
| Claude Duet (`claude-duet`) | 结束研究预览并取消候补邀请，向 150+ 国家/地区的 Pro、Max、Ultra 与 Team 付费方案开放（暂不含 EEA、英国与瑞士）；主入口调整为 [claude.ai/duet](https://claude.ai/duet)，移除 `研究预览` 标签并补充网页、移动端与 Mac 端说明。 |
| Gemini Notebook（原 NotebookLM，`notebooklm`） | 沿用 `notebooklm` ID 与 [notebook.google.com](https://notebook.google.com/) 入口，主名称同步为官方现名 `Gemini Notebook`，旧名 `NotebookLM` 保留在 `aliases`；补充音视频概览、思维导图与幻灯片整理能力，并同步更新关联文章工具引用。 |
| Google Antigravity (`google-antigravity`) | 补充 Antigravity CLI（`agy`）、VS Code / JetBrains 等 IDE 扩展、Python SDK 与移动端伴侣应用，并注明承接原 Gemini CLI 个人用户迁移。 |
| Z.ai (`zai`) / 智谱清言 (`chatglm`) | 明确区分同厂双入口：`智谱清言`（[chatglm.cn](https://chatglm.cn/)）面向中国大陆中文用户，`Z.ai`（[chat.z.ai](https://chat.z.ai/)）面向国际用户。 |
| Qwen Chat (`qwen-chat`) | 注明国际网页入口 [chat.qwen.ai](https://chat.qwen.ai/) 与国内主站 [qianwen.com](https://www.qianwen.com/) 的区分，并补充桌面/移动端与 Artifacts 预览能力。 |
| Manus (`manus`) | 复核 [manus.im](https://manus.im/) 与近期动态（Meta 收购案后续终止并恢复独立运营，演进至 Manus 2.0 与自带密钥模式），更新条目描述与限制说明。 |
| OpenAI Dots (`openai-dots`) | 核对 2026 年 12 月方案资格，明确 Plus、Pro、Business Premium 与 Enterprise 等组织工作区可用（基础档与 Go 方案不含）。 |
| DeepSeek Harness (`deepseek-harness`) / Devin Desktop (`devin-desktop`) | 补充两者在 12 月新增的原生桌面 Computer Use 能力及权限边界提醒。 |

### 9.2 稀薄分区与多场景工具增补（11 项）

| 条目 | 分类 / 分区 | 官方入口 | 代码仓库 / 许可 | 核对要点 |
| --- | --- | --- | --- | --- |
| SimpleTex (`simpletex`) | `ocr` / `parsing` | [simpletex.cn](https://simpletex.cn/) | 闭源产品 | 印刷体与手写数学公式 OCR，覆盖网页、桌面端与 Word/WPS 插件。 |
| IBM Docling (`docling`) | `ocr` / `parsing` | [docling.ai](https://docling.ai/) | [docling-project/docling](https://github.com/docling-project/docling)（MIT） | 多格式文档（PDF/DOCX/PPTX/XLSX）转 Markdown/JSON，标注 `open-source` 与 `local`。 |
| Umi-OCR (`umi-ocr`) | `ocr` / `parsing` | [github.com/hiroi-sora/Umi-OCR](https://github.com/hiroi-sora/Umi-OCR) | [hiroi-sora/Umi-OCR](https://github.com/hiroi-sora/Umi-OCR)（MIT） | 无独立官网，按规范 `url` 与 `githubUrl` 同指官方仓库；离线桌面 OCR 软件，标注 `open-source`、`local`、`zh`。 |
| 腾讯 ima (`ima`) | `research` / `reading` | [ima.qq.com](https://ima.qq.com/) | 闭源产品 | 国内个人与共享知识库工作台（原 `ima.copilot.qq.com` 实测返回 404，采用当前可访问的官方主域 `ima.qq.com`）。 |
| PDFMathTranslate (`pdfmathtranslate`) | `research` / `related` | [pdf2zh.com](https://pdf2zh.com/) | [PDFMathTranslate/PDFMathTranslate](https://github.com/PDFMathTranslate/PDFMathTranslate)（AGPL-3.0） | 学术论文 PDF 保留公式与排版双语对照翻译，仓库已由 `Byaidu/PDFMathTranslate` 迁至组织仓库；AGPL-3.0 为标准开源许可，标注 `open-source`、`local`、`zh`。 |
| Fish Audio (`fish-audio`) | `audio` / `tts` | [fish.audio](https://fish.audio/) | 在线产品 | 在线语音合成、情绪控制与音色库产品（不收录独立模型 Fish Speech，仅收完整在线产品入口）。 |
| Ideogram (`ideogram`) | `aigc` / `image` | [ideogram.ai](https://ideogram.ai/) | 闭源产品 | 擅长画面内文字与排版渲染的图像创作平台。 |
| Recraft (`recraft`) | `aigc` / `image` | [recraft.ai](https://www.recraft.ai/) | 闭源产品 | 支持生成可编辑 SVG 矢量图与统一风格图标集；`caution` 明确基础方案公开且不可商用。 |
| LiblibAI 哩布哩布 (`liblib`) | `community` / `creative` | [liblib.art](https://www.liblib.art/) | 资源社区 | 国内图像/视频模型、LoRA 与工作流创作社区（`liblib.ai` 自动跳转至主域 `liblib.art`）。 |
| Arena (`lmarena`) | `community` / `learning` | [arena.ai](https://arena.ai/) | 资源社区 | 原 LMArena / Chatbot Arena，`lmarena.ai` 跳转至 `arena.ai`；公开盲测与多维榜单社区，提醒勿唯分数论及避免输入敏感信息。 |
| SGLang (`sglang`) | `local` / `engines` | [docs.sglang.io](https://docs.sglang.io/) | [sgl-project/sglang](https://github.com/sgl-project/sglang)（Apache-2.0） | 高吞吐大模型与多模态推理服务框架（主域 `sglang.io` 实测不可达，主入口采用可访问的官方文档站 `docs.sglang.io`）。 |
