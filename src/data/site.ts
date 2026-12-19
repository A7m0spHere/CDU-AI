/**
 * 站点级配置：品牌、导航、阶段与透明说明。
 * 修改这里会影响全站页头、页脚和元信息。
 */

export const site = {
  name: 'CDU AI',
  englishName: 'AI 学习与交流社区',
  tagline: '从好奇开始，把 AI 用进真实生活',
  description:
    '面向成都大学全校学生的 AI 学习与交流社区。不要求先会编程，从真实问题、顺手工具和一个小作品开始。',
  organizer: '成都大学计算机协会 AI 方向',
  stage: 'M1 · 内容共建',
  stageNote: 'M1 从校园实践指南、任务搜索和文章投稿做起。',
} as const;

export const repository = {
  url: 'https://github.com/A7m0spHere/CDU-AI',
  branch: 'main',
} as const;

export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export const navItems: NavItem[] = [
  { label: '学习指南/文章', href: '/guide/', description: '先判断再动手的入门路线，以及随时更新的实践文章' },
  { label: '术语表', href: '/glossary/', description: 'AI 术语速查' },
  { label: '工具资源', href: '/tools/', description: '按真实场景整理的工具索引' },
  { label: '作品广场', href: '/works/', description: '按赛事浏览作品与创作手记' },
  { label: '活动', href: '/events/', description: '进行中的比赛与往届赛事归档' },
];

export const footerGroups = [
  {
    title: '探索',
    links: [
      { label: '学习指南/文章', href: '/guide/' },
      { label: '学习站', href: '/guide/links/' },
      { label: '术语表', href: '/glossary/' },
      { label: '工具资源', href: '/tools/' },
      { label: '作品广场', href: '/works/' },
    ],
  },
  {
    title: '参与',
    links: [
      { label: '社区（暂不开放）', href: '/community/' },
      { label: '活动', href: '/events/' },
      { label: '共建方式', href: '/about/#contribute' },
      { label: '纠错与贡献', href: `${repository.url}/blob/main/CONTRIBUTING.md` },
      { label: '贡献者', href: `${repository.url}/blob/main/CONTRIBUTORS.md` },
    ],
  },
  {
    title: '说明',
    links: [
      { label: '关于本站', href: '/about/' },
      { label: '内容规范', href: '/about/#standards' },
      { label: '透明说明', href: '/about/#transparency' },
    ],
  },
];

export const transparencyItems = [
  {
    title: '不是官方平台',
    text: '本站由成都大学计算机协会 AI 方向发起和共建，不是成都大学官方平台，页面表述不代表学校立场。',
  },
  {
    title: 'AI 核验与人工复审',
    text: 'M0 结项采用 AI 核验，检查术语定义、示例和标注，并抽查原始资料。AI 可能出错。术语详情保留写作方式和审核状态，只有负责人确认后才标为已审核。',
  },
  {
    title: '不虚构作品与活动',
    text: '比赛模板和参赛作品分别展示。第八届 AI 创作挑战赛已结束，参赛作品经审核和作者授权后才展示外链。',
  },
  {
    title: '工具收录不等于推荐',
    text: '工具目录用于学习索引，不是广告或商业推荐。能力、价格与可用性会变化，请以官方页面为准。',
  },
  {
    title: '最小化信息收集',
    text: '本站不设账号、评论、广告或第三方追踪脚本。第八届挑战赛曾通过腾讯文档报名，报名信息仅用于资格核验、赛事联络与组队对接，与公开展示资料分开管理。',
  },
];
