"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { UI_COPY } from "@/lib/site";

const HERO_METRICS = {
  en: [
    { label: "CM Releases", value: "v7.2–10.x" },
    { label: "CM Specialists", value: "200+" },
    { label: "Partner Awards", value: "2023 & 25" },
    { label: "Global Coverage", value: "EMEA · US" },
  ],
  pt: [
    { label: "Versões CM", value: "v7.2–10.x" },
    { label: "Especialistas CM", value: "200+" },
    { label: "Prémios Parceiro", value: "2023 & 25" },
    { label: "Cobertura Global", value: "EMEA · US" },
  ],
};

export default function HomeHero() {
  const { locale } = useLocale();
  const t = UI_COPY[locale].hero;
  const metrics = HERO_METRICS[locale] || HERO_METRICS.en;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      aria-label="Critical Manufacturing MES Hero"
      className="relative min-h-[620px] lg:min-h-[680px] w-full overflow-hidden bg-[#0b1930]"
    >
      {/* Full-Bleed Optimized Background Video (cmf-trimmed) */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/assets/images/CMC.webp"
        className="absolute inset-0 h-full w-full object-cover object-center"
      >
        <source src="/assets/videos/cmf-trimmed.mp4" type="video/mp4" />
      </video>

      {/* Navy Editorial Scrims for Legibility */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,25,48,0.92)_0%,rgba(11,25,48,0.78)_42%,rgba(11,25,48,0.34)_72%,rgba(11,25,48,0.18)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,25,48,0.58)_0%,transparent_28%,transparent_72%,rgba(11,25,48,0.45)_100%)]"
      />

      {/* Video Play/Pause Control */}
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? t.pauseVideo : t.playVideo}
        title={isPlaying ? t.pauseVideo : t.playVideo}
        className="absolute left-6 bottom-6 z-20 hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#0b1930]/65 text-white backdrop-blur-md transition hover:border-[#17ace4] hover:bg-[#0092d6] cursor-pointer"
      >
        {isPlaying ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
      </button>

      {/* Foreground Content + Anchored Bottom-Right KPI Block */}
      <div className="eu-container relative z-10 flex min-h-[620px] lg:min-h-[680px] flex-col justify-end pt-28 sm:pt-36">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          {/* Left Headline & Dual CTAs */}
          <div className="max-w-xl pb-4 lg:pb-40">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7dd7f7]">
              {t.eyebrow}
            </p>

            <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              {t.titleLine1}
              <br />
              <span className="text-[#17ace4]">{t.titleLine2}</span>
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-slate-200 sm:text-[15.5px]">
              {t.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/solutions"
                className="inline-flex items-center justify-center rounded-sm bg-[#0092d6] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#17ace4]"
              >
                {t.primaryCta}
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-sm border border-white/45 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-white/15"
              >
                {t.secondaryCta}
              </Link>
            </div>
          </div>

          {/* Right Overlapping Brand-Blue 2x2 KPI Block */}
          <div className="relative self-stretch sm:self-end lg:mr-4">
            <div className="relative bg-[#0092d6] px-7 py-8 text-white shadow-[0_24px_60px_rgba(11,25,48,0.45)] sm:w-[390px] sm:px-9 sm:py-10">
              {/* Circular Floating Action Arrow */}
              <Link
                href="/solutions"
                aria-label="Explore Critical Manufacturing MES Solutions"
                className="absolute right-4 -top-6 sm:-right-6 sm:-top-6 z-20 flex h-13 w-13 items-center justify-center rounded-full bg-white text-[#0092d6] shadow-xl transition duration-200 hover:scale-105 hover:bg-[#0f2547] hover:text-white"
              >
                <ArrowUpRight size={22} strokeWidth={2.2} />
              </Link>

              <div className="grid grid-cols-2 gap-x-8 gap-y-7">
                {metrics.map((m) => (
                  <div key={m.label}>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-sky-100/90">
                      {m.label}
                    </p>
                    <p className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-[28px]">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
