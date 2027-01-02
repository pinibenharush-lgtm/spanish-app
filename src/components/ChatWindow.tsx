"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChatMessage, ChatSettings, CHAT_SETTINGS_STORAGE_KEY, LlmProvider } from "@/lib/chatTypes";
import { useProgress } from "@/lib/useProgress";
import { getUnlockedConceptsUpTo, lessons } from "@/lib/lessons";
import { useLocale, useT } from "@/lib/i18n";
import { LocaleToggle } from "./LocaleToggle";
import { AuthWidget } from "./AuthWidget";
import { SpeakButton } from "./SpeakButton";
import { MicButton } from "./MicButton";

function loadSettings(): ChatSettings | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CHAT_SETTINGS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ChatSettings) : null;
  } catch {
    return null;
  }
}

function saveSettings(settings: ChatSettings) {
  window.localStorage.setItem(CHAT_SETTINGS_STORAGE_KEY, JSON.stringify(settings));
}

export function ChatWindow() {
  const { locale } = useLocale();
  const t = useT();
  const [settings, setSettings] = useState<ChatSettings | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Read from localStorage only after mount (client-only data, avoids SSR hydration mismatch).
    const s = loadSettings();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSettings(s);
    if (!s?.apiKey) setShowSettings(true);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const { progress } = useProgress();
  const completedOrders = lessons
    .filter((l) => progress?.completedLessons[l.id])
    .map((l) => l.order);
  const maxOrder = completedOrders.length > 0 ? Math.max(...completedOrders) : 0;
  const unlockedConcepts =
    maxOrder > 0
      ? getUnlockedConceptsUpTo(maxOrder)
      : ["absolute beginner - no grammar unlocked yet, keep it extremely simple"];

  async function sendMessage() {
    if (!input.trim() || !settings?.apiKey || loading) return;
    const userMsg: ChatMessage = { role: "user", content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          provider: settings.provider,
          apiKey: settings.apiKey,
          messages: newMessages,
          unlockedConcepts,
          glossLocale: locale,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Server error");
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto py-6 px-4 flex flex-col h-[calc(100vh-2rem)]">
      <header className="flex items-center justify-between mb-4">
        <div>
          <Link href="/" className="text-sm text-slate-500 hover:text-slate-200">
            {t.back}
          </Link>
          <h1 className="text-xl font-bold text-slate-50">{t.chatTitle}</h1>
          <p className="text-xs text-slate-400">
            {maxOrder > 0 ? t.chatSubtitleWithProgress(maxOrder) : t.chatSubtitleNoProgress}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <LocaleToggle />
          <AuthWidget />
          <button
            onClick={() => setShowSettings(true)}
            className="text-sm text-slate-400 hover:text-slate-100 underline whitespace-nowrap"
          >
            {t.apiSettings}
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto rounded-xl border border-slate-800 bg-slate-900 p-4 space-y-3 mb-4">
        {messages.length === 0 && (
          <p className="text-slate-500 text-sm text-center py-10">{t.emptyChatHint}</p>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm flex items-start gap-1 ${
              m.role === "user"
                ? "ml-auto bg-slate-50 text-slate-900"
                : "mr-auto bg-slate-800 text-slate-100"
            }`}
            dir="auto"
          >
            <span className="flex-1">{m.content}</span>
            {m.role === "assistant" && (
              // The AI's reply mixes Spanish with a (translation in parentheses) - SpeakButton
              // strips those parentheticals itself, so it reads only the Spanish part aloud.
              <SpeakButton text={m.content} className="shrink-0" />
            )}
          </div>
        ))}
        {loading && (
          <div className="mr-auto bg-slate-800 text-slate-400 rounded-2xl px-4 py-2 text-sm">
            {t.writing}
          </div>
        )}
        {error && (
          <div className="mx-auto bg-rose-950/40 text-rose-300 rounded-xl px-4 py-2 text-sm">
            {error}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-2">
        <input
          dir="auto"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder={settings?.apiKey ? t.chatPlaceholderReady : t.chatPlaceholderNoKey}
          disabled={!settings?.apiKey}
          className="flex-1 rounded-lg border border-slate-700 bg-slate-900 text-slate-100 px-4 py-2.5 text-sm placeholder:text-slate-600 disabled:opacity-50"
        />
        <MicButton
          disabled={!settings?.apiKey}
          onResult={(transcript) => setInput((prev) => (prev ? `${prev} ${transcript}` : transcript))}
        />
        <button
          onClick={sendMessage}
          disabled={!settings?.apiKey || loading}
          className="rounded-lg bg-slate-50 text-slate-900 px-5 py-2.5 text-sm font-medium hover:bg-slate-200 disabled:opacity-50"
        >
          {t.send}
        </button>
      </div>

      {showSettings && (
        <SettingsModal
          current={settings}
          onClose={() => setShowSettings(false)}
          onSave={(s) => {
            saveSettings(s);
            setSettings(s);
            setShowSettings(false);
          }}
        />
      )}
    </div>
  );
}

function SettingsModal({
  current,
  onClose,
  onSave,
}: {
  current: ChatSettings | null;
  onClose: () => void;
  onSave: (s: ChatSettings) => void;
}) {
  const t = useT();
  const [provider, setProvider] = useState<LlmProvider>(current?.provider ?? "anthropic");
  const [apiKey, setApiKey] = useState(current?.apiKey ?? "");

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full">
        <h2 className="text-lg font-bold text-slate-50 mb-1">{t.aiSettingsTitle}</h2>
        <p className="text-sm text-slate-400 mb-4">{t.aiSettingsBody}</p>

        <label className="block text-sm font-medium text-slate-300 mb-1">{t.provider}</label>
        <select
          value={provider}
          onChange={(e) => setProvider(e.target.value as LlmProvider)}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 text-slate-100 px-3 py-2 text-sm mb-4"
        >
          <option value="anthropic">Anthropic (Claude)</option>
          <option value="openai">OpenAI (GPT)</option>
        </select>

        <label className="block text-sm font-medium text-slate-300 mb-1">{t.apiKey}</label>
        <input
          dir="ltr"
          type="password"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          placeholder={provider === "anthropic" ? "sk-ant-..." : "sk-..."}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 text-slate-100 px-3 py-2 text-sm mb-6 placeholder:text-slate-600"
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="text-sm text-slate-400 px-4 py-2 hover:text-slate-100">
            {t.cancel}
          </button>
          <button
            onClick={() => onSave({ provider, apiKey })}
            disabled={!apiKey.trim()}
            className="rounded-lg bg-slate-50 text-slate-900 px-4 py-2 text-sm font-medium hover:bg-slate-200 disabled:opacity-50"
          >
            {t.save}
          </button>
        </div>
      </div>
    </div>
  );
}
