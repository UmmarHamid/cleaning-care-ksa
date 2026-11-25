'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home } from 'lucide-react';

export function ProductsHeroBanner() {
  return (
    <section className='relative overflow-hidden bg-brand-charcoal text-white'>
      {/* Background Warehouse Image Container (Desktop & Tablet) */}
      <div className='absolute inset-0 z-0'>
        <div className='relative w-full h-full'>
          <Image
            src='/assets/images/hero-section-banner.png'
            alt='Cleaning Care Trading Co. modern distribution warehouse in Riyadh'
            fill
            priority
            className='object-cover object-right'
            unoptimized
          />
          {/* Subtle dark overlay for contrast on smaller screens */}
          <div className='absolute inset-0 bg-slate-950/40 lg:hidden' />
        </div>
      </div>

      {/* Red Split-Banner Dynamic Geometric Overlay */}
      <div
        className='absolute inset-y-0 left-0 w-full lg:w-[62%] bg-gradient-to-r from-brand-red via-brand-red to-brand-red-dark z-10 [clip-path:none] lg:[clip-path:polygon(0_0,100%_0,85%_100%,0_100%)] shadow-2xl'
        aria-hidden='true'
      >
        {/* Subtle decorative curved highlight matching brand aesthetic */}
        <div className='absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_20%_30%,rgba(242,183,5,0.4),transparent_60%)]' />
      </div>

      {/* Hero Content Container with compact streamlined vertical spacing */}
      <div className='relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 lg:py-7'>
        <div className='max-w-xl lg:max-w-2xl'>
          {/* Eyebrow with gold dash */}
          <div className='flex items-center gap-2 mb-1'>
            <span className='w-4 sm:w-5 h-0.5 bg-brand-gold rounded-full' aria-hidden='true' />
            <span className='font-heading font-extrabold text-2xs sm:text-xs text-brand-gold uppercase tracking-wider'>
              Our Products
            </span>
          </div>

          {/* Main Heading */}
          <h1 className='font-heading font-extrabold text-lg sm:text-xl lg:text-2xl xl:text-3xl text-white tracking-tight leading-snug mb-1.5 sm:mb-2'>
            Complete Range of Cleaning &amp; Hygiene Supplies
          </h1>

          {/* Description */}
          <p className='font-body text-slate-100 text-xs sm:text-sm leading-relaxed max-w-xl mb-2.5 text-white/95'>
            Explore our range of cleaning materials, hygiene disposables, plastic containers and professional cleaning equipment for businesses across Saudi Arabia.
          </p>

          {/* Breadcrumbs Navigation */}
          <nav
            aria-label='Breadcrumbs'
            className='inline-flex items-center gap-1.5 text-2xs text-white/90 bg-black/20 backdrop-blur-xs px-2.5 py-0.5 rounded-full border border-white/15'
          >
            <Link
              href='/'
              className='hover:text-brand-gold transition-colors inline-flex items-center gap-1 font-medium'
            >
              <Home className='w-3 h-3' aria-hidden='true' />
              <span>Home</span>
            </Link>
            <span className='text-white/60' aria-hidden='true'>&gt;</span>
            <span className='text-brand-gold font-bold' aria-current='page'>
              Products
            </span>
          </nav>
        </div>
      </div>
    </section>
  );
}
