import type { APIRoute } from 'astro';
import { getHeadings as getGuideHomeHeadings } from '../content/guide/_HOME.md';
import guideHomeBody from '../content/guide/_HOME.md?raw';
import { getCollection, render } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import { tools, toolCategories, toolCapabilities } from '../data/tools';
import { getToolSectionLabels } from '../lib/tool-catalog.mjs';
import { glossaryCategoryName } from '../data/glossary';
import { scenarioQueries } from '../data/home-scenarios';
import { guideHome, guideLinksHome } from '../data/guide-nav';
import { learningLinks, learningLinkGroupMap } from '../data/learning-links';
import { challengeConfig, ruleSections } from '../data/challenge';
import { challengeWorks, safeWorkUrl, starterTemplates } from '../data/showcase';
import { makingNotes } from '../data/challenge-notes-2026';
import { archivedChallenges } from '../data/challenge-archive';
import { challengeArchivePath, getChallengePhase } from '../lib/challenge-phase';

interface SearchItem {
  type: '指南' | '文章' | '学习站' | '章节' | '工具' | '作品' | '术语' | '页面';
  title: string;
  description: string;
  href: string;
  keywords: string;
  aliases?: string[];
}

const { archived } = getChallengePhase(Date.now());

const normalizeMarkdown = (markdown: string): string =>
  markdown
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/\`\`\`[^\n]*\n?/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function splitSections(body: string): { title: string; text: string }[] {
  const result: { title: string; text: string }[] = [];
  let currentTitle = '';
  let currentLines: string[] = [];

  const flush = () => {
    if (!currentTitle) return;
    result.push({ title: currentTitle, text: normalizeMarkdown(currentLines.join('\n')) });
  };

  for (const line of body.split(/\r?\n/)) {
    const heading = line.match(/^##\s+(.+?)\s*$/);
    if (heading) {
      flush();
      currentTitle = heading[1].trim();
      currentLines = [];
    } else if (currentTitle) {
      currentLines.push(line);
    }
  }
  flush();
  return result;
}

export const GET: APIRoute = async () => {
  const guides = (await getCollection('guide')).sort((a, b) => a.data.order - b.data.order);
  const articles = (await getCollection('articles')).sort((a, b) =>
    b.data.updated.localeCompare(a.data.updated) || a.id.localeCompare(b.id),
  );
  const works = (await getCollection('works')).sort((a, b) => a.data.order - b.data.order);
  const glossary = await getCollection('glossary');
  const categoryName = (id: string) => toolCategories.find((category) => category.id === id)?.name ?? '';

  const items: SearchItem[] = [
    {
      type: '页面',
      title: '首页 · CDU AI',
      description: '面向所有专业的 AI 学习与交流社区，由成都大学计算机协会 AI 方向发起。',
      href: '/',
      keywords: '首页 导航 开始 社区 学习',
    },
    {
      type: '页面',
      ...guideHome,
      keywords: '欢迎 站点介绍 学习指南 入门 AI',
    },
    {
      type: '页面',
      title: '文章 · 随时更新与同学投稿',
      description: '随时更新的 AI 实用教程、使用感悟与同学投稿，支持按内容形态与关键词筛选。',
      href: '/guide/articles/',
      keywords: '文章 专栏 心得 感悟 教程 投稿 实践 随时更新',
    },
    {
      type: '页面',
      title: `${guideLinksHome.title} · 精选中文学习网站`,
      description: guideLinksHome.description,
      href: guideLinksHome.href,
      keywords: '学习站 学习友链 友链 学习网站 中文教程 公开课 交互图解',
    },
    {
      type: '页面',
      title: 'AI 工具资源',
      description: '按场景分类的 AI 工具索引。',
      href: '/tools/',
      keywords: '工具 资源 目录 AI 软件 选型',
    },
    {
      type: '页面',
      title: 'AI 术语表',
      description: '常见 AI 术语与校园场景示例。',
      href: '/glossary/',
      keywords: '术语 词表 名词 概念 速查',
    },
    {
      type: '页面',
      title: '作品广场',
      description: '按比赛浏览同学们的创作与制作手记。',
      href: '/works/',
      keywords: '活动广场 赛事作品集 作品展示',
    },
    {
      type: '页面',
      title: `作品集 · ${challengeConfig.shortTitle}`,
      description: '看参赛作品截图、打开公开演示、阅读匿名制作手记，也可体验新手模板。',
      href: '/works/2026-ai-challenge/',
      keywords: '作品 作品广场 活动广场 模板 新手模板 参赛作品 展示 Sites 番茄钟 MBTI 俄罗斯方块 坦克大战 像素画板',
    },
    ...makingNotes.map((note) => ({
      type: '页面' as const,
      title: `${note.title} · 制作手记`,
      aliases: 'aliases' in note ? [...note.aliases] : undefined,
      description: note.question,
      href: `/works/2026-ai-challenge/#making-${note.id}`,
      keywords: `第八届 参赛作品 制作过程 ${note.group} ${note.summary}`,
    })),
    ...starterTemplates.map((template) => ({
      type: '页面' as const,
      title: `${template.title} · 本次活动模板`,
      aliases: template.aliases ? [...template.aliases] : undefined,
      description: template.summary,
      href: `/works/template/${template.slug}/`,
      keywords: `本次活动模板 模板 ${template.title} ${template.tags.join(' ')} 在线体验`,
    })),
    ...challengeWorks
      .filter((work) => work.consent && safeWorkUrl(work.siteUrl))
      .map((work) => ({
        type: '页面' as const,
        title: `${work.title} · 参赛作品`,
        description: `${work.summary} 作者：${work.author}，组别：${work.group}。`,
        href: `/works/project/${work.slug}/`,
        keywords: `参赛作品 ${work.group} ${work.author} ${work.tags.join(' ')}`,
      })),
    {
      type: '页面',
      title: '社区',
      description: '社区功能暂不开放。',
      href: '/community/',
      keywords: '社区 论坛 讨论 暂不开放',
    },
    {
      type: '页面',
      title: '赛事总览',
      description: '查看进行中的比赛和已归档的赛事。',
      href: '/events/',
      keywords: '活动 比赛 进行中 已归档 赛事总览',
    },
    {
      type: '页面',
      title: `活动 · ${challengeConfig.title}`,
      description: archived ? '赛事已结束，可回顾赛程、作品要求与奖项设置。' : '新手组与进阶组分别评奖。查看赛程、报名状态、作品要求与奖项设置。',
      href: '/events/2026-ai-challenge/',
      keywords: '活动 第八届网络创新大赛 AI创作挑战赛 计协 新手组 进阶组 反抄袭 线上评审 Demo Day 新人奖 创意奖 报名 腾讯文档',
    },
    {
      type: '页面',
      title: `完整赛事细则 · ${challengeConfig.shortTitle}`,
      description: '组队规则、提交材料、反抄袭、两组评分表与奖项设置。',
      href: archived ? challengeArchivePath : '/events/rules/',
      keywords: '赛事细则 规则 新手组 进阶组 反作弊 反抄袭 评分表 线上评审 Demo Day 新人奖 创意奖 综测',
    },
    ...archivedChallenges.flatMap((entry) => entry.results ? [{
      type: '页面' as const,
      title: `获奖作品名单 · ${entry.title}`,
      description: '赛事结项，按组别和奖项查看获奖作品。',
      href: `/events/archive/${entry.slug}/#results`,
      keywords: ['获奖名单', '比赛结果', ...entry.results.flatMap(({ group, prizes }) =>
        [group, ...prizes.flatMap(({ title, works }) => [title, ...works])])].join(' '),
    }] : []),
    {
      type: '页面',
      title: '活动归档',
      description: '往届 AI 创作挑战赛的赛事要求、评分表与奖项规则归档。',
      href: '/events/archive/',
      keywords: '活动 归档 往届 历史 规则 赛事要求 评分表 奖项 2026',
    },
    {
      type: '章节',
      title: '比赛作品要求与反作弊审核',
      description: '作品须有可验证的核心功能，并说明项目起点与赛期增量。禁止搬运他人作品。',
      href: '/events/rules/#audit-and-anticheat',
      keywords: '作品要求 头图 合规 合法性 创意亮点 反作弊 反抄袭 模板 源码 旧项目 提交记录',
    },
    {
      type: '章节',
      title: '赛事报名状态',
      description: archived ? `本届报名已截止。原报名时间为 ${challengeConfig.dates.registration}。` : `查看线上报名状态。报名时间为 ${challengeConfig.dates.registration}。`,
      href: '/events/2026-ai-challenge/#register',
      keywords: '报名 腾讯文档 审核 QQ 群 选手群 二维码',
    },
    {
      type: '章节',
      title: '作品提交',
      description: '查看作品提交截止时间与材料清单。',
      href: '/events/2026-ai-challenge/#submit',
      keywords: '作品提交 投稿',
    },
    {
      type: '章节',
      title: '赛程时间线与 Demo Day',
      description: `${challengeConfig.dates.briefing}开赛，${challengeConfig.dates.submission}作品提交截止，${challengeConfig.dates.onlineReview}线上材料初评，${challengeConfig.dates.demoDay}举行 Demo Day、答辩和颁奖。`,
      href: '/events/2026-ai-challenge/#schedule',
      keywords: '赛程 11月24日 12月4日 12月5日 12月6日 开赛会 线上评审 Demo Day 答辩 颁奖',
    },
    ...ruleSections.map((section) => ({
      type: '章节' as const,
      title: section.title,
      description: `完整赛事细则：${section.lead ?? section.bullets[0] ?? ''}`.slice(0, 180),
      href: `/events/rules/#${section.id}`,
      keywords: [challengeConfig.title, section.title, section.lead ?? '', ...section.bullets].join(' '),
    })),
    {
      type: '页面',
      title: '投稿与纠错',
      description: '通过 GitHub 提交文章、纠正文档或推荐工具。',
      href: '/about/#contribute',
      aliases: ['纠错', '投稿', '文档纠错', '建议修改', '反馈问题', '文章投稿', '推荐工具'],
      keywords: '纠正错误 更正 勘误 反馈 意见建议 工具建议 文档编辑 参与共建',
    },
    {
      type: '页面',
      title: '关于与共建',
      description: '项目定位、内容标准、共建方式与透明说明。',
      href: '/about/',
      keywords: '关于 共建 参与 项目 规范 透明 路线图',
    },
    ...guides.map((guide) => ({
      type: '指南' as const,
      title: guide.data.title,
      description: guide.data.summary,
      aliases: scenarioQueries('guide', guide.id.replace(/\.md$/, '')),
      href: `/guide/${guide.id.replace(/\.md$/, '')}/`,
      keywords: [guide.data.stage, guide.data.level, ...guide.data.tags, ...guide.data.tools].join(' '),
    })),
    ...articles.map((article) => ({
      type: '文章' as const,
      title: article.data.title,
      description: article.data.summary,
      aliases: scenarioQueries('article', article.id.replace(/\.md$/, '')),
      href: `/guide/articles/${article.id.replace(/\.md$/, '')}/`,
      keywords: [
        article.data.author ?? '',
        article.data.community ? '投稿 同学投稿' : '',
        ...article.data.tags,
        ...article.data.tools,
      ].join(' ').trim(),
    })),
    ...works.map((work) => ({
      type: '作品' as const,
      title: work.data.title,
      description: work.data.summary,
      href: `/works/${work.id.replace(/\.md$/, '')}/`,
      keywords: [work.data.category, work.data.format, ...work.data.tags, ...work.data.tools].join(' '),
    })),
    ...tools.map((tool) => ({
      type: '工具' as const,
      title: tool.name,
      description: `${tool.summary} ${tool.bestFor}`,
      href: `/tools/?q=${encodeURIComponent(tool.name)}&tool=${encodeURIComponent(tool.id)}`,
      aliases: [...(tool.aliases ?? []), ...scenarioQueries('tool', tool.id)],
      // 别名、技术类型与能力标签都进关键词：搜「扩散模型」「开源」「千问」都能命中。
      keywords: [
        ...(tool.aliases ?? []),
        categoryName(tool.category),
        ...(tool.alsoIn ?? []).map(categoryName),
        ...getToolSectionLabels(tool),
        tool.tech,
        tool.kind,
        ...toolCapabilities.filter((cap) => tool.capabilities.includes(cap.id)).map((cap) => cap.label),
        ...tool.tags,
        ...(tool.difficulty ? [tool.difficulty] : []),
        ...(tool.pricing ? [tool.pricing] : []),
      ].join(' '),
    })),
    ...glossary.map((term) => ({
      type: '术语' as const,
      title: term.data.term,
      aliases: [term.data.en, ...term.data.aliases].filter(Boolean),
      description: `${term.data.definition} ${term.data.example}`,
      href: `/glossary/${term.id}/`,
      keywords: [term.data.en, ...term.data.aliases, glossaryCategoryName(term.data.category)].join(' '),
    })),
  ];

  // 首页与集合文章使用同一份章节规则；锚点来自 Astro 实际渲染结果。
  function appendBodySections(body: string, title: string, href: string, headings: { depth: number; slug: string }[]) {
    const h2 = headings.filter((heading) => heading.depth === 2);
    for (const [index, section] of splitSections(body).entries()) {
      const anchor = h2[index]?.slug;
      if (!anchor || section.text.length < 20) continue;
      items.push({
        type: '章节',
        title: section.title,
        description: title + '：' + section.text.slice(0, 180),
        href: href + '#' + anchor,
        keywords: [title, section.title, section.text].join(' '),
      });
    }
  }

  async function appendSections<C extends 'guide' | 'articles' | 'works'>(entries: CollectionEntry<C>[], basePath: string) {
    for (const entry of entries) {
      const { headings } = await render(entry);
      appendBodySections(entry.body ?? '', entry.data.title, basePath + '/' + entry.id.replace(/\.md$/, '') + '/', headings);
    }
  }

  appendBodySections(guideHomeBody, guideHome.title, guideHome.href, getGuideHomeHeadings());
  await appendSections(guides, '/guide');
  await appendSections(articles, '/guide/articles');
  await appendSections(works, '/works');

  // 外部学习站放在站内正文与章节之后：按站名搜仍因标题分高居前，按概念词搜时优先命中站内原创内容。
  items.push(
    ...learningLinks.map((item) => ({
      type: '学习站' as const,
      title: item.name,
      description: `${item.purpose} 适合：${item.fitFor}。`,
      href: `${guideLinksHome.href}?group=${encodeURIComponent(item.group)}`,
      keywords: [item.name, item.domain, learningLinkGroupMap.get(item.group)?.label ?? '', ...item.tags].join(' '),
    })),
  );

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

