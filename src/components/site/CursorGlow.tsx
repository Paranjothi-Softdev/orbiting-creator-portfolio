import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

// Soft glowing spotlight + ring that follow the mouse (hidden on touch devices).
export function CursorGlow() {
  const x = useMotionValue(-200), y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 400, damping: 30 }), sy = useSpring(y, { stiffness: 400, damping: 30 });
  const gx = useSpring(x, { stiffness: 80, damping: 20 }), gy = useSpring(y, { stiffness: 80, damping: 20 });
  const [on, setOn] = useState(false);
  const [hot, setHot] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setOn(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      setHot(!!(e.target as Element).closest?.("a,button,input,textarea,[role=button]"));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);
  if (!on) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div style={{ x: gx, y: gy }} className="cursor-spot absolute -left-[200px] -top-[200px] h-[400px] w-[400px] rounded-full" />
      <motion.div style={{ x: sx, y: sy }} animate={{ scale: hot ? 1.8 : 1 }} className="absolute -left-4 -top-4 h-8 w-8 rounded-full border border-accent mix-blend-screen shadow-[0_0_16px_var(--accent)]" />
      <motion.div style={{ x, y }} className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-cyan" />
    </div>
  );
}
