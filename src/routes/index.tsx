import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/components/portfolio";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Susmitha Kondaveti · Aspiring Software Developer" },
      {
        name: "description",
        content:
          "Explore Susmitha Kondaveti’s projects, education, technical skills, internships, and certifications in software development.",
      },
      { property: "og:title", content: "Susmitha Kondaveti · Portfolio" },
      {
        property: "og:description",
        content:
          "A final-year Computer Science and Engineering student building a foundation in software development and emerging technology.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function Index() {
  return <PortfolioPage />;
}
