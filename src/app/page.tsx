import React from "react";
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
