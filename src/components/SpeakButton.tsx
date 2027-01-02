"use client";

import { useState } from "react";

/**
 * Plays Spanish text aloud using the browser's built-in text-to-speech
 * (Web Speech API). No server call, no API key - works offline-ish and for
 * free, but voice quality depends entirely on the browser/OS (varies a lot:
 * great on Chrome desktop, can be missing entirely on some mobile browsers).
 *
 * `text` may contain parenthetical translations, e.g. "Hola (Hello)" - those
 * are stripped before speaking, since reading them aloud with a Spanish voice
 * sounds broken (alternating Spanish / mispronounced English or Hebrew).
 */

let cachedSpanishVoice: SpeechSynthesisVoice | null | undefined; // undefined = not looked up yet

function pickSpanishVoice(): SpeechSynthesisVoice | null {
  if (cachedSpanishVoice !== undefined) return cachedSpanishVoice;
  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return null; // not loaded yet, caller may retry on next click
  const byLang = (prefix: string) => voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
  // Prefer Spain Spanish, then any Latin-American Spanish, then any "es" voice at all.
  const best =
    byLang("es-es") ??
    byLang("es-419") ??
    byLang("es-mx") ??
    byLang("es-us") ??
    voices.find((v) => v.lang.toLowerCase().startsWith("es")) ??
    null;
  cachedSpanishVoice = best;
  return best;
}

/** Strip "(...)" asides (translations, notes) - keep only the actual Spanish text to read aloud. */
function stripParentheticals(text: string): string {
  return text
    .replace(/\([^)]*\)/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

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

    const cleanText = stripParentheticals(text);
    if (!cleanText) return;

    window.speechSynthesis.cancel(); // stop anything already playing
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "es-ES";
    const voice = pickSpanishVoice();
    if (voice) utterance.voice = voice;
    utterance.rate = 0.88;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    // Voices load asynchronously in some browsers; if none were ready yet, wait for the
    // list once and retry so the first click of a session still gets a proper voice.
    if (voice === null && window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.onvoiceschanged = () => {
        const retryVoice = pickSpanishVoice();
        if (retryVoice) utterance.voice = retryVoice;
        window.speechSynthesis.speak(utterance);
      };
      return;
    }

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
