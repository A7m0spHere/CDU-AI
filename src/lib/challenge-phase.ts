import { challengeConfig } from '../data/challenge';

const { dates, registration, submission } = challengeConfig;
const registrationSummary = `${dates.registration}报名`;
const demoDaySummary = `Demo Day、答辩和颁奖：${dates.demoDay}`;

const phases = [
  {
    endsAt: Date.parse(registration.opensAt),
    registrationStatus: '未开始',
    anchor: '#schedule',
    label: '查看赛程',
    summary: registrationSummary,
  },
  {
    endsAt: Date.parse(registration.closesAt),
    registrationStatus: '报名中',
    anchor: '#register',
    label: '前往报名入口',
    summary: registrationSummary,
  },
  {
    endsAt: Date.parse(submission.closesAt),
    registrationStatus: '已截止',
    anchor: '#submit',
    label: '查看作品提交说明',
    summary: `作品提交截止：${dates.submission}（北京时间） · ${demoDaySummary}`,
  },
];

const afterSubmission = {
  endsAt: Infinity,
  registrationStatus: '已截止',
  anchor: '#schedule',
  label: '查看赛程与评审安排',
  summary: `${dates.onlineReview}线上材料初评 · ${demoDaySummary}`,
};

export function getChallengePhase(now = Date.now()) {
  const phase = phases.find(({ endsAt }) => now < endsAt) ?? afterSubmission;
  return {
    ...phase,
    registrationOpen: phase.registrationStatus === '报名中',
    submissionClosed: phase === afterSubmission,
  };
}
