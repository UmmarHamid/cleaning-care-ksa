'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ProductItem } from '@/data/catalog';
import { buildProductBulkOrderUrl } from '@/lib/whatsapp';
import { MessageCircle, X } from 'lucide-react';

interface ProductDetailsModalProps {
  product: ProductItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductDetailsModal({
  product,
  isOpen,
  onClose,
}: ProductDetailsModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  // Background scroll lock, focus trap, and Escape key handling
  useEffect(() => {
    if (isOpen) {
      previousActiveElementRef.current = document.activeElement as HTMLElement;

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
        }

        // Focus trap inside modal
        if (e.key === 'Tab' && modalRef.current) {
          const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );
          if (focusableElements.length === 0) return;

          const firstElement = focusableElements[0];
          const lastElement = focusableElements[focusableElements.length - 1];

          if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';

      // Set initial focus to the close button or first interactive element
      setTimeout(() => {
        const closeBtn = modalRef.current?.querySelector<HTMLElement>('button[aria-label="Close details"]');
        closeBtn?.focus();
      }, 50);

      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
        previousActiveElementRef.current?.focus();
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const bulkOrderUrl = buildProductBulkOrderUrl(product.name);
  const fullDescription = product.fullDescription || product.shortDescription;

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200'
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      role='dialog'
      aria-modal='true'
      aria-labelledby='product-modal-title'
      aria-describedby='product-modal-description'
    >
      <div
        ref={modalRef}
        className='relative w-full max-w-3xl max-h-[92vh] md:max-h-[85vh] bg-white rounded-2xl shadow-2xl overflow-y-auto flex flex-col md:flex-row border border-border-subtle animate-in zoom-in-95 duration-200'
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button Top Right */}
        <button
          type='button'
          onClick={onClose}
          className='absolute top-3 right-3 z-20 p-2 rounded-full bg-white/90 hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors shadow-xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-red'
          aria-label='Close details'
        >
          <X className='w-5 h-5' />
        </button>

        {/* LEFT COLUMN: Product Image Container */}
        <div className='w-full md:w-5/12 bg-studio-gray p-6 sm:p-8 flex items-center justify-center shrink-0 relative min-h-[220px] md:min-h-[360px] border-b md:border-b-0 md:border-r border-border-subtle'>
          <Image
            src={product.image}
            alt={product.imageAlt || `${product.name} — Cleaning Care Trading Co.`}
            width={320}
            height={240}
            className='w-full max-w-[260px] h-auto object-contain'
            priority
            unoptimized
          />
        </div>

        {/* RIGHT COLUMN: Product Information & Direct WhatsApp Ordering */}
        <div className='w-full md:w-7/12 p-6 sm:p-8 flex flex-col justify-between'>
          <div>
            <h2
              id='product-modal-title'
              className='font-heading font-extrabold text-xl sm:text-2xl text-slate-dark leading-tight mb-3 pr-8'
            >
              {product.name}
            </h2>

            <p
              id='product-modal-description'
              className='font-body text-slate-body text-xs sm:text-sm md:text-base leading-relaxed mb-5'
            >
              {fullDescription}
            </p>

            {/* Documented Specifications / Capacities if present */}
            {product.specifications && product.specifications.length > 0 && (
              <div className='mb-6 pt-3 border-t border-border-subtle'>
                <span className='block text-2xs font-bold uppercase tracking-wider text-slate-500 mb-2'>
                  Available Sizes / Capacities:
                </span>
                <div className='flex flex-wrap gap-1.5'>
                  {product.specifications.map((spec) => (
                    <span
                      key={spec}
                      className='px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium border border-border-subtle'
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action CTA: Direct WhatsApp Bulk Order (No intermediate modal) */}
          <div className='pt-4 border-t border-border-subtle mt-auto'>
            <a
              href={bulkOrderUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-success hover:bg-success-dark text-white font-heading font-bold text-xs sm:text-sm rounded-xl shadow-subtle min-h-touch transition-all cursor-pointer whitespace-nowrap active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-success'
              aria-label={`Order ${product.name} in Bulk on WhatsApp`}
            >
              <MessageCircle className='w-4 h-4 shrink-0' />
              <span className='whitespace-nowrap'>Order in Bulk on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
