const DAY_LABELS = ["일", "월", "화", "수", "목", "금", "토"] as const;

export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseDateKey(dateKey: string): Date {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function getDayLabel(dateKey: string): string {
  const date = parseDateKey(dateKey);
  return DAY_LABELS[date.getDay()];
}

export function getTodayKey(): string {
  return formatDateKey(new Date());
}

export function getLastNDays(n: number, endDate = new Date()): string[] {
  const dates: string[] = [];

  for (let offset = n - 1; offset >= 0; offset -= 1) {
    const date = new Date(endDate);
    date.setDate(endDate.getDate() - offset);
    dates.push(formatDateKey(date));
  }

  return dates;
}

export function formatDisplayDate(dateKey: string): string {
  const date = parseDateKey(dateKey);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = getDayLabel(dateKey);
  return `${month}월 ${day}일 (${weekday})`;
}

export function isWeekend(dateKey: string): boolean {
  const day = parseDateKey(dateKey).getDay();
  return day === 0 || day === 6;
}
