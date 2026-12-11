import React, { Suspense } from "react";
import type { Metadata } from "next";
import { COMPANY_DATA, SITE_URL } from "@/data/company";
import { ProductCatalog } from "@/components/ProductCatalog";

const PRODUCTS_TITLE =
  "Wholesale Cleaning, Hygiene & Industrial Supply Catalog — Riyadh";
const PRODUCTS_DESCRIPTION =
  "Explore our bulk B2B range of commercial cleaning chemicals, hygiene disposables, industrial waste containers, janitorial equipment, and road safety supplies in Riyadh, Saudi Arabia.";

export const metadata: Metadata = {
  title: PRODUCTS_TITLE,
  description: PRODUCTS_DESCRIPTION,
  keywords: [
    "Cleaning Care Trading Co.",
    "Wholesale cleaning chemicals Riyadh",
    "Commercial garbage bags 10G 100G",
    "Industrial waste containers 1100G 240L",
    "Janitorial supplies Saudi Arabia",
    "Hospitality hygiene paper supplies",
    "Traffic safety cones Riyadh",
  ],
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: `${PRODUCTS_TITLE} | ${COMPANY_DATA.name}`,
    description: PRODUCTS_DESCRIPTION,
    url: `${SITE_URL}/products`,
    siteName: COMPANY_DATA.name,
    locale: "en_SA",
    type: "website",
    images: [
      {
        url: "/assets/images/hero-section-banner.webp",
        width: 1200,
        height: 630,
        alt: "Cleaning Care Trading Co. Wholesale B2B Product Catalog Riyadh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PRODUCTS_TITLE} | ${COMPANY_DATA.name}`,
    description: PRODUCTS_DESCRIPTION,
    images: ["/assets/images/hero-section-banner.webp"],
  },
};

export default function ProductsPage() {
  return (
    <main className='min-h-screen bg-page-bg'>
      <h1 className='sr-only'>
        Wholesale Cleaning, Hygiene &amp; Industrial Supply Products — Cleaning Care Trading Co. Riyadh
      </h1>
      <Suspense
        fallback={
          <div className='min-h-[60vh] flex items-center justify-center text-slate-400 font-heading text-sm'>
            Loading product catalogue...
          </div>
        }
      >
        <ProductCatalog />
      </Suspense>
    </main>
  );
}
