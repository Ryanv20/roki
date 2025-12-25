import data from "./data.json";

// Animation types
export type FramerAnimationConfig = {
  type: "framer";
  variant: "fade" | "slide" | "typing";
  duration?: number;
};

export type CssAnimationConfig = {
  type: "css";
  name: string;
  duration: string;
  easing?: string;
};

export type AnimationConfig = FramerAnimationConfig | CssAnimationConfig;

// Extended TextStyleConfig with glow + stagger
export interface TextStyleConfig {
  fontFamily: string;
  fontSize?: string;
  color?: string;
  fontWeight?: string | number;
  letterSpacing?: string;

  textShadow?: string;
  filter?: string;

  animation?: "typing" | "fade" | "slide";
  animationConfig?: AnimationConfig;

  stagger?: number; // milliseconds per letter
}

interface ChristmasData {
  specialNames: Record<string, { message: string; style: TextStyleConfig }>;
  male: string[];
  female: string[];
  neutral: string[];
}

interface MatchInput {
  name: string;
}

/**
 * Maps name to a poetic Christmas message + style + animation
 */
export function matchChristmasText({ name }: MatchInput): {
  message: string;
  styleConfig: TextStyleConfig;
} {
  if (!name) throw new Error("Name is required");

  const christmasData = data as ChristmasData;
  const normalizedName = name.trim().toLowerCase();

  // VIPs
  const special = christmasData.specialNames[normalizedName];
  if (special) return { message: special.message.replace("{name}", name), styleConfig: special.style };

  // All others
  const allMessages = [
    ...(christmasData.male || []),
    ...(christmasData.female || []),
    ...(christmasData.neutral || []),
  ];

  const randomMessage = allMessages[Math.floor(Math.random() * allMessages.length)] || `Hey ${name}, Merry Christmas!`;

  const randomStyles: TextStyleConfig[] = [
    {
      fontFamily: "Arial, sans-serif",
      fontSize: "1.2rem",
      color: "#fff",
      textShadow: "0 0 6px rgba(255,255,255,0.3)",
      filter: "drop-shadow(0 0 6px rgba(255,255,255,0.2))",
      animationConfig: { type: "framer", variant: "fade", duration: 1.2 },
      stagger: 50,
    },
    {
      fontFamily: "Verdana, sans-serif",
      fontSize: "1.2rem",
      color: "#ffcc00",
      textShadow: "0 0 8px rgba(255,204,0,0.5)",
      filter: "drop-shadow(0 0 8px rgba(255,204,0,0.4))",
      animationConfig: { type: "framer", variant: "slide", duration: 1.5 },
      stagger: 40,
    },
    {
      fontFamily: "Courier, monospace",
      fontSize: "1.2rem",
      color: "#00ffcc",
      textShadow: "0 0 10px rgba(0,255,204,0.6)",
      filter: "drop-shadow(0 0 10px rgba(0,255,204,0.4))",
      animationConfig: { type: "framer", variant: "typing", duration: 2 },
      stagger: 35,
    },
  ];

  const styleConfig = randomStyles[Math.floor(Math.random() * randomStyles.length)];

  return { message: randomMessage.replace("{name}", name), styleConfig };
}
