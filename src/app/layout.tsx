import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PageTransition } from "@/components/motion/page-transition";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://www.ewxadvisory.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "EWX Sustainability Consulting & Advisory",
    template: "%s | EWX Sustainability Consulting & Advisory",
  },
  description:
    "EWX is an integrated sustainability, ESG, energy, water, safety, HR and governance advisory practice for listed companies, PSUs, and industrial manufacturers across India.",
  keywords: [
    "ESG consulting India",
    "BRSR reporting",
    "CSR advisory",
    "sustainability consulting",
    "energy audit",
    "ISO 45001",
    "carbon accounting",
    "EHS compliance",
  ],
  authors: [{ name: "EWX Sustainability Consulting & Advisory" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "EWX Sustainability Consulting & Advisory",
    title: "EWX Sustainability Consulting & Advisory",
    description:
      "Integrated sustainability, ESG, energy, water, safety, HR and governance advisory for India's listed companies, PSUs and manufacturers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "EWX Sustainability Consulting & Advisory",
    description:
      "Integrated sustainability, ESG, energy, water, safety, HR and governance advisory for India's listed companies, PSUs and manufacturers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "EWX Sustainability Consulting & Advisory",
  url: siteUrl,
  email: "advisory@ewxadvisory.com",
  description:
    "Integrated sustainability, ESG, energy, water, safety, HR and governance advisory practice for India's listed companies, PSUs and industrial manufacturers.",
  areaServed: "IN",
  knowsAbout: [
    "BRSR Reporting",
    "CSR Advisory",
    "ESG Strategy",
    "Carbon Accounting",
    "Energy Audits",
    "ISO 45001",
    "Fire and Life Safety",
    "Water Management",
    "Corporate Governance",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="bg-background text-foreground font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
