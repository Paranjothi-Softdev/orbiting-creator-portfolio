import { motion, useMotionValue, useSpring, type Variants } from "framer-motion";
import { useRef, type ReactNode } from "react";

export const pageVariants: Record<string, Variants> = {
  home: { initial: { opacity: 0, scale: 1.06, filter: "blur(12px)" }, animate: { opacity: 1, scale: 1, filter: "blur(0px)" } },
  about: { initial: { opacity: 0, x: -80, clipPath: "inset(0 100% 0 0)" }, animate: { opacity: 1, x: 0, clipPath: "inset(0 0% 0 0)" } },
  skills: { initial: { opacity: 0, y: 60 }, animate: { opacity: 1, y: 0 } },
  projects: { initial: { opacity: 0, rotateX: 25, y: 80, transformPerspective: 1200 }, animate: { opacity: 1, rotateX: 0, y: 0 } },
  articles: { initial: { opacity: 0, x: 120 }, animate: { opacity: 1, x: 0 } },
  contact: { initial: { opacity: 0, filter: "blur(16px) brightness(2)" }, animate: { opacity: 1, filter: "blur(0px) brightness(1)" } },
};

export function Page({ kind, children }: { kind: keyof typeof pageVariants; children: ReactNode }) {
  return (
    <motion.main variants={pageVariants[kind] ?? {}} initial="initial" animate="animate" transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto min-h-screen max-w-6xl px-5 pb-24 pt-32 md:px-8">
      {children}
    </motion.main>
  );
}

export function SplitText({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((ch, i) => (
        <motion.span key={i} aria-hidden className="inline-block" initial={{ y: "110%", opacity: 0, rotateX: -80 }} animate={{ y: 0, opacity: 1, rotateX: 0 }} transition={{ delay: delay + i * 0.045, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h1 className="text-4xl font-bold md:text-6xl">{title}</h1>
      {text && <p className="mt-5 text-lg text-muted-foreground">{text}</p>}
    </Reveal>
  );
}

export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  return (
    <motion.div ref={ref} style={{ x, y }} className={className ?? "inline-block"}
      onPointerMove={(e) => { if (e.pointerType !== "mouse") return; const r = ref.current!.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.3); y.set((e.clientY - r.top - r.height / 2) * 0.3); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}

export function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });
  return (
    <motion.div ref={ref} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} whileTap={{ scale: 0.98 }}
      className={`group glass glow-border relative overflow-hidden rounded-3xl ${className ?? ""}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width; const py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * 14); rx.set((0.5 - py) * 14);
        ref.current!.style.setProperty("--mx", `${px * 100}%`); ref.current!.style.setProperty("--my", `${py * 100}%`);
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(400px circle at var(--mx) var(--my), color-mix(in oklab, var(--accent) 18%, transparent), transparent 60%)" }} />
      {children}
    </motion.div>
  );
}
