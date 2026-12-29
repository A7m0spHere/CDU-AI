import campusMap from '../assets/works/2026/campus-map.png';
import lotus from '../assets/works/2026/lotus.png';
import calendar from '../assets/works/2026/calendar.png';
import graduation from '../assets/works/2026/graduation.png';
import debate from '../assets/works/2026/debate.png';

/** 第八届赛事授权展示的匿名手记。外链和截图核对于 2026-12-12。 */
export const makingNotes = [
  {
    id: 'campus-map',
    title: '校园互动地图',
    group: '进阶组',
    question: '像素地图画好了，为什么还是走不到图书馆？',
    summary: '操控小熊猫在校园里散步，走近图书馆、荷花池等地标，打开相册对照实景。',
    cover: campusMap,
    alt: '校园互动地图中的熊猫角色、图书馆和荷花池互动点',
    link: { label: '漫游校园', href: 'https://chillhaze0315.github.io/cdu-game/' },
    scene: {
      cover: lotus,
      alt: '荷塘石桥的三维场景，可切换清晨、黄昏和深夜',
      href: 'https://chillhaze0315.github.io/cdu-game/lotus.html',
    },
    change: '早期手绘地图的位置不够准，后来按校园公开点位的经纬度重新排布。再把路面划成小格，为手机加上摇杆，让角色只能沿路走。',
    check: '从起点沿可走的格子向外查，确认每个互动点都能到达。终期版在 7 个点位接入了 21 张实拍照片。',
    limit: '荷塘的三维场景依赖 WebGL。设备不支持时，可先看二维地图的交互设计。',
  },
  {
    id: 'schedule-calendar',
    title: '成都大学课表转换 ICS 日历',
    aliases: ['课程表', '课程表导入', '导入课表', '课表转日历', '课程表转日历'],
    group: '新手组',
    question: '一门隔周上的课，怎样放进手机日历？',
    summary: '把教务系统导出的 Excel 课表变成手机日历。先按周核对课程，再导出 ICS 文件。',
    cover: calendar,
    alt: '课表日历的周视图，用虚构的示例课表展示每周课程和节次',
    link: { label: '查看说明', href: 'https://qtairan.github.io/kebiao-ics/guide.html' },
    change: '先做表格到日历文件的转换，再加入按周预览。某门课的周次、节次或地点识别错了，可以先在预览里改，再导出。',
    check: '拿单双周、周末课和同一时段的两门课分别检查。终期报告还把一份课表展开成 225 个日历事件，逐条与预期结果比对。',
    limit: '文件里的提醒字段已检查，手机导入后能否准时提醒仍需实机验证。',
  },
  {
    id: 'graduation',
    title: '毕业那天你会去哪',
    group: '进阶组',
    question: '刷新页面和重开一个月，应该读同一份存档吗？',
    summary: '用一次次选择度过大学四年。每个月的时间有限，上课、参加社团和休息，你会怎么安排？',
    cover: graduation,
    alt: '《毕业那天你会去哪》的开场页，可选择开始四年或使用默认档案',
    link: { label: '开始游戏', href: 'https://onlysleepnosleepy.github.io/graduation-day/' },
    change: '早期版本只保存月初状态。玩家做完选择再刷新，进度就退回月初。后来分开保存月初快照和当前进度，刷新继续玩，主动重开才回到月初。',
    check: '把读档前后的账本、社团和毕业设计进度等逐项对照。另一次改动把每月可分配的时间从 6 格调到 10 格，让玩家能多做几次选择。',
    limit: '校名、事件和结局属于游戏设定，不能据此推断真实的毕业概率。',
  },
  {
    id: 'debate',
    title: 'AI 辩论攻防检索助手',
    group: '新手组',
    question: '网页断网后，怎样让一场辩论演示继续？',
    summary: '沿着一个辩题读懂定义、判准和攻防思路。公开版提供预置样例，不提供实时检索。',
    cover: debate,
    alt: '辩论助手的反方备赛示例，包含辩题、核心定义和本场判准',
    link: { label: '查看样例', href: 'https://acnxnsz4it8m.doubao.link/app/app_17kat65v68y' },
    change: '先把一场辩论写成结构化样例，再让各块内容分别显示。生成服务不可用或返回内容不完整时，页面回到事先准备的样例。',
    check: '拿同一条论点对照定义、材料和反驳。看到标为待核实的依据，先找原始出处，再决定是否写入发言稿。',
    limit: '公开演示使用预置材料，不能据此认定页面完成了实时联网检索。',
  },
] as const;
