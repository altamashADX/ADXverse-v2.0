"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { DIVISIONS } from "@/content/divisions";
import { ADXVERSE } from "@/lib/site";
import { trackEvent } from "@/lib/analytics/events";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/businesses", label: "Businesses" },
  { href: "/industries", label: "Industries" },
  { href: "/projects", label: "Projects" },
  { href: "/insights", label: "Insights" },
];

export function Header() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  const isHome = pathname === "/";

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled || !isHome
            ? "border-b border-white/10 bg-[#0D0D0D]/88 backdrop-blur-xl"
            : "bg-gradient-to-b from-[#0D0D0D]/72 via-[#0D0D0D]/30 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-85"
            aria-label="ADXverse Home"
          >
            <span
              aria-hidden
              className="inline-flex h-7 w-7 items-center justify-center border border-[#D4AF37]/65 bg-[#D4AF37]/10"
            >
              <span className="h-2.5 w-2.5 rotate-45 border border-[#E7C96D]" />
            </span>
            <span className="font-display text-[17px] font-medium tracking-[0.14em] sm:text-[18px]">
              ADX<span className="font-light text-[#C5C5C5]">verse</span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_LINKS.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? "text-[#E7C96D]"
                      : "text-[#D4D8E0] hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -bottom-1.5 h-[1px] bg-[#D4AF37]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3.5">
            <Link
              href="/contact"
              onClick={() =>
                trackEvent("cta_click", {
                  cta_location: "header",
                  source_page: pathname,
                })
              }
              className="hidden items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.04] px-5 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-all hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070708] sm:inline-flex"
            >
              <span>Inquire</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition-colors hover:border-[#D4AF37]/70 hover:text-[#E7C96D] lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/72 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="ADXverse Site Navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-white/12 bg-[#0D0D0D] p-7 sm:p-9">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <span className="font-display text-base font-medium tracking-[0.14em] text-white">
                  ADX<span className="font-light text-[#C5C5C5]">verse</span>
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#C5C5C5] transition-colors hover:border-white/40 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>

              <div className="mt-7 space-y-1">
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#989EA8]">
                  Group Navigation
                </p>
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between rounded-lg px-2 py-2.5 text-lg font-light text-[#E4E7EC] transition-colors hover:bg-white/[0.04] hover:text-[#E7C96D]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#6C727D]" aria-hidden />
                  </Link>
                ))}
                <Link
                  href="/locations/kolkata"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2 py-2.5 text-lg font-light text-[#E4E7EC] transition-colors hover:bg-white/[0.04] hover:text-[#E7C96D]"
                >
                  <span>Kolkata Presence</span>
                  <ArrowUpRight className="h-4 w-4 text-[#6C727D]" aria-hidden />
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2 py-2.5 text-lg font-light text-[#E7C96D] transition-colors hover:bg-[#D4AF37]/10"
                >
                  <span>Contact</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#989EA8]">
                  Five Equal Divisions
                </p>
                <div className="space-y-1.5">
                  {DIVISIONS.map((division) => (
                    <Link
                      key={division.slug}
                      href={`/businesses/${division.slug}`}
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-baseline justify-between rounded-md px-2 py-2 text-sm text-[#C5C5C5] transition-colors hover:bg-white/[0.04] hover:text-white"
                    >
                      <span className="shrink-0">
                        <span className="mr-2 font-display text-xs text-[#D4AF37]">
                          {division.index}
                        </span>
                        {division.name}
                      </span>
                      <span className="truncate pl-3 text-xs text-[#6C727D]">
                        {division.shortTagline}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5 text-xs text-[#989EA8]">
              <p className="text-[#D4D8E0]">{ADXVERSE.contact.address.full}</p>
              <div className="mt-2 flex flex-wrap gap-4">
                <a
                  href={ADXVERSE.contact.phoneHref}
                  className="transition-colors hover:text-[#E7C96D]"
                >
                  {ADXVERSE.contact.phoneDisplay}
                </a>
                <a
                  href={ADXVERSE.contact.publicEmailHref}
                  className="transition-colors hover:text-[#E7C96D]"
                >
                  {ADXVERSE.contact.publicEmail}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
