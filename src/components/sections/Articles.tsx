import { motion } from "framer-motion";
import { useState } from "react";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { useHydrated } from "@tanstack/react-router";
import { Reveal, SectionHeading } from "@/components/site/Motion";
import { articles } from "@/data/portfolio";
import { articleDraftsQuery } from "@/lib/articles.query";
import { readArticleDraft } from "@/lib/articles.functions";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export function ArticlesSection() {
  const hydrated = useHydrated();
  const [cat, setCat] = useState("All");
  const [selected, setSelected] = useState<string | null>(null);
  const { data } = useSuspenseQuery(articleDraftsQuery);
  const detail = useQuery({ queryKey: ["article-draft", selected], queryFn: () => readArticleDraft({ data: { id: selected! } }), enabled: !!selected });
  const cats = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];
  const list = articles.filter((a) => cat === "All" || a.category === cat);
  return (
    <section id="articles" className="scroll-mt-28 py-20">
      <SectionHeading eyebrow="Writing" title="Articles & notes." text="Weekly developer drafts inspired by my projects and skills, alongside published writing." />
      <div className="glass mb-8 rounded-2xl p-5">
        <p className="font-display font-semibold">Weekly writing studio <span className="chip ml-2">AI-assisted</span></p>
        <p className="mt-2 text-sm text-muted-foreground">One draft every Monday at 9:30 AM India time (04:00 UTC). Drafts are visible here for reading, not presented as published work.</p>
        {data.job.status === "paused" && <p role="status" className="mt-3 text-sm text-destructive">{data.job.pause_reason} The portfolio owner can review and resume the task in Lovable Cloud.</p>}
        {data.job.status === "running" && <p role="status" className="mt-3 text-sm text-accent">A new draft is being written. Refresh this page shortly.</p>}
      </div>
      {data.drafts.length > 0 && <>
        <h2 className="mb-5 font-display text-2xl font-bold">Latest drafts</h2>
        <div className="mb-12 grid gap-6 md:grid-cols-2">
          {data.drafts.map((draft) => <article key={draft.id} className="glass glow-border flex min-w-0 flex-col rounded-3xl p-7">
            <div className="flex flex-wrap items-center gap-2"><span className="chip !text-accent">Draft · AI-generated</span><span className="font-mono text-xs text-muted-foreground">{draft.category}</span></div>
            <h3 className="mt-5 text-2xl font-bold">{draft.title}</h3>
            <p className="mt-3 flex-1 text-muted-foreground">{draft.intro}</p>
            <p className="mt-5 text-xs text-muted-foreground">Inspired by {draft.project_title} · {draft.created_at.slice(0, 10)}</p>
            <button className="btn-glass mt-5 self-start disabled:opacity-50" disabled={!hydrated} onClick={() => setSelected(draft.id)} aria-label={`Read draft: ${draft.title}`}>Read draft →</button>
          </article>)}
        </div>
      </>}
      {articles.length === 0 && data.drafts.length === 0 ? (
        <Reveal className="glass rounded-3xl p-12 text-center">
          <p className="font-display text-3xl font-bold">Your next project, your next article.</p>
          <p className="mt-3 text-muted-foreground">The first weekly draft will appear here after generation completes.</p>
        </Reveal>
      ) : articles.length > 0 ? (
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
      ) : null}
      <Dialog open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent overlayClassName="z-[70]" className="z-[80] max-h-[85vh] max-w-[calc(100%-2rem)] overflow-y-auto rounded-3xl border-border bg-background p-6 sm:max-w-3xl sm:p-9">
          <DialogTitle className="pr-6 font-display text-2xl">{detail.data?.title ?? "Article draft"}</DialogTitle>
          <DialogDescription>AI-generated draft · Review facts and examples before publication.</DialogDescription>
          {detail.isPending && <p role="status">Loading draft…</p>}
          {detail.isError && <div role="alert"><p>This draft could not be loaded.</p><button className="btn-glass mt-3" onClick={() => detail.refetch()}>Try again</button></div>}
          {detail.data && <div className="space-y-5 leading-relaxed text-muted-foreground">{detail.data.body.split(/\n\s*\n/).map((paragraph, index) => <p key={index} className="whitespace-pre-wrap break-words">{paragraph}</p>)}</div>}
        </DialogContent>
      </Dialog>
    </section>
  );
}
