"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { DIVISIONS } from "@/content/divisions";
import { ADXVERSE } from "@/lib/site";
import { trackEvent } from "@/lib/analytics/events";

const NAV_LINKS = [
  { href: "/about", label: "The Group" },
  { href: "/businesses", label: "Businesses" },
  { href: "/industries", label: "Industries" },
  { href: "/projects", label: "Projects" },
  { href: "/insights", label: "Insights" },
  { href: "/locations/kolkata", label: "Kolkata" },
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

  const isHome = pathname === "/";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled || !isHome
            ? "border-b border-white/10 bg-[#08090B]/82 backdrop-blur-xl"
            : "bg-gradient-to-b from-[#08090B]/70 via-[#08090B]/28 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="font-display text-lg font-medium tracking-[0.26em] text-white transition-opacity hover:opacity-85 sm:text-[19px]"
            aria-label="ADXverse Home"
          >
            ADXVERSE
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13.5px] font-normal tracking-[0.02em] transition-colors ${
                    active
                      ? "text-[#E7C96D]"
                      : "text-[#D4D8E0] hover:text-white"
                  }`}
                >
                  {link.label}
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
              className="hidden items-center gap-1.5 rounded-full border border-white/35 bg-white/[0.04] px-5 py-2 text-[13px] font-medium text-white backdrop-blur-sm transition-all hover:border-[#D4AF37]/80 hover:bg-[#D4AF37]/10 sm:inline-flex"
            >
              <span>Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.03] text-white transition-colors hover:border-[#D4AF37]/70 hover:text-[#E7C96D]"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
        >
          <div className="flex h-full w-full max-w-md flex-col justify-between border-l border-white/12 bg-[#0B0D11] p-7 sm:p-9">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <span className="font-display text-base tracking-[0.24em] text-white">
                  ADXVERSE
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#C8CCD4] transition-colors hover:border-white/40 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>

              <div className="mt-7 space-y-1">
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#939AA6]">
                  Explore
                </p>
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between rounded-lg px-2 py-2.5 text-lg font-light text-[#E4E7EC] transition-colors hover:bg-white/[0.04] hover:text-[#E7C96D]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#646B78]" aria-hidden />
                  </Link>
                ))}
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
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#939AA6]">
                  Five Business Divisions
                </p>
                <div className="space-y-1.5">
                  {DIVISIONS.map((division) => (
                    <Link
                      key={division.slug}
                      href={`/businesses/${division.slug}`}
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-baseline justify-between rounded-md px-2 py-1.5 text-sm text-[#C8CCD4] transition-colors hover:bg-white/[0.04] hover:text-white"
                    >
                      <span>
                        <span className="mr-2 font-display text-xs text-[#D4AF37]">
                          {division.index}
                        </span>
                        {division.name}
                      </span>
                      <span className="truncate pl-3 text-xs text-[#646B78]">
                        {division.shortTagline}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-5 text-xs text-[#939AA6]">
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
