"use client";

import Link from "next/link";
import { lessons } from "@/lib/lessons";
import { useLocale, useT } from "@/lib/i18n";
import { useProgress } from "@/lib/useProgress";
import { LocaleToggle } from "./LocaleToggle";
import { AuthWidget } from "./AuthWidget";

export function Dashboard() {
  const { locale } = useLocale();
  const t = useT();
  const { progress, loading, isSignedIn } = useProgress();

  if (loading || !progress) {
    return <div className="max-w-2xl mx-auto py-16 text-center text-slate-500">{t.loading}</div>;
  }

  const completedCount = Object.keys(progress.completedLessons).length;
  const nextLesson = lessons.find((l) => !progress.completedLessons[l.id]) ?? lessons[lessons.length - 1];
  const allDone = completedCount === lessons.length;

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <header className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-50 mb-1">{t.greeting}</h1>
          <p className="text-slate-400">{t.tagline}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-2">
            <LocaleToggle />
            <AuthWidget />
          </div>
        </div>
      </header>

      {!isSignedIn && (
        <p className="text-xs text-amber-300 bg-amber-950/30 border border-amber-900/50 rounded-lg px-3 py-2 mb-6">
          {t.guestModeNote}
        </p>
      )}

      <div className="grid grid-cols-3 gap-3 mb-8">
        <StatCard label={t.streak} value={`${progress.currentStreak} 🔥`} />
        <StatCard label={t.completed} value={`${completedCount}/${lessons.length}`} />
        <StatCard label={t.best} value={`${progress.longestStreak} ${t.days}`} />
      </div>

      {!allDone ? (
        <Link
          href={`/lessons/${nextLesson.id}`}
          className="block rounded-2xl bg-slate-900 border border-slate-800 text-slate-50 p-6 mb-8 hover:bg-slate-800 transition"
        >
          <p className="text-slate-400 text-sm mb-1">
            {completedCount === 0 ? t.startHere : t.nextLesson}
          </p>
          <p className="text-xl font-bold mb-1">{nextLesson.title[locale]}</p>
          <p className="text-slate-400 text-sm mb-3">{nextLesson.goal[locale]}</p>
          <span className="inline-block rounded-lg bg-slate-50 text-slate-900 px-4 py-2 text-sm font-medium">
            {t.startLesson} ({nextLesson.estimatedMinutes} {t.minutesShort}) →
          </span>
        </Link>
      ) : (
        <div className="rounded-2xl bg-emerald-700 text-white p-6 mb-8">
          <p className="text-xl font-bold mb-1">{t.allDoneTitle}</p>
          <p className="text-emerald-50 text-sm mb-3">{t.allDoneBody}</p>
          <Link
            href="/chat"
            className="inline-block rounded-lg bg-white text-emerald-700 px-4 py-2 text-sm font-medium"
          >
            {t.goToChat} →
          </Link>
        </div>
      )}

      <h2 className="text-lg font-semibold text-slate-200 mb-3">{t.allLessons}</h2>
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
                  ? "border-emerald-900 bg-emerald-950/40"
                  : isNext
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-800 bg-slate-900/50 opacity-60"
              }`}
            >
              <div>
                <p className="font-medium text-slate-100">
                  {l.order}. {l.title[locale]}
                </p>
              </div>
              <span className="text-xl">{isDone ? "✅" : isNext ? "▶️" : "🔒"}</span>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <Link href="/chat" className="text-sm text-slate-400 underline hover:text-slate-100">
          {t.freeChatLink}
        </Link>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 text-center">
      <p className="text-lg font-bold text-slate-50">{value}</p>
      <p className="text-xs text-slate-400">{label}</p>
    </div>
  );
}
