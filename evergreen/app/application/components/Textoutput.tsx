"use client";

import { useEffect, useState } from "react";
import { getUserData } from "../service/service";
import { matchChristmasText, TextStyleConfig } from "../service/match";
import TextAnimationWrapper from "./TextAnimationWrapper";

type Props = { submitted: boolean };

export default function Textoutput({ submitted }: Props) {
  const [message, setMessage] = useState<string>("");
  const [styleConfig, setStyleConfig] = useState<TextStyleConfig>({
    fontFamily: "sans-serif",
    fontSize: "1.2rem",
    color: "#fff",
    animationConfig: { type: "framer", variant: "fade", duration: 1.2 },
  });

  useEffect(() => {
    if (!submitted) return;

    const user = getUserData();
    if (!user.name) return;

    const { message, styleConfig } = matchChristmasText({ name: user.name });
    setMessage(message);
    setStyleConfig(styleConfig);
  }, [submitted]);

  if (!message) return null;

  return (
    <div className="max-w-xl text-center flex flex-col gap-4 transition-opacity duration-500">
      <h1 className="text-3xl font-bold animate-fadeIn">Merry Christmas!</h1>
      <TextAnimationWrapper message={message} styleConfig={styleConfig} />
    </div>
  );
}
