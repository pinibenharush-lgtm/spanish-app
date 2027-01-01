import { notFound } from "next/navigation";
import { getLessonById } from "@/lib/lessons";
import { LessonEngine } from "@/components/LessonEngine";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const lesson = getLessonById(lessonId);
  if (!lesson) notFound();

  return <LessonEngine lesson={lesson} />;
}
