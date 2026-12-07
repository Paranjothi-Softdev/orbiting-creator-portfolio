import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Boxes, Code2, Database, Network, type LucideIcon } from "lucide-react";
import { SectionHeading, TiltCard } from "@/components/site/Motion";
import { skills, codingProfiles } from "@/data/portfolio";
import bootstrapIcon from "@/assets/skill-icons/bootstrap.svg";
import css3Icon from "@/assets/skill-icons/css3.svg";
import dockerIcon from "@/assets/skill-icons/docker.svg";
import expressIcon from "@/assets/skill-icons/express.svg";
import figmaIcon from "@/assets/skill-icons/figma.svg";
import framerIcon from "@/assets/skill-icons/framer.svg";
import gitIcon from "@/assets/skill-icons/git.svg";
import githubIcon from "@/assets/skill-icons/github.svg";
import html5Icon from "@/assets/skill-icons/html5.svg";
import javascriptIcon from "@/assets/skill-icons/javascript.svg";
import javaIcon from "@/assets/skill-icons/java.svg";
import jupyterIcon from "@/assets/skill-icons/jupyter.svg";
import jsonWebTokensIcon from "@/assets/skill-icons/jsonwebtokens.svg";
import linuxIcon from "@/assets/skill-icons/linux.svg";
import mongodbIcon from "@/assets/skill-icons/mongodb.svg";
import mysqlIcon from "@/assets/skill-icons/mysql.svg";
import nodejsIcon from "@/assets/skill-icons/nodejs.svg";
import numpyIcon from "@/assets/skill-icons/numpy.svg";
import pandasIcon from "@/assets/skill-icons/pandas.svg";
import postgresqlIcon from "@/assets/skill-icons/postgresql.svg";
import postmanIcon from "@/assets/skill-icons/postman.svg";
import pythonIcon from "@/assets/skill-icons/python.svg";
import reactIcon from "@/assets/skill-icons/react.svg";
import scikitLearnIcon from "@/assets/skill-icons/scikitlearn.svg";
import tailwindIcon from "@/assets/skill-icons/tailwindcss.svg";
import tensorflowIcon from "@/assets/skill-icons/tensorflow.svg";
import typescriptIcon from "@/assets/skill-icons/typescript.svg";
import vercelIcon from "@/assets/skill-icons/vercel.svg";
import vscodeIcon from "@/assets/skill-icons/vscode.svg";

type SkillIcon =
  | { type: "image"; src: string }
  | { type: "lucide"; Icon: LucideIcon; color: string };

const skillIcons: Record<string, SkillIcon> = {
  HTML5: { type: "image", src: html5Icon },
  CSS3: { type: "image", src: css3Icon },
  JavaScript: { type: "image", src: javascriptIcon },
  "React.js": { type: "image", src: reactIcon },
  "Tailwind CSS": { type: "image", src: tailwindIcon },
  Bootstrap: { type: "image", src: bootstrapIcon },
  "Framer Motion": { type: "image", src: framerIcon },
  TypeScript: { type: "image", src: typescriptIcon },
  "Node.js": { type: "image", src: nodejsIcon },
  "Express.js": { type: "image", src: expressIcon },
  "REST APIs": { type: "lucide", Icon: Network, color: "#22D3EE" },
  JWT: { type: "image", src: jsonWebTokensIcon },
  Postman: { type: "image", src: postmanIcon },
  Python: { type: "image", src: pythonIcon },
  Java: { type: "image", src: javaIcon },
  "Data Structures": { type: "lucide", Icon: Boxes, color: "#8B5CF6" },
  MongoDB: { type: "image", src: mongodbIcon },
  SQL: { type: "lucide", Icon: Database, color: "#4479A1" },
  MySQL: { type: "image", src: mysqlIcon },
  PostgreSQL: { type: "image", src: postgresqlIcon },
  Git: { type: "image", src: gitIcon },
  GitHub: { type: "image", src: githubIcon },
  "VS Code": { type: "image", src: vscodeIcon },
  Vercel: { type: "image", src: vercelIcon },
  Figma: { type: "image", src: figmaIcon },
  Linux: { type: "image", src: linuxIcon },
  Docker: { type: "image", src: dockerIcon },
  NumPy: { type: "image", src: numpyIcon },
  pandas: { type: "image", src: pandasIcon },
  "scikit-learn": { type: "image", src: scikitLearnIcon },
  TensorFlow: { type: "image", src: tensorflowIcon },
  Jupyter: { type: "image", src: jupyterIcon },
};

function SkillIconView({ icon }: { icon: SkillIcon }) {
  if (icon.type === "image") {
    return <img src={icon.src} alt="" aria-hidden="true" className="h-7 w-7 object-contain" />;
  }
  const Icon = icon.Icon;
  return <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} style={{ color: icon.color }} />;
}


export function SkillsSection() {
  const [cat, setCat] = useState("All");
  const cats = ["All", ...skills.map((s) => s.category)];
  const items = skills.filter((s) => cat === "All" || s.category === cat).flatMap((s) => s.items.map((i) => ({ name: i, category: s.category })));
  return (
    <section id="skills" className="scroll-mt-28 py-20">
      <SectionHeading eyebrow="Toolkit" title="Skills I build with." text="A focused stack for building complete web products, end to end." />
      <div className="mb-10 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`relative rounded-full px-5 py-2 text-sm transition-colors ${cat === c ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            {cat === c && <motion.span layoutId="skill-pill" className="absolute inset-0 -z-10 rounded-full bg-primary" />}
            {c}
          </button>
        ))}
      </div>
      <motion.div layout className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {items.map((s, i) => {
            const icon = skillIcons[s.name] ?? { type: "lucide", Icon: Code2, color: "currentColor" };
            return (
              <motion.div key={s.category + s.name} layout initial={{ opacity: 0, scale: 0.8, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ delay: i * 0.04 }}>
                <TiltCard className="p-6">
                  <div className="flex flex-col items-start gap-3 min-[360px]:flex-row min-[360px]:items-center">
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 3 + (i % 3) }} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-muted">
                      <SkillIconView icon={icon} />
                    </motion.div>
                    <div className="min-w-0">
                      <h3 className="break-all text-base font-bold min-[360px]:text-lg">{s.name}</h3>
                      <p className="break-words font-mono text-xs text-muted-foreground">{s.category}</p>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
      <div className="mt-28">
        <SectionHeading eyebrow="Practice" title="Coding profiles" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {codingProfiles.map((p) => (
            <TiltCard key={p.platform} className="p-6">
              <h3 className="break-all text-base font-bold sm:text-xl">{p.platform}</h3>
              <p className="mt-1 font-mono text-xs text-cyan">
                {p.username && p.url
                  ? <a href={p.url} target="_blank" rel="noreferrer" className="profile-link hover:text-accent">{p.username}</a>
                  : p.username ?? "username coming soon"}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">{p.description}</p>
              {p.url && !p.username && <a href={p.url} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-accent">View profile →</a>}
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
