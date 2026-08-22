import { createFileRoute } from "@tanstack/react-router";
import { LessonQuizPage } from "@/components/pages/LessonQuizPage";

export const Route = createFileRoute("/course/$courseId/lesson/$lessonNumber/quiz")({
  component: LessonQuizPage,
});
