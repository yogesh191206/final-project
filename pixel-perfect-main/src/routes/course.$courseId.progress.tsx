import { createFileRoute } from "@tanstack/react-router";
import { CourseProgressPage } from "@/components/pages/CourseProgressPage";

export const Route = createFileRoute("/course/$courseId/progress")({
  component: CourseProgressPage,
});
