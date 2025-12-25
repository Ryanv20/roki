"use client";

import { motion } from "framer-motion";

interface Props {
  text: string;
  style: React.CSSProperties;
  stagger?: number; // milliseconds
}

export default function PerLetterText({ text, style, stagger = 50 }: Props) {
  return (
    <span style={{ display: "inline-block" }}>
      {text.split("").map((char, idx) => {
        const isSpace = char === " ";
        return (
          <motion.span
            key={idx}
            initial={{ opacity: 0, textShadow: "0 0 0 rgba(255,255,255,0)" }}
            animate={{
              opacity: 1,
              textShadow: isSpace ? undefined : style.textShadow,
              filter: isSpace ? undefined : style.filter,
            }}
            transition={{ delay: (stagger * idx) / 1000, duration: 0.3 }}
            style={{
              display: "inline-block",
              ...style,
              width: isSpace ? "0.4em" : undefined, // ensure space width
              background: "none", // avoid inheriting unwanted styles
            }}
          >
            {char}
          </motion.span>
        );
      })}
    </span>
  );
}
