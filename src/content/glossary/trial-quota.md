---
term: "试用额度"
en: "Trial Quota"
category: "cost"
aliases:
  - "试用期额度"
  - "赠送额度"
  - "试用次数"
definition: "服务商面向新用户或评估场景提供的有限免费用量或限时体验权限。"
example: "若账户符合一项云服务试用条件，可用赠金运行小规模任务。继续运行前，先查看余额、到期日和转付费条件。"
order: 3
related:
  - "subscription"
  - "usage-based-billing"
  - "rate-limit"
  - "api"
updated: "2026-11-28"
sources:
  - title: "Free Google Cloud features and trial offer · Google Cloud"
    url: "https://docs.cloud.google.com/free/docs/free-cloud-features"
basis: "desk-research"
aiUsage: "drafted"
reviewNote: "AI 初审已按 Google Cloud 官方说明区分限时试用和持续免费层，修正注册即获赠及到期处理的示例，待负责人复审。"
---

试用额度通常用于在正式付费前降低体验门槛，帮助个人用户或技术团队在真实任务中检验产品交互、模型能力与系统兼容性。其具体形态与有效期高度依赖平台当前的运营规则。

## 常见发放形式

试用可能按金额、次数或期限设置边界，实际可用范围以账户对应的试用说明为准。

- **一次性额度赠金**：常见于开发者 [API](/glossary/api/) 平台，账号激活或完成认证后发放一定金额或 [token](/glossary/token/) 数量，用完即止且通常设有失效日期。
- **限时功能体验**：部分服务在试用期内开放指定功能，到期后能否继续使用取决于所选方案。

## 生效条件与约束

核对试用条件时，要看哪些账户符合资格、是否需要验证付款方式、哪些产品可以抵扣，以及何时到期。以 Google Cloud 为例，试用赠金和长期免费层分别有各自的适用条件。

## 到期与耗尽后的衔接

以 Google Cloud 免费试用为例，用户须主动升级为付费结算账户才转为付费使用。在其他平台注册试用前，可以先查看到期后服务是否暂停、是否续费，以及何时开始扣款。

## 概念边界

- **与持续免费层的区别**：长期方案可按月提供一定的免费用量；限时试用有独立的起止条件。一个账户可能同时符合两种规则。
- **试用范围**：试用账号可能只能使用部分模型或资源，评估时应记录实际开放的范围。
