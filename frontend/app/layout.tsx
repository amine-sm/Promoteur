import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Preloader from "@/components/Preloader";
import "./globals.css";
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Promotions immobilières — B.E.T Raba Djilali",
    template: "%s | B.E.T Raba Djilali",
  },
  description:
    "Résidences en préparation : perspectives 3D, plans cotés et prestations. B.E.T Raba Djilali, architecte agréé.",
  openGraph: {
    title: "Promotions immobilières — B.E.T Raba Djilali",
    description: "Résidences en préparation : perspectives, plans et prestations.",
    images: ["/images/elmordjane/corner-jour.jpg"],
    locale: "fr_DZ",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0B0B0C" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Preloader logoSrc="/images/logo.png" brandName="EL MORDJANE" duration={2000} />
        {children}
      </body>
    </html>
  );
}