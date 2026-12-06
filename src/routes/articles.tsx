import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/Motion";
import { ArticlesSection } from "@/components/sections/Articles";
export const Route = createFileRoute("/articles")({
  head: () => ({ meta: [{ title: "Articles — Paranjothi" }, { name: "description", content: "Writing by Paranjothi on web development, JavaScript, React, Python and AI." }, { property: "og:title", content: "Articles — Paranjothi" }, { property: "og:description", content: "Writing by Paranjothi on web development, JavaScript, React, Python and AI." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: ArticlesPage,
});

function ArticlesPage() {
  return <Page kind="articles"><ArticlesSection /></Page>;
}
