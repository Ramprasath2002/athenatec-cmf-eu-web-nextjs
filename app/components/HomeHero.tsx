"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { UI_COPY } from "@/lib/site";
import ExcellenceStatsStrip from "./ExcellenceStatsStrip";

export default function HomeHero() {
  const { locale } = useLocale();
  const t = UI_COPY[locale].hero;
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
      className="relative min-h-[680px] lg:min-h-[760px] w-full overflow-hidden bg-[#0b1930]"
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
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,25,48,0.9)_0%,rgba(11,25,48,0.72)_45%,rgba(11,25,48,0.34)_76%,rgba(11,25,48,0.22)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,25,48,0.55)_0%,transparent_28%,rgba(7,20,43,0.45)_72%,rgba(7,20,43,0.78)_100%)]"
      />

      {/* Video Play/Pause Control */}
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? t.pauseVideo : t.playVideo}
        title={isPlaying ? t.pauseVideo : t.playVideo}
        className="absolute right-6 top-24 z-20 hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#0b1930]/65 text-white backdrop-blur-md transition hover:border-[#17ace4] hover:bg-[#0092d6] cursor-pointer"
      >
        {isPlaying ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
      </button>

      {/* Foreground Content + Excellence Cards over Full-Screen Video */}
      <div className="eu-container relative z-10 flex min-h-[680px] lg:min-h-[760px] flex-col justify-between gap-12 pt-28 pb-10 sm:pt-36 sm:pb-12">
        {/* Headline & Dual CTAs */}
        <div className="max-w-xl">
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

        {/* Decade of Excellence Cards over Video */}
        <ExcellenceStatsStrip />
      </div>
    </section>
  );
}
