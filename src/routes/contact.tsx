import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/Motion";
import { ContactSection } from "@/components/sections/Contact";
export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — Paranjothi" }, { name: "description", content: "Get in touch with Paranjothi about opportunities, ideas or technology." }, { property: "og:title", content: "Contact — Paranjothi" }, { property: "og:description", content: "Get in touch with Paranjothi about opportunities, ideas or technology." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: ContactPage,
});

function ContactPage() {
  return <Page kind="contact"><ContactSection /></Page>;
}
