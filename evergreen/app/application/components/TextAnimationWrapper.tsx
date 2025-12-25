"use client";

import { motion } from "framer-motion";
import type { TextStyleConfig, AnimationConfig, FramerAnimationConfig, CssAnimationConfig } from "../service/match";
import PerLetterText from "./PerLetterText";

interface Props {
  message: string;
  styleConfig: TextStyleConfig;
}

export default function TextAnimationWrapper({ message, styleConfig }: Props) {
  const animationConfig = styleConfig.animationConfig;

  const isFramer = (cfg?: AnimationConfig): cfg is FramerAnimationConfig => cfg?.type === "framer";
  const isCss = (cfg?: AnimationConfig): cfg is CssAnimationConfig => cfg?.type === "css";

  const variant = isFramer(animationConfig) ? animationConfig.variant : "fade";
  const duration = isFramer(animationConfig) ? animationConfig.duration ?? 1.5 : 1.5;

  const motionVariants = {
    fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
    slide: { hidden: { x: -40, opacity: 0 }, visible: { x: 0, opacity: 1 } },
    typing: { hidden: { width: 0, opacity: 1 }, visible: { width: "100%", opacity: 1 } },
  } as const;

  const selectedVariant = motionVariants[variant];

  const baseGlow = {
    textShadow: "0 0 6px rgba(255,255,255,0.18)",
    filter: "drop-shadow(0 0 6px rgba(255,255,255,0.12))",
  };

  const style: React.CSSProperties = {
    ...baseGlow,
    fontFamily: styleConfig.fontFamily,
    fontSize: styleConfig.fontSize,
    color: styleConfig.color,
    fontWeight: styleConfig.fontWeight,
    letterSpacing: styleConfig.letterSpacing,
    textShadow: styleConfig.textShadow ?? baseGlow.textShadow,
    filter: styleConfig.filter ?? baseGlow.filter,
    overflow: variant === "typing" ? "hidden" : undefined,
    whiteSpace: variant === "typing" ? "nowrap" : undefined,
    display: "inline-block",
    animation: isCss(animationConfig)
      ? `${animationConfig.name} ${animationConfig.duration} ${animationConfig.easing ?? "ease-out"} forwards`
      : undefined,
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={selectedVariant}
      transition={{ duration }}
      style={style}
    >
      <PerLetterText text={message} style={style} stagger={styleConfig.stagger ?? 50} />
    </motion.div>
  );
}
