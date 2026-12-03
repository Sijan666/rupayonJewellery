"use client";

import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-999 h-1 origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #b92f66 0%, #805d9f 50%, #b92f66 100%)",
      }}
    />
  );
}