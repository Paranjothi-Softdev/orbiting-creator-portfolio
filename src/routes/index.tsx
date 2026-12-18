import { createFileRoute, Link } from "@tanstack/react-router";
import { ClientOnly } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { lazy, Suspense } from "react";
import { Magnetic, Page, SplitText } from "@/components/site/Motion";
import { CTA } from "@/components/site/CTA";
import { ResumeLink } from "@/components/site/Resume";
import { profile, skills } from "@/data/portfolio";
import { AboutSection } from "@/components/sections/About";
import { SkillsSection } from "@/components/sections/Skills";
import { ProjectsSection } from "@/components/sections/Projects";
import { ArticlesSection } from "@/components/sections/Articles";
import { ContactSection } from "@/components/sections/Contact";
import { articleDraftsQuery } from "@/lib/articles.query";
import { ArticleLoadError } from "@/components/site/ArticleLoadError";

const HeroScene = lazy(() => import("@/components/site/HeroScene"));

export const Route = createFileRoute("/")({
  loader: async ({ context }) => { await context.queryClient.ensureQueryData(articleDraftsQuery); },
  errorComponent: ArticleLoadError,
  notFoundComponent: () => <p className="py-36 text-center">Page not found.</p>,
  head: () => ({ meta: [{ title: "Paranjothi — Full Stack Developer & Creative Problem Solver" }, { name: "description", content: "Immersive 3D portfolio of Paranjothi, an MCA student building modern, interactive web experiences with React, Node.js and Python." }, { property: "og:title", content: "Paranjothi — Full Stack Developer & Creative Problem Solver" }, { property: "og:description", content: "Immersive 3D portfolio of Paranjothi, an MCA student building modern, interactive web experiences with React, Node.js and Python." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Home,
});

function Home() {
  const tech = Array.from(new Set(skills.flatMap((s) => s.items)));
  return (
    <Page kind="home">
      <section id="home" className="grid min-h-[80vh] items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative z-10 min-w-0">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm">
            <span className="relative flex h-2 w-2"><span className="absolute h-full w-full animate-ping rounded-full bg-cyan opacity-75" /><span className="h-2 w-2 rounded-full bg-cyan" /></span>
            Open to Opportunities
          </motion.div>
          <p className="eyebrow mb-3">Hello, I'm</p>
          <h1 className="whitespace-nowrap text-[clamp(1rem,6.8vw,3.75rem)] font-extrabold leading-none sm:text-[clamp(2.5rem,7vw,3.75rem)] lg:text-[clamp(2.5rem,3.6vw,3rem)] [perspective:600px]">
            <SplitText text={profile.name.toUpperCase()} className="text-gradient" delay={0.3} />
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-6 font-display text-2xl font-semibold md:text-3xl">{profile.title}</motion.p>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="mt-5 max-w-xl text-lg text-muted-foreground">{profile.intro}</motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }} className="mt-10 flex flex-wrap gap-4">
            <Magnetic><Link to="/projects" className="btn-hero">Explore My Work →</Link></Magnetic>
            <Magnetic><ResumeLink /></Magnetic>
          </motion.div>
        </div>
        <div className="relative flex h-[420px] items-center justify-center md:h-[560px]">
          <div className="absolute inset-0"><ClientOnly fallback={null}><Suspense fallback={null}><HeroScene /></Suspense></ClientOnly></div>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8, duration: 1 }} className="pointer-events-none relative">
            <motion.div animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }} className="photo-frame h-52 w-52 md:h-64 md:w-64">
              {profile.photoUrl ? <img src={profile.photoUrl} alt={`Portrait of ${profile.name}`} fetchPriority="high" className="h-full w-full rounded-full object-cover" />
                : <div className="flex h-full w-full items-center justify-center rounded-full bg-secondary font-display text-6xl font-extrabold"><span className="text-gradient">{profile.name[0]}</span></div>}
            </motion.div>
          </motion.div>
        </div>
      </section>
      <div className="relative mt-16 overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
        <motion.div className="flex w-max gap-10 font-display text-2xl text-muted-foreground" animate={{ x: ["0%", "-50%"] }} transition={{ repeat: Infinity, duration: 30, ease: "linear" }}>
          {[...tech, ...tech].map((t, i) => <span key={i}>{t} <span className="text-primary">✦</span></span>)}
        </motion.div>
      </div>
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <CTA />
      <ArticlesSection />
      <ContactSection />
    </Page>
  );
}
