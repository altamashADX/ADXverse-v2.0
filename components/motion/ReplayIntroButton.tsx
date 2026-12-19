"use client";

import { RotateCcw } from "lucide-react";

export function ReplayIntroButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("adxverse:replay-intro"))}
      className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#989EA8] transition-colors hover:text-[#E7C96D]"
    >
      <RotateCcw className="h-3 w-3" aria-hidden />
      <span>Replay Intro</span>
    </button>
  );
}
