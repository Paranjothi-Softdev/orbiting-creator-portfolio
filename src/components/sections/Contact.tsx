import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { MessageSentToast } from "@/components/site/MessageSentToast";
import { Reveal } from "@/components/site/Motion";
import { emailjsConfig, profile, socials } from "@/data/portfolio";

type Fields = { name: string; email: string; subject: string; message: string };
type SendState = "idle" | "sending" | "sent" | "error" | "unconfigured";
const emptyFields: Fields = { name: "", email: "", subject: "", message: "" };

export function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Enter a valid email address.";
  if (f.subject.trim().length < 3) e.subject = "Add a short subject.";
  if (f.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}

function getEmailJsConfig() {
  const serviceIdEnv = import.meta.env["VITE_EMAILJS_SERVICE_ID"] as string | undefined;
  const templateIdEnv = import.meta.env["VITE_EMAILJS_TEMPLATE_ID"] as string | undefined;
  const publicKeyEnv = import.meta.env["VITE_EMAILJS_PUBLIC_KEY"] as string | undefined;
  return {
    serviceId: serviceIdEnv === undefined ? emailjsConfig.serviceId : serviceIdEnv.trim(),
    templateId: templateIdEnv === undefined ? emailjsConfig.templateId : templateIdEnv.trim(),
    publicKey: publicKeyEnv === undefined ? emailjsConfig.publicKey : publicKeyEnv.trim(),
  };
}

export function ContactSection() {
  const [composeOpen, setComposeOpen] = useState(false);
  const [f, setF] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [state, setState] = useState<SendState>("idle");

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (state === "sending") return;
    const e = validate(f);
    setErrors(e);
    if (Object.keys(e).length) return;

    const { serviceId, templateId, publicKey } = getEmailJsConfig();
    if (!serviceId || !templateId || !publicKey) {
      setState("unconfigured");
      return;
    }

    setState("sending");
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: f.name.trim(),
          from_email: f.email.trim(),
          reply_to: f.email.trim(),
          subject: f.subject.trim(),
          message: f.message.trim(),
          to_email: profile.email,
          to_name: profile.name,
        },
        { publicKey },
      );
      setF(emptyFields);
      setState("sent");
      toast.custom((id) => <MessageSentToast id={id} />, { duration: 8000, id: "contact-message-sent" });
    } catch (error) {
      console.error("EmailJS could not send the contact message", error);
      setState("error");
    }
  };

  const input = (k: keyof Fields, label: string, type = "text", compact = false) => (
    <label className={compact ? `compose-row ${k === "message" ? "compose-body" : ""}` : "block"}>
      <span className={compact ? (k === "message" ? "sr-only" : "compose-label") : "mb-2 block text-sm text-muted-foreground"}>{label}</span>
      {k === "message" ? <textarea rows={compact ? 8 : 5} placeholder={compact ? "Write your message…" : undefined} className={compact ? "compose-input" : "field"} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errors[k]} />
        : <input type={type} className={compact ? "compose-input" : "field"} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errors[k]} />}
      {errors[k] && <motion.span initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-1 block text-sm text-destructive">{errors[k]}</motion.span>}
    </label>
  );

  const contactForm = (compact: boolean) => (
    <form noValidate onSubmit={submit} aria-busy={state === "sending"} className={compact ? "min-w-0" : "glass rounded-3xl p-8 shadow-[var(--shadow-glow)]"}>
            <div className={compact ? "" : "grid gap-5 sm:grid-cols-2"}>{input("name", "Full Name", "text", compact)}{input("email", "Email Address", "email", compact)}</div>
            <div className={compact ? "" : "mt-5 grid gap-5"}>{input("subject", "Subject", "text", compact)}{input("message", "Message", "text", compact)}</div>
            <div className={compact ? "compose-footer" : ""}>
              <button type="submit" disabled={state === "sending"} className={compact ? "compose-send" : "btn-hero mt-8 w-full justify-center"}>{state === "sending" ? "Sending…" : "Send Message →"}</button>
              {compact && <span className="text-xs text-muted-foreground">Delivered via EmailJS</span>}
            </div>
            {state === "sent" && <p role="status" className="sr-only">Message sent successfully. Thanks for reaching out!</p>}
            {state === "error" && <p role="alert" className="mt-4 text-center text-destructive">Your message could not be sent. Please try again or email {profile.email}.</p>}
            {state === "unconfigured" && <p role="alert" className="mt-4 text-center text-destructive">Email sending is not configured yet. Please email {profile.email} directly.</p>}
          </form>
  );

  return (
    <section id="contact" className="scroll-mt-28 py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="min-w-0">
          <p className="eyebrow mb-4">Contact</p>
          <h1 className="text-[clamp(2rem,10vw,3rem)] font-bold md:text-7xl">Let's <span className="text-gradient">Connect</span></h1>
          <p className="mt-6 text-lg text-muted-foreground">Have an opportunity, an idea, or just want to discuss technology? Feel free to reach out.</p>
          <Dialog open={composeOpen} onOpenChange={setComposeOpen}>
            <DialogTrigger asChild>
              <button type="button" aria-label={`Write a message to ${profile.email}`} className="contact-email-link mt-8 inline-block max-w-full cursor-pointer break-words text-left font-display text-[clamp(0.9rem,5vw,1.5rem)] text-accent">{profile.email}</button>
            </DialogTrigger>
            <DialogContent overlayClassName="z-[70]" className="gmail-compose z-[80] max-h-[90dvh] max-w-[calc(100%-2rem)] gap-0 overflow-y-auto rounded-xl border-0 p-0 sm:max-w-[560px]">
              <DialogHeader className="compose-header">
                <DialogTitle>New message</DialogTitle>
                <DialogDescription className="sr-only">Write and send a message directly to Paranjothi without leaving this page.</DialogDescription>
              </DialogHeader>
              <div className="px-5 pb-4">
                <div className="compose-recipient"><span className="compose-label">To</span><span className="compose-recipient-chip">{profile.email}</span></div>
                {contactForm(true)}
              </div>
            </DialogContent>
          </Dialog>
          <ul className="mt-8 flex flex-wrap gap-3">{socials.map((s) => <li key={s.name}><a href={s.url} target="_blank" rel="noreferrer" className="btn-glass !px-4 !py-2 text-sm">{s.name}</a></li>)}</ul>
        </Reveal>
        <Reveal delay={0.15} className="min-w-0">
          {!composeOpen && contactForm(false)}
        </Reveal>
      </div>
    </section>
  );
}
