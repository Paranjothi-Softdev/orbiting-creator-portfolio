import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { SectionHeading, TiltCard } from "@/components/site/Motion";
import { projects, type Project } from "@/data/portfolio";


const filters = ["All", "Frontend", "Full Stack", "Python", "AI/ML"] as const;

function Preview({ p }: { p: Project }) {
  return (
    <div
      className="relative h-48 overflow-hidden"
      style={p.image ? undefined : { background: `radial-gradient(circle at 30% 30%, oklch(0.6 0.22 ${p.hue}), transparent 60%), radial-gradient(circle at 80% 70%, oklch(0.75 0.14 ${p.hue - 60}), transparent 55%), var(--secondary)` }}
    >
      {p.image ? (
        <img
          src={p.image}
          alt={`${p.title} screenshot`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <>
          <div className="bg-grid absolute inset-0 opacity-60" />
          <p className="absolute bottom-4 left-5 font-display text-5xl font-extrabold text-foreground/20 transition-transform duration-700 group-hover:scale-110">{p.title.split(" ").map((w) => w[0]).join("").slice(0, 3)}</p>
        </>
      )}
    </div>
  );
}

function Links({ p }: { p: Project }) {
  return (
    <div className="flex gap-3">
      {p.github ? (
        <motion.a
          href={p.github}
          target="_blank"
          rel="noreferrer"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="btn-glass !px-4 !py-2 text-sm"
        >
          Source code
        </motion.a>
      ) : <span className="chip">Repo soon</span>}
      {p.live ? (
        <motion.a
          href={p.live}
          target="_blank"
          rel="noreferrer"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="btn-hero !px-4 !py-2 text-sm"
        >
          Live demo
        </motion.a>
      ) : <span className="chip">Demo soon</span>}
    </div>
  );
}

export function ProjectsSection() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const list = projects.filter((p) => f === "All" || p.categories.includes(f));
  return (
    <section id="projects" className="scroll-mt-28 py-20">
      <SectionHeading eyebrow="Selected work" title="Projects" text="Products I've designed and built — from frontend dashboards to full stack systems." />
      <div className="mb-10 flex flex-wrap gap-2">
        {filters.map((c) => (
          <button key={c} onClick={() => setF(c)} className={`relative rounded-full px-5 py-2 text-sm ${f === c ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            {f === c && <motion.span layoutId="proj-pill" className="absolute inset-0 -z-10 rounded-full bg-primary" />}{c}
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div key={p.title} layout initial={{ opacity: 0, rotateX: 20, y: 50 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: i * 0.08, duration: 0.6 }}>
              <TiltCard className="flex h-full flex-col">
                <button onClick={() => setOpen(p)} className="text-left" aria-label={`Open details for ${p.title}`}><Preview p={p} /></button>
                <div className="flex flex-1 flex-col p-7">
                  <p className="eyebrow">{p.categories.join(" · ")}</p>
                  <h3 className="mt-2 text-2xl font-bold">{p.title}</h3>
                  <p className="mt-3 flex-1 text-muted-foreground">{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                  <div className="mt-6 flex items-center justify-between gap-3"><Links p={p} /><button onClick={() => setOpen(p)} className="text-sm text-accent">Details →</button></div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[70] flex items-center justify-center bg-background/80 p-4 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div role="dialog" aria-modal="true" aria-label={open.title} onClick={(e) => e.stopPropagation()} initial={{ scale: 0.9, rotateX: 15, y: 40 }} animate={{ scale: 1, rotateX: 0, y: 0 }} exit={{ scale: 0.9, y: 40 }} className="glass max-h-[90vh] w-full max-w-2xl overflow-auto rounded-3xl">
              <Preview p={open} />
              <div className="p-8">
                <button onClick={() => setOpen(null)} aria-label="Close" className="float-right text-2xl">×</button>
                <h2 className="text-3xl font-bold">{open.title}</h2>
                <p className="mt-3 text-muted-foreground">{open.description}</p>
                <h3 className="mt-6 eyebrow">Features</h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">{open.features.map((x) => <li key={x} className="flex gap-2"><span className="text-cyan">✦</span>{x}</li>)}</ul>
                <h3 className="mt-6 eyebrow">Technologies</h3>
                <div className="mt-3 flex flex-wrap gap-2">{open.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                <div className="mt-8"><Links p={open} /></div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
