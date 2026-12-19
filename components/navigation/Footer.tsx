import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { DIVISIONS } from "@/content/divisions";
import { ADXVERSE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07080A] text-[#C8CCD4]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="font-display text-lg font-medium tracking-[0.26em] text-white"
            >
              ADXVERSE
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#939AA6]">
              A technology, creativity and engineering group operating through
              five connected divisions. Focused on Kolkata and Eastern India,
              with ambitions across India.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href={ADXVERSE.contact.address.mapSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-[#C8CCD4] transition-colors hover:text-[#E7C96D]"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden />
                <span>{ADXVERSE.contact.address.full}</span>
              </a>
              <a
                href={ADXVERSE.contact.phoneHref}
                className="flex items-center gap-2.5 text-[#C8CCD4] transition-colors hover:text-[#E7C96D]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden />
                <span>{ADXVERSE.contact.phoneDisplay}</span>
              </a>
              <a
                href={ADXVERSE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#C8CCD4] transition-colors hover:text-[#E7C96D]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden />
                <span>WhatsApp: {ADXVERSE.contact.phoneDisplay}</span>
              </a>
              <a
                href={ADXVERSE.contact.publicEmailHref}
                className="flex items-center gap-2.5 text-[#C8CCD4] transition-colors hover:text-[#E7C96D]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden />
                <span>{ADXVERSE.contact.publicEmail}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-medium uppercase tracking-[0.2em] text-[#E7C96D]">
              Business Divisions
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {DIVISIONS.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/businesses/${d.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-medium uppercase tracking-[0.2em] text-[#E7C96D]">
              Group
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About ADXverse
                </Link>
              </li>
              <li>
                <Link href="/businesses" className="transition-colors hover:text-white">
                  Our Businesses
                </Link>
              </li>
              <li>
                <Link href="/industries" className="transition-colors hover:text-white">
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link href="/projects" className="transition-colors hover:text-white">
                  Projects &amp; Delivery Blueprints
                </Link>
              </li>
              <li>
                <Link href="/insights" className="transition-colors hover:text-white">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/locations/kolkata" className="transition-colors hover:text-white">
                  Kolkata Presence
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-medium uppercase tracking-[0.2em] text-[#E7C96D]">
              Connect
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Discuss a Project
                </Link>
              </li>
              <li>
                <a
                  href={ADXVERSE.contact.directEmailHref}
                  className="transition-colors hover:text-white"
                >
                  {ADXVERSE.contact.directEmail}
                </a>
              </li>
              <li>
                <Link href="/privacy-policy" className="transition-colors hover:text-white">
                  Privacy &amp; AI Notice
                </Link>
              </li>
              <li>
                <Link href="/llms.txt" className="transition-colors hover:text-white">
                  llms.txt
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#646B78] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {ADXVERSE.name}. All rights reserved.</p>
          <p>
            Technology · Creativity · Engineering — Kolkata, West Bengal, India
          </p>
        </div>
      </div>
    </footer>
  );
}
