---
term: "本地部署"
en: "Local Deployment"
category: "tools"
aliases:
  - "Local Deployment"
  - "本地运行"
  - "私有化部署"
definition: "在个人设备或自管服务器上加载模型权重并完成推理的部署方式。"
example: "团队提前下载模型和运行依赖，在断开外网的内网服务器上生成文档摘要，处理过程只使用内网资源。"
order: 5
related:
  - "open-source-model"
  - "server"
  - "privacy"
  - "deployment"
updated: "2026-11-28"
sources:
  - title: "Local FAQ · Ollama"
    url: "https://docs.ollama.com/faq"
  - title: "Cloud FAQ · Ollama"
    url: "https://docs.ollama.com/cloud/faq"
  - title: "Quantization overview · Hugging Face Transformers"
    url: "https://huggingface.co/docs/transformers/en/quantization/overview"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已核对 Ollama 的本地与云端运行说明、权重量化的内存开销，补足离线示例的前提，待负责人复审。"
---

在本地部署中，模型权重和推理程序运行在个人电脑、工作站或机构自管的[服务器](/glossary/server/)上。可用模型包括能合法取得权重的[开源模型](/glossary/open-source-model/)和其他授权模型。对有离线或[隐私](/glossary/privacy/)要求的任务，还要核查配套应用是否调用外部服务。

## 核心要素与性能制约

在本地环境成功运行模型，主要受制于模型体量与硬件资源之间的匹配关系：

- **内存占用**：在相同存储精度下，参数越多，存放权重所需的内存就越大。运行时还需为[上下文](/glossary/context-window/)和并发请求预留空间。
- **量化**：用较少的比特表示模型权重，可以降低内存需求。速度与回答质量的变化取决于量化方法、模型和推理硬件。
- **推理后端与运行环境**：推理工具负责把权重加载到 GPU、CPU 或专用加速单元中执行计算，并可进一步向本机其他应用或[工作流](/glossary/workflow/)暴露兼容接口。

## 与云端调用的对比

| 对比维度 | 本地部署 | 云端在线与 [API](/glossary/api/) 调用 |
| --- | --- | --- |
| **数据流向** | 使用本地模型时，推理在自管设备上进行 | 请求数据传至服务商节点 |
| **成本结构** | 承担一次性硬件采购、电力与维护成本 | 按[订阅制](/glossary/subscription/)或[按量计费](/glossary/usage-based-billing/)支付服务费 |
| **网络依赖** | 模型和依赖齐备、流程均在本地时可断网运行 | 需要能够连接服务端 |
| **可用模型** | 取决于可取得的权重与本地资源 | 取决于服务商提供的模型和账户权限 |

## 概念边界

- **本地安装不代表绝对零联网**：模型推理本身可离线完成，但部分管理工具在启动、检查更新、下载组件或启用联网检索与云端中继功能时仍会产生外部网络通信，需结合实际配置核查。
- **许可与容量**：自行运行模型仍须核对相应许可证。即使没有外部服务商的[速率限制](/glossary/rate-limit/)，本地硬件和服务配置也会限制并发量。
