import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { FilterCategory, PRODUCTS, ProductItem } from '../data/catalog';
import { SmartImage } from './SmartImage';

interface CollectionsSectionProps {
  activeFilter: FilterCategory;
  onFilterChange: (category: FilterCategory) => void;
  onSelectProduct: (product: ProductItem, originRect?: DOMRect) => void;
}

const FILTER_OPTIONS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fabrics', label: 'Fabrics' },
  { id: 'sofas', label: 'Custom Sofas' },
  { id: 'mattresses', label: 'Mattresses' },
  { id: 'flooring', label: 'Premium Vinyl Flooring' },
];

const SHORT_MOBILE_LABELS: Record<string, string> = {
  'upholstery-fabrics': 'Fabrics',
  'custom-sofas': 'Sofas',
  'custom-mattresses': 'Sleep',
  'vinyl-flooring': 'Vinyl',
};

export function CollectionsSection({
  activeFilter,
  onFilterChange,
  onSelectProduct,
}: CollectionsSectionProps) {
  const [focusedProductId, setFocusedProductId] = useState<string>(PRODUCTS[0].id);
  const [hoveredSwatchByCard, setHoveredSwatchByCard] = useState<Record<string, string>>({});

  const mobileCardRef = useRef<HTMLDivElement>(null);
  const mobileMediaRef = useRef<HTMLDivElement>(null);
  const prevMobileIdxRef = useRef<number>(0);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  }, []);

  // Sync focused panel whenever activeFilter changes from hero/nav/chips
  useEffect(() => {
    if (activeFilter === 'all') return;
    const match = PRODUCTS.find((p) => p.category === activeFilter);
    if (match) {
      setFocusedProductId(match.id);
    }
  }, [activeFilter]);

  const activeIndex = Math.max(
    0,
    PRODUCTS.findIndex((p) => p.id === focusedProductId)
  );
  const activeProduct = PRODUCTS[activeIndex] ?? PRODUCTS[0];

  // Mobile card WAAPI side-by-side liquid morph transition when activeProduct changes
  useLayoutEffect(() => {
    const prevIdx = prevMobileIdxRef.current;
    prevMobileIdxRef.current = activeIndex;
    if (prevIdx === activeIndex || prefersReducedMotion) return;

    const dir = activeIndex > prevIdx ? 1 : -1;
    if (mobileCardRef.current) {
      mobileCardRef.current.getAnimations().forEach((a) => a.cancel());
      mobileCardRef.current.animate(
        [
          { opacity: 0.45, transform: `translate3d(${dir * 26}px, 0, 0) scale(0.97)` },
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
        ],
        { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
      );
    }
    if (mobileMediaRef.current) {
      mobileMediaRef.current.getAnimations().forEach((a) => a.cancel());
      mobileMediaRef.current.animate(
        [
          {
            clipPath: 'inset(6% 8% 6% 8% round 22px)',
            transform: `scale(1.08) rotate(${dir * 1.5}deg)`,
          },
          {
            clipPath: 'inset(0% 0% 0% 0% round 8px)',
            transform: 'scale(1) rotate(0deg)',
          },
        ],
        { duration: 500, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
      );
    }
  }, [activeIndex, prefersReducedMotion]);

  const handleSelectPanel = (product: ProductItem) => {
    setFocusedProductId(product.id);
    onFilterChange(product.category);
  };

  const handleStep = (dir: 1 | -1) => {
    const nextIdx = (activeIndex + dir + PRODUCTS.length) % PRODUCTS.length;
    const nextProduct = PRODUCTS[nextIdx];
    setFocusedProductId(nextProduct.id);
    onFilterChange(nextProduct.category);
  };

  const activeMobileSwatchId = hoveredSwatchByCard[activeProduct.id];
  const activeMobileSwatch =
    activeProduct.swatches.find((s) => s.id === activeMobileSwatchId) ?? activeProduct.swatches[0];

  return (
    <section id="collections" className="flex flex-col gap-gutter-md sm:gap-gutter-lg">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
        <div className="max-w-2xl flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-zinc-500">
            Products &amp; Services
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-[#0A0A0B] text-balance">
            Curated materials &amp; made-to-order solutions
          </h2>
        </div>

        {/* Category Filter Chips + Side-by-Side Stepper */}
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <div
            role="group"
            aria-label="Filter product categories"
            className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1 max-w-full lg:flex-wrap lg:overflow-visible lg:pb-0"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected =
                option.id === 'all'
                  ? activeFilter === 'all'
                  : activeFilter === option.id ||
                    (activeFilter === 'all' &&
                      PRODUCTS.find((p) => p.id === focusedProductId)?.category === option.id);

              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    if (option.id === 'all') {
                      onFilterChange('all');
                      setFocusedProductId(PRODUCTS[0].id);
                    } else {
                      const match = PRODUCTS.find((p) => p.category === option.id);
                      if (match) handleSelectPanel(match);
                    }
                  }}
                  className={
                    isSelected
                      ? 'inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0B] text-white border border-[#0A0A0B] px-3.5 sm:px-gutter-md py-1.5 sm:py-gutter-xs shadow-[0_6px_14px_-4px_rgba(10,10,11,0.35)] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0'
                      : 'inline-flex items-center rounded-full bg-white border border-zinc-300 text-[#0A0A0B] px-3.5 sm:px-gutter-md py-1.5 sm:py-gutter-xs hover:border-[#0A0A0B] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0'
                  }
                >
                  {isSelected && (
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      check
                    </span>
                  )}
                  <span className="font-label text-xs sm:text-label-md">{option.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-1.5 ml-1">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Morph to previous catalog product"
              className="w-9 h-9 rounded-full bg-white border border-zinc-300 text-[#0A0A0B] hover:border-[#0A0A0B] inline-flex items-center justify-center transition cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Morph to next catalog product"
              className="w-9 h-9 rounded-full bg-white border border-zinc-300 text-[#0A0A0B] hover:border-[#0A0A0B] inline-flex items-center justify-center transition cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET (< 1024px): Compact 4-Tile Side-by-Side Dock + Fluid WAAPI Morph Card */}
      <div className="lg:hidden flex flex-col gap-3">
        <div className="grid grid-cols-4 gap-2" role="tablist" aria-label="Product catalog services">
          {PRODUCTS.map((product, index) => {
            const isSelected = product.id === activeProduct.id;
            return (
              <button
                key={product.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectPanel(product)}
                className={`relative overflow-hidden rounded-lg border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between p-2 h-20 ${
                  isSelected
                    ? 'bg-white border-[#0A0A0B] shadow-[0_10px_22px_-8px_rgba(10,10,11,0.22)] ring-1 ring-[#0A0A0B]'
                    : 'bg-[#0A0A0B] border-zinc-800 opacity-85'
                }`}
              >
                {!isSelected && (
                  <>
                    <SmartImage
                      src={product.image}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover opacity-35"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/30" />
                  </>
                )}
                <span
                  className={`relative z-10 font-mono text-[10px] tabular-nums ${
                    isSelected ? 'text-zinc-500' : 'text-zinc-300'
                  }`}
                >
                  0{index + 1}
                </span>
                <span
                  className={`relative z-10 font-headline text-sm leading-tight truncate w-full ${
                    isSelected ? 'text-[#0A0A0B] font-semibold' : 'text-white'
                  }`}
                >
                  {SHORT_MOBILE_LABELS[product.id] ?? product.eyebrow}
                </span>
              </button>
            );
          })}
        </div>

        <article
          ref={mobileCardRef}
          onPointerDown={(e) => {
            if ((e.target as HTMLElement).closest('button')) return;
            swipeStartRef.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={(e) => {
            if (!swipeStartRef.current) return;
            const dx = e.clientX - swipeStartRef.current.x;
            swipeStartRef.current = null;
            if (Math.abs(dx) > 40) {
              handleStep(dx < 0 ? 1 : -1);
            }
          }}
          className="rounded-xl bg-white border border-zinc-200 p-4 shadow-[0_18px_40px_-14px_rgba(10,10,11,0.12)] flex flex-col gap-4 touch-pan-y"
        >
          <div
            ref={mobileMediaRef}
            className="relative overflow-hidden rounded-lg border border-zinc-200 aspect-[16/10] bg-zinc-100"
          >
            <SmartImage
              src={activeProduct.image}
              alt={activeProduct.imageAlt}
              className="w-full h-full object-cover"
            />
            <span
              className={`absolute top-2.5 right-2.5 font-mono text-[11px] px-2.5 py-1 rounded-sm ${
                activeProduct.badgeTone === 'dark'
                  ? 'bg-[#0A0A0B] text-white'
                  : 'bg-white/95 text-[#0A0A0B] border border-zinc-200'
              }`}
            >
              {activeProduct.badge}
            </span>
          </div>

          {/* Clean Swatch Strip below image (no overlap on mobile photo) */}
          <div className="flex items-center justify-between gap-2 rounded-lg bg-zinc-50 border border-zinc-200 px-3 py-2">
            <div className="flex items-center gap-2">
              {activeProduct.swatches.map((sw) => (
                <button
                  key={sw.id}
                  type="button"
                  onClick={() =>
                    setHoveredSwatchByCard((prev) => ({ ...prev, [activeProduct.id]: sw.id }))
                  }
                  aria-label={`Select ${sw.name}`}
                  className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                    activeMobileSwatch?.id === sw.id
                      ? 'border-[#0A0A0B] scale-125'
                      : 'border-black/25'
                  }`}
                  style={{ backgroundColor: sw.hex }}
                />
              ))}
            </div>
            <span className="font-mono text-[11px] text-[#0A0A0B] truncate tabular-nums">
              {activeMobileSwatch?.name} · {activeMobileSwatch?.code}
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            <div>
              <span className="font-label text-[11px] uppercase text-zinc-500 block mb-0.5">
                0{activeIndex + 1} · {activeProduct.eyebrow}
              </span>
              <h3 className="font-headline text-2xl leading-tight text-[#0A0A0B]">
                {activeProduct.title}
              </h3>
            </div>

            <p className="font-body text-sm leading-relaxed text-zinc-600">
              {activeProduct.description}
            </p>

            <dl className="rounded-lg bg-zinc-50 border border-zinc-200 divide-y divide-zinc-200">
              {activeProduct.specs.slice(0, 3).map((spec) => (
                <div
                  key={spec.label}
                  className="px-3 py-2 flex items-center justify-between gap-3 text-xs"
                >
                  <dt className="font-body text-zinc-600">{spec.label}</dt>
                  <dd className="font-mono text-[11px] text-[#0A0A0B] font-medium text-right tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="pt-2 border-t border-zinc-200 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous service"
                className="w-9 h-9 rounded-full border border-zinc-300 text-[#0A0A0B] inline-flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next service"
                className="w-9 h-9 rounded-full border border-zinc-300 text-[#0A0A0B] inline-flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                onSelectProduct(activeProduct, mobileCardRef.current?.getBoundingClientRect())
              }
              className="h-10 px-4 rounded-full bg-[#0A0A0B] text-white font-label text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>Specs &amp; swatches</span>
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </article>
      </div>

      {/* DESKTOP / LAPTOP (>= 1024px): Side-by-Side Morphing Gallery Accordion */}
      <div
        id="product-grid"
        className="hidden lg:flex lg:flex-row gap-4 h-[500px] items-stretch"
      >
        {PRODUCTS.map((product, index) => {
          const isExpanded = product.id === focusedProductId;
          const activeCardSwatch = hoveredSwatchByCard[product.id];
          const previewSwatch =
            product.swatches.find((s) => s.id === activeCardSwatch) ?? product.swatches[0];

          return (
            <article
              key={product.id}
              id={product.id === 'custom-sofas' ? 'custom-sofas' : undefined}
              onMouseEnter={() => {
                if (activeFilter === 'all' && product.id !== focusedProductId) {
                  setFocusedProductId(product.id);
                }
              }}
              onClick={(e) => {
                if (!isExpanded) {
                  handleSelectPanel(product);
                } else {
                  onSelectProduct(product, e.currentTarget.getBoundingClientRect());
                }
              }}
              className={`product-card group relative overflow-hidden rounded-xl border transition-[flex-grow,background-color,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                isExpanded
                  ? 'flex-[3.8] bg-white border-zinc-200 shadow-[0_24px_54px_-14px_rgba(10,10,11,0.14)]'
                  : 'flex-[0.75] bg-[#0A0A0B] border-zinc-800 hover:border-zinc-500 shadow-[0_10px_28px_-10px_rgba(10,10,11,0.35)]'
              }`}
            >
              {/* Collapsed Side Strip Layer (Obsidian Contrast) */}
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isExpanded ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
                aria-hidden={isExpanded}
              >
                <SmartImage
                  src={product.image}
                  alt={product.imageAlt}
                  className="w-full h-full object-cover opacity-45 group-hover:opacity-65 group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/30" />

                <div className="flex relative z-10 h-full p-4 xl:p-5 flex-col justify-between items-start text-white">
                  <div className="flex items-center justify-between w-full">
                    <span className="font-mono text-xs text-zinc-300 tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white/15 border border-white/25 group-hover:bg-white group-hover:text-[#0A0A0B] flex items-center justify-center transition-colors duration-300">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        arrow_outward
                      </span>
                    </span>
                  </div>

                  <div className="w-full">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-300 block mb-1">
                      {product.badge}
                    </span>
                    <h3 className="font-headline text-xl xl:text-2xl leading-tight text-white">
                      {product.eyebrow}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Expanded Side-by-Side Showcase Layer */}
              <div
                className={`h-full w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isExpanded
                    ? 'opacity-100 delay-150 pointer-events-auto relative'
                    : 'opacity-0 pointer-events-none absolute inset-0'
                }`}
              >
                <div className="h-full grid grid-cols-12 items-stretch">
                  <div className="col-span-6 relative overflow-hidden h-full bg-zinc-100">
                    <SmartImage
                      src={product.image}
                      alt={product.imageAlt}
                      className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isExpanded ? 'scale-100' : 'scale-110'
                      }`}
                    />
                    <div
                      className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1.5 border border-zinc-200 shadow-xs"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center gap-1.5">
                        {product.swatches.map((sw) => (
                          <button
                            key={sw.id}
                            type="button"
                            onClick={() =>
                              setHoveredSwatchByCard((prev) => ({ ...prev, [product.id]: sw.id }))
                            }
                            aria-label={`Select ${sw.name}`}
                            className={`w-3.5 h-3.5 rounded-full border transition-transform duration-150 cursor-pointer ${
                              previewSwatch?.id === sw.id
                                ? 'border-[#0A0A0B] scale-125'
                                : 'border-black/25 hover:scale-110'
                            }`}
                            style={{ backgroundColor: sw.hex }}
                            title={`${sw.name} (${sw.code})`}
                          />
                        ))}
                      </div>
                      <span className="font-mono text-[11px] font-medium text-[#0A0A0B] tabular-nums">
                        {previewSwatch?.name}
                      </span>
                    </div>
                  </div>

                  <div className="col-span-6 p-6 xl:p-7 flex flex-col justify-between gap-4 min-w-[320px]">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-label text-label-sm uppercase text-zinc-500 block mb-1">
                            0{index + 1} · {product.eyebrow}
                          </span>
                          <h3 className="font-headline text-2xl xl:text-[28px] leading-tight text-[#0A0A0B]">
                            {product.title}
                          </h3>
                        </div>
                        <span
                          className={
                            product.badgeTone === 'dark'
                              ? 'font-mono text-mono-sm text-white bg-[#0A0A0B] px-2.5 py-1 rounded-sm shrink-0'
                              : 'font-mono text-mono-sm text-[#0A0A0B] bg-zinc-100 border border-zinc-200 px-2.5 py-1 rounded-sm shrink-0'
                          }
                        >
                          {product.badge}
                        </span>
                      </div>

                      <p className="font-body text-sm leading-relaxed text-zinc-600">
                        {product.description}
                      </p>

                      <dl className="rounded-lg bg-zinc-50 border border-zinc-200 divide-y divide-zinc-200">
                        {product.specs.slice(0, 3).map((spec) => (
                          <div
                            key={spec.label}
                            className="px-3.5 py-2 flex items-center justify-between gap-3 text-xs"
                          >
                            <dt className="font-body text-zinc-600">{spec.label}</dt>
                            <dd className="font-mono text-[11px] text-[#0A0A0B] font-medium text-right tabular-nums">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div className="pt-3 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-3">
                      <span className="font-body text-xs text-zinc-500">{product.leadTime}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          const card = e.currentTarget.closest('.product-card') as HTMLElement | null;
                          onSelectProduct(product, card?.getBoundingClientRect());
                        }}
                        className="h-10 px-5 rounded-full bg-[#0A0A0B] text-white hover:bg-zinc-800 font-label text-xs font-semibold inline-flex items-center gap-2 transition cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>Specs &amp; swatches</span>
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          arrow_forward
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
