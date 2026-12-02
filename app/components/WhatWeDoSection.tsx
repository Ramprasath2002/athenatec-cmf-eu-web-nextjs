import Link from "next/link";
import { ArrowRight, Code2, Cpu, Globe2, Layers } from "lucide-react";

const CM_PILLARS = [
  {
    title: "CM MES Implementation",
    description:
      "End-to-end Critical Manufacturing MES deployment across v7.2, 8.x, 9.0 & 10.x—from discovery to go-live.",
    href: "/solutions#platform-implementation",
    icon: Layers,
  },
  {
    title: "Templatization Solution",
    description:
      "Standardized global CM MES core templates enabling faster multi-site plant onboarding and governance.",
    href: "/solutions#templatization",
    icon: Globe2,
  },
  {
    title: "OneFab & Connect IoT",
    description:
      "Deploy OneFab, Connect IoT, Fab Live, Augmented Reality, SPC, Maintenance, and Labor Management.",
    href: "/solutions#onefab-modules",
    icon: Cpu,
  },
  {
    title: "Upgrades & Customization",
    description:
      "Seamless release upgrades, home-grown MES migration, Angular/.NET extensions, and post go-live support.",
    href: "/solutions#upgrades-migrations",
    icon: Code2,
  },
];

export default function WhatWeDoSection() {
  return (
    <section className="border-b border-slate-200 bg-[#f8fafc] py-20">
      <div className="eu-container">
        <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
              <span className="h-px w-6 bg-[#0092d6]" />
              <span>Critical Manufacturing Practice</span>
            </div>
            <h2 className="text-3xl font-bold leading-tight text-[#0f2547] sm:text-4xl">
              Comprehensive Critical Manufacturing MES Capabilities
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Athena is a Critical Manufacturing Premier Implementation Partner delivering
              certified architecture, templatization, upgrades, customization, and post go-live
              support.
            </p>
          </div>

          <Link
            href="/solutions"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0f2547] transition hover:border-[#0f2547] hover:bg-[#0f2547] hover:text-white"
          >
            <span>Explore All CM MES Solutions</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {CM_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.title}
                href={pillar.href}
                className="group flex flex-col justify-between bg-white p-7 transition-colors hover:bg-[#f8fafc]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#f8fafc] text-[#0092d6] transition group-hover:border-[#0f2547] group-hover:bg-[#0f2547] group-hover:text-white">
                      <Icon size={18} />
                    </span>
                    <ArrowRight
                      size={15}
                      className="text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#0f2547]"
                    />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#0f2547] transition-colors group-hover:text-[#0092d6]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-6 h-0.5 w-8 bg-slate-200 transition-all duration-300 group-hover:w-full group-hover:bg-[#0092d6]" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
