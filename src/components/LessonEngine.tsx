"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Lesson } from "@/lib/types";
import { ExerciseCard } from "./ExerciseCard";
import { useProgress } from "@/lib/useProgress";
import { useLocale, useT } from "@/lib/i18n";
import { LocaleToggle } from "./LocaleToggle";
import { AuthWidget } from "./AuthWidget";
import { SpeakButton } from "./SpeakButton";

export function LessonEngine({ lesson }: { lesson: Lesson }) {
  const router = useRouter();
  const { locale } = useLocale();
  const t = useT();
  const { recordCompletion } = useProgress();
  const [sectionIndex, setSectionIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [gradedResults, setGradedResults] = useState<boolean[]>([]);

  const section = lesson.sections[sectionIndex];
  const isLastSection = sectionIndex === lesson.sections.length - 1;

  const totalExercises = useMemo(
    () => lesson.sections.reduce((sum, s) => sum + s.exercises.length, 0),
    [lesson]
  );

  function handleGraded(correct: boolean) {
    setGradedResults((prev) => [...prev, correct]);
  }

  async function finishLesson() {
    const score =
      gradedResults.length > 0
        ? gradedResults.filter(Boolean).length / gradedResults.length
        : 1;
    await recordCompletion(lesson.id, score);
    setDone(true);
  }

  if (done) {
    const score =
      gradedResults.length > 0
        ? Math.round((gradedResults.filter(Boolean).length / gradedResults.length) * 100)
        : 100;
    return (
      <div className="max-w-xl mx-auto text-center py-16 px-4">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-slate-50 mb-2">{t.congrats}</h2>
        <p className="text-slate-300 mb-1">
          {t.finishedLesson} &ldquo;{lesson.title[locale]}&rdquo;
        </p>
        {gradedResults.length > 0 && (
          <p className="text-slate-400 text-sm mb-6">
            {t.exerciseScore}: {score}%
          </p>
        )}
        <div className="flex gap-3 justify-center mt-6">
          <button
            onClick={() => router.push("/")}
            className="rounded-lg bg-slate-50 text-slate-900 px-5 py-2.5 text-sm font-medium hover:bg-slate-200"
          >
            {t.backHome}
          </button>
          <button
            onClick={() => router.push("/chat")}
            className="rounded-lg border border-slate-700 text-slate-200 px-5 py-2.5 text-sm font-medium hover:bg-slate-900"
          >
            {t.practiceWithAi}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="flex justify-end items-center gap-2 mb-2">
        <LocaleToggle />
        <AuthWidget />
      </div>
      <div className="mb-6">
        <div className="flex justify-between text-xs text-slate-400 mb-1">
          <span>
            {locale === "he" ? "שיעור" : "Lesson"} {lesson.order} · {lesson.estimatedMinutes}{" "}
            {t.minutesShort}
          </span>
          <span>
            {t.part} {sectionIndex + 1} {t.of} {lesson.sections.length}
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-emerald-500 transition-all"
            style={{
              width: `${((sectionIndex + 1) / lesson.sections.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <h1 className="text-2xl font-bold text-slate-50 mb-6">{lesson.title[locale]}</h1>

      {sectionIndex === 0 && (
        <div className="rounded-xl bg-slate-900 border border-slate-800 text-slate-50 p-4 mb-6">
          <p className="text-sm text-slate-400 mb-1">{t.lessonGoalLabel}</p>
          <p className="font-medium">{lesson.goal[locale]}</p>
        </div>
      )}

      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-100 mb-3">{section.heading[locale]}</h2>
        {section.body[locale].map((p, i) => (
          <p key={i} className="text-slate-300 leading-relaxed mb-3 whitespace-pre-line">
            {p}
          </p>
        ))}
        {section.listenWords && section.listenWords.length > 0 && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 mb-4">
            <p className="text-xs text-slate-400 mb-2">{t.listenAndRepeat}</p>
            <div className="flex flex-wrap gap-2">
              {section.listenWords.map((word) => (
                <div
                  key={word}
                  dir="ltr"
                  className="flex items-center gap-1 rounded-full border border-slate-700 bg-slate-950 pl-1 pr-3 py-1"
                >
                  <SpeakButton text={word} />
                  <span className="text-sm text-slate-200">{word}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {section.exercises.map((ex) => (
          <ExerciseCard key={ex.id} exercise={ex} onGraded={handleGraded} />
        ))}
      </div>

      <div className="flex justify-between items-center mt-8 pt-4 border-t border-slate-800">
        <button
          disabled={sectionIndex === 0}
          onClick={() => setSectionIndex((i) => Math.max(0, i - 1))}
          className="text-sm text-slate-400 disabled:opacity-0 hover:text-slate-100"
        >
          {t.prevPart}
        </button>
        {!isLastSection ? (
          <button
            onClick={() => setSectionIndex((i) => i + 1)}
            className="rounded-lg bg-slate-50 text-slate-900 px-5 py-2.5 text-sm font-medium hover:bg-slate-200"
          >
            {t.continue}
          </button>
        ) : (
          <button
            onClick={finishLesson}
            className="rounded-lg bg-emerald-600 text-white px-5 py-2.5 text-sm font-medium hover:bg-emerald-500"
          >
            {t.finishLesson}
          </button>
        )}
      </div>

      {totalExercises > 0 && (
        <p className="text-xs text-slate-500 text-center mt-4">
          {gradedResults.length} / {totalExercises} {t.exercisesAnswered}
        </p>
      )}
    </div>
  );
}
