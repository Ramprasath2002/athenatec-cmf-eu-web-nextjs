import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SubpageHero from "../components/SubpageHero";
import { INDUSTRIES_DATA } from "../data/euContent";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Critical Manufacturing MES across Semiconductor, Medical Devices (FDA 21 CFR Part 820 / EU MDR), Electronics, and Industrial Equipment & Clean Energy.",
};

export default function IndustriesPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Industry Expertise · Critical Manufacturing MES"
        title="Critical Manufacturing MES Across Regulated Industries"
        description="Dedicated Critical Manufacturing MES implementation, OneFab, Connect IoT, and templatization across Semiconductor, Medical Devices, Electronics, and Industrial Equipment manufacturing."
        image="/assets/images/industries-hero.jpg"
        ctaLabel="Consult Industry Specialists"
        ctaHref="/contact"
      />

      {/* Sticky Subnav */}
      <section className="sticky top-[74px] z-30 border-b border-slate-200 bg-[#f8fafc]/95 py-3.5 backdrop-blur-md">
        <div className="eu-container flex flex-wrap items-center gap-2">
          {INDUSTRIES_DATA.map((ind) => (
            <a
              key={ind.id}
              href={`#${ind.id}`}
              className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0f2547] transition hover:border-[#0092d6] hover:text-[#0092d6]"
            >
              {ind.title}
            </a>
          ))}
        </div>
      </section>

      {/* Industries List */}
      <section className="bg-white py-16">
        <div className="eu-container divide-y divide-slate-200">
          {INDUSTRIES_DATA.map((ind, index) => {
            const isEven = index % 2 === 1;
            return (
              <div
                key={ind.id}
                id={ind.id}
                className="scroll-mt-36 grid items-center gap-12 py-16 first:pt-4 last:pb-4 lg:grid-cols-12"
              >
                <div
                  className={`space-y-5 lg:col-span-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0092d6]">
                    {ind.subtitle}
                  </span>

                  <h2 className="text-3xl font-bold text-[#0f2547] sm:text-4xl">
                    {ind.title}
                  </h2>

                  <p className="text-base leading-relaxed text-slate-600">
                    {ind.description}
                  </p>

                  <div className="space-y-3 border-t border-slate-100 pt-4">
                    <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#0f2547]">
                      CM MES Capabilities &amp; Regulatory Readiness
                    </h3>
                    <ul className="space-y-2.5">
                      {ind.capabilities.map((c: string, i: number) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#0092d6]" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-xs font-medium text-slate-500">{ind.complianceNote}</p>

                  <div className="pt-2">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-md bg-[#0f2547] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0092d6]"
                    >
                      <span>Discuss {ind.title} CM MES</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#f8fafc] p-2">
                    <div className="relative h-[340px] sm:h-[400px] w-full overflow-hidden rounded-lg bg-slate-100">
                      <Image
                        src={ind.image}
                        alt={ind.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
