"use client";

import { useState } from "react";
import { Exercise } from "@/lib/types";
import { useLocale, useT } from "@/lib/i18n";
import { SpeakButton } from "./SpeakButton";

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
      <div className="rounded-xl border border-amber-900/60 bg-amber-950/30 p-4 my-3">
        <p className="font-medium text-amber-200 mb-2 whitespace-pre-line">
          🤔 {exercise.prompt[locale]}
        </p>
        {!revealed ? (
          <button
            onClick={() => setRevealed(true)}
            className="text-sm font-medium text-amber-400 underline hover:text-amber-200"
          >
            {t.thinkAboutIt}
          </button>
        ) : (
          <p className="text-sm text-amber-100 bg-black/20 rounded-lg p-3 mt-2 whitespace-pre-line">
            {exercise.reveal[locale]}
          </p>
        )}
      </div>
    );
  }

  if (exercise.type === "multiple-choice") {
    const isCorrect = selected === exercise.correctIndex;
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 my-3">
        <p className="font-medium text-slate-100 mb-3">{exercise.prompt[locale]}</p>
        <div className="flex flex-col gap-2">
          {exercise.options.map((opt, i) => {
            const isSelected = selected === i;
            let style = "border-slate-700 hover:border-slate-500 text-slate-200";
            if (selected !== null) {
              if (i === exercise.correctIndex) style = "border-emerald-600 bg-emerald-950/40 text-emerald-200";
              else if (isSelected) style = "border-rose-600 bg-rose-950/40 text-rose-200";
            }
            return (
              <div key={i} className={`flex items-center gap-1 rounded-lg border transition ${style}`}>
                <button
                  dir="ltr"
                  disabled={selected !== null}
                  onClick={() => {
                    setSelected(i);
                    onGraded?.(i === exercise.correctIndex);
                  }}
                  className="flex-1 text-left px-3 py-2 text-sm"
                >
                  {opt}
                </button>
                {exercise.optionsAreSpanish !== false && <SpeakButton text={opt} className="mr-1" />}
              </div>
            );
          })}
        </div>
        {selected !== null && (
          <p
            className={`text-sm mt-3 rounded-lg p-3 ${
              isCorrect ? "bg-emerald-950/40 text-emerald-200" : "bg-amber-950/40 text-amber-200"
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
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 my-3">
        <div className="flex items-start gap-1 mb-3">
          <p className="font-medium text-slate-100 flex-1" dir="ltr">
            {exercise.sentenceParts[0]}
            <span className="inline-block border-b-2 border-slate-500 mx-1 min-w-[4rem] text-center">
              {submittedText ? textAnswer || "…" : "____"}
            </span>
            {exercise.sentenceParts[1]}
          </p>
          {submittedText && (
            <SpeakButton
              text={`${exercise.sentenceParts[0]} ${exercise.acceptableAnswers[0]} ${exercise.sentenceParts[1]}`}
            />
          )}
        </div>
        <p className="text-sm text-slate-400 mb-2">{exercise.prompt[locale]}</p>
        {!submittedText ? (
          <div className="flex gap-2">
            <input
              dir="ltr"
              value={textAnswer}
              onChange={(e) => setTextAnswer(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && check()}
              placeholder={exercise.hint?.[locale] ?? "..."}
              className="flex-1 rounded-lg border border-slate-700 bg-slate-950 text-slate-100 px-3 py-2 text-sm placeholder:text-slate-600"
            />
            <button
              onClick={check}
              className="rounded-lg bg-slate-50 text-slate-900 px-4 py-2 text-sm font-medium hover:bg-slate-200"
            >
              {t.check}
            </button>
          </div>
        ) : (
          <p
            className={`text-sm rounded-lg p-3 ${
              isCorrect ? "bg-emerald-950/40 text-emerald-200" : "bg-amber-950/40 text-amber-200"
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
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 my-3">
      <p className="font-medium text-slate-100 mb-3">{exercise.prompt[locale]}</p>
      {!productionSubmitted ? (
        <div className="flex flex-col gap-2">
          <textarea
            dir="ltr"
            value={productionText}
            onChange={(e) => setProductionText(e.target.value)}
            rows={3}
            className="rounded-lg border border-slate-700 bg-slate-950 text-slate-100 px-3 py-2 text-sm placeholder:text-slate-600"
            placeholder="Escribe aquí..."
          />
          <button
            onClick={() => {
              setProductionSubmitted(true);
              onGraded?.(true); // production exercises are self-assessed, not auto-graded
            }}
            className="self-start rounded-lg bg-slate-50 text-slate-900 px-4 py-2 text-sm font-medium hover:bg-slate-200"
          >
            {t.finishedWriteIt}
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="rounded-lg bg-slate-950 border border-slate-800 p-3 text-sm text-slate-300" dir="ltr">
            <span className="font-medium text-slate-100">{t.yourAnswer} </span>
            {productionText || "(—)"}
          </div>
          <div className="rounded-lg bg-emerald-950/40 p-3 text-sm text-emerald-200 flex items-start gap-1" dir="ltr">
            <p className="flex-1">
              <span className="font-medium">{t.example} </span>
              {exercise.sampleAnswers.join(" / ")}
            </p>
            <SpeakButton text={exercise.sampleAnswers[0]} />
          </div>
          <ul className="text-sm text-slate-400 list-disc pr-5">
            {exercise.checklistHints.map((h, i) => (
              <li key={i}>{h[locale]}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
