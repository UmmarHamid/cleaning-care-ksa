'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { PRODUCTS, CategoryId } from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';
import {
  buildCategoryUrl,
  getCategoryFromSlug,
  isValidCategorySlug,
} from '@/lib/categories';
import {
  Search,
  X,
  SprayCan,
  Package,
  Wrench,
  TrafficCone,
  Armchair,
  ChevronDown,
  RotateCcw,
  ListFilter,
  Check,
} from 'lucide-react';

type SortOption = 'default' | 'az' | 'za';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'az', label: 'A - Z' },
  { value: 'za', label: 'Z - A' },
];

const DEFAULT_VISIBLE_COUNT = 8;
const SHOW_MORE_STEP = 8;
const MIN_VISIBLE_COUNT = 1;
const MAX_VISIBLE_COUNT = 100;

interface CategoryTabItem {
  id: CategoryId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CATEGORY_TABS: CategoryTabItem[] = [
  { id: 'cleaning-materials', label: 'Cleaning Materials', icon: SprayCan },
  {
    id: 'hygiene-disposables',
    label: 'Hygiene, Disposables & Packaging',
    icon: Package,
  },
  {
    id: 'cleaning-equipment-tools',
    label: 'Cleaning Equipment & Tools',
    icon: Wrench,
  },
  { id: 'safety-products', label: 'Safety Products', icon: TrafficCone },
  { id: 'furniture', label: 'Furniture & Plastic Utility', icon: Armchair },
];

export function ProductCatalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const rawCategoryParam = searchParams.get('category');
  const selectedCategory = useMemo(
    () => getCategoryFromSlug(rawCategoryParam),
    [rawCategoryParam],
  );

  const [searchInput, setSearchInput] = useState<string>('');
  const [appliedSearch, setAppliedSearch] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<SortOption>('default');
  const [isSortOpen, setIsSortOpen] = useState<boolean>(false);
  const sortDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isSortOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        sortDropdownRef.current &&
        !sortDropdownRef.current.contains(event.target as Node)
      ) {
        setIsSortOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSortOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSortOpen]);
  const [initialCount, setInitialCount] = useState<number>(
    DEFAULT_VISIBLE_COUNT,
  );
  const [visibleCount, setVisibleCount] = useState<number>(
    DEFAULT_VISIBLE_COUNT,
  );
  const [countInput, setCountInput] = useState<string>(
    String(DEFAULT_VISIBLE_COUNT),
  );

  const [prevCategory, setPrevCategory] = useState<CategoryId | 'all'>(
    selectedCategory,
  );

  // Synchronize invalid or empty category query parameter in URL (fallback to All Products)
  useEffect(() => {
    if (rawCategoryParam !== null && !isValidCategorySlug(rawCategoryParam)) {
      router.replace(pathname, { scroll: false });
    }
  }, [rawCategoryParam, pathname, router]);

  // Reset visible count whenever category changes (via URL, back/forward, or click)
  if (prevCategory !== selectedCategory) {
    setPrevCategory(selectedCategory);
    if (visibleCount !== initialCount) {
      setVisibleCount(initialCount);
    }
  }

  // Compute live product counts per category from displayed products
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: PRODUCTS.length,
    };
    for (const product of PRODUCTS) {
      counts[product.category] = (counts[product.category] || 0) + 1;
    }
    return counts;
  }, []);

  // Filter products by selected category and search query
  const filteredProducts = useMemo(() => {
    const query = appliedSearch.trim().toLowerCase();
    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const descWordStartRegex = query ? new RegExp(`\\b${escapedQuery}`, 'i') : null;

    const filtered = PRODUCTS.filter((product) => {
      // 1. Category Filter
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      // 2. Search Query Filter
      if (!query) return true;

      const matchesName = product.name.toLowerCase().includes(query);
      const matchesDesc = descWordStartRegex
        ? descWordStartRegex.test(product.description)
        : false;
      return matchesName || matchesDesc;
    });

    if (sortOrder === 'az') {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortOrder === 'za') {
      return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
    }
    return filtered;
  }, [selectedCategory, appliedSearch, sortOrder]);

  // Progressive Reveal Calculations
  const totalProducts = filteredProducts.length;
  const showingCount = Math.min(visibleCount, totalProducts);
  const currentProducts = filteredProducts.slice(0, showingCount);
  const remainingCount = totalProducts - showingCount;
  const hasMore = remainingCount > 0;
  const nextBatchCount = Math.min(SHOW_MORE_STEP, remainingCount);

  // Apply and validate custom initial visible count (desktop/tablet)
  const applyVisibleCount = (rawValue: string) => {
    const trimmed = rawValue.trim();
    const parsed = parseInt(trimmed, 10);

    if (!trimmed || isNaN(parsed) || parsed < MIN_VISIBLE_COUNT) {
      setCountInput(String(initialCount));
      return;
    }

    const clamped = Math.min(MAX_VISIBLE_COUNT, parsed);
    setInitialCount(clamped);
    setVisibleCount(clamped);
    setCountInput(String(clamped));
  };

  const handleCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '' || /^\d+$/.test(val)) {
      setCountInput(val);
    }
  };

  const handleCountBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    applyVisibleCount(e.target.value);
  };

  const handleCountKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyVisibleCount((e.target as HTMLInputElement).value);
      (e.target as HTMLInputElement).blur();
    }
  };

  // Category Toggle Handler (clicking active category clears the filter)
  const handleSelectCategory = (categoryId: CategoryId) => {
    setVisibleCount(initialCount);
    const nextCategory = selectedCategory === categoryId ? 'all' : categoryId;
    const targetUrl = buildCategoryUrl(nextCategory);
    router.push(targetUrl, { scroll: false });
  };

  // Search Submit Handler
  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const inputEl = e.currentTarget.querySelector(
      'input',
    ) as HTMLInputElement | null;
    const query = inputEl ? inputEl.value : searchInput;
    setSearchInput(query);
    setAppliedSearch(query);
    setVisibleCount(initialCount);
  };

  // Search Clear Handler
  const handleClearSearch = () => {
    setSearchInput('');
    setAppliedSearch('');
    setVisibleCount(initialCount);
  };

  // Reset All Filters Handler
  const handleResetAll = () => {
    setSearchInput('');
    setAppliedSearch('');
    setSortOrder('default');
    setVisibleCount(initialCount);
    router.push('/products', { scroll: false });
  };

  // Reveal 8 more products in place without scrolling
  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(totalProducts, prev + SHOW_MORE_STEP));
  };

  return (
    <div id='products-catalog' className='py-8 bg-page-bg scroll-mt-24'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Category Cards Row */}
        <div
          role='group'
          aria-label='Filter by product category'
          className='grid grid-cols-2 min-[540px]:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-8'
        >
          {CATEGORY_TABS.map((tab) => {
            const isSelected = selectedCategory === tab.id;
            const count = categoryCounts[tab.id] ?? 0;
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                type='button'
                aria-pressed={isSelected}
                onClick={() => handleSelectCategory(tab.id)}
                className={`group relative flex items-center gap-3 p-2 rounded-xl border text-left transition-all duration-200 cursor-pointer   h-full ${
                  isSelected
                    ? 'bg-brand-red text-white border-brand-red shadow-md'
                    : 'bg-white text-slate-dark border-border-subtle hover:border-brand-red/40 hover:bg-slate-50/80 shadow-xs'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-brand-red/10 text-brand-red group-hover:bg-brand-red group-hover:text-white'
                  }`}
                >
                  <Icon className='w-5 h-5' />
                </div>
                <div className='flex-1 min-w-0 flex flex-col justify-center'>
                  <span
                    className={`font-heading font-bold text-xs leading-snug  ${
                      isSelected
                        ? 'text-white'
                        : 'text-slate-dark group-hover:text-brand-red transition-colors'
                    }`}
                  >
                    {tab.label}
                  </span>
                  <span
                    className={`text-2xs font-semibold mt-0.5 ${
                      isSelected ? 'text-white/85' : 'text-muted-gray'
                    }`}
                  >
                    ({count})
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Product Listing Toolbar: Left: Heading & Count | Centre: Search Products | Right: View & Sort */}
        <div className='grid grid-cols-[1fr_auto] lg:flex lg:items-center gap-3 lg:gap-4 mb-6 pb-4 border-b border-border-subtle'>
          {/* Left: Heading and Result Count */}
          <div className='flex items-center min-w-0 lg:shrink-0'>
            <span className='font-body text-xs sm:text-sm text-slate-500 leading-snug'>
              Showing {showingCount} of {totalProducts}{' '}
              {CATEGORY_TABS.find((tab) => tab.id === selectedCategory)
                ?.label || 'Products'}
            </span>
          </div>

          {/* Centre: Product Search Field */}
          <div className='col-span-2 order-3 lg:order-2 w-full lg:flex-1 lg:mx-2'>
            <form
              onSubmit={handleSearchSubmit}
              className='relative flex items-center bg-white border border-border-subtle rounded-full shadow-subtle focus-within:border-brand-red focus-within:ring-2 focus-within:ring-brand-red/15 transition-all p-1 pl-3.5 sm:pl-4 overflow-hidden h-11'
            >
              <label htmlFor='product-catalog-search' className='sr-only'>
                Search products by name, gauge, capacity, or keyword
              </label>
              <input
                id='product-catalog-search'
                type='text'
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder='Search products (e.g. cleaner, tissue, bin, mop, sanitizer etc)'
                className='flex-1 h-full text-xs sm:text-sm text-slate-dark placeholder-slate-400 bg-white focus:bg-white active:bg-white autofill:bg-white autofill:shadow-[inset_0_0_0px_1000px_#ffffff] autofill:[-webkit-text-fill-color:#0F172A] [&:-webkit-autofill]:shadow-[inset_0_0_0px_1000px_#ffffff] [&:-webkit-autofill]:[-webkit-text-fill-color:#0F172A] [&:-webkit-autofill:focus]:shadow-[inset_0_0_0px_1000px_#ffffff] outline-none focus:outline-none focus:ring-0 border-none font-body px-1 sm:px-1.5 min-w-0 [color-scheme:light]'
              />
              {searchInput && (
                <button
                  type='button'
                  onClick={handleClearSearch}
                  className='p-1.5 sm:p-2 text-slate-400 hover:text-slate-600 focus:text-slate-600 focus:outline-none transition-colors cursor-pointer mr-1 shrink-0'
                  aria-label='Clear search'
                >
                  <X className='w-4 h-4' />
                </button>
              )}
              <Button
                type='submit'
                variant='primary'
                size='sm'
                rounded='full'
                className='h-9 px-5 sm:px-6 text-xs sm:text-sm shrink-0'
              >
                Search
              </Button>
            </form>
          </div>

          {/* Right: Custom Visible Count & Sort */}
          <div className='order-2 lg:order-3 flex items-center justify-end gap-2.5 sm:gap-3 shrink-0'>
            {/* Visible Count (hidden on mobile) */}
            <div className='hidden md:flex items-center gap-2 h-11 text-xs font-semibold text-slate-500 whitespace-nowrap'>
              <label
                htmlFor='products-per-page-input'
                className='cursor-pointer text-slate-500'
              >
                Show:
              </label>
              <div className='relative h-11 flex items-center'>
                <input
                  id='products-per-page-input'
                  type='number'
                  min={MIN_VISIBLE_COUNT}
                  max={MAX_VISIBLE_COUNT}
                  step={1}
                  value={countInput}
                  onChange={handleCountChange}
                  onBlur={handleCountBlur}
                  onKeyDown={handleCountKeyDown}
                  className='w-14 sm:w-16 h-11 text-center font-heading font-bold text-xs sm:text-sm text-slate-dark bg-white border border-border-subtle rounded-xl px-1.5 outline-none hover:border-slate-400 focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all [color-scheme:light]'
                  aria-label='Number of products to show'
                />
              </div>
              <span className='text-xs font-semibold text-slate-500'>
                items
              </span>
            </div>

            {/* Sort Order Dropdown */}
            <div ref={sortDropdownRef} className='relative'>
              <button
                type='button'
                onClick={() => setIsSortOpen((prev) => !prev)}
                aria-haspopup='listbox'
                aria-expanded={isSortOpen}
                aria-label={`Sort products: ${
                  SORT_OPTIONS.find((opt) => opt.value === sortOrder)?.label ??
                  'Default'
                }`}
                className={`h-11 min-w-touch inline-flex items-center justify-center gap-2 px-3 sm:px-3.5 rounded-xl border bg-white text-xs sm:text-sm font-heading font-semibold text-slate-700 transition-all cursor-pointer whitespace-nowrap ${
                  isSortOpen
                    ? 'border-brand-red/50 ring-2 ring-brand-red/20 text-slate-dark'
                    : 'border-border-subtle hover:border-slate-400 hover:text-slate-dark'
                }`}
              >
                <ListFilter
                  className='w-4 h-4 text-slate-500 shrink-0'
                  aria-hidden='true'
                />
                <span className='hidden sm:inline'>
                  {SORT_OPTIONS.find((opt) => opt.value === sortOrder)?.label ??
                    'Default'}
                </span>
              </button>

              {isSortOpen && (
                <div
                  role='listbox'
                  aria-label='Sort order options'
                  className='absolute right-0 mt-2 w-44 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 bg-white shadow-lg py-1.5 z-30'
                >
                  {SORT_OPTIONS.map((option) => {
                    const isSelected = sortOrder === option.value;
                    return (
                      <button
                        key={option.value}
                        type='button'
                        role='option'
                        aria-selected={isSelected}
                        onClick={() => {
                          setSortOrder(option.value);
                          setIsSortOpen(false);
                        }}
                        className={`w-full min-h-touch px-4 py-2 text-left text-xs sm:text-sm flex items-center justify-between transition-colors cursor-pointer ${
                          isSelected
                            ? 'font-semibold text-slate-dark bg-slate-50/60'
                            : 'font-medium text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{option.label}</span>
                        {isSelected && (
                          <Check
                            className='w-4 h-4 text-brand-red shrink-0'
                            aria-hidden='true'
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Active Search Filter Badge if search applied */}
        {appliedSearch && (
          <div className='flex items-center gap-2 mb-6'>
            <span className='text-xs text-slate-500'>Filtered by keyword:</span>
            <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-red/10 text-brand-red font-medium text-xs border border-brand-red/20'>
              &ldquo;{appliedSearch}&rdquo;
              <button
                type='button'
                onClick={handleClearSearch}
                className='p-0.5 hover:text-brand-red-dark transition-colors cursor-pointer'
                aria-label='Remove keyword filter'
              >
                <X className='w-3 h-3' />
              </button>
            </span>
            <button
              type='button'
              onClick={handleResetAll}
              className='text-xs text-slate-400 hover:text-slate-600 transition-colors underline cursor-pointer ml-2'
            >
              Reset all
            </button>
          </div>
        )}

        {/* Product Grid / Empty State */}
        {totalProducts > 0 ? (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 xl:gap-6 mb-12'>
            {currentProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={index < 4}
              />
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className='bg-white border border-border-subtle rounded-2xl p-10 sm:p-14 text-center max-w-md mx-auto my-12 shadow-card'>
            <div className='w-12 h-12 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center mx-auto mb-4'>
              <Search className='w-6 h-6' />
            </div>
            <h3 className='font-heading font-bold text-lg text-slate-dark mb-2'>
              No products found
            </h3>
            <p className='text-xs sm:text-sm text-muted-gray mb-6 leading-relaxed'>
              No products matched &ldquo;{appliedSearch}&rdquo; in the selected
              category. Try searching for general terms like
              &ldquo;cleaner&rdquo;, &ldquo;bag&rdquo;, or &ldquo;drum&rdquo;.
            </p>
            <Button
              variant='primary'
              size='md'
              onClick={handleResetAll}
              leftIcon={<RotateCcw className='w-4 h-4' />}
            >
              Reset Search &amp; Show All Products
            </Button>
          </div>
        )}

        {/* Show More Controls */}
        {hasMore && (
          <div className='py-2 flex flex-col items-center gap-3'>
            <Button
              variant='secondary'
              size='md'
              onClick={handleShowMore}
              rightIcon={<ChevronDown className='w-4 h-4' />}
              iconColor='brand'
              className='w-full sm:w-auto px-6'
            >
              Show More Products ({nextBatchCount} more)
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
