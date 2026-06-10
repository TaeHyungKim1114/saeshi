"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { WeeklySummary } from "@/lib/types";

type WeeklyChartProps = {
  summary: WeeklySummary;
};

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: WeeklySummary["dailyData"][number] }>;
}) {
  if (!active || !payload?.length) {
    return null;
  }

  const data = payload[0].payload;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-lg">
      <p className="font-semibold text-slate-900">{data.label}요일</p>
      <p className="mt-1 text-emerald-700">{data.count}회 사용</p>
    </div>
  );
}

export function WeeklyChart({ summary }: WeeklyChartProps) {
  return (
    <section className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-emerald-700">최근 7일</p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-900">
            일별 사용 그래프
          </h2>
        </div>
        {summary.bestDay ? (
          <p className="text-right text-sm text-slate-500">
            최고 사용일
            <span className="ml-2 font-semibold text-slate-900">
              {summary.bestDay.label} ({summary.bestDay.count}회)
            </span>
          </p>
        ) : null}
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={summary.dailyData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
            />
            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(16, 185, 129, 0.08)" }} />
            <Bar dataKey="count" fill="#059669" radius={[12, 12, 0, 0]} maxBarSize={48} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
