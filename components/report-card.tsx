import type { WeeklyReport } from "@/lib/types";

type ReportCardProps = {
  report: WeeklyReport;
};

export function ReportCard({ report }: ReportCardProps) {
  return (
    <section className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-600 to-teal-700 p-6 text-white shadow-sm">
      <p className="text-sm font-medium text-emerald-100">주간 리포트</p>
      <h2 className="mt-2 text-2xl font-semibold leading-snug">{report.headline}</h2>
      <p className="mt-4 text-base leading-7 text-emerald-50">{report.summary}</p>

      <ul className="mt-6 space-y-3">
        {report.highlights.map((highlight) => (
          <li
            key={highlight}
            className="rounded-2xl bg-white/10 px-4 py-3 text-sm leading-6 text-emerald-50"
          >
            {highlight}
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-2xl bg-white px-4 py-4 text-slate-900">
        <p className="text-sm font-semibold text-emerald-700">다음 행동 제안</p>
        <p className="mt-2 text-sm leading-6 text-slate-700">{report.suggestion}</p>
      </div>

      <p className="mt-4 text-sm font-medium text-emerald-100">{report.goalMessage}</p>
    </section>
  );
}
