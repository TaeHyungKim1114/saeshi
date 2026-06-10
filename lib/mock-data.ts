import { getLastNDays } from "./date-utils";
import type { DailyRecord } from "./types";

const SAMPLE_COUNTS = [2, 1, 3, 0, 2, 1, 4];

export function createMockRecords(): DailyRecord[] {
  const dates = getLastNDays(7);

  return dates.map((date, index) => ({
    date,
    count: SAMPLE_COUNTS[index] ?? 1,
  }));
}
