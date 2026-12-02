import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SubpageHero from "../components/SubpageHero";
import { CM_SOLUTIONS_DATA } from "../data/euContent";

export const metadata: Metadata = {
  title: "CM MES Solutions",
  description:
    "Explore Athena's Critical Manufacturing MES services: CM MES implementation (v7.2–10.x), Templatization Solution, OneFab, Connect IoT, Fab Live, upgrades, customization, and post go-live support.",
};

export default function SolutionsPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Critical Manufacturing Premier Partner"
        title="Critical Manufacturing MES Solutions"
        description="End-to-end Critical Manufacturing MES implementation, templatization, OneFab & Connect IoT deployment, upgrades (v7.2–10.x), customization, and post go-live support."
        image="/assets/images/CMC2.webp"
        ctaLabel="Request CM MES Consulting"
        ctaHref="/contact"
      />

      {/* Sticky Subnav */}
      <section className="sticky top-[74px] z-30 border-b border-slate-200 bg-[#f8fafc]/95 py-3.5 backdrop-blur-md">
        <div className="eu-container flex flex-wrap items-center gap-2">
          {CM_SOLUTIONS_DATA.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0f2547] transition hover:border-[#0092d6] hover:text-[#0092d6]"
            >
              {item.title}
            </a>
          ))}
        </div>
      </section>

      {/* Solutions Detail Sections */}
      <section className="bg-white py-16">
        <div className="eu-container divide-y divide-slate-200">
          {CM_SOLUTIONS_DATA.map((sol, index) => {
            const isEven = index % 2 === 1;
            return (
              <div
                key={sol.id}
                id={sol.id}
                className="scroll-mt-36 grid items-center gap-12 py-16 first:pt-4 last:pb-4 lg:grid-cols-12"
              >
                <div
                  className={`space-y-5 lg:col-span-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0092d6]">
                    {sol.badge}
                  </span>

                  <h2 className="text-3xl font-bold text-[#0f2547] sm:text-4xl">
                    {sol.title}
                  </h2>

                  <p className="text-base leading-relaxed text-slate-600">
                    {sol.summary}
                  </p>

                  <ul className="space-y-2.5 border-t border-slate-100 pt-4">
                    {sol.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#0092d6]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-md bg-[#0f2547] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0092d6]"
                    >
                      <span>Inquire About {sol.title}</span>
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
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-100">
                      <Image
                        src={sol.image}
                        alt={sol.title}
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
