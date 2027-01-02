"use client";

import { useRef, useState } from "react";

// Minimal structural typing for the Web Speech "SpeechRecognition" API -
// it's non-standard (vendor-prefixed as webkitSpeechRecognition in Chrome)
// so TypeScript's lib.dom doesn't ship types for it.
interface MinimalSpeechRecognitionEvent {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}
interface MinimalSpeechRecognition extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: MinimalSpeechRecognitionEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

function getSpeechRecognitionCtor(): (new () => MinimalSpeechRecognition) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => MinimalSpeechRecognition;
    webkitSpeechRecognition?: new () => MinimalSpeechRecognition;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/**
 * Microphone button: records a short phrase and turns it into text via the
 * browser's built-in speech recognition (no server call, no API key).
 * Chrome/Edge support this well; Safari and Firefox mostly don't - the button
 * hides itself (returns null) when the browser has no implementation at all.
 */
export function MicButton({
  onResult,
  lang = "es-ES",
  disabled = false,
}: {
  onResult: (text: string) => void;
  lang?: string;
  disabled?: boolean;
}) {
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<MinimalSpeechRecognition | null>(null);
  const [unsupported] = useState(() => getSpeechRecognitionCtor() === null);

  function toggle(e: React.MouseEvent) {
    e.preventDefault();
    if (disabled) return;

    if (listening) {
      recognitionRef.current?.stop();
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) return;

    const recognition = new Ctor();
    recognition.lang = lang;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript ?? "";
      if (transcript) onResult(transcript);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  }

  if (unsupported) return null;

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={disabled}
      aria-label={listening ? "Detener grabación" : "Hablar en español"}
      title={listening ? "Detener grabación" : "Hablar en español"}
      className={`shrink-0 inline-flex items-center justify-center rounded-lg border px-3.5 py-2.5 text-base transition disabled:opacity-50 ${
        listening
          ? "border-rose-600 bg-rose-950/40 text-rose-200 animate-pulse"
          : "border-slate-700 text-slate-300 hover:border-slate-500 hover:text-slate-100"
      }`}
    >
      {listening ? "⏹️" : "🎤"}
    </button>
  );
}
