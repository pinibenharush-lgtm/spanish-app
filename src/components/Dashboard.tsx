"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { lessons } from "@/lib/lessons";
import { loadProgress } from "@/lib/progress";
import { ProgressState } from "@/lib/types";

export function Dashboard() {
  const [progress, setProgress] = useState<ProgressState | null>(null);

  useEffect(() => {
    // Read from localStorage only after mount (client-only data, avoids SSR hydration mismatch).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(loadProgress());
  }, []);

  if (!progress) {
    return <div className="max-w-2xl mx-auto py-16 text-center text-slate-400">טוען...</div>;
  }

  const completedCount = Object.keys(progress.completedLessons).length;
  const nextLesson = lessons.find((l) => !progress.completedLessons[l.id]) ?? lessons[lessons.length - 1];
  const allDone = completedCount === lessons.length;

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-1">¡Hola! 👋</h1>
        <p className="text-slate-500">ברוך הבא לפלטפורמת הספרדית שלך - 10-15 דקות ביום.</p>
      </header>

      <div className="grid grid-cols-3 gap-3 mb-8">
        <StatCard label="רצף ימים" value={`${progress.currentStreak} 🔥`} />
        <StatCard label="שיעורים שהושלמו" value={`${completedCount}/${lessons.length}`} />
        <StatCard label="השיא שלך" value={`${progress.longestStreak} ימים`} />
      </div>

      {!allDone ? (
        <Link
          href={`/lessons/${nextLesson.id}`}
          className="block rounded-2xl bg-slate-900 text-white p-6 mb-8 hover:bg-slate-800 transition"
        >
          <p className="text-slate-300 text-sm mb-1">
            {completedCount === 0 ? "בוא נתחיל" : "השיעור הבא שלך"}
          </p>
          <p className="text-xl font-bold mb-1">{nextLesson.title}</p>
          <p className="text-slate-400 text-sm mb-3">{nextLesson.goal}</p>
          <span className="inline-block rounded-lg bg-white text-slate-900 px-4 py-2 text-sm font-medium">
            התחל שיעור ({nextLesson.estimatedMinutes} דק&#39;) →
          </span>
        </Link>
      ) : (
        <div className="rounded-2xl bg-emerald-600 text-white p-6 mb-8">
          <p className="text-xl font-bold mb-1">סיימת את כל השיעורים! 🎓</p>
          <p className="text-emerald-50 text-sm mb-3">
            עכשיו הזמן לתרגל שיחה אמיתית ולשמר את מה שלמדת.
          </p>
          <Link
            href="/chat"
            className="inline-block rounded-lg bg-white text-emerald-700 px-4 py-2 text-sm font-medium"
          >
            עבור לתרגול שיחה →
          </Link>
        </div>
      )}

      <h2 className="text-lg font-semibold text-slate-800 mb-3">כל השיעורים</h2>
      <div className="space-y-2">
        {lessons.map((l) => {
          const isDone = !!progress.completedLessons[l.id];
          const isNext = l.id === nextLesson.id && !allDone;
          return (
            <Link
              key={l.id}
              href={`/lessons/${l.id}`}
              className={`flex items-center justify-between rounded-xl border p-4 transition ${
                isDone
                  ? "border-emerald-200 bg-emerald-50"
                  : isNext
                  ? "border-slate-300 bg-white shadow-sm"
                  : "border-slate-100 bg-white opacity-70"
              }`}
            >
              <div>
                <p className="font-medium text-slate-800">
                  {l.order}. {l.title}
                </p>
                <p className="text-xs text-slate-500">{l.titleEn}</p>
              </div>
              <span className="text-xl">{isDone ? "✅" : isNext ? "▶️" : "🔒"}</span>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <Link href="/chat" className="text-sm text-slate-500 underline hover:text-slate-800">
          תרגול שיחה חופשי עם ה-AI
        </Link>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-3 text-center shadow-sm">
      <p className="text-lg font-bold text-slate-900">{value}</p>
      <p className="text-xs text-slate-500">{label}</p>
    </div>
  );
}
