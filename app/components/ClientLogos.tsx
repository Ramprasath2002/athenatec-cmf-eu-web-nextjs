import Image from "next/image";

export type ClientLogo = {
  src: string;
  name: string;
};

export const logos: ClientLogo[] = [
  { src: "/assets/Clients/Entrgris.webp", name: "Entegris" },
  { src: "/assets/Clients/Micron.webp", name: "Micron" },
  { src: "/assets/Clients/Wolfspeed.webp", name: "Wolfspeed" },
  { src: "/assets/Clients/SK-Siltron.webp", name: "SK siltron" },
  { src: "/assets/Clients/HRL-Laboratories.png", name: "HRL Laboratories" },
  { src: "/assets/Clients/Honeywell.webp", name: "Honeywell" },
  { src: "/assets/Clients/Cochlear.png", name: "Cochlear" },
  { src: "/assets/Clients/ALRA-LAVAL.webp", name: "Alfa Laval" },
  { src: "/assets/Clients/Mission solar.webp", name: "Mission Solar Energy" },
  { src: "/assets/Clients/TDK.webp", name: "TDK" },
];

export default function ClientLogos() {
  return (
    <div className="client-logos">
      {logos.map((logo) => (
        <div key={logo.src} className="logo-item">
          <Image
            src={logo.src}
            alt={logo.name}
            width={140}
            height={56}
            sizes="140px"
            className="h-auto w-auto object-contain"
            style={{ width: "auto", height: "auto" }}
            quality={80}
          />
        </div>
      ))}
    </div>
  );
}
