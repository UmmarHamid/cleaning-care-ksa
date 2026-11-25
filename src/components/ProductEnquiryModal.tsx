'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ProductItem } from '@/data/catalog';
import { buildProductEnquiryWhatsAppUrl, WHATSAPP_CONFIG } from '@/lib/whatsapp';
import { MessageCircle, X, AlertCircle, PackageCheck } from 'lucide-react';

interface ProductEnquiryModalProps {
  product: ProductItem | null;
  selectedSpec?: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductEnquiryModal({
  product,
  selectedSpec,
  isOpen,
  onClose,
}: ProductEnquiryModalProps) {
  const [quantity, setQuantity] = useState<string>('50');
  const [spec, setSpec] = useState<string>(
    selectedSpec || (product?.specifications ? product.specifications[0] || '' : '')
  );
  const [company, setCompany] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const modalRef = useRef<HTMLDivElement>(null);
  const quantityInputRef = useRef<HTMLInputElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  // Handle focus trapping and Escape key closing
  useEffect(() => {
    if (isOpen) {
      previousActiveElementRef.current = document.activeElement as HTMLElement;

      // Focus quantity input on open
      setTimeout(() => {
        quantityInputRef.current?.focus();
        quantityInputRef.current?.select();
      }, 50);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
        }

        // Trap focus inside modal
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

      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
        previousActiveElementRef.current?.focus();
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const parsedQty = parseInt(quantity.trim(), 10);
    if (isNaN(parsedQty) || parsedQty <= 0) {
      setError('Please enter a valid bulk order quantity (minimum 1 unit/carton).');
      quantityInputRef.current?.focus();
      return;
    }

    setError(null);

    const whatsappUrl = buildProductEnquiryWhatsAppUrl({
      productName: product.name,
      quantity: parsedQty,
      spec: spec || undefined,
      company: company.trim() || undefined,
      name: name.trim() || undefined,
      notes: notes.trim() || undefined,
    });

    // Safely open WhatsApp in a new tab without window.opener access
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    // Close modal
    onClose();
  };

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs transition-opacity animate-in fade-in duration-200'
      role='dialog'
      aria-modal='true'
      aria-labelledby='modal-product-title'
      aria-describedby='modal-product-description'
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className='relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-border-subtle overflow-hidden flex flex-col max-h-[92vh]'
      >
        {/* Modal Header */}
        <div className='flex items-center justify-between px-6 py-4 border-b border-border-subtle bg-slate-50'>
          <div className='flex items-center gap-2.5'>
            <span className='w-8 h-8 rounded-full bg-success/15 text-success flex items-center justify-center'>
              <MessageCircle className='w-4.5 h-4.5' aria-hidden='true' />
            </span>
            <div>
              <h2
                id='modal-product-title'
                className='font-heading font-bold text-base sm:text-lg text-slate-dark leading-tight'
              >
                Bulk Order Enquiry
              </h2>
              <p className='text-2xs text-muted-gray'>
                Direct B2B procurement via WhatsApp ({WHATSAPP_CONFIG.activeRecipient})
              </p>
            </div>
          </div>
          <button
            type='button'
            onClick={onClose}
            className='p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center'
            aria-label='Close modal'
          >
            <X className='w-5 h-5' />
          </button>
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className='p-6 overflow-y-auto space-y-4'>
          {/* Selected Product Summary Card with Full Description */}
          <div className='p-4 rounded-xl bg-page-bg border border-border-subtle space-y-3'>
            <div className='flex items-start gap-4'>
              <div className='w-20 h-20 rounded-xl bg-studio-gray p-2 shrink-0 flex items-center justify-center overflow-hidden border border-border-subtle'>
                <Image
                  src={product.image}
                  alt={product.name}
                  width={80}
                  height={80}
                  className='object-contain w-full h-full'
                  unoptimized
                />
              </div>
              <div className='flex-1 min-w-0'>
                <div className='flex items-center gap-2 mb-1'>
                  <span className='text-2xs font-extrabold uppercase tracking-wider text-brand-red bg-brand-red/10 px-2 py-0.5 rounded'>
                    Selected Item
                  </span>
                  {product.featured && (
                    <span className='text-2xs font-bold uppercase tracking-wider text-slate-dark bg-brand-gold px-2 py-0.5 rounded'>
                      Popular SKU
                    </span>
                  )}
                </div>
                <h3 className='font-heading font-extrabold text-base sm:text-lg text-slate-dark leading-snug'>
                  {product.name}
                </h3>
              </div>
            </div>

            {/* Complete Product Description */}
            <div className='bg-white p-3.5 rounded-lg border border-border-subtle'>
              <h4 className='text-2xs font-heading font-bold text-slate-400 uppercase tracking-wider mb-1'>
                Product Description &amp; Commercial Scope:
              </h4>
              <p
                id='modal-product-description'
                className='text-xs sm:text-sm text-slate-body leading-relaxed'
              >
                {product.shortDescription}
              </p>
              {product.packagingNote && (
                <div className='flex items-center gap-2 mt-2.5 pt-2.5 border-t border-border-subtle text-2xs sm:text-xs text-muted-gray'>
                  <PackageCheck className='w-4 h-4 text-brand-red shrink-0' aria-hidden='true' />
                  <span>
                    <strong className='text-slate-dark'>Packaging &amp; Dispatch:</strong> {product.packagingNote}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Specification Selection (if available) */}
          {product.specifications.length > 0 && (
            <div>
              <label
                htmlFor='enquiry-spec'
                className='block text-xs font-heading font-bold text-slate-dark mb-1.5'
              >
                Available Specification / Capacity:
              </label>
              <div
                className='flex flex-wrap gap-2'
                role='radiogroup'
                aria-label='Product specifications'
              >
                {product.specifications.map((item) => {
                  const isSelected = spec === item;
                  return (
                    <button
                      key={item}
                      type='button'
                      role='radio'
                      aria-checked={isSelected}
                      onClick={() => setSpec(item)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-brand-red text-white shadow-xs'
                          : 'bg-page-bg hover:bg-slate-100 text-slate-body border border-border-subtle'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity Field (Required with validation) */}
          <div>
            <label
              htmlFor='enquiry-quantity'
              className='block text-xs font-heading font-bold text-slate-dark mb-1'
            >
              Estimated Quantity (Units, Jerrycans, or Cartons) <span className='text-brand-red'>*</span>
            </label>
            <input
              ref={quantityInputRef}
              id='enquiry-quantity'
              type='number'
              min='1'
              step='1'
              required
              value={quantity}
              onChange={(e) => {
                setQuantity(e.target.value);
                if (error) setError(null);
              }}
              placeholder='e.g. 50'
              className={`w-full px-3.5 py-2.5 text-sm bg-page-bg border rounded-lg outline-none font-body text-slate-dark transition-all focus:bg-white focus:ring-2 ${
                error
                  ? 'border-brand-red focus:ring-brand-red/30'
                  : 'border-border-subtle focus:border-brand-red focus:ring-brand-red/20'
              }`}
            />
            {error && (
              <div className='flex items-center gap-1.5 mt-1.5 text-xs text-brand-red font-medium'>
                <AlertCircle className='w-3.5 h-3.5 shrink-0' />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Company Name (Optional) */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
            <div>
              <label
                htmlFor='enquiry-company'
                className='block text-xs font-heading font-semibold text-slate-dark mb-1'
              >
                Company / Organization <span className='text-muted-gray'>(Optional)</span>
              </label>
              <input
                id='enquiry-company'
                type='text'
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder='e.g. Al Bawani, Contracting Co.'
                className='w-full px-3.5 py-2 text-xs sm:text-sm bg-page-bg border border-border-subtle rounded-lg outline-none font-body text-slate-dark focus:border-brand-red focus:bg-white focus:ring-1 focus:ring-brand-red transition-all'
              />
            </div>

            <div>
              <label
                htmlFor='enquiry-name'
                className='block text-xs font-heading font-semibold text-slate-dark mb-1'
              >
                Contact Person <span className='text-muted-gray'>(Optional)</span>
              </label>
              <input
                id='enquiry-name'
                type='text'
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder='e.g. Procurement Officer'
                className='w-full px-3.5 py-2 text-xs sm:text-sm bg-page-bg border border-border-subtle rounded-lg outline-none font-body text-slate-dark focus:border-brand-red focus:bg-white focus:ring-1 focus:ring-brand-red transition-all'
              />
            </div>
          </div>

          {/* Additional Notes (Optional) */}
          <div>
            <label
              htmlFor='enquiry-notes'
              className='block text-xs font-heading font-semibold text-slate-dark mb-1'
            >
              Delivery Location or Specific Notes <span className='text-muted-gray'>(Optional)</span>
            </label>
            <textarea
              id='enquiry-notes'
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder='e.g. Delivery required to project site in Riyadh within 48 hours.'
              className='w-full px-3.5 py-2 text-xs sm:text-sm bg-page-bg border border-border-subtle rounded-lg outline-none font-body text-slate-dark focus:border-brand-red focus:bg-white focus:ring-1 focus:ring-brand-red transition-all resize-none'
            />
          </div>

          {/* B2B Notice */}
          <div className='p-3 bg-slate-50 border border-border-subtle rounded-xl text-2xs text-muted-gray leading-relaxed'>
            <strong className='text-slate-dark'>Notice:</strong> This submits an official wholesale inquiry to the Cleaning Care sales desk via WhatsApp. Our team responds with quotation sheets, MOQ, and Riyadh delivery schedules. No online payment is collected.
          </div>

          {/* Modal Actions */}
          <div className='flex items-center justify-end gap-3 pt-3 border-t border-border-subtle'>
            <button
              type='button'
              onClick={onClose}
              className='px-4 py-2.5 rounded-lg border border-border-subtle text-slate-700 bg-white hover:bg-slate-50 text-xs sm:text-sm font-heading font-semibold transition-colors cursor-pointer min-h-touch'
            >
              Cancel
            </button>
            <button
              type='submit'
              className='inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-success hover:bg-success-dark text-white text-xs sm:text-sm font-heading font-bold shadow-subtle transition-all cursor-pointer min-h-touch'
            >
              <MessageCircle className='w-4 h-4' />
              <span>Send WhatsApp Enquiry</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
