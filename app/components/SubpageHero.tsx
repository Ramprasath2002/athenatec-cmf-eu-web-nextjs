import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type SubpageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export default function SubpageHero({
  eyebrow,
  title,
  description,
  image,
  ctaLabel,
  ctaHref,
}: SubpageHeroProps) {
  return (
    <section className="border-b border-slate-200 bg-[#f8fafc] pt-28 pb-14 sm:pt-32 sm:pb-20">
      <div className="eu-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0092d6]">
            <span className="h-px w-6 bg-[#0092d6]" />
            <span>{eyebrow}</span>
          </div>

          <h1 className="text-3xl font-bold leading-[1.1] tracking-tight text-[#0f2547] sm:text-5xl">
            {title}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {description}
          </p>

          {ctaLabel && ctaHref && (
            <div className="pt-2">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 rounded-md bg-[#0f2547] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0092d6]"
              >
                <span>{ctaLabel}</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-[0_12px_36px_rgba(15,37,71,0.06)]">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-100">
              <Image
                src={image}
                alt={title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
