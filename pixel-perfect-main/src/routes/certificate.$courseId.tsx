import { createFileRoute } from "@tanstack/react-router";
import { CertificatePage } from "@/components/pages/CertificatePage";

export const Route = createFileRoute("/certificate/$courseId")({
  head: () => ({
    meta: [
      { title: "பாடநெறி சான்றிதழ் — தமிழ்மதி" },
      { name: "description", content: "தமிழ்மதியில் முடித்த பாடநெறிக்கான சான்றிதழை பார்த்து பதிவிறக்கம் செய்யுங்கள்." },
      { property: "og:title", content: "பாடநெறி சான்றிதழ் — தமிழ்மதி" },
      { property: "og:description", content: "முடித்த பாடநெறிக்கான தமிழ்மதி சான்றிதழ்." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CertificatePage,
});
