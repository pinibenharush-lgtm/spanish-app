"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Lesson } from "@/lib/types";
import { ExerciseCard } from "./ExerciseCard";
import { recordLessonCompletion } from "@/lib/progress";

export function LessonEngine({ lesson }: { lesson: Lesson }) {
  const router = useRouter();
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

  function finishLesson() {
    const score =
      gradedResults.length > 0
        ? gradedResults.filter(Boolean).length / gradedResults.length
        : 1;
    recordLessonCompletion(lesson.id, score);
    setDone(true);
  }

  if (done) {
    const score =
      gradedResults.length > 0
        ? Math.round((gradedResults.filter(Boolean).length / gradedResults.length) * 100)
        : 100;
    return (
      <div className="max-w-xl mx-auto text-center py-16">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">כל הכבוד!</h2>
        <p className="text-slate-600 mb-1">סיימת את השיעור &ldquo;{lesson.title}&rdquo;</p>
        {gradedResults.length > 0 && (
          <p className="text-slate-500 text-sm mb-6">ציון בתרגילים: {score}%</p>
        )}
        <div className="flex gap-3 justify-center mt-6">
          <button
            onClick={() => router.push("/")}
            className="rounded-lg bg-slate-800 text-white px-5 py-2.5 text-sm font-medium hover:bg-slate-700"
          >
            חזרה לדף הבית
          </button>
          <button
            onClick={() => router.push("/chat")}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium hover:bg-slate-50"
          >
            תרגל שיחה עם ה-AI
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="mb-6">
        <div className="flex justify-between text-xs text-slate-500 mb-1">
          <span>
            שיעור {lesson.order} · {lesson.estimatedMinutes} דקות
          </span>
          <span>
            חלק {sectionIndex + 1} מתוך {lesson.sections.length}
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-slate-800 transition-all"
            style={{
              width: `${((sectionIndex + 1) / lesson.sections.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <h1 className="text-2xl font-bold text-slate-900 mb-1">{lesson.title}</h1>
      <p className="text-slate-500 text-sm mb-6">{lesson.titleEn}</p>

      {sectionIndex === 0 && (
        <div className="rounded-xl bg-slate-900 text-white p-4 mb-6">
          <p className="text-sm text-slate-300 mb-1">מטרת השיעור</p>
          <p className="font-medium">{lesson.goal}</p>
        </div>
      )}

      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-3">{section.heading}</h2>
        {section.body.map((p, i) => (
          <p key={i} className="text-slate-700 leading-relaxed mb-3">
            {p}
          </p>
        ))}
        {section.exercises.map((ex) => (
          <ExerciseCard key={ex.id} exercise={ex} onGraded={handleGraded} />
        ))}
      </div>

      <div className="flex justify-between items-center mt-8 pt-4 border-t border-slate-100">
        <button
          disabled={sectionIndex === 0}
          onClick={() => setSectionIndex((i) => Math.max(0, i - 1))}
          className="text-sm text-slate-500 disabled:opacity-0 hover:text-slate-800"
        >
          ← חלק קודם
        </button>
        {!isLastSection ? (
          <button
            onClick={() => setSectionIndex((i) => i + 1)}
            className="rounded-lg bg-slate-800 text-white px-5 py-2.5 text-sm font-medium hover:bg-slate-700"
          >
            המשך
          </button>
        ) : (
          <button
            onClick={finishLesson}
            className="rounded-lg bg-emerald-600 text-white px-5 py-2.5 text-sm font-medium hover:bg-emerald-500"
          >
            סיים שיעור ✓
          </button>
        )}
      </div>

      {totalExercises > 0 && (
        <p className="text-xs text-slate-400 text-center mt-4">
          {gradedResults.length} / {totalExercises} תרגילים נענו
        </p>
      )}
    </div>
  );
}
