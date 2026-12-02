"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { UI_COPY, SITE_INFO } from "@/lib/site";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/athena-technology-solutions",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/athena_tec",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@AthenaTec",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const { locale } = useLocale();
  const t = UI_COPY[locale].footer;

  const openCookiePrefs = () => {
    window.dispatchEvent(new CustomEvent("athena-open-cookie-prefs"));
  };

  return (
    <footer className="border-t border-slate-200 bg-[#0b1930] text-white">
      <div className="eu-container py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand & EU Legal Entity */}
          <div className="space-y-5 lg:col-span-4">
            <div className="relative h-10 w-[166px]">
              <Image
                src="/assets/logo/footer-logo.webp"
                alt="Athena Technology Solutions Europe"
                fill
                sizes="166px"
                className="object-contain object-left"
              />
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              {t.tagline}
            </p>

            <div className="space-y-1.5 border-t border-white/10 pt-4 text-sm text-slate-300">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7dd7f7]">
                <MapPin size={13} className="shrink-0" />
                <span>{t.euHubTitle}</span>
              </p>
              <p className="font-semibold text-white">{SITE_INFO.legalEntity}</p>
              <p className="text-xs text-slate-300">
                {SITE_INFO.addressLine1}, {SITE_INFO.addressLine2}
              </p>
              <p className="text-xs text-slate-300">{SITE_INFO.postalCity}</p>
              <p className="text-xs text-slate-400">NIPC: {SITE_INFO.nipc}</p>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-white/5 text-slate-300 transition hover:border-[#17ace4] hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Critical Manufacturing Practice */}
          <div className="space-y-4 lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              {t.solutionsTitle}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/solutions#platform-implementation"
                  className="transition hover:text-[#7dd7f7]"
                >
                  CM MES Implementation
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions#templatization"
                  className="transition hover:text-[#7dd7f7]"
                >
                  Templatization Solution
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions#onefab-modules"
                  className="transition hover:text-[#7dd7f7]"
                >
                  OneFab, Connect IoT &amp; Fab Live
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions#upgrades-migrations"
                  className="transition hover:text-[#7dd7f7]"
                >
                  Upgrades &amp; Legacy Migration
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions#customization-extensions"
                  className="transition hover:text-[#7dd7f7]"
                >
                  Customization &amp; Reporting
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              {t.companyTitle}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/" className="transition hover:text-[#7dd7f7]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-[#7dd7f7]">
                  About Athena
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="transition hover:text-[#7dd7f7]">
                  CM MES Solutions
                </Link>
              </li>
              <li>
                <Link href="/industries" className="transition hover:text-[#7dd7f7]">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#7dd7f7]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div className="space-y-4 lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              {t.contactTitle}
            </h4>
            <div className="space-y-3 text-sm text-slate-300">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Inquiries
                </p>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="mt-1 inline-flex items-center gap-2 text-slate-200 transition hover:text-[#7dd7f7]"
                >
                  <Mail size={14} className="text-[#17ace4]" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Global Office
                </p>
                <a
                  href="tel:+15106870900"
                  className="mt-1 inline-flex items-center gap-2 text-slate-200 transition hover:text-[#7dd7f7]"
                >
                  <Phone size={14} className="text-[#17ace4]" />
                  <span>{SITE_INFO.usPhone}</span>
                </a>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#0b1930] transition hover:bg-[#17ace4] hover:text-white"
                >
                  <span>Discuss a CM MES Project</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {t.rights}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/privacy-policy" className="transition hover:text-white">
              {t.privacy}
            </Link>
            <Link href="/terms-of-use" className="transition hover:text-white">
              {t.terms}
            </Link>
            <button
              type="button"
              onClick={openCookiePrefs}
              className="cursor-pointer transition hover:text-white"
            >
              {t.cookieSettings}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
