import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  PenTool,
  ShieldCheck,
  TrendingUp,
  Wrench,
} from "lucide-react";
import HomeHero from "./components/HomeHero";
import WhatWeDoSection from "./components/WhatWeDoSection";
import ServicesArcShowcase from "./components/ServicesArcShowcase";
import IndustryExpertiseCarousel from "./components/IndustryExpertiseCarousel";
import ClientOutcomesSlider from "./components/ClientOutcomesSlider";
import EuFaqSection from "./components/EuFaqSection";
import {
  CLIENT_LOGOS,
  CM_AWARDS,
  CM_MODULES,
  CM_ROLES,
  DELIVERY_PHASES,
} from "./data/euContent";
import { SITE_INFO } from "@/lib/site";

const PHASE_ICONS: Record<string, typeof Compass> = {
  Discover: Compass,
  Design: PenTool,
  Build: Wrench,
  Validate: ShieldCheck,
  Scale: TrendingUp,
};

export default function HomePage() {
  return (
    <>
      {/* 1. Full-Bleed Video Hero */}
      <HomeHero />

      {/* 2. Trusted Manufacturing Leaders (Single-Line Marquee) */}
      <section className="border-b border-slate-200 bg-white py-8 sm:py-10">
        <div className="eu-container">
          <p className="mb-5 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
            Trusted by Global &amp; European Manufacturing Leaders
          </p>
          <div className="eu-marquee-wrapper relative overflow-hidden">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-20 bg-gradient-to-r from-white to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-20 bg-gradient-to-l from-white to-transparent"
            />
            <div className="eu-marquee-track">
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
                <div
                  key={`${logo.name}-${idx}`}
                  aria-hidden={idx >= CLIENT_LOGOS.length}
                  className="flex h-16 shrink-0 items-center justify-center px-6 sm:px-9"
                >
                  <Image
                    src={logo.src}
                    alt={idx < CLIENT_LOGOS.length ? logo.name : ""}
                    width={170}
                    height={56}
                    className="h-10 sm:h-12 w-auto max-w-[165px] object-contain opacity-90 transition hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Critical Manufacturing Practice */}
      <WhatWeDoSection />

      {/* 4. Critical Manufacturing Platform Overview & Partner Awards */}
      <section className="border-b border-slate-200 bg-white py-20">
        <div className="eu-container grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
              <span className="h-px w-6 bg-[#0092d6]" />
              <span>Critical Manufacturing Premier Partner</span>
            </div>

            <h2 className="text-3xl font-bold leading-tight text-[#0f2547] sm:text-4xl">
              An Industry 4.0 Hub Built for Complex High-Tech Manufacturing
            </h2>

            <p className="text-base leading-relaxed text-slate-600">
              Through our European entity in Moreira, Maia (Porto)—
              <strong className="font-semibold text-[#0f2547]">{SITE_INFO.legalEntity}</strong>—and
              our dedicated Critical Manufacturing Center of Excellence, Athena delivers certified
              CM MES implementations across{" "}
              <strong className="font-semibold text-[#0f2547]">v7.2, 8.x, 9.0 &amp; 10.x</strong>.
            </p>

            {/* Modules Pill Strip */}
            <div className="space-y-2.5 pt-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Critical Manufacturing Platform Modules
              </p>
              <div className="flex flex-wrap gap-2">
                {CM_MODULES.map((mod) => (
                  <span
                    key={mod}
                    className="rounded-md border border-slate-200 bg-[#f8fafc] px-3 py-1.5 text-xs font-semibold text-[#0f2547]"
                  >
                    {mod}
                  </span>
                ))}
              </div>
            </div>

            {/* Awards Strip */}
            <div className="grid gap-3 border-t border-slate-100 pt-5 sm:grid-cols-2">
              {CM_AWARDS.map((award) => (
                <div
                  key={award.title}
                  className="flex items-start gap-3 rounded-lg border border-slate-200 bg-[#f8fafc] p-4"
                >
                  <Award size={18} className="mt-0.5 shrink-0 text-[#0092d6]" />
                  <div>
                    <p className="text-xs font-bold text-[#0f2547]">
                      {award.title} ({award.year})
                    </p>
                    <p className="text-[11px] text-slate-500">Awarded by {award.issuer}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 rounded-md bg-[#0f2547] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0092d6]"
              >
                <span>Explore CM MES Solutions</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-[#0f2547] transition hover:border-[#0f2547]"
              >
                <span>Discuss a CM MES Project</span>
              </Link>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#f8fafc] p-2.5 shadow-[0_12px_36px_rgba(15,37,71,0.06)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0f2547]">
                <Image
                  src="/assets/images/CMC.webp"
                  alt="Critical Manufacturing Premier Services Partner"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="px-3 pt-3.5 pb-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0092d6]">
                  Certified Athena CM Practice
                </p>
                <p className="text-sm font-semibold text-[#0f2547]">
                  Americas · APAC · EMEA Delivery Coverage
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Certified CM MES Team Roles
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {CM_ROLES.map((role) => (
                  <div key={role} className="flex items-center gap-2 text-xs font-medium text-[#0f2547]">
                    <CheckCircle2 size={14} className="shrink-0 text-[#0092d6]" />
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive CM MES Solutions Selector */}
      <ServicesArcShowcase linkToDetailsPage />

      {/* 6. ISO 9001 CM MES Execution Lifecycle */}
      <section className="border-b border-slate-200 bg-white py-20">
        <div className="eu-container">
          <div className="mb-12 max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
              <span className="h-px w-6 bg-[#0092d6]" />
              <span>Delivery Methodology</span>
            </div>
            <h2 className="text-3xl font-bold text-[#0f2547] sm:text-4xl">
              ISO 9001 CM MES Execution Lifecycle
            </h2>
          </div>

          <div className="grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-5">
            {DELIVERY_PHASES.map((phase) => {
              const PhaseIcon = PHASE_ICONS[phase.title] ?? Compass;
              return (
                <div key={phase.title} className="bg-white p-6 transition hover:bg-[#f8fafc]">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#f8fafc] text-[#0092d6]">
                    <PhaseIcon size={18} />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#0f2547]">{phase.title}</h3>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600">
                    {phase.items.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#0092d6]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Industry Focus */}
      <IndustryExpertiseCarousel />

      {/* 8. Client Outcomes */}
      <section className="bg-white py-20">
        <div className="eu-container">
          <div className="mb-12 space-y-2 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
              Client Outcomes
            </p>
            <h2 className="text-3xl font-bold text-[#0f2547] sm:text-4xl">
              What Manufacturing Leaders Say
            </h2>
          </div>

          <ClientOutcomesSlider />
        </div>
      </section>

      {/* 9. Minimalist European Corporate CTA */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="eu-container">
          <div className="rounded-xl border border-[#0f2547] bg-[#0f2547] p-8 text-white sm:p-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7dd7f7]">
                  Critical Manufacturing Premier Partner · Portugal &amp; Global
                </span>
                <h2 className="text-3xl font-bold sm:text-4xl">
                  Got a Critical Manufacturing MES Project?
                </h2>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  Engage Athena for Critical Manufacturing MES implementation, templatization,
                  upgrades, customization, and post go-live production support.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-[#0f2547] transition hover:bg-[#17ace4] hover:text-white"
                >
                  <span>Request CM MES Consulting</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <EuFaqSection />
    </>
  );
}
