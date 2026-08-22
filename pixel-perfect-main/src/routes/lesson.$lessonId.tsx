import { createFileRoute } from "@tanstack/react-router";
import { LessonPage } from "@/components/pages/LessonPage";

export const Route = createFileRoute("/lesson/$lessonId")({
  component: LessonPage,
});
