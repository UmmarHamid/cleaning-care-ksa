import React from "react";
import type { Metadata } from "next";
import { COMPANY_DATA, SITE_URL } from "@/data/company";
import { Hero } from "@/components/Hero";
import { StatsBar } from "@/components/StatsBar";
import { AboutSection } from "@/components/AboutSection";
import { ProductsSection } from "@/components/ProductsSection";
import { InfrastructureBanner } from "@/components/InfrastructureBanner";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { InfrastructureBento } from "@/components/InfrastructureBento";
import { ClientTrustStrip } from "@/components/ClientTrustStrip";
import { ContactSection } from "@/components/ContactSection";
import { WhatsAppCtaStrip } from "@/components/WhatsAppCtaStrip";

const HOME_TITLE =
  "Cleaning Care Trading Co. | Wholesale Cleaning, Hygiene & Safety Supplies Riyadh";
const HOME_DESCRIPTION =
  "B2B wholesale supplier in Riyadh, Saudi Arabia for commercial cleaning chemicals, hygiene paper, heavy-duty garbage bags, industrial waste drums, and facility equipment.";

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: COMPANY_DATA.name,
    locale: "en_SA",
    type: "website",
    images: [
      {
        url: "/assets/images/hero-section-banner.webp",
        width: 1200,
        height: 630,
        alt: "Cleaning Care Trading Co. High-Bay Wholesale Distribution Warehouse in Riyadh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/assets/images/hero-section-banner.webp"],
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <StatsBar />
      <AboutSection />
      <ProductsSection />
      <InfrastructureBanner />
      <WhyChooseSection />
      <IndustriesSection />
      <InfrastructureBento />
      <ClientTrustStrip />
      <ContactSection />
      <WhatsAppCtaStrip />
    </main>
  );
}
