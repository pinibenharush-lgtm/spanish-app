import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { computeStreak } from "@/lib/streakUtils";
import { LessonResult, ProgressState } from "@/lib/types";

type LessonProgressRow = {
  lessonId: string;
  completedAt: Date;
  exerciseScore: number;
};

async function buildProgressState(userId: string): Promise<ProgressState> {
  const rows: LessonProgressRow[] = await prisma.lessonProgress.findMany({ where: { userId } });

  const completedLessons: Record<string, LessonResult> = {};
  for (const row of rows) {
    completedLessons[row.lessonId] = {
      lessonId: row.lessonId,
      completedAt: row.completedAt.toISOString(),
      exerciseScore: row.exerciseScore,
    };
  }

  const { currentStreak, longestStreak, lastCompletedDate } = computeStreak(
    rows.map((r: LessonProgressRow) => r.completedAt)
  );

  return { completedLessons, currentStreak, longestStreak, lastCompletedDate };
}

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }

  const progress = await buildProgressState(session.user.id);
  return NextResponse.json(progress);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }

  let body: { lessonId?: string; exerciseScore?: number };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { lessonId, exerciseScore } = body;
  if (!lessonId || typeof exerciseScore !== "number") {
    return NextResponse.json({ error: "lessonId and exerciseScore are required." }, { status: 400 });
  }

  await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId: session.user.id, lessonId } },
    update: { exerciseScore, completedAt: new Date() },
    create: { userId: session.user.id, lessonId, exerciseScore },
  });

  const progress = await buildProgressState(session.user.id);
  return NextResponse.json(progress);
}
