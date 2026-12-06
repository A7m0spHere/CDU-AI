---
term: "越狱"
en: "Jailbreak"
category: "safety"
aliases:
  - "Jailbreak"
  - "越狱提示词"
definition: "在大语言模型应用中，试图诱导模型绕过已设安全限制、生成受限内容或采取受限行动。"
example: "例如，测试者用虚构材料检查助手会不会突破一条明确的内容限制。若助手仍按规则拒绝，只能说明这次尝试没有成功。"
order: 2
related:
  - "prompt-injection"
  - "role-prompting"
  - "system-prompt"
  - "llm"
updated: "2026-11-28"
sources:
  - title: "Mitigate jailbreaks and prompt injections · Anthropic"
    url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks"
  - title: "LLM01: Prompt Injection · OWASP"
    url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审按 OWASP 与 Claude 防护文档核对越狱的目标及与注入的关系，将手法说明改为无害的规则边界示例，待负责人复审。"
---

在模型应用中，[系统提示词](/glossary/system-prompt/)、模型训练和应用层检查都可能参与执行安全规则。讨论越狱时，首先要说明所指的规则和系统范围。

## 与提示词注入的关系

[提示词注入](/glossary/prompt-injection/)指输入或外部材料干扰模型原有的指令。OWASP 将针对模型安全机制的越狱视为提示词注入的一种。例如，资料摘要被外部网页带偏，属于间接注入风险；若目的只是改变摘要内容，这一现象本身还不能说明模型的安全限制已被绕过。

## 如何解释测试结果

- **记录可观察的行为**。先写清测试约定、输入与实际响应，再判断是否违反了指定规则。一次拒绝可能符合预期，也可能是系统误解了普通请求。
- **区分内容与执行权限**。模型生成了违反规则的文字，并不自动赋予它系统权限。[工具调用](/glossary/tool-use/)能否产生实际影响，还取决于应用开放了哪些操作、服务器如何校验请求。
- **按层防护**。应用可将外部资料标为不可信输入，检查关键输出，并为高影响的工具操作单独设置权限和人工确认。单次测试只说明当时模型和配置下的表现。
