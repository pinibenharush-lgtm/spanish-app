"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useT } from "@/lib/i18n";

export function AuthWidget() {
  const { data: session, status } = useSession();
  const t = useT();

  if (status === "loading") {
    return <div className="h-7 w-20 rounded-full bg-slate-800 animate-pulse" />;
  }

  if (session?.user) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-400 truncate max-w-[8rem]">
          {session.user.name}
        </span>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800"
        >
          {t.signOut}
        </button>
      </div>
    );
  }

  return (
    <Link
      href="/login"
      className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 whitespace-nowrap"
    >
      {t.signInCta}
    </Link>
  );
}
