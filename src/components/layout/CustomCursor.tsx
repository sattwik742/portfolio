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

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const ringX = useSpring(mouseX, { stiffness: 380, damping: 30, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 380, damping: 30, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) {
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

  const ringSize = pressed ? 24 : hovered ? 48 : 34;

  return (
    <>
      {/* Outer smooth trailing circular ring (theme-aware, no blend clipping) */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          borderColor: hovered ? "var(--accent)" : "var(--cursor-ring)",
          backgroundColor: hovered ? "var(--cursor-fill)" : "transparent",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          width: { type: "spring", stiffness: 360, damping: 28 },
          height: { type: "spring", stiffness: 360, damping: 28 },
          opacity: { duration: 0.15 },
        }}
        className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full border-[1.5px] transition-colors duration-150"
      />

      {/* Crisp solid center circular dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: hovered ? "var(--accent)" : "var(--cursor-dot)",
        }}
        animate={{
          scale: pressed ? 0.7 : hovered ? 0.65 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.12 }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 rounded-full"
      />
    </>
  );
}
