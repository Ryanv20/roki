"use client";

import type { FC } from "react";

type Props = {
  BackdropComponent?: FC;
};

const Backdrop: FC<Props> = ({ BackdropComponent }) => {
  return (
    <div className="w-full h-full flex items-center justify-center">
      {BackdropComponent ? (
        <BackdropComponent />
      ) : (
        // fallback placeholder
        <div className="w-64 h-64 rounded-full bg-gradient-to-br from-purple-500/30 to-blue-500/30 blur-3xl" />
      )}
    </div>
  );
};

export default Backdrop;
