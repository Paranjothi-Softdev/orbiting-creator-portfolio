import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { profile, socials } from "@/data/portfolio";

type Theme = "dark" | "light";
const themeStorageKey = "portfolio-theme";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("light", theme === "light");
}

const links = [
  { id: "home", label: "Home" }, { id: "about", label: "About" }, { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" }, { id: "articles", label: "Articles" }, { id: "contact", label: "Contact" },
] as const;

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const els = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function Nav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const section = useActiveSection();
  const isActive = (id: string) => (path === "/" ? section === id : path === "/" + id || (id === "home" && path === "/"));
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(themeStorageKey);
    const initialTheme: Theme = savedTheme === "light" ? "light" : "dark";
    setTheme(initialTheme);
    applyTheme(initialTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem(themeStorageKey, nextTheme);
    applyTheme(nextTheme);
    setTheme(nextTheme);
  };

  return (
    <>
      <motion.header initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <nav className="glass flex w-full max-w-5xl items-center justify-between rounded-full px-5 py-3">
          <Link to="/" className="font-display text-lg font-bold"><span className="text-gradient">Portfolio</span><span className="text-cyan">.</span></Link>
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.id} className="relative">
                <Link to="/" hash={l.id} className={`relative block px-4 py-2 text-sm transition-colors ${isActive(l.id) ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                  {isActive(l.id) && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-muted" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                  {l.label}
                  {isActive(l.id) && <motion.span layoutId="nav-line" className="absolute inset-x-4 -bottom-0.5 h-px bg-accent" />}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              whileTap={{ scale: 0.92 }}
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  aria-hidden="true"
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="flex"
                >
                  {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
            <button aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="flex flex-col gap-1.5 p-2 md:hidden">
              <span className="h-0.5 w-6 bg-foreground" /><span className="h-0.5 w-4 bg-accent" />
            </button>
          </div>
        </nav>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: "circle(0% at 90% 5%)" }} animate={{ clipPath: "circle(150% at 90% 5%)" }} exit={{ clipPath: "circle(0% at 90% 5%)" }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-0 z-[60] flex flex-col bg-background/95 p-8 backdrop-blur-xl">
            <button aria-label="Close menu" onClick={() => setOpen(false)} className="self-end p-2 text-3xl">×</button>
            <ul className="mt-10 flex flex-col gap-4">
              {links.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.06 }}>
                  <Link to="/" hash={l.id} onClick={() => setOpen(false)} className={`font-display text-4xl font-bold ${isActive(l.id) ? "text-gradient" : ""}`}>{l.label}</Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function SocialRail() {
  return (
    <aside className="fixed bottom-0 left-6 z-40 hidden flex-col items-center gap-4 lg:flex">
      {socials.map((s) => (
        <motion.a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} whileHover={{ y: -4, scale: 1.1 }}
          className="glass flex h-10 w-10 items-center justify-center rounded-full font-mono text-xs text-muted-foreground transition-colors hover:border-accent hover:text-accent hover:shadow-[0_0_20px_var(--accent)] focus-visible:outline-2 focus-visible:outline-accent">
          {s.short}
        </motion.a>
      ))}
      <span className="h-24 w-px bg-gradient-to-b from-accent to-transparent" />
    </aside>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} {profile.name}. Crafted with code & curiosity.</p>
        <ul className="flex gap-5">
          {socials.map((s) => (<li key={s.name}><a href={s.url} target="_blank" rel="noreferrer" className="text-sm text-muted-foreground transition-colors hover:text-accent">{s.name}</a></li>))}
        </ul>
      </div>
    </footer>
  );
}
