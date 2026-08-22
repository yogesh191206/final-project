import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/pages/CategoryPage";

export const Route = createFileRoute("/category/$slug")({
  component: CategoryPage,
});
