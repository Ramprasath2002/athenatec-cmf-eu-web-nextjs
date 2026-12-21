"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Linkedin, X } from "lucide-react";
import {
  ADVISORY_BOARD,
  EXECUTIVE_LEAD,
  EXECUTIVE_TEAM,
} from "../data/euContent";

type LeaderProfile = {
  name: string;
  role: string;
  image: string;
  bio: string;
  fullBio?: string;
  linkedin?: string;
};

export default function LeadershipShowcase() {
  const [selectedLeader, setSelectedLeader] = useState<LeaderProfile | null>(null);

  return (
    <>
      {/* Executive Team */}
      <section className="border-b border-slate-200 bg-white py-20">
        <div className="eu-container space-y-12">
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
              Executive Team
            </p>
            <h2 className="text-3xl font-bold text-[#0f2547] sm:text-4xl">
              Leadership Committed to CM MES Excellence
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Proven manufacturing technology executives guiding Critical Manufacturing MES programs
              across Europe and globally.
            </p>
          </div>

          {/* Founder Spotlight */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#f8fafc]">
            <div className="grid lg:grid-cols-12">
              <div className="relative aspect-[9/10] w-full overflow-hidden bg-slate-100 lg:aspect-auto lg:min-h-[390px] lg:h-full lg:col-span-4">
                <Image
                  src={EXECUTIVE_LEAD.image}
                  alt={EXECUTIVE_LEAD.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="flex flex-col justify-center bg-white p-7 sm:p-10 lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0092d6]">
                    {EXECUTIVE_LEAD.role}
                  </span>
                  {EXECUTIVE_LEAD.linkedin && (
                    <a
                      href={EXECUTIVE_LEAD.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#0f2547] transition hover:border-[#0092d6] hover:text-[#0092d6]"
                      aria-label={`${EXECUTIVE_LEAD.name} LinkedIn`}
                    >
                      <Linkedin size={14} />
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>

                <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0f2547]">
                  {EXECUTIVE_LEAD.name}
                </h3>

                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                  {EXECUTIVE_LEAD.bio}
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedLeader(EXECUTIVE_LEAD)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#0f2547] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#0092d6] cursor-pointer"
                  >
                    <span>Read Full Bio</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Executive Team Grid */}
          <div
            className={`grid gap-7 ${
              EXECUTIVE_TEAM.length === 1 ? "mx-auto max-w-md" : "md:grid-cols-3"
            }`}
          >
            {EXECUTIVE_TEAM.map((leader) => (
              <div
                key={leader.name}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-[#0092d6] hover:shadow-md"
              >
                <div className="relative aspect-[9/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0092d6]">
                    {leader.role}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-[#0f2547]">
                    {leader.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {leader.bio}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedLeader(leader)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0f2547] transition hover:text-[#0092d6] cursor-pointer"
                    >
                      <span>Read More</span>
                      <ArrowUpRight size={14} />
                    </button>
                    {leader.linkedin && (
                      <a
                        href={leader.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition hover:border-[#0092d6] hover:text-[#0092d6]"
                        aria-label={`${leader.name} LinkedIn`}
                      >
                        <Linkedin size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Board */}
      <section className="bg-[#f8fafc] py-20">
        <div className="eu-container space-y-12">
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
              Strategic Guidance
            </p>
            <h2 className="text-3xl font-bold text-[#0f2547] sm:text-4xl">
              Advisory Board
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Industry advisors supporting Athena&apos;s partner strategy and European Critical
              Manufacturing MES delivery excellence.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {ADVISORY_BOARD.map((advisor) => (
              <div
                key={advisor.name}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white sm:flex-row"
              >
                <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden bg-slate-100 sm:aspect-auto sm:w-[220px] sm:min-h-[320px]">
                  <Image
                    src={advisor.image}
                    alt={advisor.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 220px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-6 sm:p-7">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0092d6]">
                    {advisor.role}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0f2547]">
                    {advisor.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {advisor.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leader Bio Modal */}
      {selectedLeader && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedLeader.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedLeader(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedLeader(null)}
              aria-label="Close profile"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0f2547] transition hover:bg-[#0f2547] hover:text-white cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="grid sm:grid-cols-12">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100 sm:aspect-auto sm:min-h-[380px] sm:h-full sm:col-span-5">
                <Image
                  src={selectedLeader.image}
                  alt={selectedLeader.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 300px"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-6 sm:p-8 sm:col-span-7 flex flex-col justify-center space-y-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0092d6]">
                    {selectedLeader.role}
                  </span>
                  <h3 className="mt-1 text-2xl font-bold text-[#0f2547]">
                    {selectedLeader.name}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                  {selectedLeader.bio}
                </p>
                {selectedLeader.fullBio && (
                  <p className="text-sm leading-relaxed text-slate-600">
                    {selectedLeader.fullBio}
                  </p>
                )}
                {selectedLeader.linkedin && (
                  <a
                    href={selectedLeader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-2 rounded-md bg-[#0f2547] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0092d6]"
                  >
                    <Linkedin size={14} />
                    <span>Connect on LinkedIn</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
