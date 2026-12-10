import React from 'react';
import { COMPANY_DATA, SITE_URL } from '@/data/company';
import { CATEGORIES } from '@/data/catalog';
import { WHATSAPP_BASE_URL } from '@/lib/whatsapp';

/**
 * Injects B2B WholesaleStore / LocalBusiness and ItemList / Product JSON-LD
 * structured data for Google Search & Saudi Arabian wholesale discovery.
 */
export function StructuredData() {
  const catalogItems = CATEGORIES.map((category, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Product',
      '@id': `${SITE_URL}/products?category=${category.id}#category`,
      name: `${category.title} — Bulk Wholesale Supply Riyadh`,
      description: category.shortDescription,
      image: `${SITE_URL}${category.image}`,
      category: category.title,
      url: `${SITE_URL}/products?category=${category.id}`,
      brand: {
        '@type': 'Brand',
        name: COMPANY_DATA.name,
      },
    },
  }));

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['WholesaleStore', 'LocalBusiness'],
        '@id': `${SITE_URL}/#organization`,
        name: COMPANY_DATA.name,
        alternateName: [
          'Cleaning Care Trading Est.',
          'Cleaning Care Riyadh',
          'شركة عناية التنظيف للتجارة',
        ],
        url: SITE_URL,
        logo: `${SITE_URL}/assets/logo.svg`,
        image: `${SITE_URL}/assets/images/hero-section-banner.webp`,
        description: COMPANY_DATA.shortDescription,
        telephone: '+966-56-282-1089',
        email: 'info@cleaningcaretradingco.com',
        vatID: COMPANY_DATA.vatNumber,
        priceRange: 'B2B Wholesale Quote',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '2674 Al Kharj Rd, Ghubairah',
          addressLocality: COMPANY_DATA.city,
          addressRegion: 'Riyadh Province',
          postalCode: '12873',
          addressCountry: 'SA',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 24.624216,
          longitude: 46.742455,
        },
        areaServed: 'Riyadh, Saudi Arabia',
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Saturday',
              'Sunday',
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
            ],
            opens: '08:00',
            closes: '18:00',
          },
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+966-56-282-1089',
            email: COMPANY_DATA.emailSales,
            contactType: 'sales',
            areaServed: 'SA',
            availableLanguage: ['English', 'Arabic'],
          },
        ],
        sameAs: [WHATSAPP_BASE_URL, COMPANY_DATA.googleMapsUrl],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Wholesale Cleaning, Hygiene, Waste & Facility Supply Categories',
          itemListElement: CATEGORIES.map((category) => ({
            '@type': 'OfferCatalog',
            name: category.title,
            description: category.shortDescription,
            url: `${SITE_URL}/products?category=${category.id}`,
          })),
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/products#categories`,
        name: 'Cleaning Care Trading Co. Wholesale Product Categories',
        description:
          'Bulk B2B cleaning materials, hygiene disposables, waste containers, cleaning equipment, road safety gear, and molded plastic utility supplies in Riyadh, Saudi Arabia.',
        numberOfItems: catalogItems.length,
        itemListElement: catalogItems,
      },
    ],
  };

  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
