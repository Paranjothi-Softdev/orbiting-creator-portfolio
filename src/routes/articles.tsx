import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/Motion";
import { ArticlesSection } from "@/components/sections/Articles";
import { articleDraftsQuery } from "@/lib/articles.query";
import { ArticleLoadError } from "@/components/site/ArticleLoadError";
export const Route = createFileRoute("/articles")({
  loader: async ({ context }) => { await context.queryClient.ensureQueryData(articleDraftsQuery); },
  errorComponent: ArticleLoadError,
  notFoundComponent: () => <p className="py-36 text-center">Articles not found.</p>,
  head: () => ({ meta: [{ title: "Articles — Paranjothi" }, { name: "description", content: "Writing by Paranjothi on web development, JavaScript, React, Python and AI." }, { property: "og:title", content: "Articles — Paranjothi" }, { property: "og:description", content: "Writing by Paranjothi on web development, JavaScript, React, Python and AI." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: ArticlesPage,
});

function ArticlesPage() {
  return <Page kind="articles"><ArticlesSection /></Page>;
}
