"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { UI_COPY } from "@/lib/site";

const SOLUTIONS_MENU = [
  {
    title: "CM MES Implementation",
    desc: "Greenfield deployments across v7.2, 8.x, 9.0 & 10.x",
    href: "/solutions#platform-implementation",
  },
  {
    title: "CM MES Templatization Solution",
    desc: "Global templates & rapid multi-site factory rollouts",
    href: "/solutions#templatization",
  },
  {
    title: "OneFab, Connect IoT & Fab Live",
    desc: "Augmented Reality, SPC, Maintenance & Labor Management",
    href: "/solutions#onefab-modules",
  },
  {
    title: "CM MES Upgrades & Migration",
    desc: "Release upgrades & legacy home-grown MES migration",
    href: "/solutions#upgrades-migrations",
  },
  {
    title: "CM MES Customization & Reporting",
    desc: "Upgrade-safe Angular UI, .NET services & eDHR/eBR",
    href: "/solutions#customization-extensions",
  },
  {
    title: "Post Go-Live Support & Training",
    desc: "Certified CM MES teams, hypercare & enablement",
    href: "/solutions#support-coe",
  },
];

const INDUSTRIES_MENU = [
  { title: "Semiconductor", href: "/industries#semiconductor" },
  { title: "Medical Devices", href: "/industries#medical-devices" },
  { title: "Electronics", href: "/industries#electronics" },
  { title: "Industrial Equipment & Clean Energy", href: "/industries#industrial-equipment" },
];

export default function Header() {
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const t = UI_COPY[locale];

  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"solutions" | "industries" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<"solutions" | "industries" | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setMobileSubmenu(null);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  const transparentOverHero = isHome && !scrolled && !mobileOpen;

  return (
    <header
      ref={headerRef}
      className={[
        "z-50 transition-all duration-300",
        isHome ? "fixed inset-x-0 top-0" : "sticky top-0",
        transparentOverHero
          ? "border-b border-white/10 bg-transparent"
          : "border-b border-slate-200 bg-white/95 shadow-[0_4px_20px_rgba(15,37,71,0.06)] backdrop-blur-md",
      ].join(" ")}
    >
      {/* Single Clean Navigation Row */}
      <div className="eu-container flex h-[74px] items-center justify-between gap-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0092d6]"
          onClick={() => {
            setOpenDropdown(null);
            setMobileOpen(false);
          }}
        >
          <div className="relative h-8 w-[144px] sm:h-9 sm:w-[162px]">
            <Image
              src={
                transparentOverHero
                  ? "/assets/logo/footer-logo.webp"
                  : "/assets/logo/Athenatec-Logo.png"
              }
              alt="Athena Technology Solutions Europe"
              fill
              sizes="165px"
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* Desktop Nav: Home -> About Athena -> CM MES Solutions -> Industries */}
        <nav
          aria-label="Primary Navigation"
          className={[
            "hidden lg:flex items-center gap-2 text-[13.5px] font-medium tracking-wide",
            transparentOverHero ? "text-white/85" : "text-slate-600",
          ].join(" ")}
        >
          <Link
            href="/"
            className={[
              "rounded-md px-3 py-2 transition-colors whitespace-nowrap",
              transparentOverHero
                ? isActive("/")
                  ? "text-white font-semibold bg-white/10"
                  : "hover:text-white hover:bg-white/10"
                : isActive("/")
                  ? "text-[#0f2547] font-semibold bg-slate-100/80"
                  : "hover:text-[#0f2547] hover:bg-slate-50",
            ].join(" ")}
          >
            {t.nav.home}
          </Link>

          <Link
            href="/about"
            className={[
              "rounded-md px-3 py-2 transition-colors whitespace-nowrap",
              transparentOverHero
                ? isActive("/about")
                  ? "text-white font-semibold bg-white/10"
                  : "hover:text-white hover:bg-white/10"
                : isActive("/about")
                  ? "text-[#0f2547] font-semibold bg-slate-100/80"
                  : "hover:text-[#0f2547] hover:bg-slate-50",
            ].join(" ")}
          >
            {t.nav.about}
          </Link>

          {/* Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("solutions")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/solutions"
              onClick={() => setOpenDropdown(null)}
              aria-expanded={openDropdown === "solutions"}
              className={[
                "inline-flex items-center gap-1 rounded-md px-3 py-2 transition-colors whitespace-nowrap",
                transparentOverHero
                  ? isActive("/solutions")
                    ? "text-white font-semibold bg-white/10"
                    : "hover:text-white hover:bg-white/10"
                  : isActive("/solutions")
                    ? "text-[#0f2547] font-semibold bg-slate-100/80"
                    : "hover:text-[#0f2547] hover:bg-slate-50",
              ].join(" ")}
            >
              <span>{t.nav.solutions}</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  openDropdown === "solutions"
                    ? "rotate-180 text-[#17ace4]"
                    : "opacity-70"
                }`}
              />
            </Link>

            {openDropdown === "solutions" && (
              <div className="absolute left-0 top-full pt-2 w-[430px]">
                <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-[0_20px_50px_rgba(15,37,71,0.16)]">
                  <div className="grid grid-cols-1 gap-0.5">
                    {SOLUTIONS_MENU.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="group flex items-center justify-between rounded-lg px-3.5 py-2.5 transition hover:bg-[#f8fafc]"
                      >
                        <div>
                          <div className="text-[13.5px] font-semibold text-[#0f2547] group-hover:text-[#0092d6] transition-colors">
                            {item.title}
                          </div>
                          <div className="text-xs text-slate-500">{item.desc}</div>
                        </div>
                        <ArrowRight
                          size={14}
                          className="text-slate-400 opacity-0 transition group-hover:translate-x-0.5 group-hover:text-[#0092d6] group-hover:opacity-100"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Industries Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("industries")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/industries"
              onClick={() => setOpenDropdown(null)}
              aria-expanded={openDropdown === "industries"}
              className={[
                "inline-flex items-center gap-1 rounded-md px-3 py-2 transition-colors whitespace-nowrap",
                transparentOverHero
                  ? isActive("/industries")
                    ? "text-white font-semibold bg-white/10"
                    : "hover:text-white hover:bg-white/10"
                  : isActive("/industries")
                    ? "text-[#0f2547] font-semibold bg-slate-100/80"
                    : "hover:text-[#0f2547] hover:bg-slate-50",
              ].join(" ")}
            >
              <span>{t.nav.industries}</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  openDropdown === "industries"
                    ? "rotate-180 text-[#17ace4]"
                    : "opacity-70"
                }`}
              />
            </Link>

            {openDropdown === "industries" && (
              <div className="absolute left-0 top-full pt-2 w-[310px]">
                <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-[0_20px_50px_rgba(15,37,71,0.16)]">
                  {INDUSTRIES_MENU.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center justify-between rounded-lg px-3.5 py-2.5 text-[13.5px] font-medium text-slate-700 transition hover:bg-[#f8fafc] hover:text-[#0092d6]"
                    >
                      <span>{item.title}</span>
                      <ArrowRight size={13} className="opacity-50" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Desktop Region Switcher + CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <div
            role="group"
            aria-label="Region site switcher"
            className={[
              "inline-flex items-center rounded-full border p-0.5 text-[12px] font-semibold transition",
              transparentOverHero
                ? "border-white/25 bg-white/10 text-white/85 backdrop-blur-sm"
                : "border-slate-200 bg-slate-100 text-slate-600",
            ].join(" ")}
          >
            <a
              href="https://athenatec-hero-web-nextjs.vercel.app/"
              className={[
                "rounded-full px-3 py-1 transition",
                transparentOverHero
                  ? "hover:bg-white/15 hover:text-white"
                  : "hover:bg-white hover:text-[#0f2547]",
              ].join(" ")}
            >
              USA
            </a>
            <span
              aria-current="page"
              className={[
                "rounded-full px-3 py-1",
                transparentOverHero
                  ? "bg-[#0092d6] text-white shadow-sm"
                  : "bg-[#0f2547] text-white shadow-sm",
              ].join(" ")}
            >
              Europe
            </span>
          </div>

          <Link
            href="/contact"
            className={[
              "inline-flex items-center gap-2 whitespace-nowrap rounded-sm px-4 py-2.5 text-[13px] font-semibold transition",
              transparentOverHero
                ? "bg-[#0092d6] text-white hover:bg-[#17ace4]"
                : "bg-[#0f2547] text-white hover:bg-[#0092d6]",
            ].join(" ")}
          >
            <span>{t.nav.contact}</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className={[
            "flex h-10 w-10 items-center justify-center rounded-md border lg:hidden transition cursor-pointer",
            transparentOverHero
              ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
              : "border-slate-200 bg-white text-[#0f2547] hover:bg-slate-50",
          ].join(" ")}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="eu-container py-4 space-y-3">
            <nav className="flex flex-col gap-1 text-sm font-medium text-slate-700">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 hover:bg-slate-50"
              >
                {t.nav.home}
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 hover:bg-slate-50"
              >
                {t.nav.about}
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileSubmenu((prev) => (prev === "solutions" ? null : "solutions"))
                  }
                  className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left hover:bg-slate-50"
                >
                  <span>{t.nav.solutions}</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      mobileSubmenu === "solutions" ? "rotate-180 text-[#0092d6]" : ""
                    }`}
                  />
                </button>
                {mobileSubmenu === "solutions" && (
                  <div className="ml-3 flex flex-col gap-1 border-l border-slate-200 pl-3 py-1">
                    <Link
                      href="/solutions"
                      onClick={() => setMobileOpen(false)}
                      className="py-1.5 text-xs font-semibold text-[#0092d6]"
                    >
                      All CM MES Solutions
                    </Link>
                    {SOLUTIONS_MENU.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="py-1.5 text-xs text-slate-600 hover:text-[#0f2547]"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileSubmenu((prev) => (prev === "industries" ? null : "industries"))
                  }
                  className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left hover:bg-slate-50"
                >
                  <span>{t.nav.industries}</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      mobileSubmenu === "industries" ? "rotate-180 text-[#0092d6]" : ""
                    }`}
                  />
                </button>
                {mobileSubmenu === "industries" && (
                  <div className="ml-3 flex flex-col gap-1 border-l border-slate-200 pl-3 py-1">
                    <Link
                      href="/industries"
                      onClick={() => setMobileOpen(false)}
                      className="py-1.5 text-xs font-semibold text-[#0092d6]"
                    >
                      All Industries
                    </Link>
                    {INDUSTRIES_MENU.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="py-1.5 text-xs text-slate-600 hover:text-[#0f2547]"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div
                role="group"
                aria-label="Region site switcher"
                className="mt-2 grid grid-cols-2 rounded-md border border-slate-200 bg-slate-100 p-1 text-center text-xs font-semibold"
              >
                <a
                  href="https://athenatec-hero-web-nextjs.vercel.app/"
                  onClick={() => setMobileOpen(false)}
                  className="rounded py-2 text-slate-600 transition hover:bg-white hover:text-[#0f2547]"
                >
                  USA
                </a>
                <span
                  aria-current="page"
                  className="rounded bg-[#0f2547] py-2 text-white shadow-sm"
                >
                  Europe
                </span>
              </div>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-md bg-[#0f2547] py-3 text-sm font-semibold text-white"
              >
                <span>{t.nav.contact}</span>
                <ArrowRight size={15} />
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
