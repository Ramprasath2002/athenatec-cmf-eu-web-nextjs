import type { Metadata } from "next";
import Image from "next/image";
import SubpageHero from "../components/SubpageHero";
import AboutWhatWeDo from "../components/AboutWhatWeDo";
import LeadershipShowcase from "../components/LeadershipShowcase";
import { SITE_INFO } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Athena",
  description:
    "Learn about Athena Technology Solutions Europe (Athena Technology, Unipessoal, Lda. in Maia, Porto), our ISO 9001 heritage since 2011, and our Critical Manufacturing MES leadership.",
};

const milestones = [
  {
    year: "2011",
    title: "Founded in Fremont, California",
    desc: "Established to deliver deep manufacturing execution engineering for high-tech and regulated manufacturers.",
  },
  {
    year: "2017",
    title: "ISO 9001 Quality Certification",
    desc: "Achieved ISO 9001 certification, formalizing rigorous quality management and continuous improvement across delivery.",
  },
  {
    year: "2020+",
    title: "Critical Manufacturing Premier CoE",
    desc: "Scaled beyond 200+ specialists with a dedicated Center of Excellence for Critical Manufacturing MES implementations and upgrades.",
  },
  {
    year: "2026",
    title: "European Hub Opened in Maia, Porto",
    desc: "Incorporated Athena Technology, Unipessoal, Lda. in Portugal to deliver nearshore European CM MES transformation.",
  },
];

export default function AboutPage() {
  return (
    <>
      <SubpageHero
        eyebrow="About Athena · European Union"
        title="Critical Manufacturing MES Expertise, Anchored in Portugal"
        description="Founded in 2011 and operating across Europe through Athena Technology, Unipessoal, Lda. in Maia, Porto—combining boutique engineering agility with enterprise-scale CM MES execution."
        image="/assets/images/about-hero.jpg"
        ctaLabel="Connect with Our Team"
        ctaHref="/contact"
      />

      {/* Overview Section */}
      <section className="border-b border-slate-200 bg-white py-20">
        <div className="eu-container grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
              <span className="h-px w-6 bg-[#0092d6]" />
              <span>Who We Are</span>
            </div>
            <h2 className="text-3xl font-bold leading-tight text-[#0f2547] sm:text-4xl">
              Your Trusted European Critical Manufacturing MES Partner
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Athena Technology Solutions delivers dedicated Critical Manufacturing MES
              implementations, multi-site templates, and platform upgrades for high-tech and
              regulated plants. From our Portuguese hub in Maia, Porto (
              <strong className="font-semibold text-[#0f2547]">{SITE_INFO.legalEntity}</strong>
              ), we pair deep CM MES expertise with ISO 9001 quality governance and GDPR compliance.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-5">
                <p className="text-2xl font-bold text-[#0f2547]">200+</p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Engineers &amp; MES Specialists Globally
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-5">
                <p className="text-2xl font-bold text-[#0f2547]">ISO 9001</p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Certified Quality Delivery Process
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#f8fafc] p-2">
              <div className="relative h-[380px] overflow-hidden rounded-lg">
                <Image
                  src="/assets/images/Porto-River-Digital-Panorama.webp"
                  alt="Athena Technology European Hub Maia Porto"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutWhatWeDo />

      {/* Milestones Timeline */}
      <section className="border-b border-slate-200 bg-white py-20">
        <div className="eu-container">
          <div className="mx-auto mb-14 max-w-2xl text-center space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
              Our Journey
            </p>
            <h2 className="text-3xl font-bold text-[#0f2547] sm:text-4xl">
              15+ Years of Proven Manufacturing Heritage
            </h2>
          </div>

          <div className="grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m) => (
              <div key={m.year} className="bg-white p-7 transition hover:bg-[#f8fafc]">
                <span className="font-mono text-2xl font-bold text-[#0092d6]">{m.year}</span>
                <h3 className="mt-3 text-lg font-bold text-[#0f2547]">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LeadershipShowcase />
    </>
  );
}
