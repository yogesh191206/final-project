import { createFileRoute } from "@tanstack/react-router";
import { NewsArticlePage } from "@/components/pages/NewsArticlePage";

export const Route = createFileRoute("/news/$articleId")({
  component: NewsArticlePage,
});
