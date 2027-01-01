"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useT } from "@/lib/i18n";

export default function RegisterPage() {
  const t = useT();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();

    if (!res.ok) {
      setError(data.error || t.genericAuthError);
      setLoading(false);
      return;
    }

    const signInRes = await signIn("credentials", { username, password, redirect: false });
    setLoading(false);
    if (signInRes?.error) {
      setError(t.genericAuthError);
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <div className="max-w-sm mx-auto py-20 px-4">
      <h1 className="text-2xl font-bold text-slate-50 mb-6 text-center">{t.registerTitle}</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">{t.username}</label>
          <input
            dir="ltr"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 text-sm"
            autoComplete="username"
          />
          <p className="text-xs text-slate-500 mt-1">{t.usernameHint}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">{t.password}</label>
          <input
            dir="ltr"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 text-sm"
            autoComplete="new-password"
          />
          <p className="text-xs text-slate-500 mt-1">{t.passwordHint}</p>
        </div>
        {error && <p className="text-sm text-rose-300 bg-rose-950/40 rounded-lg p-3">{error}</p>}
        <button
          type="submit"
          disabled={loading || !username.trim() || password.length < 6}
          className="w-full rounded-lg bg-slate-50 text-slate-900 px-4 py-2.5 text-sm font-medium hover:bg-slate-200 disabled:opacity-50"
        >
          {t.signUp}
        </button>
      </form>
      <p className="text-sm text-slate-400 text-center mt-6">
        {t.alreadyHaveAccount}{" "}
        <Link href="/login" className="text-slate-100 underline">
          {t.signIn}
        </Link>
      </p>
      <p className="text-center mt-8">
        <Link href="/" className="text-sm text-slate-500 underline hover:text-slate-300">
          {t.back}
        </Link>
      </p>
    </div>
  );
}
