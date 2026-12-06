import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/Motion";
import { AboutSection } from "@/components/sections/About";
export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Paranjothi — MCA Student & Full Stack Developer" }, { name: "description", content: "Education, interests, development philosophy and goals of Paranjothi, MCA student at Sathyabama Institute of Science and Technology." }, { property: "og:title", content: "About Paranjothi — MCA Student & Full Stack Developer" }, { property: "og:description", content: "Education, interests, development philosophy and goals of Paranjothi, MCA student at Sathyabama Institute of Science and Technology." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: AboutPage,
});

function AboutPage() {
  return <Page kind="about"><AboutSection /></Page>;
}
