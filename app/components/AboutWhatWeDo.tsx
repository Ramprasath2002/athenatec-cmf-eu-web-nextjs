import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const TAILORED_SECTORS = [
  {
    title: "Semiconductor",
    description:
      "Athena delivers dedicated Critical Manufacturing MES implementations, OneFab execution, and Connect IoT for global wafer fabs.",
    cta: "View Semiconductor CM MES",
    href: "/industries#semiconductor",
    image: "/assets/images/abstract-futuristic-machine-architecture-render-scaled.webp",
  },
  {
    title: "Electronics",
    description:
      "Streamline high-volume electronics manufacturing in CM MES across PCB, PCBA, NPI, material logistics, and box-build.",
    cta: "View Electronics CM MES",
    href: "/industries#electronics",
    image: "/assets/images/circuit-board-close-up-with-different-components-scaled.webp",
  },
  {
    title: "Medical Devices",
    description:
      "Validated paperless eDHR and eBR workflows in Critical Manufacturing MES aligned with FDA 21 CFR Part 820 and EU MDR/IVDR.",
    cta: "View Medical Devices CM MES",
    href: "/industries#medical-devices",
    image:
      "/assets/images/close-up-medical-orthodontist-equipment-modern-bright-office-scaled-e1724922792409.webp",
  },
  {
    title: "Industrial Equipment & Solar",
    description:
      "Modernize complex discrete and solar plants from home-grown MES tracking onto scalable, upgraded Critical Manufacturing MES.",
    cta: "View Industrial & Clean Energy CM MES",
    href: "/industries#industrial-equipment",
    image:
      "/assets/images/beautiful-alternative-energy-plant-with-solar-panels-scaled-e1724923416271.webp",
  },
];

export default function AboutWhatWeDo() {
  return (
    <section className="border-b border-slate-200 bg-[#f8fafc] py-20">
      <div className="eu-container">
        <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
              <span className="h-px w-6 bg-[#0092d6]" />
              <span>CM MES Practice</span>
            </div>
            <h2 className="text-3xl font-bold leading-tight text-[#0f2547] sm:text-4xl">
              Specialized Critical Manufacturing MES Delivery by Sector
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Our practice concentrates on Critical Manufacturing MES implementations,
              templatization, upgrades (v7.2–10.x), customization, and post go-live support.
            </p>
          </div>

          <Link
            href="/solutions"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md bg-[#0f2547] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#0092d6]"
          >
            <span>Explore CM MES Solutions</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TAILORED_SECTORS.map((sector) => (
            <Link
              key={sector.title}
              href={sector.href}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-[#0092d6] hover:shadow-md"
            >
              <div className="relative h-44 w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                <Image
                  src={sector.image}
                  alt={sector.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-lg font-bold text-[#0f2547] transition group-hover:text-[#0092d6]">
                    {sector.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {sector.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-[#0f2547] group-hover:text-[#0092d6]">
                  <span>{sector.cta}</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
