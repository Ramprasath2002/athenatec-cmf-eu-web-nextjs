"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EU_TESTIMONIALS } from "../data/euContent";

export default function ClientOutcomesSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCols, setVisibleCols] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  const total = EU_TESTIMONIALS.length;
  const isSingle = total <= 1;
  const extendedItems = isSingle
    ? EU_TESTIMONIALS
    : [...EU_TESTIMONIALS, ...EU_TESTIMONIALS.slice(0, 2)];

  useEffect(() => {
    const updateCols = () => {
      if (window.innerWidth < 768) {
        setVisibleCols(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCols(2);
      } else {
        setVisibleCols(3);
      }
    };
    updateCols();
    window.addEventListener("resize", updateCols);
    return () => window.removeEventListener("resize", updateCols);
  }, []);

  useEffect(() => {
    if (isPaused || isSingle) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, isSingle, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  if (isSingle) {
    const t = EU_TESTIMONIALS[0];
    if (!t) return null;
    return (
      <div className="mx-auto max-w-2xl">
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#f8fafc] p-7 sm:p-8">
          <p className="text-base leading-relaxed text-slate-700">
            &ldquo;{t.quote}&rdquo;
          </p>

          <div className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-4">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-white p-1">
              <Image
                src={t.image}
                alt={t.name}
                fill
                sizes="40px"
                className="object-contain"
              />
            </div>
            <div>
              <p className="text-sm font-bold text-[#0f2547]">{t.name}</p>
              <p className="text-xs text-slate-500">{t.role}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const translatePercent = activeIndex * (100 / visibleCols);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative"
    >
      <div className="overflow-hidden -mx-3 py-1">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${translatePercent}%)` }}
        >
          {extendedItems.map((t, idx) => (
            <div
              key={`${t.name}-${idx}`}
              className="w-full shrink-0 px-3 md:w-1/2 lg:w-1/3"
            >
              <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#f8fafc] p-6 transition hover:border-slate-300 hover:bg-white">
                <p className="text-sm leading-relaxed text-slate-700">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-4">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-white p-1">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      sizes="40px"
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0f2547]">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous client outcome"
          className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-[#0f2547] transition hover:border-[#0f2547] hover:bg-[#0f2547] hover:text-white cursor-pointer"
        >
          <ChevronLeft size={17} />
        </button>

        <div className="flex items-center gap-2">
          {EU_TESTIMONIALS.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View testimonial ${idx + 1}`}
              aria-current={activeIndex === idx ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? "w-7 bg-[#0092d6]"
                  : "w-2 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next client outcome"
          className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-[#0f2547] transition hover:border-[#0f2547] hover:bg-[#0f2547] hover:text-white cursor-pointer"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}
