import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Page, Reveal, SectionHeading } from "@/components/site/Motion";
import { articles } from "@/data/portfolio";

export const Route = createFileRoute("/articles")({
  head: () => ({ meta: [{ title: "Articles — Paranjothi" }, { name: "description", content: "Writing by Paranjothi on web development, JavaScript, React, Python and AI." }, { property: "og:title", content: "Articles — Paranjothi" }, { property: "og:description", content: "Writing by Paranjothi on web development, JavaScript, React, Python and AI." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Articles,
});

function Articles() {
  const [cat, setCat] = useState("All");
  const cats = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];
  const list = articles.filter((a) => cat === "All" || a.category === cat);
  return (
    <Page kind="articles">
      <SectionHeading eyebrow="Writing" title="Articles & notes." text="Thoughts on web development, JavaScript, React, Python and AI." />
      {articles.length === 0 ? (
        <Reveal className="glass rounded-3xl p-12 text-center">
          <p className="font-display text-3xl font-bold">First articles are on the way.</p>
          <p className="mt-3 text-muted-foreground">Published pieces will appear here as soon as they go live.</p>
        </Reveal>
      ) : (
        <>
          <div className="mb-10 flex flex-wrap gap-2">{cats.map((c) => <button key={c} onClick={() => setCat(c)} className={`chip ${cat === c ? "!border-primary !text-foreground" : ""}`}>{c}</button>)}</div>
          <div className="grid gap-8 md:grid-cols-2">
            {list.map((a, i) => (
              <motion.a key={a.url} href={a.url} target="_blank" rel="noreferrer" initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="group glass glow-border block overflow-hidden rounded-3xl">
                <div className="h-44 overflow-hidden"><div className="h-full bg-[image:var(--gradient-brand)] opacity-60 transition-transform duration-700 group-hover:scale-110" /></div>
                <div className="p-7">
                  <p className="font-mono text-xs text-cyan">{a.category} · {a.date} · {a.readTime}</p>
                  <h3 className="mt-2 text-2xl font-bold">{a.title}</h3>
                  <p className="mt-2 text-muted-foreground">{a.intro}</p>
                  <span className="mt-4 inline-block text-accent">Read Article →</span>
                </div>
              </motion.a>
            ))}
          </div>
        </>
      )}
    </Page>
  );
}
