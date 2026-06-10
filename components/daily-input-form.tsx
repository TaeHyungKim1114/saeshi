"use client";

import { useState } from "react";
import { formatDisplayDate, getTodayKey } from "@/lib/date-utils";
import type { DailyRecord } from "@/lib/types";

type DailyInputFormProps = {
  records: DailyRecord[];
  onSave: (date: string, count: number) => void;
};

export function DailyInputForm({ records, onSave }: DailyInputFormProps) {
  const today = getTodayKey();
  const [selectedDate, setSelectedDate] = useState(today);
  const [editedCount, setEditedCount] = useState<number | null>(null);
  const savedCount =
    records.find((record) => record.date === selectedDate)?.count ?? 0;
  const count = editedCount ?? savedCount;

  function handleDateChange(date: string) {
    setSelectedDate(date);
    setEditedCount(null);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave(selectedDate, count);
    setEditedCount(null);
  }

  function adjustCount(nextCount: number) {
    setEditedCount(Math.max(0, nextCount));
  }

  return (
    <section className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <p className="text-sm font-medium text-emerald-700">오늘의 기록</p>
        <h2 className="mt-1 text-2xl font-semibold text-slate-900">
          다회용기 사용 입력
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          날짜와 사용 횟수를 입력하면 주간 리포트가 바로 갱신됩니다.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">
            날짜
          </span>
          <input
            type="date"
            value={selectedDate}
            max={today}
            onChange={(event) => handleDateChange(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
          />
        </label>

        <div>
          <span className="mb-2 block text-sm font-medium text-slate-700">
            사용 횟수
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => adjustCount(count - 1)}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 text-xl font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50"
              aria-label="사용 횟수 줄이기"
            >
              -
            </button>
            <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-2xl font-semibold text-slate-900">
              {count}
            </div>
            <button
              type="button"
              onClick={() => adjustCount(count + 1)}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 text-xl font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50"
              aria-label="사용 횟수 늘리기"
            >
              +
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {selectedDate === today
            ? "오늘 기록을 저장하면 이번 주 리포트에 바로 반영됩니다."
            : `${formatDisplayDate(selectedDate)} 기록을 수정합니다.`}
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          기록 저장
        </button>
      </form>
    </section>
  );
}
