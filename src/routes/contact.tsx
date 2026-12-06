import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { Page, Reveal } from "@/components/site/Motion";
import { profile, socials } from "@/data/portfolio";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — Paranjothi" }, { name: "description", content: "Get in touch with Paranjothi about opportunities, ideas or technology." }, { property: "og:title", content: "Contact — Paranjothi" }, { property: "og:description", content: "Get in touch with Paranjothi about opportunities, ideas or technology." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Contact,
});

type Fields = { name: string; email: string; subject: string; message: string };
export function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Enter a valid email address.";
  if (f.subject.trim().length < 3) e.subject = "Add a short subject.";
  if (f.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}

function Contact() {
  const [f, setF] = useState<Fields>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(f); setErrors(e);
    if (Object.keys(e).length) return;
    setState("sending");
    const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`);
    setTimeout(() => { window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.subject)}&body=${body}`; setState("sent"); }, 600);
  };
  const input = (k: keyof Fields, label: string, type = "text") => (
    <label className="block">
      <span className="mb-2 block text-sm text-muted-foreground">{label}</span>
      {k === "message" ? <textarea rows={5} className="field" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errors[k]} />
        : <input type={type} className="field" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errors[k]} />}
      {errors[k] && <motion.span initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-1 block text-sm text-destructive">{errors[k]}</motion.span>}
    </label>
  );
  return (
    <Page kind="contact">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <p className="eyebrow mb-4">Contact</p>
          <h1 className="text-5xl font-bold md:text-7xl">Let's <span className="text-gradient">Connect</span></h1>
          <p className="mt-6 text-lg text-muted-foreground">Have an opportunity, an idea, or just want to discuss technology? Feel free to reach out.</p>
          <a href={`mailto:${profile.email}`} className="mt-8 inline-block font-display text-2xl text-accent hover:underline">{profile.email}</a>
          <ul className="mt-8 flex flex-wrap gap-3">{socials.map((s) => <li key={s.name}><a href={s.url} target="_blank" rel="noreferrer" className="btn-glass !px-4 !py-2 text-sm">{s.name}</a></li>)}</ul>
        </Reveal>
        <Reveal delay={0.15}>
          <form noValidate onSubmit={submit} className="glass rounded-3xl p-8 shadow-[var(--shadow-glow)]">
            <div className="grid gap-5 sm:grid-cols-2">{input("name", "Full Name")}{input("email", "Email Address", "email")}</div>
            <div className="mt-5 grid gap-5">{input("subject", "Subject")}{input("message", "Message")}</div>
            <button type="submit" disabled={state === "sending"} className="btn-hero mt-8 w-full justify-center">{state === "sending" ? "Opening your email app…" : "Send Message →"}</button>
            {state === "sent" && <p role="status" className="mt-4 text-center text-cyan">Your email app should open with the message ready to send.</p>}
          </form>
        </Reveal>
      </div>
    </Page>
  );
}
