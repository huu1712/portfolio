"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const ringX = useSpring(mouseX, { stiffness: 220, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 220, damping: 28, mass: 0.5 });

  const [variant, setVariant] = useState<"default" | "hover">("default");
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) {
      document.body.classList.remove("cursor-custom");
      return;
    }
    document.body.classList.add("cursor-custom");

    const onMove = (e: MouseEvent) => {
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      });
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const interactive = t.closest(
        'a, button, [role="button"], [data-cursor="hover"], input, textarea, select, label'
      );
      setVariant(interactive ? "hover" : "default");
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.body.classList.remove("cursor-custom");
    };
  }, [mouseX, mouseY]);

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[70] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
        style={{ x: mouseX, y: mouseY }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[69] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/60"
        style={{ x: ringX, y: ringY }}
        animate={{
          height: variant === "hover" ? 56 : 32,
          width: variant === "hover" ? 56 : 32,
          backgroundColor:
            variant === "hover"
              ? "rgba(174,255,0,0.10)"
              : "rgba(174,255,0,0.00)",
          boxShadow:
            variant === "hover"
              ? "0 0 30px 4px rgba(174,255,0,0.35)"
              : "0 0 20px 0px rgba(174,255,0,0.20)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
      />
    </>
  );
}
