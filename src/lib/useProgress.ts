"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { ProgressState } from "./types";
import { loadProgress, recordLessonCompletion as recordLocalCompletion } from "./progress";

/**
 * Unified progress source: when signed in, progress lives in Postgres (via
 * /api/progress) and is shared across devices; when signed out ("guest mode"),
 * it falls back to the existing localStorage-based tracking, which is already
 * isolated per browser so different guests never collide.
 */
export function useProgress() {
  const { data: session, status } = useSession();
  const isSignedIn = status === "authenticated" && !!session?.user;

  const [progress, setProgress] = useState<ProgressState | null>(null);
  const [loading, setLoading] = useState(true);

  const loadFromServer = useCallback(async () => {
    const res = await fetch("/api/progress");
    if (res.ok) {
      const data = (await res.json()) as ProgressState;
      setProgress(data);
    }
  }, []);

  useEffect(() => {
    if (status === "loading") return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    if (isSignedIn) {
      loadFromServer().finally(() => setLoading(false));
    } else {
      setProgress(loadProgress());
      setLoading(false);
    }
  }, [isSignedIn, status, loadFromServer]);

  const recordCompletion = useCallback(
    async (lessonId: string, exerciseScore: number) => {
      if (isSignedIn) {
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ lessonId, exerciseScore }),
        });
        if (res.ok) {
          const data = (await res.json()) as ProgressState;
          setProgress(data);
        }
      } else {
        const updated = recordLocalCompletion(lessonId, exerciseScore);
        setProgress(updated);
      }
    },
    [isSignedIn]
  );

  return { progress, loading, isSignedIn, recordCompletion };
}
