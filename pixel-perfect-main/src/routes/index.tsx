import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/pages/HomePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "தமிழ்மதி — தமிழில் கற்றல் தளம் | TamilMathi" },
      {
        name: "description",
        content:
          "தமிழ்மதி — நிரலாக்கம், வரலாறு, நிதி, AI, சமூகம், செய்திகள் ஆகியவற்றை தமிழில் கற்கும் இலவச கற்றல் தளம்.",
      },
      { property: "og:title", content: "தமிழ்மதி — தமிழில் கற்றல் தளம்" },
      {
        property: "og:description",
        content:
          "பாடங்கள், வினாடி வினாக்கள், முன்னேற்ற கண்காணிப்பு — அனைத்தும் தமிழில்.",
      },
    ],
  }),
  component: HomePage,
});
