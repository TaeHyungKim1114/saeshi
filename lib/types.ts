export type DailyRecord = {
  date: string;
  count: number;
};

export type DailyChartPoint = {
  date: string;
  label: string;
  count: number;
  isWeekend: boolean;
};

export type WeeklySummary = {
  periodStart: string;
  periodEnd: string;
  totalCount: number;
  averageCount: number;
  activeDays: number;
  bestDay: { date: string; label: string; count: number } | null;
  currentStreak: number;
  dailyData: DailyChartPoint[];
  weekdayTotal: number;
  weekendTotal: number;
  weekdayAverage: number;
  weekendAverage: number;
};

export type WeeklyReport = {
  headline: string;
  summary: string;
  highlights: string[];
  suggestion: string;
  goalMessage: string;
};
