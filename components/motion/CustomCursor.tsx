"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const inspectTarget = (el: Element | null) => {
      const cursorEl = el?.closest<HTMLElement>("[data-cursor]");
      if (cursorEl) {
        setLabel(cursorEl.dataset.cursor || "");
      } else if (el?.closest("a, button, summary")) {
        setLabel("•");
      } else {
        setLabel("");
      }
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      inspectTarget(e.target as Element | null);
    };

    // Clear or update contextual label when user scrolls without moving the mouse
    const onScroll = () => {
      if (mouseX < 0 || mouseY < 0) return;
      inspectTarget(document.elementFromPoint(mouseX, mouseY));
    };

    const onLeave = () => {
      setVisible(false);
      setLabel("");
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const expanded = label.length > 0;
  const hasWord = label.length > 1;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[70] hidden lg:block transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-out ${
          hasWord
            ? "h-16 w-16 border-[#D4AF37] bg-[#0D0D0D]/88 shadow-[0_6px_24px_rgba(0,0,0,0.35)] backdrop-blur-sm"
            : expanded
              ? "h-10 w-10 border-[#D4AF37]/85 bg-[#D4AF37]/10"
              : "h-7 w-7 border-[#D4AF37]/50 bg-transparent"
        }`}
      >
        {hasWord && (
          <span className="font-mono text-[9px] font-medium tracking-[0.14em] text-[#F2DA83]">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#D4AF37] transition-opacity duration-200 ${
          hasWord ? "opacity-0" : "opacity-100"
        }`}
      />
    </div>
  );
}
