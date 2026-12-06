import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/Motion";
import { SkillsSection } from "@/components/sections/Skills";
export const Route = createFileRoute("/skills")({
  head: () => ({ meta: [{ title: "Skills — Paranjothi" }, { name: "description", content: "Frontend, backend, programming, database and tooling skills of Paranjothi: React, Node.js, Express, Python, MongoDB, SQL and more." }, { property: "og:title", content: "Skills — Paranjothi" }, { property: "og:description", content: "Frontend, backend, programming, database and tooling skills of Paranjothi: React, Node.js, Express, Python, MongoDB, SQL and more." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: SkillsPage,
});

function SkillsPage() {
  return <Page kind="skills"><SkillsSection /></Page>;
}
