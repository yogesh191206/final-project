import { createFileRoute } from "@tanstack/react-router";
import { CoursePage } from "@/components/pages/CoursePage";

export const Route = createFileRoute("/course/$courseId/")({
  component: CoursePage,
});
