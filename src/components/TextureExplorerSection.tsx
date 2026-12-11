import { useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS, SwatchOption } from '../data/catalog';

interface TextureExplorerSectionProps {
  selectedSwatches: SwatchOption[];
  onToggleSwatch: (swatch: SwatchOption) => void;
  onOpenProductById: (productId: string) => void;
}

const ALL_FINISHES = PRODUCTS.flatMap((product) =>
  product.swatches.map((swatch) => ({
    productId: product.id,
    serviceName: product.eyebrow,
    badge: product.badge,
    swatch,
  }))
);

export function TextureExplorerSection({
  selectedSwatches,
  onToggleSwatch,
  onOpenProductById,
}: TextureExplorerSectionProps) {
  const [selectedService, setSelectedService] = useState<string>('All');
  const gridRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(false);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  }, []);

  const services = ['All', 'Fabrics', 'Custom Sofas', 'Mattresses', 'Premium Vinyl Flooring'];
  const filtered =
    selectedService === 'All'
      ? ALL_FINISHES
      : ALL_FINISHES.filter((item) => item.serviceName === selectedService);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    if (prefersReducedMotion || !gridRef.current) return;
    const cards = Array.from(gridRef.current.querySelectorAll<HTMLElement>('.texture-card'));
    cards.forEach((card, index) => {
      card.getAnimations().forEach((a) => a.cancel());
      card.animate(
        [
          { opacity: 0, transform: 'translate3d(0, 18px, 0) scale(0.98)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
        ],
        {
          duration: 380,
          delay: index * 32,
          easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
          fill: 'both',
        }
      );
    });
  }, [selectedService, prefersReducedMotion]);

  return (
    <section id="textures" className="flex flex-col gap-gutter-lg">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
        <div className="max-w-2xl flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-zinc-500">
            Explore by Texture &amp; Finish
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-[#0A0A0B] text-balance">
            Tactile weaves, sofa silhouettes &amp; plank grains
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter textures by service"
          className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1 max-w-full lg:flex-wrap lg:overflow-visible lg:pb-0"
        >
          {services.map((srv) => {
            const active = selectedService === srv;
            return (
              <button
                key={srv}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedService(srv)}
                className={
                  active
                    ? 'inline-flex items-center rounded-full bg-[#0A0A0B] text-white border border-[#0A0A0B] px-3.5 sm:px-gutter-md py-1.5 sm:py-gutter-xs transition duration-150 cursor-pointer whitespace-nowrap shrink-0 font-label text-xs sm:text-label-md'
                    : 'inline-flex items-center rounded-full bg-white border border-zinc-300 text-[#0A0A0B] px-3.5 sm:px-gutter-md py-1.5 sm:py-gutter-xs hover:border-[#0A0A0B] transition duration-150 cursor-pointer whitespace-nowrap shrink-0 font-label text-xs sm:text-label-md'
                }
              >
                {srv}
              </button>
            );
          })}
        </div>
      </div>

      <div ref={gridRef} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-gutter-md">
        {filtered.map(({ productId, serviceName, swatch }) => {
          const inBox = selectedSwatches.some((s) => s.id === swatch.id);
          return (
            <div
              key={swatch.id}
              className="texture-card rounded-lg bg-white border border-zinc-200 p-3 sm:p-4 shadow-[0_8px_24px_-10px_rgba(10,10,11,0.06)] hover:border-zinc-400 transition duration-150 flex flex-col justify-between gap-2.5 sm:gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenProductById(productId)}
                  className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 min-w-0 text-left cursor-pointer group w-full"
                >
                  <span
                    className="w-full h-14 sm:w-12 sm:h-12 rounded-md border border-black/15 shrink-0 shadow-xs"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="min-w-0">
                    <span className="font-label text-[10px] uppercase tracking-wider text-zinc-500 block truncate">
                      {serviceName}
                    </span>
                    <h3 className="font-title text-xs sm:text-sm font-semibold text-[#0A0A0B] group-hover:underline truncate">
                      {swatch.name}
                    </h3>
                    <p className="font-body text-[11px] sm:text-xs text-zinc-500 truncate">
                      {swatch.texture}
                    </p>
                  </div>
                </button>
              </div>

              <div className="pt-2 border-t border-zinc-100 flex items-center justify-between gap-1.5">
                <span className="font-mono text-[10px] sm:text-[11px] text-zinc-500 tabular-nums">
                  {swatch.code}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleSwatch(swatch)}
                  className={`h-7 sm:h-8 px-2.5 sm:px-3 rounded-full border text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    inBox
                      ? 'bg-[#0A0A0B] text-white border-[#0A0A0B]'
                      : 'bg-zinc-50 text-[#0A0A0B] border-zinc-200 hover:border-[#0A0A0B]'
                  }`}
                >
                  {inBox ? 'Added' : '+ Sample'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
