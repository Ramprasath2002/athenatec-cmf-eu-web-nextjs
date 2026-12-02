"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { INDUSTRIES_DATA } from "../data/euContent";

export default function IndustryExpertiseCarousel() {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [maxOffset, setMaxOffset] = useState(0);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const overflow = Math.max(
        0,
        trackRef.current.scrollWidth - viewportRef.current.clientWidth
      );
      setMaxOffset(overflow);
      setOffset((prev) => Math.min(prev, overflow));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const stepCards = (direction: -1 | 1) => {
    setOffset((prev) => Math.min(maxOffset, Math.max(0, prev + direction * 360)));
  };

  return (
    <section className="border-b border-slate-200 bg-[#f8fafc] py-20 overflow-hidden">
      <div className="eu-container">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
              <span className="h-px w-6 bg-[#0092d6]" />
              <span>Industry Expertise</span>
            </div>
            <h2 className="text-3xl font-bold text-[#0f2547] sm:text-4xl">
              Critical Manufacturing MES Across Regulated Sectors
            </h2>
          </div>

          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f2547] transition hover:text-[#0092d6]"
          >
            <span>Explore All Industries</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div ref={viewportRef} className="overflow-hidden">
          <div
            ref={trackRef}
            style={{ transform: `translate3d(-${offset}px, 0, 0)` }}
            className="flex gap-6 transition-transform duration-300 ease-out will-change-transform"
          >
            {INDUSTRIES_DATA.map((ind) => (
              <Link
                key={ind.id}
                href={`/industries#${ind.id}`}
                className="group flex w-[290px] shrink-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-[#0092d6] hover:shadow-md sm:w-[340px]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                  <Image
                    src={ind.image}
                    alt={ind.title}
                    fill
                    sizes="(max-width: 768px) 290px, 340px"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0092d6]">
                      {ind.subtitle}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold text-[#0f2547] transition group-hover:text-[#0092d6]">
                      {ind.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">
                      {ind.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f2547] group-hover:text-[#0092d6]">
                    <span>Sector Capabilities</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => stepCards(-1)}
            disabled={offset <= 2}
            aria-label="Scroll industries left"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 bg-white text-[#0f2547] transition hover:border-[#0f2547] hover:bg-[#0f2547] hover:text-white disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => stepCards(1)}
            disabled={offset >= maxOffset - 2}
            aria-label="Scroll industries right"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-[#0f2547] bg-[#0f2547] text-white transition hover:bg-[#0092d6] hover:border-[#0092d6] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
