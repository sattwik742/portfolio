"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const INTERACTIVE_SELECTOR =
  'a, button, [role="tab"], [role="button"], input, textarea, select, label';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      setEnabled(true);
    });
    document.body.classList.add("custom-cursor-active");

    function handleMove(e: PointerEvent) {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as Element | null;
      setHovered(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    }

    function handleDown() {
      setPressed(true);
    }

    function handleUp() {
      setPressed(false);
    }

    function handleLeave() {
      setVisible(false);
    }

    function handleEnter() {
      setVisible(true);
    }

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);
    document.documentElement.addEventListener("mouseenter", handleEnter);

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      document.documentElement.removeEventListener("mouseenter", handleEnter);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const ringSize = pressed ? 22 : hovered ? 40 : 28;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[200] overflow-hidden"
    >
      {/* Trailing circular ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          backgroundColor: hovered
            ? "rgba(255, 255, 255, 0.14)"
            : "rgba(255, 255, 255, 0)",
        }}
        transition={{
          width: { type: "spring", stiffness: 360, damping: 28 },
          height: { type: "spring", stiffness: 360, damping: 28 },
          opacity: { duration: 0.15 },
          backgroundColor: { duration: 0.18 },
        }}
        className="fixed top-0 left-0 rounded-full border border-white mix-blend-difference"
      />

      {/* Crisp center circular dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: pressed ? 0.65 : hovered ? 0.55 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-white mix-blend-difference"
      />
    </div>
  );
}
