export type ScenarioArt =
  | 'research' | 'reading' | 'science' | 'learning' | 'language'
  | 'slides' | 'design' | 'image' | 'video' | 'copy'
  | 'code' | 'data' | 'browser' | 'software' | 'automation';

interface Scenario {
  title: string;
  description: string;
  art: ScenarioArt;
}

interface ScenarioStack {
  id: string;
  label: string;
  angle: string;
  cards: Scenario[];
}

// 首页只展示应用的可能性；概念示意不代表站内提供了相应工具或服务。
export const homeScenarioStacks: ScenarioStack[] = [
  {
    id: 'discover',
    label: '探索与理解',
    angle: '-3deg',
    cards: [
      { title: '查资料', description: '从一个问题出发，找到值得追下去的线索。', art: 'research' },
      { title: '读论文', description: '拆开陌生概念，带着问题重新读懂原文。', art: 'reading' },
      { title: '辅助科研', description: '梳理研究问题，比较方法，构思实验方案。', art: 'science' },
      { title: '学知识', description: '把陌生概念拆开，用例子一点点理解。', art: 'learning' },
      { title: '练外语', description: '从一段对话开始，试着换一种语言表达。', art: 'language' },
    ],
  },
  {
    id: 'express',
    label: '表达与创作',
    angle: '2deg',
    cards: [
      { title: '做 PPT', description: '把零散的想法，整理成一场清楚的表达。', art: 'slides' },
      { title: '做设计', description: '试试不同的配色和构图，让灵感有个样子。', art: 'design' },
      { title: '做图片', description: '生成插画、修改图片，把想象变成画面。', art: 'image' },
      { title: '做视频', description: '串起脚本、分镜与字幕，让一个故事动起来。', art: 'video' },
      { title: '写文案', description: '从社团推文到活动介绍，为表达找个好开头。', art: 'copy' },
    ],
  },
  {
    id: 'build',
    label: '动手与实现',
    angle: '-2deg',
    cards: [
      { title: '写代码', description: '从几行代码开始，让一个小想法跑起来。', art: 'code' },
      { title: '理数据', description: '整理一张表，试着看见数字背后的规律。', art: 'data' },
      { title: '操作浏览器', description: '让 AI 协助查找网页、填写表格、整理信息。', art: 'browser' },
      { title: '操作专业软件', description: '以 MATLAB 为例，协助完成计算、绘图与仿真。', art: 'software' },
      { title: '做自动化', description: '把网页、文件与软件之间的重复步骤串起来。', art: 'automation' },
    ],
  },
];

// 首页入口、文章和工具筛选、全站搜索共用任务词。文章列表也允许部分匹配。
interface ScenarioDestination {
  aliases: string[];
  tools: string[];
  guide?: { slug: string; label: string };
  article?: { slug: string; label: string };
}

const destinations: Record<ScenarioArt, ScenarioDestination> = {
  research: {
    aliases: ['资料检索', '找资料', '搜资料'], tools: ['metaso', 'perplexity'],
    article: { slug: 'research-and-sources', label: '学资料检索' },
  },
  reading: { aliases: ['阅读论文', '论文阅读', '看论文'], tools: ['notebooklm', 'immersive-translate', 'zotero', 'mineru'] },
  science: { aliases: ['查文献', '找文献', '搜文献', '找论文', '查论文', '论文检索', '文献检索'], tools: ['elicit', 'consensus', 'zotero'] },
  learning: {
    aliases: ['课程学习', '复习功课', '高数', '学高数', '高等数学'],
    tools: ['notebooklm', 'deeptutor', 'openmaic', 'doubao', 'kimi'],
    article: { slug: 'ai-math-study', label: '用 AI 学高数（互动）' },
  },
  language: { aliases: ['学外语', '学英语', '练英语'], tools: ['immersive-translate', 'chatgpt', 'doubao'] },
  slides: { aliases: ['PPT', '制作PPT', '幻灯片', '做幻灯片', '制作幻灯片', '演示文稿'], tools: ['gamma', 'canva', 'wps-ai'] },
  design: { aliases: ['做海报', '海报设计'], tools: ['canva', 'jimeng'] },
  image: { aliases: ['画图', 'AI绘画', '生成图片', '图片生成'], tools: ['midjourney', 'jimeng', 'comfyui'] },
  video: { aliases: ['剪视频', '视频生成', '生成视频'], tools: ['kling', 'runway', 'wan', 'hailuo'] },
  copy: { aliases: ['写推文', '文案写作', '改文案'], tools: ['wps-ai', 'doubao', 'kimi'] },
  code: {
    aliases: ['写程序', '编程', '做网页'], tools: ['codex', 'cursor', 'zcode', 'workbuddy', 'github-copilot'],
    guide: { slug: 'first-agent', label: '跟做网页' },
  },
  data: { aliases: ['整理数据', '数据分析', '整理表格', '做表格'], tools: ['wps-ai', 'google-colab'] },
  browser: { aliases: ['浏览器自动化', '网页自动化'], tools: ['browser-use'] },
  software: {
    aliases: ['操作软件', '专业软件'], tools: [],
    guide: { slug: 'task-description', label: '学写任务说明' },
  },
  automation: { aliases: ['工作流自动化', '自动化流程'], tools: ['n8n', 'coze', 'dify'] },
};

const scenarios = homeScenarioStacks.flatMap(stack => stack.cards.map(card => ({
  ...card, ...destinations[card.art],
})));

// 比首页「读论文」更具体的任务，只关联适合这一步的工具。
const toolTasks = [
  {
    aliases: ['翻译论文', '论文翻译', '文献翻译', '翻译文献', '翻译 PDF', 'PDF 翻译', '翻译英文论文'],
    tools: ['immersive-translate', 'pdfmathtranslate'],
  },
  {
    aliases: ['总结 PDF', 'PDF 总结', '概括 PDF', 'PDF 摘要', '整理课件', '课件整理', '总结课件', '课件总结', '总结论文', '论文总结'],
    tools: ['kimi', 'notebooklm'],
  },
  {
    aliases: ['PDF 转 Markdown', 'PDF 转 MD', 'PDF 解析', '文档转 Markdown'],
    tools: ['mineru', 'docling', 'simpletex'],
  },
  {
    aliases: ['扫描件', '扫描件识别', '扫描件转文字', '扫描 PDF', '图片转文字'],
    tools: ['umi-ocr', 'mineru', 'docling'],
  },
];

export function scenarioQueries(kind: 'tool' | 'guide' | 'article', id: string) {
  const queries = scenarios
    .filter(item =>
      kind === 'tool'
        ? item.tools.includes(id)
        : kind === 'article'
          ? item.article?.slug === id
          : item.guide?.slug === id,
    )
    .flatMap(item => [item.title, ...item.aliases]);
  if (kind === 'tool') {
    for (const task of toolTasks) {
      if (task.tools.includes(id)) queries.push(...task.aliases);
    }
  }
  return queries;
}

export function scenarioLinks(card: Scenario) {
  const { guide, article, tools } = destinations[card.art];
  return [
    ...(guide ? [{ href: '/guide/' + guide.slug + '/', label: guide.label }] : []),
    ...(article ? [{ href: '/guide/articles/' + article.slug + '/', label: article.label }] : []),
    ...(tools.length ? [{ href: '/tools/?q=' + encodeURIComponent(card.title), label: '查看工具' }] : []),
  ];
}
