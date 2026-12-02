"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CM_SOLUTIONS_DATA } from "../data/euContent";

export default function ServicesArcShowcase({
  linkToDetailsPage = false,
}: {
  linkToDetailsPage?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = CM_SOLUTIONS_DATA[activeIndex];

  const detailHref = linkToDetailsPage
    ? `/solutions#${activeService.id}`
    : `#${activeService.id}`;

  return (
    <section className="border-b border-slate-200 bg-[#f8fafc] py-20">
      <div className="eu-container">
        <div className="mb-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
            <span className="h-px w-6 bg-[#0092d6]" />
            <span>CM MES Capabilities</span>
          </div>
          <h2 className="text-3xl font-bold text-[#0f2547] sm:text-4xl">
            Core Critical Manufacturing MES Services
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Select a capability area below to inspect deliverables, technical scope, and European
            Center of Excellence execution.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Structured Selector List */}
          <div className="space-y-2 lg:col-span-5">
            {CM_SOLUTIONS_DATA.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={[
                    "group flex w-full items-center justify-between gap-4 rounded-lg border px-5 py-4 text-left transition cursor-pointer",
                    isActive
                      ? "border-[#0f2547] bg-[#0f2547] text-white shadow-sm"
                      : "border-slate-200 bg-white text-[#0f2547] hover:border-slate-300 hover:bg-slate-50",
                  ].join(" ")}
                >
                  <div>
                    <p className="text-sm font-bold leading-snug">{service.title}</p>
                    <p
                      className={`mt-0.5 text-xs ${
                        isActive ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {service.eyebrow}
                    </p>
                  </div>
                  <ArrowRight
                    size={15}
                    className={`shrink-0 transition ${
                      isActive
                        ? "text-[#7dd7f7]"
                        : "text-slate-400 group-hover:translate-x-0.5 group-hover:text-[#0f2547]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Active Capability Detail Card */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_12px_36px_rgba(15,37,71,0.05)]">
              <div className="relative aspect-[16/8.5] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                <Image
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-4 rounded-md border border-slate-200/80 bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0f2547] backdrop-blur-sm">
                  {activeService.badge}
                </span>
              </div>

              <div className="space-y-5 p-6 sm:p-8">
                <div>
                  <h3 className="text-2xl font-bold text-[#0f2547]">
                    {activeService.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {activeService.summary}
                  </p>
                </div>

                <ul className="grid gap-2.5 border-t border-slate-100 pt-5 sm:grid-cols-2">
                  {activeService.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#0092d6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-md bg-[#0f2547] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0092d6]"
                  >
                    <span>Consult Our CM MES Team</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    href={detailHref}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0f2547] transition hover:border-[#0f2547]"
                  >
                    <span>Service Specifications</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
