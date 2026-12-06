import { useRouterState } from "@tanstack/react-router";
import { ParticleField } from "./ParticleField";

const configs: Record<string, { density: number; link: number; hue: number }> = {
  "/": { density: 1, link: 140, hue: 0 }, "/about": { density: 0.6, link: 110, hue: 20 },
  "/skills": { density: 1.2, link: 100, hue: -20 }, "/projects": { density: 0.8, link: 160, hue: 30 },
  "/articles": { density: 0.5, link: 120, hue: 10 }, "/contact": { density: 0.7, link: 150, hue: -10 },
};

export function Backdrop() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const c = configs[path] ?? configs["/"]!;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-background">
      <div className="orb left-[-10%] top-[-10%] h-[45vw] w-[45vw] bg-primary" />
      <div className="orb bottom-[-15%] right-[-10%] h-[40vw] w-[40vw] bg-accent [animation-delay:-6s]" />
      <div className="orb left-[40%] top-[50%] h-[25vw] w-[25vw] bg-cyan opacity-20 [animation-delay:-12s]" />
      <div className="bg-grid absolute inset-0" />
      <div className="bg-noise absolute inset-0" />
      <ParticleField key={path} density={c.density} linkDistance={c.link} hueShift={c.hue} />
    </div>
  );
}
