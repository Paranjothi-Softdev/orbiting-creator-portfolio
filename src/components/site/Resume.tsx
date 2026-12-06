import { motion } from "framer-motion";
import { profile } from "@/data/portfolio";

export function ResumeLink() {
  if (!profile.resumeUrl) return <button disabled className="btn-glass" title="Resume coming soon">Resume coming soon</button>;
  return (
    <a href={profile.resumeUrl} download className="btn-glass group">
      <motion.span animate={{ y: [0, 3, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}>↓</motion.span> Download Resume
    </a>
  );
}

export function ResumeCard() {
  return (
    <div className="glass glow-border flex flex-col items-start justify-between gap-6 rounded-3xl p-8 md:flex-row md:items-center">
      <div>
        <p className="eyebrow">Resume</p>
        <h3 className="mt-2 text-2xl font-bold">{profile.name} — {profile.roles}</h3>
        <p className="mt-1 text-muted-foreground">{profile.resumeUrl ? "PDF · ready to download" : "The PDF will appear here once it's added."}</p>
      </div>
      <div className="flex gap-3">
        {profile.resumeUrl && <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-glass">Open PDF</a>}
        <ResumeLink />
      </div>
    </div>
  );
}
