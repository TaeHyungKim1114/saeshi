import type { WeeklySummary } from "@/lib/types";

type SummaryCardsProps = {
  summary: WeeklySummary;
};

const cards = [
  {
    key: "totalCount",
    label: "이번 주 총 사용",
    suffix: "회",
    accent: "text-emerald-700",
    background: "bg-emerald-50",
  },
  {
    key: "averageCount",
    label: "하루 평균",
    suffix: "회",
    accent: "text-sky-700",
    background: "bg-sky-50",
  },
  {
    key: "activeDays",
    label: "기록한 날",
    suffix: "일",
    accent: "text-violet-700",
    background: "bg-violet-50",
  },
  {
    key: "currentStreak",
    label: "연속 사용",
    suffix: "일",
    accent: "text-amber-700",
    background: "bg-amber-50",
  },
] as const;

export function SummaryCards({ summary }: SummaryCardsProps) {
  const values = {
    totalCount: summary.totalCount,
    averageCount: summary.averageCount,
    activeDays: summary.activeDays,
    currentStreak: summary.currentStreak,
  };

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <article
          key={card.key}
          className={`rounded-3xl border border-white/60 p-5 shadow-sm ${card.background}`}
        >
          <p className="text-sm font-medium text-slate-600">{card.label}</p>
          <p className={`mt-3 text-3xl font-semibold ${card.accent}`}>
            {values[card.key]}
            <span className="ml-1 text-base font-medium text-slate-500">
              {card.suffix}
            </span>
          </p>
        </article>
      ))}
    </section>
  );
}
