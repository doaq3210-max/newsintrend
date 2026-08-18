function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function formatRelativeTime(iso: string | null, now: number = Date.now()): string {
  if (!iso) return "날짜 정보 없음";

  const date = new Date(iso);
  const diffMs = now - date.getTime();
  if (Number.isNaN(diffMs)) return "날짜 정보 없음";

  const diffMin = Math.floor(diffMs / (60 * 1000));
  if (diffMin < 1) return "방금 전";
  if (diffMin < 60) return `${diffMin}분 전`;

  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour}시간 전`;

  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 7) return `${diffDay}일 전`;

  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())}`;
}
