/**
 * 精选中文学习网站与个人技术博客导航目录。
 * 新增或调整网站只需维护本数组，页面、分组筛选、站内搜索与校验会自动同步。
 */

export type LearningLinkGroupId = 'ai-learning' | 'personal-blogs' | 'dev-foundations';

export interface LearningLinkGroup {
  id: LearningLinkGroupId;
  label: string;
  description: string;
}

export interface LearningLinkItem {
  id: string;
  name: string;
  url: string;
  domain: string;
  group: LearningLinkGroupId;
  /** 紧跟在网站名称后的核心作用说明 */
  purpose: string;
  /** 面向人群或阅读建议 */
  fitFor: string;
  /** 可选时效或使用提醒（例如课程版本提示） */
  note?: string;
  screenshot: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  tags: string[];
  verifiedOn: string;
}

export const learningLinkGroups: LearningLinkGroup[] = [
  {
    id: 'ai-learning',
    label: 'AI 原理与实践',
    description: '从提示词写法、高校科研指南到开源大模型课程的免费中文站点。',
  },
  {
    id: 'personal-blogs',
    label: '个人作者技术博客',
    description: '一线工程师、高校教师与设计工程师持续更新的个人技术博客与公开课笔记。',
  },
  {
    id: 'dev-foundations',
    label: '开发与数理基础',
    description: '配套计算机课程路线、全栈开发、Git、前端文档与大学数学的免费中文学习站。',
  },
];

export const learningLinks: LearningLinkItem[] = [
  {
    id: 'namiai',
    name: '纳米AI',
    url: 'https://namiai.tech/',
    domain: 'namiai.tech',
    group: 'personal-blogs',
    purpose: '从交互式图解大模型推理与训练，到从零手写大模型、手写 Agent 源码拆解与论文研读的个人学习路线站。',
    fitFor: '想从可视化直觉一路进阶到手写大模型与 Agent 的同学',
    screenshot: {
      src: '/images/learning-links/namiai.webp',
      alt: '纳米AI 首页截图',
      width: 1280,
      height: 800,
    },
    tags: ['交互图解', 'Transformer', '从零手写', 'Agent', '个人博客'],
    verifiedOn: '2026-12-19',
  },
  {
    id: 'tw93-fun',
    name: 'Tw93 的博客',
    url: 'https://tw93.fun/',
    domain: 'tw93.fun',
    group: 'personal-blogs',
    purpose: '记录做产品、写代码、AI 与开源工具实践经验的个人博客，并长期维护面向开发者的科技潮流周刊与笔记。',
    fitFor: '想看一线开源作者的产品思维、工程实践与工具分享的同学',
    screenshot: {
      src: '/images/learning-links/tw93-fun.webp',
      alt: 'Tw93 的博客首页截图',
      width: 1280,
      height: 800,
    },
    tags: ['个人博客', '开源工具', '产品思维', '周刊', '前端'],
    verifiedOn: '2026-12-19',
  },
  {
    id: 'jyy-wiki',
    name: "Yanyan's Wiki（蒋炎岩）",
    url: 'https://jyywiki.cn/',
    domain: 'jyywiki.cn',
    group: 'personal-blogs',
    purpose: '南京大学蒋炎岩老师的个人课程与随笔 Wiki，公开《生成式软件工程》《操作系统》等高质量课程讲义与 AI 时代工程思考。',
    fitFor: '想深入理解系统底层、软件工程以及 AI 时代学习方法的同学',
    screenshot: {
      src: '/images/learning-links/jyy-wiki.webp',
      alt: "Yanyan's Wiki 首页截图",
      width: 1280,
      height: 800,
    },
    tags: ['个人博客', '生成式软件工程', '操作系统', '公开课', '高校教师'],
    verifiedOn: '2026-12-19',
  },
  {
    id: 'wxad-abc',
    name: '设计垂点（Aragakey）',
    url: 'https://wxad.design/abc/',
    domain: 'wxad.design/abc',
    group: 'personal-blogs',
    purpose: 'Design Engineer Aragakey 的个人技术与设计博客，探讨面向 Agent 与设计师的交互设计、前端工程与产品制作思考。',
    fitFor: '关心交互体验、设计工程以及 AI 时代产品设计演进的同学',
    screenshot: {
      src: '/images/learning-links/wxad-abc.webp',
      alt: '设计垂点博客首页截图',
      width: 1280,
      height: 800,
    },
    tags: ['个人博客', '设计工程', 'Agent', '交互设计', '前端'],
    verifiedOn: '2026-12-19',
  },
  {
    id: 'prompting-guide-zh',
    name: '提示工程指南（中文版）',
    url: 'https://www.promptingguide.ai/zh',
    domain: 'promptingguide.ai/zh',
    group: 'ai-learning',
    purpose: '系统梳理提示词基础写法、少样本示例、思维链推理、安全防注入与应用场景的开源中文手册。',
    fitFor: '想系统提升提问与指令设计能力的同学',
    screenshot: {
      src: '/images/learning-links/prompting-guide-zh.webp',
      alt: '提示工程指南中文版首页截图',
      width: 1280,
      height: 800,
    },
    tags: ['提示词', 'Prompt', '思维链', '手册'],
    verifiedOn: '2026-12-19',
  },
  {
    id: 'uestc-ai-wiki',
    name: 'AI 科研入门指南 · UESTC AI',
    url: 'https://wiki.uestcai.top/zh/',
    domain: 'wiki.uestcai.top/zh',
    group: 'ai-learning',
    purpose: '电子科技大学同学维护的 AI 科研与实践 Wiki，覆盖科研入门、实验环境配置、论文阅读与常用工具流程。',
    fitFor: '准备做课程科研、进实验室或参考高校同学实践路线的同学',
    screenshot: {
      src: '/images/learning-links/uestc-ai-wiki.webp',
      alt: 'AI 科研入门指南 UESTC AI 首页截图',
      width: 1280,
      height: 800,
    },
    tags: ['高校社区', '科研入门', '论文阅读', 'UESTC'],
    verifiedOn: '2026-12-19',
  },
  {
    id: 'huggingface-llm-zh',
    name: 'Hugging Face LLM 课程（中文）',
    url: 'https://huggingface.co/learn/llm-course/zh-CN/chapter1/1',
    domain: 'huggingface.co/learn',
    group: 'ai-learning',
    purpose: 'Hugging Face 官方开源大模型中文课程，带你了解开源模型生态、分词器、模型微调与部署基础。',
    fitFor: '想进阶了解开源大模型与 Transformers 生态的同学',
    screenshot: {
      src: '/images/learning-links/huggingface-llm-zh.webp',
      alt: 'Hugging Face LLM 中文课程首页截图',
      width: 1280,
      height: 800,
    },
    tags: ['开源模型', 'Hugging Face', '微调', '课程'],
    verifiedOn: '2026-12-19',
  },
  {
    id: 'nju-research-starter-kit',
    name: 'Research-Starter-Kit（NJUAgent）',
    url: 'https://github.com/NJUAgent/Research-Starter-Kit',
    domain: 'github.com/NJUAgent/Research-Starter-Kit',
    group: 'ai-learning',
    purpose: '南京大学 NJUAgent 整理的中文科研入门开源手册，系统介绍从零做科研、读文献、做实验到写论文的基本流程。',
    fitFor: '准备做课程科研、参加学术竞赛或刚接触论文写作的同学',
    note: '提示：跳转链接为 GitHub 开源仓库，仓库主页内附飞书在线版手册入口（即预览图所示页面）。',
    screenshot: {
      src: '/images/learning-links/nju-research-starter-kit.webp',
      alt: 'NJUAgent Research-Starter-Kit 飞书科研入门手册页面截图',
      width: 1280,
      height: 800,
    },
    tags: ['科研入门', '论文写作', '开源手册', '高校社区'],
    verifiedOn: '2026-12-19',
  },
  {
    id: 'csdiy-wiki',
    name: 'CS 自学指南',
    url: 'https://csdiy.wiki/',
    domain: 'csdiy.wiki',
    group: 'dev-foundations',
    purpose: '由高校同学发起的计算机与 AI 开源课程自学路线导航，汇集名校公开课导读、教材与实验作业整理。',
    fitFor: '想按大学课程体系系统补齐编程与 AI 底层基础的同学',
    screenshot: {
      src: '/images/learning-links/csdiy-wiki.webp',
      alt: 'CS 自学指南首页截图',
      width: 1280,
      height: 800,
    },
    tags: ['计算机基础', '公开课', '自学路线', '高校'],
    verifiedOn: '2026-12-19',
  },
  {
    id: 'pro-git-zh',
    name: 'Pro Git 中文版',
    url: 'https://git-scm.com/book/zh/v2',
    domain: 'git-scm.com/book/zh/v2',
    group: 'dev-foundations',
    purpose: 'Git 官方出品的完整免费中文电子书，从仓库基础、分支合并到开源协作工作流都有清晰图解说明。',
    fitFor: '用 AI 写代码、参与项目协作或想扎实掌握版本控制的同学',
    screenshot: {
      src: '/images/learning-links/pro-git-zh.webp',
      alt: 'Pro Git 中文版电子书首页截图',
      width: 1280,
      height: 800,
    },
    tags: ['Git', '版本控制', '开源协作', '电子书'],
    verifiedOn: '2026-12-19',
  },
  {
    id: 'mdn-zh',
    name: 'MDN Web Docs（中文）',
    url: 'https://developer.mozilla.org/zh-CN/',
    domain: 'developer.mozilla.org/zh-CN',
    group: 'dev-foundations',
    purpose: '权威的 HTML、CSS 与 JavaScript 中文文档与交互教程，做网页或查前端语法报错时最可靠的参考。',
    fitFor: '做单页交互 HTML 图解、个人主页或前端项目的同学',
    screenshot: {
      src: '/images/learning-links/mdn-zh.webp',
      alt: 'MDN Web Docs 中文首页截图',
      width: 1280,
      height: 800,
    },
    tags: ['前端', 'HTML', 'CSS', 'JavaScript', '文档'],
    verifiedOn: '2026-12-19',
  },
  {
    id: 'fullstackopen-zh',
    name: '全栈公开课（Full Stack Open 中文版）',
    url: 'https://fullstackopen.com/zh/',
    domain: 'fullstackopen.com/zh',
    group: 'dev-foundations',
    purpose: '赫尔辛基大学免费开放的现代 Web 全栈课程，覆盖 React、Node.js、MongoDB、GraphQL 与 TypeScript 实战。',
    fitFor: '想系统学习现代前后端 Web 开发的同学',
    note: '提示：中文版基于 2022 年课程内容，官网可能已更新或推出新课程，学习时建议对照英文最新版。',
    screenshot: {
      src: '/images/learning-links/fullstackopen-zh.webp',
      alt: '全栈公开课 Full Stack Open 中文版首页截图',
      width: 1280,
      height: 800,
    },
    tags: ['全栈开发', 'React', 'Node.js', 'TypeScript', '公开课'],
    verifiedOn: '2026-12-19',
  },
  {
    id: 'maki-math',
    name: 'Maki Math',
    url: 'https://maki-math.com/',
    domain: 'maki-math.com',
    group: 'dev-foundations',
    purpose: '开源中文大学数学学习与讲义工作台，提供交互式知识地图（高数、线代、概率论）、题库、资源中心及 LaTeX / Typst 公式编辑。',
    fitFor: '正在学高数、线代、概率论或备考数学的同学',
    note: '提示：首次打开默认进入空书架，可从左侧导航栏切换至「知识库」「资源中心」或「题库」。',
    screenshot: {
      src: '/images/learning-links/maki-math.webp',
      alt: 'Maki Math 数学知识库与交互地图截图',
      width: 1280,
      height: 800,
    },
    tags: ['数学', '线性代数', '概率论', '知识图谱', 'LaTeX'],
    verifiedOn: '2026-12-19',
  },
];

export const learningLinkGroupMap = new Map(learningLinkGroups.map((group) => [group.id, group]));
