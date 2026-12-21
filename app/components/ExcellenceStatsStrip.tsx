"use client";

import { Building2, Globe, MapPin, Users } from "lucide-react";
import { useLocale } from "./LocaleProvider";

type StatCard = {
  eyebrow: string;
  value: string;
  accentSuffix?: string;
  subtext: string;
  icon: typeof Building2;
};

const COPY: Record<
  "en" | "pt",
  {
    banner: string;
    cards: StatCard[];
  }
> = {
  en: {
    banner: "A Decade of Delivering Manufacturing Excellence",
    cards: [
      {
        eyebrow: "Founded",
        value: "2011",
        subtext: "15+ years experience",
        icon: Building2,
      },
      {
        eyebrow: "Team Strength",
        value: "200",
        accentSuffix: "+",
        subtext: "Industry experts",
        icon: Users,
      },
      {
        eyebrow: "Global HQ",
        value: "USA",
        subtext: "California",
        icon: Globe,
      },
      {
        eyebrow: "Delivery Centers",
        value: "India",
        subtext: "Bangalore, Hyderabad, Chennai, Trichy & Portugal",
        icon: MapPin,
      },
    ],
  },
  pt: {
    banner: "Uma Década a Entregar Excelência Industrial",
    cards: [
      {
        eyebrow: "Fundada",
        value: "2011",
        subtext: "15+ anos de experiência",
        icon: Building2,
      },
      {
        eyebrow: "Equipa",
        value: "200",
        accentSuffix: "+",
        subtext: "Especialistas da indústria",
        icon: Users,
      },
      {
        eyebrow: "Sede Global",
        value: "EUA",
        subtext: "Califórnia",
        icon: Globe,
      },
      {
        eyebrow: "Centros de Entrega",
        value: "Índia",
        subtext: "Bangalore, Hyderabad, Chennai, Trichy & Portugal",
        icon: MapPin,
      },
    ],
  },
};

const CHAMFER_CLIP =
  "polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)";
const ICON_CLIP =
  "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)";

export default function ExcellenceStatsStrip() {
  const { locale } = useLocale();
  const content = COPY[locale] || COPY.en;

  return (
    <div className="space-y-6">
      {/* Centered Pill Banner with Extending Rules */}
      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#17ace4]/45 to-[#17ace4]/75" />
        <span className="inline-flex items-center rounded-full border border-[#17ace4]/45 bg-[#071631]/75 px-5 py-1.5 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md shadow-[0_0_24px_rgba(23,172,228,0.2)]">
          {content.banner}
        </span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#17ace4]/45 to-[#17ace4]/75" />
      </div>

      {/* 4 Chamfered Translucent Stat Cards over Video */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {content.cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.eyebrow}
              className="group relative p-[1px] transition-transform duration-300 hover:-translate-y-0.5"
              style={{
                clipPath: CHAMFER_CLIP,
                background:
                  "linear-gradient(135deg, rgba(56,189,248,0.6) 0%, rgba(23,172,228,0.2) 50%, rgba(56,189,248,0.55) 100%)",
              }}
            >
              <div
                className="flex h-full items-center gap-4 bg-[#071630]/65 px-5 py-5 backdrop-blur-md transition-colors duration-300 group-hover:bg-[#0a2146]/75"
                style={{ clipPath: CHAMFER_CLIP }}
              >
                {/* Left Chamfered Icon Box */}
                <div
                  className="shrink-0 p-[1px]"
                  style={{
                    clipPath: ICON_CLIP,
                    background:
                      "linear-gradient(135deg, rgba(56,189,248,0.65) 0%, rgba(23,172,228,0.22) 100%)",
                  }}
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center bg-[#091c3d]/85 text-[#38bdf8]"
                    style={{ clipPath: ICON_CLIP }}
                  >
                    <Icon size={21} strokeWidth={1.75} />
                  </div>
                </div>

                {/* Right Text Content */}
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                    {card.eyebrow}
                  </p>
                  <p className="mt-0.5 text-2xl font-bold leading-tight tracking-tight text-white">
                    {card.value}
                    {card.accentSuffix && (
                      <span className="text-[#17ace4]">{card.accentSuffix}</span>
                    )}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-200/90">
                    {card.subtext}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
