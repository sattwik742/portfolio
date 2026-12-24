"use client";

import { motion } from "framer-motion";

interface TextGenerateEffectProps {
  words: string;
  className?: string;
}

/** Aceternity-inspired staggered word fade & subtle blur-to-sharp entrance */
export function TextGenerateEffect({
  words,
  className = "",
}: TextGenerateEffectProps) {
  const tokens = words.split(" ");

  return (
    <p className={className}>
      {tokens.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, filter: "blur(6px)", y: 4 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{
            duration: 0.38,
            delay: 0.14 + Math.min(idx * 0.018, 0.72),
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block will-change-[opacity,filter,transform]"
        >
          {word}
          {idx < tokens.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </p>
  );
}
