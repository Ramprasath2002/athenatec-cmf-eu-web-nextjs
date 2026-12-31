import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Globe2, Layers, ShieldCheck, Users } from "lucide-react";
import InternalLinkCluster, {
  manufacturingSeoLinks,
} from "../components/seo/InternalLinkCluster";

export const metadata: Metadata = {
  title: "Critical Manufacturing MES Partner | Athenatec",
  description:
    "Implementation, upgrades, customization, and enterprise integrations for Critical Manufacturing MES across semiconductor, medical device, electronics, and industrial manufacturing.",
};

const PARTNER_PROFILE = [
  {
    title: "Industries",
    icon: Layers,
    items: [
      { label: "Semiconductor", icon: "/assets/icons/Partner-Profile/Semiconductor.svg" },
      { label: "Electronics", icon: "/assets/icons/Partner-Profile/Electronics.svg" },
      { label: "Medical Device", icon: "/assets/icons/Partner-Profile/Medical-Device.svg" },
      { label: "Industrial Equipment Manufacturing", icon: "/assets/icons/Partner-Profile/IEM.svg" },
    ],
  },
  {
    title: "Solution Platform",
    icon: ShieldCheck,
    items: [
      { label: "OneFab", icon: "/assets/icons/Partner-Profile/OneFab.svg" },
      { label: "Connect IoT", icon: "/assets/icons/Partner-Profile/CIOT.svg" },
      { label: "Fab Live", icon: "/assets/icons/Partner-Profile/Fab-live.svg" },
      { label: "Augmented Reality", icon: "/assets/icons/Partner-Profile/AR.svg" },
      { label: "SPC", icon: "/assets/icons/Partner-Profile/SPC.svg" },
      { label: "Maintenance Management", icon: "/assets/icons/Partner-Profile/Maintenance-Management.svg" },
      { label: "Labor Management", icon: "/assets/icons/Partner-Profile/Labor-Management.svg" },
      { label: "Product Experience: v7.2, 8.x, 9.0 & 10.x", icon: "/assets/icons/Partner-Profile/Product-Experience.svg" },
    ],
  },
  {
    title: "Athena Practice",
    icon: Users,
    items: [
      { label: "Certified Resources", icon: "/assets/icons/Partner-Profile/Certified-Resources.svg" },
      { label: "Solution Architect", icon: "/assets/icons/Partner-Profile/Solution-Architect.svg" },
      { label: "Project / Program Managers", icon: "/assets/icons/Partner-Profile/PPM.svg" },
      { label: "Business Analysts", icon: "/assets/icons/Partner-Profile/Business-Analysts.svg" },
      { label: "Application Developer", icon: "/assets/icons/Partner-Profile/Application-Developer.svg" },
      { label: "Integrated Engineers", icon: "/assets/icons/Partner-Profile/Integrated-Engineers.svg" },
      { label: "Reporting Analyst", icon: "/assets/icons/Partner-Profile/Reporting-Analyst.svg" },
    ],
  },
  {
    title: "Customer Locations",
    icon: Globe2,
    items: [
      { label: "Americas", icon: "/assets/icons/Partner-Profile/Americas.svg" },
      { label: "APAC", icon: "/assets/icons/Partner-Profile/APAC.svg" },
      { label: "EMEA", icon: "/assets/icons/Partner-Profile/EMEA.svg" },
    ],
  },
];

const CM_CASE_STUDIES = [
  {
    tag: "Case Study #1",
    title: "Equipment Integration with CM MES for a global leader in Semiconductors.",
    description:
      "This project aims to provide solution to implement equipment & processes integration globally through robust backend systems. This phase is part of the CM MES implementation that is spread across various manufacturing locations.",
    image: "/assets/images/2506-1707.webp",
  },
  {
    tag: "Case Study #2",
    title: "Integration Between SAP and CM MES across five manufacturing factories worldwide.",
    description:
      "Athena was involved in implementing enterprise integration with real-time synchronization of data between SAP and CM MES across five global manufacturing factories.",
    image: "/assets/images/sap-system-software-automation-concept-virtual-screen-data-center-scaled.webp",
  },
  {
    tag: "Case Study #3",
    title:
      "CM MES product implementation & customization for a state-of-the-art Solar Panel Manufacturer in North America.",
    description:
      "Currently, the client has implemented a home-grown MES solution for their main factory. Athena’s scope is to conduct full CM MES implementation and customization to enhance operational efficiency.",
    image: "/assets/images/CaseStudy-03.webp",
  },
  {
    tag: "Case Study #4",
    title: "CM MES product implementation & customization for a Semiconductor manufacturer.",
    description:
      "The client offers a unique product and technology portfolio for sensing, illumination and visualization, from prime-quality light emitters and optical components to micro-modules and light sensors.",
    image: "/assets/images/CaseStudy-01.webp",
  },
  {
    tag: "Case Study #5",
    title:
      "CM MES product upgrade & customization for state-of-the-art Sensor Fab Manufacturing in North America.",
    description:
      "Currently, the client has implemented a CM MES solution for one of its large factories. Athena’s role includes upgrading and customizing the solution to support advanced manufacturing processes.",
    image: "/assets/images/image-1.webp",
  },
];

const CM_AWARDS = [
  {
    title: "Partner of Marketing award from CM for the year 2025",
    image: "/assets/images/image-3.webp",
  },
  {
    title: "Partner of Knowledge award from CM for the year 2023",
    image: "/assets/images/Cm-02.webp",
  },
];

const CM_EVENTS = [
  {
    title: "MES Industry Summit 2025 · MES & Industry 4.0 International Summit 2025",
    image: "/assets/images/shared-image.webp",
    href: "/gallery",
  },
  {
    title: "Hannover Messe 2025",
    image: "/assets/images/content.webp",
    href: "/gallery",
  },
  {
    title: "Industry 4.0 International Summit 2023",
    image: "/assets/images/Media-18.webp",
    href: "/gallery",
  },
];

const CM_CUSTOMER_LOGOS = [
  { name: "Entegris", src: "/assets/Clients/Entrgris.webp", scale: "scale-110" },
  { name: "Micron", src: "/assets/Clients/Micron.webp", scale: "scale-110" },
  { name: "Wolfspeed", src: "/assets/Clients/Wolfspeed.webp", scale: "scale-110" },
  { name: "SK siltron", src: "/assets/Clients/SK-Siltron.webp", scale: "scale-110" },
  { name: "HRL Laboratories", src: "/assets/Clients/HRL-Laboratories.png", scale: "scale-105" },
  { name: "Honeywell", src: "/assets/Clients/Honeywell.webp", scale: "scale-110" },
  { name: "Cochlear", src: "/assets/Clients/Cochlear.png", scale: "scale-105" },
  { name: "Alfa Laval", src: "/assets/Clients/ALRA-LAVAL.webp", scale: "scale-110" },
  { name: "Mission Solar Energy", src: "/assets/Clients/Mission solar.webp", scale: "scale-110" },
  { name: "TDK", src: "/assets/Clients/TDK.webp", scale: "scale-110" },
];

export default function CriticalManufacturingMesPage() {
  return (
    <main className="bg-white pt-[72px]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0a2146] text-white">
        <div className="absolute inset-0">
          <video
            src="/assets/videos/CMF_hero_slider.mp4"
            poster="/assets/images/CMC.webp"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="h-full w-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071c3c]/95 via-[#0a2146]/80 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-xl space-y-5">
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Critical Manufacturing MES Implementation
            </h1>

            <p className="text-base leading-relaxed text-[#e6eefb] sm:text-lg">
              Implementation, upgrades, customization, and enterprise integrations for Critical
              Manufacturing MES across semiconductor, medical device, electronics, and industrial
              manufacturing.
            </p>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1c4584] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#17ace4]"
              >
                <span>Discuss a Critical Manufacturing MES project</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Premier Implementation Partner Badge */}
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold text-[#15356e] sm:text-3xl">
            Critical Manufacturing Premier Implementation Partner
          </h2>
          <div className="mx-auto relative h-44 w-full max-w-md overflow-hidden">
            <Image
              src="/assets/images/CMC2.webp"
              alt="Critical Manufacturing Services Partner Premier"
              fill
              sizes="448px"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* Platform Overview */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-6">
            <h2 className="text-3xl font-bold text-[#15356e] sm:text-4xl">
              Critical Manufacturing MES Platform Overview
            </h2>
            <p className="text-[15.5px] leading-relaxed text-slate-600">
              Critical Manufacturing is dedicated to empowering manufacturers of complex, high tech
              discrete products with a manufacturing execution and intelligence system to achieve
              their goals, with special focus on the semiconductor, electronics, repetitive
              flow/batch and medical device industries. Critical Manufacturing’s operations are
              geographically diverse across EMEA, North America and Asia/Pacific (APAC). The
              Critical Manufacturing MES has strong data management, analytics and extended MES
              capability, supported by a sophisticated platform that manages both IoT and
              transactional MES data in the same data model. Inherently designed to accommodate the
              Industrial Internet of Things (IIoT), mobile devices, automation and sensors, etc.
              With revolutionary technologies such as an IoT data platform, factory automation,
              augmented reality, and a factory digital twin, focus on leveraging the data. Critical
              Manufacturing is continuing to add global system integrators (SIs) to further expand
              its market presence. Its product roadmap, leveraging its unique data management
              capabilities, continues its expansion into extended MES, with features including new
              product introduction (NPI), material logistics and factory automation. It is focusing
              on simplifying deployments and upgrades in multiple environments, including Microsoft
              Azure. Critical Manufacturing MES is truly an Industry 4.0 hub that provides
              manufacturers in demanding discrete industries a platform for digital transformation
              success.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_14px_40px_rgba(21,53,110,0.08)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
                <Image
                  src="/assets/images/figure1.webp"
                  alt="Gartner Magic Quadrant for Manufacturing Execution Systems"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Templatization Solution & Benefits */}
      <section className="border-b border-slate-200 bg-[#f4f8fc] py-14 lg:py-16">
        <div className="mx-auto max-w-3xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="space-y-5 text-center">
            <h2 className="text-2xl font-bold text-[#15356e] sm:text-3xl">
              Critical Manufacturing MES Templatization Solution
            </h2>
            <div className="mx-auto max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="relative h-64 w-full overflow-hidden rounded-xl bg-white sm:h-72">
                <Image
                  src="/assets/images/16-02-1.webp"
                  alt="Critical Manufacturing MES Templatization Solution"
                  fill
                  sizes="(max-width: 768px) 100vw, 576px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          <div className="space-y-5 text-center">
            <h2 className="text-2xl font-bold text-[#15356e] sm:text-3xl">
              Critical Manufacturing MES Templatization Benefits
            </h2>
            <div className="mx-auto max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="relative h-64 w-full overflow-hidden rounded-xl bg-white sm:h-72">
                <Image
                  src="/assets/images/16-1.webp"
                  alt="Critical Manufacturing MES Templatization Benefits"
                  fill
                  sizes="(max-width: 768px) 100vw, 576px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modules and OneFab Solution */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center space-y-3">
            <h2 className="text-2xl font-bold text-[#15356e] sm:text-3xl">
              Critical Manufacturing MES Modules and OneFab Solution
            </h2>
            <p className="text-base text-slate-600">
              Critical Manufacturing MES is the most comprehensive, modular MES solution for
              complex, global manufacturers on the path to digital transformation
            </p>
          </div>
          <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-[#f8fafc] p-3 shadow-sm">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-white">
              <Image
                src="/assets/images/CMS-Module1.webp"
                alt="Critical Manufacturing MES Modules and OneFab Solution"
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Partner Profile */}
      <section className="border-b border-slate-200 bg-[#f4f8fc] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#17ace4]">
              Global Capabilities
            </span>
            <h2 className="text-2xl font-bold text-[#15356e] sm:text-3xl">
              Critical Manufacturing Partner Profile
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNER_PROFILE.map((col) => {
              const Icon = col.icon;
              return (
                <div
                  key={col.title}
                  className="rounded-xl border border-slate-200 border-b-2 border-b-[#15356e] bg-[#f4f7fc] p-6 shadow-xs"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#1c4584] shadow-xs">
                      <Icon size={18} />
                    </span>
                    <h3 className="text-base font-bold text-[#15356e]">{col.title}</h3>
                  </div>
                  <ul className="space-y-3 text-[13.5px] text-slate-700">
                    {col.items.map((item) => (
                      <li key={item.label} className="flex items-center gap-2.5">
                        <Image
                          src={item.icon}
                          alt=""
                          width={20}
                          height={20}
                          className="h-5 w-5 shrink-0 object-contain"
                        />
                        <span>{item.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capability and Center of Excellence */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-6">
            <h2 className="text-2xl font-bold text-[#15356e] sm:text-3xl">
              Critical Manufacturing MES Capability and Center of Excellence
            </h2>
            <p className="text-[15.5px] leading-relaxed text-slate-600">
              Athena is a premier services partner supporting various client projects working
              closely with CM services group. We have established a dedicated Athena – Critical
              Manufacturing Center of Excellence (CoE) based in Chennai, India, alongside our
              European hub in Porto, Portugal.
            </p>
            <p className="text-[15.5px] leading-relaxed text-slate-600">
              Athena has a structured internal training program on MES, CM certification programs,
              and strong execution experience across v7.2, 8.x, 9.0 &amp; 10.x implementations,
              upgrades, customization, and post go-live support.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#f8fafc] p-3 shadow-sm">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                <Image
                  src="/assets/images/man-hard-hat-is-holding-tablet-front-blue-white-background-scaled.webp"
                  alt="Critical Manufacturing MES Capability and Center of Excellence"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="border-b border-slate-200 bg-[#f4f8fc] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#17ace4]">
              Proven Delivery
            </span>
            <h2 className="text-2xl font-bold text-[#15356e] sm:text-3xl">Case Studies</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CM_CASE_STUDIES.map((cs) => (
              <article
                key={cs.tag}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full bg-slate-100">
                  <Image
                    src={cs.image}
                    alt={cs.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#17ace4]">
                      {cs.tag}
                    </span>
                    <h3 className="mt-2 text-lg font-bold leading-snug text-[#15356e]">
                      {cs.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {cs.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1c4584] hover:text-[#17ace4]"
                    >
                      <span>Request Case Study</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#17ace4]">
              Recognition
            </span>
            <h2 className="text-2xl font-bold text-[#15356e] sm:text-3xl">Awards</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {CM_AWARDS.map((award) => (
              <div
                key={award.title}
                className="flex flex-col items-center rounded-2xl border border-slate-200 bg-[#f8fafc] p-5 text-center shadow-sm"
              >
                <div className="relative mb-4 h-64 w-full overflow-hidden rounded-xl bg-white sm:h-72">
                  <Image
                    src={award.image}
                    alt={award.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-sm font-bold text-[#15356e]">{award.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compact, Well-Aligned Customer Logos Section */}
      <section className="border-b border-slate-200 bg-[#f4f8fc] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#17ace4]">
              Critical Manufacturing Clients
            </span>
            <h2 className="text-2xl font-bold text-[#15356e] sm:text-3xl">
              Our Customers
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {CM_CUSTOMER_LOGOS.map((client) => (
              <div
                key={client.name}
                className="flex h-24 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs transition hover:border-[#17ace4]/50 hover:shadow-sm"
              >
                <div className="relative h-14 w-full">
                  <Image
                    src={client.src}
                    alt={client.name}
                    fill
                    sizes="180px"
                    className={`object-contain ${client.scale ?? ""}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Gallery */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center space-y-2">
            <h2 className="text-2xl font-bold text-[#15356e] sm:text-3xl">Event Gallery</h2>
            <p className="text-sm text-slate-600">
              Explore moments from our global events and conferences
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {CM_EVENTS.map((ev) => (
              <Link
                key={ev.title}
                href={ev.href}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-[#f8fafc] shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={ev.image}
                    alt={ev.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-sm font-bold text-[#15356e] group-hover:text-[#17ace4]">
                    {ev.title}
                  </h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#17ace4]">
                    View Photos →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Related Manufacturing Expertise */}
      <InternalLinkCluster
        eyebrow="Related manufacturing expertise"
        title="Connect Critical Manufacturing MES with the broader digital thread"
        description="Use these related service pages and resources to plan ERP, PLM, accelerators, and case study research around your MES roadmap."
        links={manufacturingSeoLinks}
      />

      {/* Let's Talk Rounded CTA Card */}
      <section className="bg-[#f4f8fc] py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl px-6 py-14 text-center text-white shadow-lg sm:px-12">
            <Image
              src="/assets/images/new-req.webp"
              alt="Request Critical Manufacturing MES consulting"
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b244c]/85 via-[#0f2f63]/75 to-[#6b4d2b]/75" />

            <div className="relative z-10 mx-auto max-w-2xl space-y-4">
              <div className="space-y-1">
                <p className="text-2xl font-bold sm:text-3xl">Let’s talk</p>
                <h2 className="text-2xl font-bold sm:text-3xl">Got an enquiry?</h2>
              </div>
              <p className="text-sm leading-relaxed text-white/90 sm:text-base">
                Engage Athenatec for Critical Manufacturing MES implementation, integration,
                upgrade, customization, and production support.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-[#17ace4] px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#0f93c7]"
                >
                  Request Critical Manufacturing MES consulting
                </Link>
              </div>
              <p className="text-xs text-white/80">We typically respond within 24 hours.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
