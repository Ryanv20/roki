import type { FC } from "react";

import RyanBackdrop from "../components/backdrops/RyanBackdrop";
import RoniBackdrop from "../components/backdrops/RoniBackdrop"; // <-- new VIP
import RandomBackdrop1 from "../components/backdrops/RandomBackdrop1";

const vipMap: Record<string, FC> = {
  ryan: RyanBackdrop,
  r: RyanBackdrop,
  roni: RoniBackdrop, // <-- added
};

const randomPool: FC[] = [RandomBackdrop1];

export function getBackdropForName(name: string): FC {
  const key = name.trim().toLowerCase();

  if (vipMap[key]) return vipMap[key];

  if (randomPool.length === 0) {
    throw new Error("Random backdrop pool is empty");
  }

  const index = Math.floor(Math.random() * randomPool.length);
  return randomPool[index];
}
