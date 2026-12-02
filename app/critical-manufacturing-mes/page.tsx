import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2 } from "lucide-react";
import SubpageHero from "../components/SubpageHero";
import { CM_SOLUTIONS_DATA } from "../data/euContent";

export const metadata: Metadata = {
  title: "Critical Manufacturing MES",
  description:
    "Premier Implementation Partner for Critical Manufacturing MES in Europe. Greenfield deployments, version upgrades, multi-site global templates, custom extensions, and Porto Center of Excellence.",
};

const SECTORS = [
  {
    name: "Semiconductor & Photonics",
    detail:
      "Front-end wafer fabs, assembly & test, reticle/durable control, and multi-site lot WIP.",
  },
  {
    name: "Medical Devices & Life Sciences",
    detail:
      "Paperless eDHR/eBR, line clearance, CAPA workflows, and EU MDR / ISO 13485 compliance.",
  },
  {
    name: "Electronics & High-Tech",
    detail:
      "PCB, PCBA, MSD control, rework routing, and serialized box-build traceability.",
  },
  {
    name: "Clean Energy & Solar",
    detail:
      "Cell-to-pack genealogy, legacy tracking migration to CM MES, and EU Battery Passport data.",
  },
];

export default function CriticalManufacturingMesPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Critical Manufacturing Premier Partner · Maia, Porto"
        title="Critical Manufacturing MES Implementation & Upgrades"
        description="As a Critical Manufacturing Premier Implementation Partner with a dedicated European Center of Excellence in Maia, Porto, Athena architects, deploys, upgrades, and sustains CM MES for high-complexity factories across Europe."
        image="/assets/images/CMC.webp"
        ctaLabel="Consult Our CM MES CoE"
        ctaHref="/contact"
      />

      {/* Premier Partner & Porto CoE */}
      <section className="border-b border-slate-200 bg-white py-20">
        <div className="eu-container grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#f8fafc] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0f2547]">
              <Award size={14} className="text-[#0092d6]" />
              <span>Premier Services Partner · Porto Innovation Corridor</span>
            </div>

            <h2 className="text-3xl font-bold leading-tight text-[#0f2547] sm:text-4xl">
              Dedicated Critical Manufacturing Center of Excellence
            </h2>

            <p className="text-base leading-relaxed text-slate-600">
              Located in Moreira, Maia (Porto)—within Critical Manufacturing&apos;s home innovation
              ecosystem—Athena&apos;s European hub delivers certified CM MES architecture,
              greenfield implementations, version upgrades, and sustained WET/CET operations.
            </p>

            <ul className="space-y-3 border-t border-slate-100 pt-4 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#0092d6]" />
                <span>
                  Recognized Critical Manufacturing Partner of Knowledge &amp; Partner of Marketing
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#0092d6]" />
                <span>
                  Proven multi-site CM MES rollouts and upgrades across semiconductor, medtech &amp; solar
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#0092d6]" />
                <span>
                  ISO 9001 structured 5-phase delivery with automated CM MES regression testing
                </span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#0f2547] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0092d6]"
              >
                <span>Plan Your CM MES Program</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-[#0f2547] transition hover:border-[#0f2547]"
              >
                <span>View Service Specifications</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#f8fafc] p-2.5 shadow-[0_12px_36px_rgba(15,37,71,0.06)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0f2547]">
                <Image
                  src="/assets/images/CMC1.webp"
                  alt="Athena Critical Manufacturing Premier Implementation Partner"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="px-3 pt-3.5 pb-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0092d6]">
                  Premier Implementation Partner
                </p>
                <p className="text-sm font-semibold text-[#0f2547]">
                  End-to-end CM MES architecture, version upgrades &amp; European nearshore CoE
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core CM MES Capabilities Grid */}
      <section className="border-b border-slate-200 bg-[#f8fafc] py-20">
        <div className="eu-container">
          <div className="mb-12 max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
              <span className="h-px w-6 bg-[#0092d6]" />
              <span>Core Capabilities</span>
            </div>
            <h2 className="text-3xl font-bold text-[#0f2547] sm:text-4xl">
              Critical Manufacturing MES Delivery Scope
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CM_SOLUTIONS_DATA.map((cap) => (
              <div
                key={cap.id}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-7 transition hover:border-[#0092d6] hover:shadow-md"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0092d6]">
                  {cap.eyebrow}
                </span>
                <h3 className="mt-2.5 text-xl font-bold text-[#0f2547]">{cap.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {cap.summary}
                </p>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                  {cap.highlights.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#0092d6]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Sectors & CTA */}
      <section className="bg-white py-20">
        <div className="eu-container">
          <div className="mb-12 max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
              <span className="h-px w-6 bg-[#0092d6]" />
              <span>Industry Focus</span>
            </div>
            <h2 className="text-3xl font-bold text-[#0f2547] sm:text-4xl">
              High-Complexity Industries We Empower with CM MES
            </h2>
          </div>

          <div className="grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {SECTORS.map((s) => (
              <div key={s.name} className="bg-white p-6 transition hover:bg-[#f8fafc]">
                <h3 className="text-lg font-bold text-[#0f2547]">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-xl bg-[#0f2547] p-8 text-white sm:p-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7dd7f7]">
                  Critical Manufacturing CoE · Maia, Porto
                </span>
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Launch, Upgrade, or Scale Critical Manufacturing MES Across Europe
                </h2>
                <p className="text-sm text-slate-300">
                  Connect with our Portugal architects for greenfield CM MES design, version
                  upgrades, multi-site templates, or 24/7 hypercare.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-[#0f2547] transition hover:bg-[#17ace4] hover:text-white"
              >
                <span>Contact Our CM MES Team</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
