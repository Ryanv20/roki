"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type Props = {
  onSubmit: (data: { name: string }) => void;
  visible: boolean;
};

export default function Userinput({ onSubmit, visible }: Props) {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    setSubmitted(true);
    onSubmit({ name });
  };

  return (
    <div
      className={`
        backdrop-blur-md bg-black/40 p-6 rounded-xl shadow-lg w-[320px]
        transition-all duration-500 ease-out
        ${visible && !submitted ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}
      `}
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="px-4 py-2 rounded bg-black/70 border border-white/20 focus:outline-none text-white"
        />

        <motion.button
          type="submit"
          whileHover={{ scale: 1.05, backgroundColor: "#fff" }}
          whileTap={{ scale: 0.95 }}
          className="py-2 rounded bg-white text-black font-semibold shadow-md hover:shadow-lg transition-all"
        >
          Continue
        </motion.button>
      </form>
    </div>
  );
}
