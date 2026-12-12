/** 赛后获奖作品与赛前奖项名额分开维护。同奖级内不排名。 */
export const awards2026 = [
  {
    group: '新手组',
    prizes: [
      { title: '一等奖', works: ['chovy学习通'] },
      { title: '二等奖', works: ['数字人生', 'AI 辩论攻防检索助手'] },
      { title: '三等奖', works: ['工程计算器', '成都大学课表转换 ICS 日历', '问奇门'] },
      { title: '最佳新人奖', works: ['方块对战场'] },
    ],
  },
  {
    group: '进阶组',
    prizes: [
      { title: '一等奖', works: ['ChatUI'] },
      { title: '二等奖', works: ['知更 AI · 校园机会雷达', '毕业那天你会去哪'] },
      { title: '三等奖', works: ['校园互动地图', 'FeynMap 费曼图谱', 'MAO'] },
      { title: '最佳创意奖', works: ['Project ESG'] },
    ],
  },
] as const;
