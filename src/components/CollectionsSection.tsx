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
          <span className="font-label text-label-sm uppercase text-[#0A21C0]">
            Products &amp; Services
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-[#141619] text-balance">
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
                      ? 'min-h-[44px] inline-flex items-center gap-1.5 rounded-full bg-[#141619] text-[#FFFFFF] border border-[#141619] px-4 py-2 shadow-[0_6px_14px_-4px_rgba(20,22,25,0.38)] transition-all duration-300 active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0'
                      : 'min-h-[44px] inline-flex items-center rounded-full bg-[#F9FAFC] border border-[#B3B4BD] text-[#141619] px-4 py-2 hover:border-[#0A21C0] transition-all duration-300 active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0'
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
              className="w-11 h-11 rounded-full bg-[#F9FAFC] border border-[#B3B4BD] text-[#141619] hover:border-[#0A21C0] inline-flex items-center justify-center transition duration-300 active:scale-[0.98] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Morph to next catalog product"
              className="w-11 h-11 rounded-full bg-[#F9FAFC] border border-[#B3B4BD] text-[#141619] hover:border-[#0A21C0] inline-flex items-center justify-center transition duration-300 active:scale-[0.98] cursor-pointer"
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
                className={`relative overflow-hidden rounded-[10px] border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between p-2 h-20 ${
                  isSelected
                    ? 'bg-[#F9FAFC] border-[#0A21C0] shadow-[0_10px_22px_-8px_rgba(10,33,192,0.22)] ring-1 ring-[#0A21C0]'
                    : 'bg-[#141619] border-[#B3B4BD]/35 opacity-95'
                }`}
              >
                {!isSelected && (
                  <>
                    <SmartImage
                      src={product.image}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover opacity-35"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141619]/95 via-[#141619]/60 to-[#050A44]/35" />
                  </>
                )}
                <span
                  className={`relative z-10 font-mono text-[10px] tabular-nums ${
                    isSelected ? 'text-[#0A21C0]' : 'text-[#B3B4BD]'
                  }`}
                >
                  0{index + 1}
                </span>
                <span
                  className={`relative z-10 font-headline text-sm leading-tight truncate w-full ${
                    isSelected ? 'text-[#141619] font-semibold' : 'text-[#FFFFFF]'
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
          className="rounded-[10px] bg-[#F9FAFC] border border-[#B3B4BD] p-4 shadow-[0_18px_40px_-14px_rgba(20,22,25,0.14)] flex flex-col gap-4 touch-pan-y"
        >
          <div
            ref={mobileMediaRef}
            className="relative overflow-hidden rounded-[10px] border border-[#B3B4BD] aspect-[16/10] bg-[#EFF1F6]"
          >
            <SmartImage
              src={activeProduct.image}
              alt={activeProduct.imageAlt}
              className="w-full h-full object-cover"
            />
            <span
              className={`absolute top-2.5 right-2.5 font-mono text-[11px] px-2.5 py-1 rounded-[6px] ${
                activeProduct.badgeTone === 'dark'
                  ? 'bg-[#141619] text-[#FFFFFF]'
                  : 'bg-[#F9FAFC]/95 text-[#141619] border border-[#B3B4BD]'
              }`}
            >
              {activeProduct.badge}
            </span>
          </div>

          {/* Clean Swatch Strip below image (no overlap on mobile photo) */}
          <div className="flex items-center justify-between gap-2 rounded-[10px] bg-[#EFF1F6] border border-[#B3B4BD] px-3 py-2">
            <div className="flex items-center gap-2">
              {activeProduct.swatches.map((sw) => (
                <button
                  key={sw.id}
                  type="button"
                  aria-pressed={activeMobileSwatch?.id === sw.id}
                  onClick={() =>
                    setHoveredSwatchByCard((prev) => ({ ...prev, [activeProduct.id]: sw.id }))
                  }
                  aria-label={`Select ${sw.name}`}
                  className={`w-5 h-5 rounded-full border transition-transform duration-300 cursor-pointer ${
                    activeMobileSwatch?.id === sw.id
                      ? 'border-[#127749] ring-2 ring-[#127749]/35 scale-115'
                      : 'border-[#141619]/30'
                  }`}
                  style={{ backgroundColor: sw.hex }}
                />
              ))}
            </div>
            <span className="font-mono text-[11px] text-[#141619] truncate tabular-nums">
              {activeMobileSwatch?.name} · {activeMobileSwatch?.code}
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            <div>
              <span className="font-label text-[11px] uppercase text-[#0A21C0] block mb-0.5">
                0{activeIndex + 1} · {activeProduct.eyebrow}
              </span>
              <h3 className="font-headline text-2xl leading-tight text-[#141619]">
                {activeProduct.title}
              </h3>
            </div>

            <p className="font-body text-sm leading-relaxed text-[#4C4F5E]">
              {activeProduct.description}
            </p>

            <dl className="rounded-[10px] bg-[#EFF1F6] border border-[#B3B4BD] divide-y divide-[#B3B4BD]">
              {activeProduct.specs.slice(0, 3).map((spec) => (
                <div
                  key={spec.label}
                  className="px-3 py-2 flex items-center justify-between gap-3 text-xs"
                >
                  <dt className="font-body text-[#4C4F5E]">{spec.label}</dt>
                  <dd className="font-mono text-[11px] text-[#141619] font-medium text-right tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="pt-2 border-t border-[#B3B4BD] flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous service"
                className="w-11 h-11 rounded-full bg-[#F9FAFC] border border-[#B3B4BD] text-[#141619] hover:border-[#0A21C0] inline-flex items-center justify-center transition duration-300 active:scale-[0.98] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next service"
                className="w-11 h-11 rounded-full bg-[#F9FAFC] border border-[#B3B4BD] text-[#141619] hover:border-[#0A21C0] inline-flex items-center justify-center transition duration-300 active:scale-[0.98] cursor-pointer"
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
              className="min-h-[44px] px-5 rounded-full bg-[#141619] hover:bg-[#0A21C0] text-[#FFFFFF] font-label text-xs font-semibold inline-flex items-center gap-1.5 transition duration-300 active:scale-[0.98] cursor-pointer whitespace-nowrap"
            >
              <span>Specs &amp; swatches</span>
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </article>
      </div>

      {/* DESKTOP / TABLET (>= 1024px): Side-by-Side Morphing Gallery Accordion */}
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
              tabIndex={0}
              aria-expanded={isExpanded}
              aria-label={`${product.eyebrow}: ${product.title}`}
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
              onKeyDown={(e) => {
                if (e.target !== e.currentTarget) return;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (!isExpanded) {
                    handleSelectPanel(product);
                  } else {
                    onSelectProduct(product, e.currentTarget.getBoundingClientRect());
                  }
                }
              }}
              className={`product-card group relative overflow-hidden rounded-[10px] border transition-[flex-grow,background-color,border-color,box-shadow] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                isExpanded
                  ? 'flex-[3.8] bg-[#F9FAFC] border-[#B3B4BD] shadow-[0_24px_54px_-14px_rgba(20,22,25,0.16)]'
                  : 'flex-[0.75] bg-[#141619] border-[#B3B4BD]/35 hover:border-[#0A21C0] shadow-[0_10px_28px_-10px_rgba(20,22,25,0.42)]'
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#141619]/95 via-[#050A44]/45 to-[#141619]/25" />

                <div className="flex relative z-10 h-full p-4 xl:p-5 flex-col justify-between items-start text-[#FFFFFF]">
                  <div className="flex items-center justify-between w-full">
                    <span className="font-mono text-xs text-[#B3B4BD] tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#FFFFFF]/12 border border-[#B3B4BD]/45 group-hover:bg-[#FFFFFF] group-hover:text-[#141619] flex items-center justify-center transition-colors duration-300">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        arrow_outward
                      </span>
                    </span>
                  </div>

                  <div className="w-full">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#93A4FF] block mb-1">
                      {product.badge}
                    </span>
                    <h3 className="font-headline text-xl xl:text-2xl leading-tight text-[#FFFFFF]">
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
                  <div className="col-span-6 relative overflow-hidden h-full bg-[#EFF1F6]">
                    <SmartImage
                      src={product.image}
                      alt={product.imageAlt}
                      className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isExpanded ? 'scale-100' : 'scale-110'
                      }`}
                    />
                    <div
                      className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-full bg-[#F9FAFC]/95 backdrop-blur-md px-3.5 py-1.5 border border-[#B3B4BD] shadow-xs"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center gap-1.5">
                        {product.swatches.map((sw) => (
                          <button
                            key={sw.id}
                            type="button"
                            aria-pressed={previewSwatch?.id === sw.id}
                            onClick={() =>
                              setHoveredSwatchByCard((prev) => ({ ...prev, [product.id]: sw.id }))
                            }
                            aria-label={`Select ${sw.name}`}
                            className={`w-4 h-4 rounded-full border transition-transform duration-300 cursor-pointer ${
                              previewSwatch?.id === sw.id
                                ? 'border-[#127749] ring-2 ring-[#127749]/35 scale-115'
                                : 'border-[#141619]/30 hover:scale-110'
                            }`}
                            style={{ backgroundColor: sw.hex }}
                            title={`${sw.name} (${sw.code})`}
                          />
                        ))}
                      </div>
                      <span className="font-mono text-[11px] font-medium text-[#141619] tabular-nums">
                        {previewSwatch?.name}
                      </span>
                    </div>
                  </div>

                  <div className="col-span-6 p-6 xl:p-7 flex flex-col justify-between gap-4 min-w-[320px]">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-label text-label-sm uppercase text-[#0A21C0] block mb-1">
                            0{index + 1} · {product.eyebrow}
                          </span>
                          <h3 className="font-headline text-2xl xl:text-[28px] leading-tight text-[#141619]">
                            {product.title}
                          </h3>
                        </div>
                        <span
                          className={
                            product.badgeTone === 'dark'
                              ? 'font-mono text-mono-sm text-[#FFFFFF] bg-[#141619] px-2.5 py-1 rounded-[6px] shrink-0'
                              : 'font-mono text-mono-sm text-[#141619] bg-[#EFF1F6] border border-[#B3B4BD] px-2.5 py-1 rounded-[6px] shrink-0'
                          }
                        >
                          {product.badge}
                        </span>
                      </div>

                      <p className="font-body text-sm leading-relaxed text-[#4C4F5E]">
                        {product.description}
                      </p>

                      <dl className="rounded-[10px] bg-[#EFF1F6] border border-[#B3B4BD] divide-y divide-[#B3B4BD]">
                        {product.specs.slice(0, 3).map((spec) => (
                          <div
                            key={spec.label}
                            className="px-3.5 py-2 flex items-center justify-between gap-3 text-xs"
                          >
                            <dt className="font-body text-[#4C4F5E]">{spec.label}</dt>
                            <dd className="font-mono text-[11px] text-[#141619] font-medium text-right tabular-nums">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div className="pt-3 border-t border-[#B3B4BD] flex flex-wrap items-center justify-between gap-3">
                      <span className="font-body text-xs text-[#4C4F5E]">{product.leadTime}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          const card = e.currentTarget.closest('.product-card') as HTMLElement | null;
                          onSelectProduct(product, card?.getBoundingClientRect());
                        }}
                        className="min-h-[44px] px-5 rounded-full bg-[#141619] text-[#FFFFFF] hover:bg-[#0A21C0] font-label text-xs font-semibold inline-flex items-center gap-2 transition duration-300 active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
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
