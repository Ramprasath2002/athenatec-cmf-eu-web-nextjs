import type { Metadata } from "next";
import { Mail, MapPin, ShieldCheck, ExternalLink } from "lucide-react";
import SubpageHero from "../components/SubpageHero";
import PortugalContactForm from "../components/PortugalContactForm";
import { SITE_INFO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Athena Technology, Unipessoal, Lda. in Moreira, Maia, Porto, Portugal for Critical Manufacturing MES implementation, version upgrades, and multi-site rollouts.",
};

export default function ContactPage() {
  return (
    <>
      <SubpageHero
        eyebrow="European Hub · Contact Desk"
        title="Connect with Our Porto CM MES Desk"
        description="Headquartered in Maia, Porto, Portugal—our Critical Manufacturing MES team supports European manufacturers with greenfield implementations, version upgrades, and multi-site templates."
        image="/assets/images/contact-hero.jpg"
        ctaLabel="Send an Inquiry"
        ctaHref="#inquiry-form"
      />

      <section id="inquiry-form" className="bg-white py-16">
        <div className="eu-container grid gap-12 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
                Portugal Hub
              </span>
              <h2 className="mt-1 text-2xl font-bold text-[#0f2547] sm:text-3xl">
                {SITE_INFO.legalEntity}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Our European legal entity and Critical Manufacturing MES Center of Excellence in
                Maia, Porto serves clients across Portugal, Germany, France, the Nordics, and wider
                Europe.
              </p>
            </div>

            <div className="space-y-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0092d6]">
                  <MapPin size={19} />
                </div>
                <div className="text-sm">
                  <p className="font-bold text-[#0f2547]">European Legal Address</p>
                  <p className="mt-0.5 text-slate-600">{SITE_INFO.addressLine1}</p>
                  <p className="text-slate-600">{SITE_INFO.addressLine2}</p>
                  <p className="text-slate-600">{SITE_INFO.postalCity}</p>
                  <a
                    href={SITE_INFO.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0092d6] hover:underline"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0092d6]">
                  <Mail size={19} />
                </div>
                <div className="text-sm">
                  <p className="font-bold text-[#0f2547]">Email Inquiries</p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="font-medium text-[#0092d6] hover:underline"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0092d6]">
                  <ShieldCheck size={19} />
                </div>
                <div className="text-sm">
                  <p className="font-bold text-[#0f2547]">Entity Registration &amp; Quality</p>
                  <p className="text-slate-600">NIPC / Tax ID: {SITE_INFO.nipc}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    ISO 9001 Certified Delivery · GDPR Compliant
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 text-xs text-slate-600">
              <p className="font-bold text-[#0f2547]">Global Headquarters (USA):</p>
              <p className="mt-1">{SITE_INFO.usHq}</p>
              <p className="mt-0.5">Phone: {SITE_INFO.usPhone}</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-xl border border-slate-200 bg-white p-7 sm:p-8 lg:col-span-7">
            <h3 className="mb-1.5 text-xl font-bold text-[#0f2547]">
              Request a Critical Manufacturing MES Consultation
            </h3>
            <p className="mb-6 text-xs text-slate-500">
              Complete the form below and an Athena CM MES architect will respond within one
              business day.
            </p>
            <PortugalContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
