"use client";

import { useState } from "react";
import { Exercise } from "@/lib/types";
import { useLocale, useT } from "@/lib/i18n";

function normalize(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, ""); // strip accents for lenient comparison
}

export function ExerciseCard({
  exercise,
  onGraded,
}: {
  exercise: Exercise;
  onGraded?: (correct: boolean) => void;
}) {
  const { locale } = useLocale();
  const t = useT();
  const [revealed, setRevealed] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [textAnswer, setTextAnswer] = useState("");
  const [submittedText, setSubmittedText] = useState(false);
  const [productionText, setProductionText] = useState("");
  const [productionSubmitted, setProductionSubmitted] = useState(false);

  if (exercise.type === "deduce") {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 my-3">
        <p className="font-medium text-amber-900 mb-2 whitespace-pre-line">
          🤔 {exercise.prompt[locale]}
        </p>
        {!revealed ? (
          <button
            onClick={() => setRevealed(true)}
            className="text-sm font-medium text-amber-700 underline hover:text-amber-900"
          >
            {t.thinkAboutIt}
          </button>
        ) : (
          <p className="text-sm text-amber-800 bg-white/60 rounded-lg p-3 mt-2 whitespace-pre-line">
            {exercise.reveal[locale]}
          </p>
        )}
      </div>
    );
  }

  if (exercise.type === "multiple-choice") {
    const isCorrect = selected === exercise.correctIndex;
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4 my-3 shadow-sm">
        <p className="font-medium text-slate-800 mb-3">{exercise.prompt[locale]}</p>
        <div className="flex flex-col gap-2">
          {exercise.options.map((opt, i) => {
            const isSelected = selected === i;
            let style = "border-slate-200 hover:border-slate-400";
            if (selected !== null) {
              if (i === exercise.correctIndex) style = "border-emerald-500 bg-emerald-50";
              else if (isSelected) style = "border-rose-400 bg-rose-50";
            }
            return (
              <button
                key={i}
                dir="ltr"
                disabled={selected !== null}
                onClick={() => {
                  setSelected(i);
                  onGraded?.(i === exercise.correctIndex);
                }}
                className={`text-left rounded-lg border px-3 py-2 text-sm transition ${style}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {selected !== null && (
          <p
            className={`text-sm mt-3 rounded-lg p-3 ${
              isCorrect ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-900"
            }`}
          >
            {exercise.explanation[locale]}
          </p>
        )}
      </div>
    );
  }

  if (exercise.type === "fill-blank") {
    const check = () => {
      setSubmittedText(true);
      const correct = exercise.acceptableAnswers.some(
        (a) => normalize(a) === normalize(textAnswer)
      );
      onGraded?.(correct);
    };
    const isCorrect = exercise.acceptableAnswers.some(
      (a) => normalize(a) === normalize(textAnswer)
    );
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4 my-3 shadow-sm">
        <p className="font-medium text-slate-800 mb-3" dir="ltr">
          {exercise.sentenceParts[0]}
          <span className="inline-block border-b-2 border-slate-400 mx-1 min-w-[4rem] text-center">
            {submittedText ? textAnswer || "…" : "____"}
          </span>
          {exercise.sentenceParts[1]}
        </p>
        <p className="text-sm text-slate-600 mb-2">{exercise.prompt[locale]}</p>
        {!submittedText ? (
          <div className="flex gap-2">
            <input
              dir="ltr"
              value={textAnswer}
              onChange={(e) => setTextAnswer(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && check()}
              placeholder={exercise.hint?.[locale] ?? "..."}
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              onClick={check}
              className="rounded-lg bg-slate-800 text-white px-4 py-2 text-sm font-medium hover:bg-slate-700"
            >
              {t.check}
            </button>
          </div>
        ) : (
          <p
            className={`text-sm rounded-lg p-3 ${
              isCorrect ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-900"
            }`}
          >
            {exercise.explanation[locale]}
          </p>
        )}
      </div>
    );
  }

  // production
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 my-3 shadow-sm">
      <p className="font-medium text-slate-800 mb-3">{exercise.prompt[locale]}</p>
      {!productionSubmitted ? (
        <div className="flex flex-col gap-2">
          <textarea
            dir="ltr"
            value={productionText}
            onChange={(e) => setProductionText(e.target.value)}
            rows={3}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="Escribe aquí..."
          />
          <button
            onClick={() => {
              setProductionSubmitted(true);
              onGraded?.(true); // production exercises are self-assessed, not auto-graded
            }}
            className="self-start rounded-lg bg-slate-800 text-white px-4 py-2 text-sm font-medium hover:bg-slate-700"
          >
            {t.finishedWriteIt}
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-600" dir="ltr">
            <span className="font-medium text-slate-800">{t.yourAnswer} </span>
            {productionText || "(—)"}
          </div>
          <div className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800" dir="ltr">
            <span className="font-medium">{t.example} </span>
            {exercise.sampleAnswers.join(" / ")}
          </div>
          <ul className="text-sm text-slate-600 list-disc pr-5">
            {exercise.checklistHints.map((h, i) => (
              <li key={i}>{h[locale]}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
