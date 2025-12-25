"use client";

import { useState, type FC } from "react";
import Userinput from "./components/Userinput";
import Backdrop from "./components/Backdrop";
import Textoutput from "./components/Textoutput";

import { submitUserData } from "./service/service";
import { getBackdropForName } from "./service/backdropService";

export default function Main() {
  const [submitted, setSubmitted] = useState(false);
  const [BackdropComponent, setBackdropComponent] = useState<FC | null>(null);

  const handleSubmit = (data: { name: string }) => {
    submitUserData(data);

    const Selected = getBackdropForName(data.name);
    setBackdropComponent(() => Selected);
    setSubmitted(true);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black text-white flex">
      {/* LEFT: Backdrop */}
      <div className="w-1/2 h-full flex items-center justify-start pl-4">
        <Backdrop BackdropComponent={submitted ? BackdropComponent ?? undefined : undefined} />
      </div>

      {/* RIGHT: Textoutput */}
      <div className="w-1/2 h-full flex items-center justify-end pr-4 pointer-events-none">
        <Textoutput submitted={submitted} />
      </div>

      {/* INPUT centered */}
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <Userinput visible={!submitted} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
