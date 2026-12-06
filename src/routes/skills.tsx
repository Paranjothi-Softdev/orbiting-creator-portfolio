import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Page, SectionHeading, TiltCard } from "@/components/site/Motion";
import { skills, codingProfiles } from "@/data/portfolio";

export const Route = createFileRoute("/skills")({
  head: () => ({ meta: [{ title: "Skills — Paranjothi" }, { name: "description", content: "Frontend, backend, programming, database and tooling skills of Paranjothi: React, Node.js, Express, Python, MongoDB, SQL and more." }, { property: "og:title", content: "Skills — Paranjothi" }, { property: "og:description", content: "Frontend, backend, programming, database and tooling skills of Paranjothi: React, Node.js, Express, Python, MongoDB, SQL and more." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Skills,
});

function Skills() {
  const [cat, setCat] = useState("All");
  const cats = ["All", ...skills.map((s) => s.category)];
  const items = skills.filter((s) => cat === "All" || s.category === cat).flatMap((s) => s.items.map((i) => ({ name: i, category: s.category })));
  return (
    <Page kind="skills">
      <SectionHeading eyebrow="Toolkit" title="Skills I build with." text="A focused stack for building complete web products, end to end." />
      <div className="mb-10 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`relative rounded-full px-5 py-2 text-sm transition-colors ${cat === c ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            {cat === c && <motion.span layoutId="skill-pill" className="absolute inset-0 -z-10 rounded-full bg-primary" />}
            {c}
          </button>
        ))}
      </div>
      <motion.div layout className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {items.map((s, i) => (
            <motion.div key={s.category + s.name} layout initial={{ opacity: 0, scale: 0.8, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ delay: i * 0.04 }}>
              <TiltCard className="p-6">
                <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3 + (i % 3) }} className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted font-display text-lg font-bold text-gradient">{s.name.slice(0, 2)}</motion.div>
                <h3 className="text-lg font-bold">{s.name}</h3>
                <p className="font-mono text-xs text-muted-foreground">{s.category}</p>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      <div className="mt-28">
        <SectionHeading eyebrow="Practice" title="Coding profiles" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {codingProfiles.map((p) => (
            <TiltCard key={p.platform} className="p-6">
              <h3 className="text-xl font-bold">{p.platform}</h3>
              <p className="mt-1 font-mono text-xs text-cyan">{p.username ?? "username coming soon"}</p>
              <p className="mt-3 text-sm text-muted-foreground">{p.description}</p>
              {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-accent">View profile →</a>}
            </TiltCard>
          ))}
        </div>
      </div>
    </Page>
  );
}
