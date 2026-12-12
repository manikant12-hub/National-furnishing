import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS, ProductItem, SwatchOption } from '../data/catalog';
import { SmartImage } from './SmartImage';

interface ProductDetailDrawerProps {
  product: ProductItem | null;
  originRect?: DOMRect | null;
  selectedSwatches: SwatchOption[];
  onClose: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onToggleSwatch: (swatch: SwatchOption) => void;
  onRequestQuoteForProduct: (product: ProductItem, chosenSwatch: SwatchOption) => void;
}

export function ProductDetailDrawer({
  product,
  originRect,
  selectedSwatches,
  onClose,
  onSelectProduct,
  onToggleSwatch,
  onRequestQuoteForProduct,
}: ProductDetailDrawerProps) {
  const [activeSwatchId, setActiveSwatchId] = useState<string>('');
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const navDirectionRef = useRef<1 | -1>(1);
  const lastProductIdRef = useRef<string | null>(null);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  }, []);

  useEffect(() => {
    if (product && product.swatches.length > 0) {
      setActiveSwatchId(product.swatches[0].id);
    }
  }, [product]);

  // FLIP geometry morph from the clicked catalog card into the drawer panel
  useLayoutEffect(() => {
    if (!product || prefersReducedMotion || !panelRef.current) {
      if (!product) lastProductIdRef.current = null;
      return;
    }

    const panel = panelRef.current;
    const isInitialOpen = lastProductIdRef.current === null;
    if (!isInitialOpen) return;

    panel.getAnimations().forEach((a) => a.cancel());

    if (originRect && originRect.width > 0 && originRect.height > 0) {
      const targetRect = panel.getBoundingClientRect();
      const dx = originRect.left - targetRect.left;
      const dy = originRect.top - targetRect.top;
      const sx = originRect.width / targetRect.width;
      const sy = originRect.height / targetRect.height;

      panel.animate(
        [
          {
            transformOrigin: 'top left',
            transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`,
            borderRadius: '18px',
            opacity: 0.72,
          },
          {
            transformOrigin: 'top left',
            transform: 'translate3d(0, 0, 0) scale(1, 1)',
            borderRadius: '0px',
            opacity: 1,
          },
        ],
        { duration: 440, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
      );
    } else {
      panel.animate(
        [
          { opacity: 0, transform: 'translateX(44px) scale(0.98)' },
          { opacity: 1, transform: 'translateX(0) scale(1)' },
        ],
        { duration: 340, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
      );
    }
  }, [product, originRect, prefersReducedMotion]);

  // Organic liquid morph transition when switching between catalog products inside the drawer
  useLayoutEffect(() => {
    if (!product) {
      lastProductIdRef.current = null;
      return;
    }
    const prevId = lastProductIdRef.current;
    lastProductIdRef.current = product.id;

    if (!prevId || prevId === product.id || prefersReducedMotion) return;

    const dir = navDirectionRef.current;
    if (contentRef.current) {
      contentRef.current.getAnimations().forEach((a) => a.cancel());
      contentRef.current.animate(
        [
          { opacity: 0.35, transform: `translate3d(${dir * 26}px, 8px, 0) scale(0.98)` },
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
        ],
        { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
      );
    }

    if (mediaRef.current) {
      mediaRef.current.getAnimations().forEach((a) => a.cancel());
      mediaRef.current.animate(
        [
          {
            clipPath: 'circle(22% at 50% 50%)',
            transform: `scale(1.14) rotate(${dir * 2.5}deg)`,
          },
          {
            clipPath: 'circle(90% at 50% 50%)',
            transform: 'scale(1) rotate(0deg)',
          },
        ],
        { duration: 540, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
      );
    }
  }, [product, prefersReducedMotion]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const currentIndex = PRODUCTS.findIndex((p) => p.id === product.id);
  const stepProduct = (dir: 1 | -1) => {
    navDirectionRef.current = dir;
    const nextIdx = (currentIndex + dir + PRODUCTS.length) % PRODUCTS.length;
    onSelectProduct(PRODUCTS[nextIdx]);
  };

  const activeSwatch =
    product.swatches.find((s) => s.id === activeSwatchId) ?? product.swatches[0];
  const isSavedInBox = activeSwatch
    ? selectedSwatches.some((s) => s.id === activeSwatch.id)
    : false;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141619]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-product-title"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="w-full max-w-lg h-full bg-[#F9FAFC] border-l border-[#B3B4BD] shadow-2xl overflow-y-auto flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div ref={contentRef} className="p-6 flex flex-col gap-6">
          <div className="flex items-start justify-between gap-3 border-b border-[#B3B4BD] pb-4">
            <div className="min-w-0">
              <span className="font-label text-label-sm uppercase text-[#0A21C0] block mb-1">
                {product.eyebrow} · 0{currentIndex + 1} / 0{PRODUCTS.length}
              </span>
              <h3
                id="drawer-product-title"
                className="font-headline text-headline-md text-[#141619]"
              >
                {product.title}
              </h3>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => stepProduct(-1)}
                aria-label="Previous catalog product"
                className="w-11 h-11 rounded-full bg-[#EFF1F6] hover:bg-[#DFE3EC] active:scale-95 flex items-center justify-center text-[#141619] transition-all duration-300 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <button
                type="button"
                onClick={() => stepProduct(1)}
                aria-label="Next catalog product"
                className="w-11 h-11 rounded-full bg-[#EFF1F6] hover:bg-[#DFE3EC] active:scale-95 flex items-center justify-center text-[#141619] transition-all duration-300 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close specifications"
                className="w-11 h-11 rounded-full bg-[#141619] text-[#FFFFFF] hover:bg-[#0A21C0] active:scale-95 flex items-center justify-center transition-all duration-300 cursor-pointer ml-1"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
          </div>

          {product.image && (
            <div ref={mediaRef} className="rounded-[10px] overflow-hidden border border-[#B3B4BD]">
              <SmartImage
                src={product.image}
                alt={product.imageAlt ?? product.title}
                className="w-full h-52 object-cover"
              />
            </div>
          )}

          <p className="font-body text-body-md text-[#4C4F5E]">
            {product.description}
          </p>

          {/* Interactive Finish / Material Swatch Selector */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm uppercase text-[#0A21C0]">
                Available Finishes &amp; Grades
              </span>
              <span className="font-mono text-mono-sm text-[#141619] tabular-nums">
                {activeSwatch.code}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {product.swatches.map((sw) => {
                const isActive = sw.id === activeSwatch.id;
                const inBox = selectedSwatches.some((s) => s.id === sw.id);
                return (
                  <button
                    key={sw.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveSwatchId(sw.id)}
                    className={`min-h-[56px] rounded-[10px] p-3 border text-left transition-all duration-300 flex items-center gap-3 cursor-pointer active:scale-[0.98] ${
                      isActive
                        ? 'bg-[#EFF1F6] border-[#0A21C0] shadow-sm'
                        : 'bg-[#F9FAFC] border-[#B3B4BD] hover:border-[#0A21C0]'
                    }`}
                  >
                    <span
                      className="w-8 h-8 rounded-md border border-[#141619]/20 shrink-0"
                      style={{ backgroundColor: sw.hex }}
                    />
                    <div className="min-w-0 flex-1">
                      <span className="font-title text-sm font-semibold text-[#141619] block truncate">
                        {sw.name}
                      </span>
                      <span
                        className={`font-body text-xs block truncate ${
                          inBox ? 'text-[#127749] font-semibold' : 'text-[#4C4F5E]'
                        }`}
                      >
                        {inBox ? '✓ In Swatch Box' : sw.texture}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Technical Specifications */}
          <div className="flex flex-col gap-2.5">
            <span className="font-label text-label-sm uppercase text-[#0A21C0]">
              Material Specifications
            </span>
            <dl className="rounded-[10px] bg-[#EFF1F6] border border-[#B3B4BD] divide-y divide-[#B3B4BD]">
              {product.specs.map((spec) => (
                <div key={spec.label} className="px-4 py-2.5 flex items-center justify-between gap-4 text-sm">
                  <dt className="font-body text-[#4C4F5E]">{spec.label}</dt>
                  <dd className="font-mono text-mono-sm text-[#141619] font-medium text-right tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="sticky bottom-0 p-6 bg-[#F9FAFC]/95 backdrop-blur-md border-t border-[#B3B4BD] flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => activeSwatch && onToggleSwatch(activeSwatch)}
            className={`flex-1 min-h-[44px] px-4 rounded-full border font-label text-label-md inline-flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98] cursor-pointer whitespace-nowrap ${
              isSavedInBox
                ? 'bg-[#127749] border-[#127749] text-white'
                : 'bg-[#F9FAFC] border-[#B3B4BD] text-[#141619] hover:border-[#0A21C0]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {isSavedInBox ? 'check_circle' : 'add_circle_outline'}
            </span>
            <span>{isSavedInBox ? 'Swatch Added' : 'Add to Swatch Box'}</span>
          </button>

          <button
            type="button"
            onClick={() => activeSwatch && onRequestQuoteForProduct(product, activeSwatch)}
            className="flex-1 min-h-[44px] px-5 rounded-full bg-[#141619] text-[#FFFFFF] hover:bg-[#0A21C0] active:scale-[0.98] font-label text-label-md inline-flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer whitespace-nowrap"
          >
            <span>Request Quote</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

