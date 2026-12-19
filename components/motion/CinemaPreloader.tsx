"use client";

import { useEffect, useState } from "react";

export function CinemaPreloader() {
  const [phase, setPhase] = useState<"visible" | "lifting" | "done">("done");
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem("adxverse_intro_seen") === "1") return;
      sessionStorage.setItem("adxverse_intro_seen", "1");
    } catch {
      return;
    }

    const startRaf = window.requestAnimationFrame(() => setPhase("visible"));
    const start = performance.now();
    const duration = 760;
    let tickRaf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));
      if (progress < 1) {
        tickRaf = window.requestAnimationFrame(tick);
      } else {
        setPhase("lifting");
        window.setTimeout(() => setPhase("done"), 620);
      }
    };

    tickRaf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(startRaf);
      window.cancelAnimationFrame(tickRaf);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-between bg-[#070708] px-8 py-10 text-[#F2EFE9] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "lifting" ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex w-full max-w-[1600px] items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-[#787E8A]">
        <span>ADXverse</span>
        <span>Kolkata · 22.57° N</span>
      </div>

      <div className="flex flex-col items-center gap-6">
        <div className="flex h-12 w-12 items-center justify-center border border-[#D4AF37]/70 bg-[#D4AF37]/10">
          <div className="h-4 w-4 rotate-45 border border-[#F2DA83]" />
        </div>
        <p className="font-display text-3xl font-light tracking-[0.18em] sm:text-4xl">
          ADX<span className="font-serif italic tracking-normal text-[#E7C96D]">verse</span>
        </p>
        <div className="h-[1px] w-48 overflow-hidden bg-white/15">
          <div
            className="h-full bg-gradient-to-r from-[#D4AF37] to-[#F5E096]"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>

      <div className="flex w-full max-w-[1600px] items-center justify-between font-mono text-[11px] tracking-[0.2em]">
        <span className="text-[#787E8A]">INITIALISING ECOSYSTEM</span>
        <span className="text-[#E7C96D]">{String(count).padStart(3, "0")}%</span>
      </div>
    </div>
  );
}
