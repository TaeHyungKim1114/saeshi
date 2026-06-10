"use client";

import { useEffect, useMemo, useState } from "react";
import { DailyInputForm } from "@/components/daily-input-form";
import { ReportCard } from "@/components/report-card";
import { SummaryCards } from "@/components/summary-cards";
import { WeeklyChart } from "@/components/weekly-chart";
import { formatDisplayDate } from "@/lib/date-utils";
import { createMockRecords } from "@/lib/mock-data";
import {
  clearRecords,
  loadRecords,
  saveRecords,
  upsertRecord,
} from "@/lib/storage";
import type { DailyRecord } from "@/lib/types";
import { buildWeeklySummary, generateWeeklyReport } from "@/lib/weekly-report";

export function Dashboard() {
  const [records, setRecords] = useState<DailyRecord[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setRecords(loadRecords());
      setIsReady(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const summary = useMemo(() => buildWeeklySummary(records), [records]);
  const report = useMemo(() => generateWeeklyReport(summary), [summary]);

  function handleSave(date: string, count: number) {
    const nextRecords = upsertRecord(records, date, count);
    setRecords(nextRecords);
    saveRecords(nextRecords);
    setSavedMessage(`${formatDisplayDate(date)} 기록을 저장했어요.`);
  }

  function handleLoadSample() {
    const sampleRecords = createMockRecords();
    setRecords(sampleRecords);
    saveRecords(sampleRecords);
    setSavedMessage("샘플 데이터 7일치를 불러왔어요.");
  }

  function handleClear() {
    clearRecords();
    setRecords([]);
    setSavedMessage("저장된 기록을 모두 삭제했어요.");
  }

  if (!isReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4fbf7] text-slate-600">
        기록을 불러오는 중...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f4fbf7_0%,#ffffff_42%)]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              SaeShi
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">
              다회용기 주간 리포트
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              사용 횟수를 입력하면 최근 7일 데이터를 바탕으로 그래프와 주간
              리포트를 자동으로 만들어줍니다.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleLoadSample}
              className="rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-medium text-emerald-700 transition hover:bg-emerald-50"
            >
              샘플 데이터 불러오기
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              기록 초기화
            </button>
          </div>
        </header>

        {savedMessage ? (
          <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            {savedMessage}
          </div>
        ) : null}

        <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <DailyInputForm records={records} onSave={handleSave} />

          <div className="space-y-6">
            <SummaryCards summary={summary} />
            <WeeklyChart summary={summary} />
            <ReportCard report={report} />
          </div>
        </div>

        <footer className="mt-10 text-center text-sm text-slate-500">
          {formatDisplayDate(summary.periodStart)} ~{" "}
          {formatDisplayDate(summary.periodEnd)} 기준 주간 리포트
        </footer>
      </div>
    </div>
  );
}
