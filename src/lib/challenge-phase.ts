import { challengeConfig } from '../data/challenge';

const { dates, registration, submission } = challengeConfig;
const registrationSummary = `${dates.registration}报名`;
const demoDaySummary = `Demo Day、答辩和颁奖：${dates.demoDay}`;
export const challengeArchivePath = `/events/archive/${challengeConfig.archiveSlug}/`;

const phases = [
  {
    endsAt: Date.parse(registration.opensAt),
    registrationStatus: '未开始',
    target: '#schedule',
    label: '查看赛程',
    summary: registrationSummary,
  },
  {
    endsAt: Date.parse(registration.closesAt),
    registrationStatus: '报名中',
    target: '#register',
    label: '前往报名入口',
    summary: registrationSummary,
  },
  {
    endsAt: Date.parse(submission.closesAt),
    registrationStatus: '已截止',
    target: '#submit',
    label: '查看作品提交说明',
    summary: `作品提交截止：${dates.submission}（北京时间） · ${demoDaySummary}`,
  },
  {
    endsAt: Date.parse(challengeConfig.endsAt),
    registrationStatus: '已截止',
    target: '#schedule',
    label: '查看赛程与评审安排',
    summary: `${dates.onlineReview}线上材料初评 · ${demoDaySummary}`,
  },
];

const archive = {
  endsAt: Infinity,
  registrationStatus: '已截止',
  target: challengeArchivePath,
  label: '查看赛事归档',
  summary: '赛事已结束，可查阅组队、作品提交和评审规则。',
};

export function getChallengePhase(now: number) {
  const phase = phases.find(({ endsAt }) => now < endsAt) ?? archive;
  return {
    ...phase,
    registrationOpen: phase.registrationStatus === '报名中',
    submissionClosed: now >= Date.parse(submission.closesAt),
    archived: phase === archive,
  };
}
