import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Financial planning intelligence for modern teams`,
    template: `%s — ${site.name}`
  },
  description: site.description,
  keywords: ["financial planning software", "scenario planning", "budget forecasting", "privacy-first finance app"],
  authors: [{ name: "AtlasPlan Labs" }],
  creator: "AtlasPlan Labs",
  publisher: "AtlasPlan Labs",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} — Financial planning intelligence for modern teams`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Financial planning intelligence for modern teams`,
    description: site.description
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
