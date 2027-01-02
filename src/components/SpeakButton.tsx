"use client";

import { useState } from "react";

/**
 * Plays Spanish text aloud using the browser's built-in text-to-speech
 * (Web Speech API). No server call, no API key - works offline-ish and for
 * free, but voice quality depends entirely on the browser/OS (varies a lot:
 * great on Chrome desktop, can be missing entirely on some mobile browsers).
 */
export function SpeakButton({
  text,
  size = "sm",
  className = "",
}: {
  text: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const [unsupported, setUnsupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  function speak(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setUnsupported(true);
      return;
    }

    window.speechSynthesis.cancel(); // stop anything already playing
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-ES";
    utterance.rate = 0.88;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }

  if (unsupported) return null;

  const sizeClasses = size === "md" ? "text-base p-1.5" : "text-sm p-1";

  return (
    <button
      type="button"
      onClick={speak}
      aria-label="Escuchar la pronunciación"
      title="Escuchar"
      className={`inline-flex items-center justify-center rounded-full text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition ${sizeClasses} ${
        speaking ? "text-emerald-400" : ""
      } ${className}`}
    >
      🔊
    </button>
  );
}
