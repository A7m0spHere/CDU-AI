import { challengeConfig as challenge2026 } from './challenge-2026';
import { makingNotes } from './challenge-notes-2026';

/** 两个总览共用届次与入口。只有已整理作品的赛事才登记 collection。 */
export interface Competition {
  series: string;
  name: string;
  cover: string;
  period: string;
  opensAt: string;
  endsAt: string;
  detail: string;
  archive: string;
  collection?: { href: string; count: number };
}

export const competition2026 = {
  series: challenge2026.titleLines[0],
  name: 'AI 创作挑战赛',
  cover: '/images/events/mascot-drawing-world.webp',
  period: challenge2026.dates.overall,
  opensAt: challenge2026.registration.opensAt,
  endsAt: challenge2026.endsAt,
  detail: `/events/${challenge2026.archiveSlug}/`,
  archive: `/events/archive/${challenge2026.archiveSlug}/`,
  collection: { href: `/works/${challenge2026.archiveSlug}/`, count: makingNotes.length },
} satisfies Competition;

export const competitions: Competition[] = [competition2026];
