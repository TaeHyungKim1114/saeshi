import type { DailyRecord } from "./types";

const STORAGE_KEY = "saeshi-reusable-container-records";

export function loadRecords(): DailyRecord[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as DailyRecord[];
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .filter(
        (record) =>
          typeof record.date === "string" &&
          typeof record.count === "number" &&
          record.count >= 0,
      )
      .sort((a, b) => a.date.localeCompare(b.date));
  } catch {
    return [];
  }
}

export function saveRecords(records: DailyRecord[]): void {
  if (typeof window === "undefined") {
    return;
  }

  const normalized = [...records].sort((a, b) => a.date.localeCompare(b.date));
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
}

export function upsertRecord(
  records: DailyRecord[],
  date: string,
  count: number,
): DailyRecord[] {
  const next = records.filter((record) => record.date !== date);

  if (count > 0) {
    next.push({ date, count });
  }

  return next.sort((a, b) => a.date.localeCompare(b.date));
}

export function clearRecords(): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(STORAGE_KEY);
}
