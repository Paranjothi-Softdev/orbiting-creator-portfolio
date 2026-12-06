import { Link } from "@tanstack/react-router";
import { Magnetic, Reveal } from "./Motion";

export function CTA() {
  return (
    <Reveal className="relative mt-32 overflow-hidden rounded-[2rem] glass p-10 text-center md:p-20">
      <div aria-hidden className="orb -left-20 -top-20 h-72 w-72 bg-primary" />
      <div aria-hidden className="orb -bottom-20 -right-20 h-72 w-72 bg-cyan [animation-delay:-8s]" />
      <div className="relative">
        <h2 className="mx-auto max-w-3xl text-4xl font-bold md:text-6xl">Have an Interesting <span className="text-gradient">Project</span> in Mind?</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">Let's collaborate, create something meaningful, and turn great ideas into reality.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Magnetic><Link to="/contact" className="btn-hero">Let's Talk →</Link></Magnetic>
          <Magnetic><Link to="/projects" className="btn-glass">Explore Projects</Link></Magnetic>
        </div>
      </div>
    </Reveal>
  );
}

