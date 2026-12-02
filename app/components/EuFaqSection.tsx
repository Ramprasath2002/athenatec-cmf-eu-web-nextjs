"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { EU_FAQS } from "../data/euContent";

export default function EuFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-slate-200 bg-[#f8fafc] py-20">
      <div className="eu-container">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
              <span className="h-px w-6 bg-[#0092d6]" />
              <span>FAQ</span>
            </div>
            <h2 className="text-3xl font-bold leading-tight text-[#0f2547] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Key details about Athena Technology, Unipessoal, Lda. in Portugal and our dedicated
              Critical Manufacturing MES Center of Excellence.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#0f2547] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0092d6]"
              >
                <span>Ask Our CM MES Team</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {EU_FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-xl border bg-white transition ${
                    isOpen ? "border-[#0f2547] shadow-sm" : "border-slate-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#0f2547]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#0092d6]" : "text-slate-400"
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-6 pb-5 pt-3.5 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
