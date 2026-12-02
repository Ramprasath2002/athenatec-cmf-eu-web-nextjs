import type { Metadata } from "next";
import "../styles/globals.scss";
import { LocaleProvider } from "./components/LocaleProvider";
import Header from "./components/Header";
import Footer from "./components/Footer";
import EuControls from "./components/EuControls";
import { SITE_INFO } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.siteUrl),
  title: {
    default:
      "Athena Critical Manufacturing MES Europe | Premier Implementation Partner CoE",
    template: "%s | Athena Critical Manufacturing MES Europe",
  },
  description:
    "Athena Technology, Unipessoal, Lda. is a Critical Manufacturing Premier Implementation Partner delivering greenfield CM MES deployments, multi-site templates, version upgrades, and nearshore CoE support from Maia, Porto.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-slate-900">
        <LocaleProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <EuControls />
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
