export function competitionStatus(opensAt: number, endsAt: number, now: number) {
  if (now >= endsAt) return '已归档';
  return now >= opensAt ? '进行中' : '即将开始';
}
