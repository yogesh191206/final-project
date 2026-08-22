import { createFileRoute } from "@tanstack/react-router";
import { SearchPage } from "@/components/pages/SearchPage";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: (search['q'] as string) || "",
  }),
  component: SearchPage,
});
