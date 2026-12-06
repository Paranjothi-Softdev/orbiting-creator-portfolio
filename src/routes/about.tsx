import { createFileRoute, Link } from "@tanstack/react-router";
import { Magnetic, Page, Reveal, SectionHeading, TiltCard } from "@/components/site/Motion";
import { ResumeCard } from "@/components/site/Resume";
import { profile, timeline } from "@/data/portfolio";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Paranjothi — MCA Student & Full Stack Developer" }, { name: "description", content: "Education, interests, development philosophy and goals of Paranjothi, MCA student at Sathyabama Institute of Science and Technology." }, { property: "og:title", content: "About Paranjothi — MCA Student & Full Stack Developer" }, { property: "og:description", content: "Education, interests, development philosophy and goals of Paranjothi, MCA student at Sathyabama Institute of Science and Technology." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: About,
});

const cards = [
  { t: "Philosophy", d: "Clean, readable code first. Then motion and detail that make an interface feel alive — never decoration without purpose." },
  { t: "Learning journey", d: "From Python and data structures to the MERN stack, I learn by building complete, working products." },
  { t: "Career goals", d: "To grow as a full stack engineer who ships creative, accessible and fast web experiences — and to explore AI in real products." },
];

function About() {
  return (
    <Page kind="about">
      <SectionHeading eyebrow="About me" title="Code, curiosity & craft." text={`I'm ${profile.name}, an ${profile.education} at ${profile.university}, focused on full stack and frontend development.`} />
      <div className="grid gap-6 md:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal key={c.t} delay={i * 0.1}><TiltCard className="h-full p-8"><p className="eyebrow mb-3">0{i + 1}</p><h3 className="text-2xl font-bold">{c.t}</h3><p className="mt-3 text-muted-foreground">{c.d}</p></TiltCard></Reveal>
        ))}
      </div>
      <Reveal className="mt-20">
        <p className="eyebrow mb-4">Interests</p>
        <div className="flex flex-wrap gap-3">{profile.interests.map((i) => <span key={i} className="glass rounded-full px-5 py-2.5">{i}</span>)}</div>
      </Reveal>
      <div className="mt-20">
        <p className="eyebrow mb-8">Timeline</p>
        <ol className="relative border-l border-border pl-8">
          {timeline.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.12} className="relative mb-10">
              <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full bg-primary shadow-[0_0_20px_var(--primary)]" />
              <p className="font-mono text-xs text-cyan">{t.label}</p>
              <h3 className="mt-1 text-xl font-bold">{t.title}</h3>
              <p className="text-muted-foreground">{t.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
      <Reveal className="mt-12"><ResumeCard /></Reveal>
      <Reveal className="mt-16 text-center"><Magnetic><Link to="/contact" className="btn-hero">Let's Build Something Together →</Link></Magnetic></Reveal>
    </Page>
  );
}
