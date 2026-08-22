import { createFileRoute } from "@tanstack/react-router";
import { QuizHubPage } from "@/components/pages/QuizHubPage";

export const Route = createFileRoute("/quiz")({
  component: QuizHubPage,
});
