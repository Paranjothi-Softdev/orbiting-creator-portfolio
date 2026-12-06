import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/Motion";
import { ProjectsSection } from "@/components/sections/Projects";
export const Route = createFileRoute("/projects")({
  head: () => ({ meta: [{ title: "Projects — Paranjothi" }, { name: "description", content: "Selected projects by Paranjothi: job tracker, AI finance intelligence, e-commerce and inventory management systems." }, { property: "og:title", content: "Projects — Paranjothi" }, { property: "og:description", content: "Selected projects by Paranjothi: job tracker, AI finance intelligence, e-commerce and inventory management systems." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return <Page kind="projects"><ProjectsSection /></Page>;
}
