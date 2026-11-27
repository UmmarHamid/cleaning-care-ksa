'use client';

import React, { useRef, useState, useEffect } from 'react';

interface DynamicTruncatedDescriptionProps {
  text: string;
  productName: string;
  onOpenDetails?: () => void;
  className?: string;
  preferredMaxLines?: number;
}

export function DynamicTruncatedDescription({
  text,
  productName,
  onOpenDetails,
  className = '',
  preferredMaxLines,
}: DynamicTruncatedDescriptionProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  // Initial SSR / hydration state renders full text with CSS line-clamp safety
  const [state, setState] = useState<{
    displayWords: string;
    isTruncated: boolean;
  }>(() => ({
    displayWords: text,
    isTruncated: false,
  }));

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isMounted = true;

    const updateTruncation = () => {
      if (!isMounted || !container) return;
      const width = container.clientWidth;
      if (width <= 0) return;

      // Responsive max lines policy:
      // Wide desktop: 3 | Standard desktop: 3 | Tablet: 3 | Mobile: 2 (if narrow < 190px or screen < 400px) or 3
      const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1024;
      const maxLines =
        preferredMaxLines ??
        (screenWidth < 400 || width < 190 ? 2 : 3);

      const computed = window.getComputedStyle(container);
      const fontSize = parseFloat(computed.fontSize) || 12;
      let lineHeight = parseFloat(computed.lineHeight);
      if (isNaN(lineHeight) || lineHeight <= 0) {
        lineHeight = fontSize * 1.625;
      }
      const maxHeight = lineHeight * maxLines + 1.5;

      // Create or reuse singleton off-screen measurement node
      let tester = document.getElementById('__product_desc_truncation_tester__');
      if (!tester) {
        tester = document.createElement('div');
        tester.id = '__product_desc_truncation_tester__';
        tester.style.position = 'absolute';
        tester.style.top = '-9999px';
        tester.style.left = '-9999px';
        tester.style.visibility = 'hidden';
        tester.style.pointerEvents = 'none';
        tester.style.zIndex = '-9999';
        tester.setAttribute('aria-hidden', 'true');
        document.body.appendChild(tester);
      }

      // Synchronize exact typography and box styles with the rendered paragraph
      tester.style.width = `${width}px`;
      tester.style.fontSize = computed.fontSize;
      tester.style.fontFamily = computed.fontFamily;
      tester.style.fontWeight = computed.fontWeight;
      tester.style.lineHeight = computed.lineHeight;
      tester.style.letterSpacing = computed.letterSpacing;
      tester.style.padding = '0';
      tester.style.border = '0';
      tester.style.boxSizing = 'border-box';
      tester.style.textAlign = computed.textAlign;
      tester.style.wordBreak = 'normal';

      // 1. Check if the full text fits without the More link
      tester.textContent = text;
      if (tester.offsetHeight <= maxHeight) {
        setState({ displayWords: text, isTruncated: false });
        return;
      }

      // 2. Binary search words to find maximum words fitting with "… More →"
      const words = text.trim().split(/\s+/);
      let low = 1;
      let high = words.length - 1;
      let bestWordCount = 1;
      const moreTextPlaceholder = ' … More →';

      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const candidate = words.slice(0, mid).join(' ') + moreTextPlaceholder;
        tester.textContent = candidate;

        if (tester.offsetHeight <= maxHeight) {
          bestWordCount = mid;
          low = mid + 1; // Try fitting more text
        } else {
          high = mid - 1; // Too tall, reduce word count
        }
      }

      const truncatedBase = words
        .slice(0, bestWordCount)
        .join(' ')
        .replace(/[,.;: ]+$/, '');

      setState({
        displayWords: `${truncatedBase}…`,
        isTruncated: true,
      });
    };

    // Initial calculation on mount
    updateTruncation();

    // Observe element width changes with ResizeObserver
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        updateTruncation();
      });
      ro.observe(container);
    }

    // Fallback resize listener for viewport scaling
    window.addEventListener('resize', updateTruncation, { passive: true });

    // Handle late web font loading to prevent character overflow after font swap
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(updateTruncation).catch(() => {});
    }

    return () => {
      isMounted = false;
      if (ro) ro.disconnect();
      window.removeEventListener('resize', updateTruncation);
    };
  }, [text, preferredMaxLines]);

  return (
    <p ref={containerRef} className={className}>
      <span>{state.displayWords}</span>
      {state.isTruncated && (
        <button
          type='button'
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetails?.();
          }}
          className='inline text-brand-red hover:text-brand-red-dark font-medium transition-colors cursor-pointer focus:outline-none focus:underline whitespace-nowrap ml-1'
          aria-label={`More details about ${productName}`}
        >
          More &rarr;
        </button>
      )}
    </p>
  );
}
