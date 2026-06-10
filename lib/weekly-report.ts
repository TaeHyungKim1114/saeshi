import {
  formatDisplayDate,
  getDayLabel,
  getLastNDays,
  isWeekend,
} from "./date-utils";
import type { DailyRecord, WeeklyReport, WeeklySummary } from "./types";

function calculateStreak(dailyData: WeeklySummary["dailyData"]): number {
  let streak = 0;

  for (let index = dailyData.length - 1; index >= 0; index -= 1) {
    if (dailyData[index].count > 0) {
      streak += 1;
    } else {
      break;
    }
  }

  return streak;
}

export function buildWeeklySummary(records: DailyRecord[]): WeeklySummary {
  const dates = getLastNDays(7);
  const recordMap = new Map(records.map((record) => [record.date, record.count]));

  const dailyData = dates.map((date) => ({
    date,
    label: getDayLabel(date),
    count: recordMap.get(date) ?? 0,
    isWeekend: isWeekend(date),
  }));

  const totalCount = dailyData.reduce((sum, day) => sum + day.count, 0);
  const activeDays = dailyData.filter((day) => day.count > 0).length;
  const weekdayDays = dailyData.filter((day) => !day.isWeekend);
  const weekendDays = dailyData.filter((day) => day.isWeekend);
  const weekdayTotal = weekdayDays.reduce((sum, day) => sum + day.count, 0);
  const weekendTotal = weekendDays.reduce((sum, day) => sum + day.count, 0);

  const bestDayEntry = dailyData.reduce<(typeof dailyData)[number] | null>(
    (best, day) => {
      if (day.count === 0) {
        return best;
      }

      if (!best || day.count > best.count) {
        return day;
      }

      return best;
    },
    null,
  );

  return {
    periodStart: dates[0],
    periodEnd: dates[dates.length - 1],
    totalCount,
    averageCount: Number((totalCount / dailyData.length).toFixed(1)),
    activeDays,
    bestDay: bestDayEntry
      ? {
          date: bestDayEntry.date,
          label: bestDayEntry.label,
          count: bestDayEntry.count,
        }
      : null,
    currentStreak: calculateStreak(dailyData),
    dailyData,
    weekdayTotal,
    weekendTotal,
    weekdayAverage: weekdayDays.length
      ? Number((weekdayTotal / weekdayDays.length).toFixed(1))
      : 0,
    weekendAverage: weekendDays.length
      ? Number((weekendTotal / weekendDays.length).toFixed(1))
      : 0,
  };
}

function getPatternInsight(summary: WeeklySummary): string {
  if (summary.totalCount === 0) {
    return "아직 기록이 없어요. 오늘부터 한 번만 입력해도 리포트가 시작됩니다.";
  }

  if (summary.weekdayAverage > summary.weekendAverage + 0.4) {
    return "주중에는 꾸준히 사용했지만, 주말에는 사용이 줄었어요.";
  }

  if (summary.weekendAverage > summary.weekdayAverage + 0.4) {
    return "주말에 사용이 더 많았어요. 외출할 때 다회용기를 챙기는 습관이 잘 자리 잡고 있어요.";
  }

  return "주중과 주말 모두 고르게 사용했어요. 안정적인 패턴입니다.";
}

function getSuggestion(summary: WeeklySummary): string {
  if (summary.totalCount === 0) {
    return "가방에 다회용기를 미리 넣어두고, 카페나 식당 방문 전에 한 번 확인해보세요.";
  }

  if (summary.activeDays <= 2) {
    return "이번 주는 기록일이 적었어요. 외출 가방 체크리스트에 다회용기 항목을 추가해보세요.";
  }

  if (summary.weekdayAverage > summary.weekendAverage + 0.4) {
    return "주말 외출 전날 밤에 다회용기를 가방에 넣어두면 놓치는 날을 줄일 수 있어요.";
  }

  if (summary.currentStreak >= 5) {
    return "좋은 흐름이에요. 이번 주 목표를 하루 1회 이상 사용으로 유지해보세요.";
  }

  if (summary.averageCount >= 2) {
    return "하루 평균 사용량이 높아요. 가족이나 친구에게도 다회용기 사용을 함께 제안해보세요.";
  }

  return "카페나 배달 주문 전에 '다회용기 사용'을 먼저 말해보는 작은 습관을 만들어보세요.";
}

function getGoalMessage(summary: WeeklySummary): string {
  if (summary.totalCount === 0) {
    return "이번 주 목표: 7일 중 3일 이상 다회용기 사용하기";
  }

  if (summary.activeDays >= 6) {
    return "이번 주 목표 달성에 가까워요. 마지막까지 기록을 이어가보세요.";
  }

  if (summary.activeDays >= 4) {
    return "이번 주 목표: 7일 중 5일 이상 사용하기";
  }

  return "이번 주 목표: 7일 중 4일 이상 사용하기";
}

function getHeadline(summary: WeeklySummary): string {
  if (summary.totalCount === 0) {
    return "기록을 시작하면 주간 리포트가 만들어져요";
  }

  if (summary.currentStreak >= 5) {
    return "훌륭해요! 연속 사용 습관이 잘 이어지고 있어요";
  }

  if (summary.totalCount >= 10) {
    return "이번 주 다회용기 사용, 아주 좋은 페이스예요";
  }

  if (summary.activeDays >= 4) {
    return "꾸준히 사용하고 있어요. 조금만 더 이어가면 좋아요";
  }

  return "작은 기록이 모여 큰 변화를 만들어요";
}

export function generateWeeklyReport(summary: WeeklySummary): WeeklyReport {
  const highlights: string[] = [];

  if (summary.totalCount > 0) {
    highlights.push(`이번 주 총 ${summary.totalCount}회 사용했어요.`);
    highlights.push(`하루 평균 ${summary.averageCount}회, ${summary.activeDays}일 기록했어요.`);

    if (summary.bestDay) {
      highlights.push(
        `가장 많이 사용한 날은 ${formatDisplayDate(summary.bestDay.date)} (${summary.bestDay.count}회)예요.`,
      );
    }

    if (summary.currentStreak > 0) {
      highlights.push(`현재 ${summary.currentStreak}일 연속 사용 중이에요.`);
    }
  } else {
    highlights.push("최근 7일 동안 입력된 기록이 없어요.");
    highlights.push("오늘 사용 횟수를 입력하면 바로 리포트가 업데이트됩니다.");
  }

  return {
    headline: getHeadline(summary),
    summary: getPatternInsight(summary),
    highlights,
    suggestion: getSuggestion(summary),
    goalMessage: getGoalMessage(summary),
  };
}
