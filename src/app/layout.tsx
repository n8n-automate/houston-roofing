import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import EmergencyBar from "@/components/layout/EmergencyBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LocalBusinessSchema from "@/components/schema/LocalBusinessSchema";
import { BUSINESS } from "@/lib/constants";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Commercial Roofing Houston TX | Repairs, TPO & Coatings",
    template: "%s | Houston Commercial Roofing",
  },
  description: BUSINESS.description,
  keywords: [
    "commercial roofing Houston",
    "commercial roofing contractor Houston TX",
    "TPO roofing Houston",
    "roof coatings Houston",
    "emergency roof repair Houston",
  ],
  authors: [{ name: BUSINESS.name }],
  metadataBase: new URL(BUSINESS.website),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BUSINESS.website,
    siteName: BUSINESS.name,
    title: "Commercial Roofing Houston TX | Manufacturer-Authorized Contractor",
    description: BUSINESS.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <LocalBusinessSchema />
      </head>
      <body className={inter.className}>
        <EmergencyBar />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
