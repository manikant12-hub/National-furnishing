import { useState } from 'react';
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

  const services = ['All', 'Fabrics', 'Custom Sofas', 'Mattresses', 'Premium Vinyl Flooring'];
  const filtered =
    selectedService === 'All'
      ? ALL_FINISHES
      : ALL_FINISHES.filter((item) => item.serviceName === selectedService);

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

        <div role="group" aria-label="Filter textures by service" className="flex flex-wrap items-center gap-gutter-sm">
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
                    ? 'inline-flex items-center rounded-full bg-[#0A0A0B] text-white border border-[#0A0A0B] px-gutter-md py-gutter-xs transition duration-150 cursor-pointer whitespace-nowrap shrink-0 font-label text-label-md'
                    : 'inline-flex items-center rounded-full bg-white border border-zinc-300 text-[#0A0A0B] px-gutter-md py-gutter-xs hover:border-[#0A0A0B] transition duration-150 cursor-pointer whitespace-nowrap shrink-0 font-label text-label-md'
                }
              >
                {srv}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        {filtered.map(({ productId, serviceName, swatch }) => {
          const inBox = selectedSwatches.some((s) => s.id === swatch.id);
          return (
            <div
              key={swatch.id}
              className="rounded-lg bg-white border border-zinc-200 p-4 shadow-[0_8px_24px_-10px_rgba(10,10,11,0.06)] hover:border-zinc-400 transition duration-150 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onOpenProductById(productId)}
                  className="flex items-center gap-3 min-w-0 text-left cursor-pointer group"
                >
                  <span
                    className="w-12 h-12 rounded-md border border-black/15 shrink-0 shadow-xs"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="min-w-0">
                    <span className="font-label text-[10px] uppercase tracking-wider text-zinc-500 block">
                      {serviceName}
                    </span>
                    <h3 className="font-title text-sm font-semibold text-[#0A0A0B] group-hover:underline truncate">
                      {swatch.name}
                    </h3>
                    <p className="font-body text-xs text-zinc-500 truncate">{swatch.texture}</p>
                  </div>
                </button>
              </div>

              <div className="pt-2.5 border-t border-zinc-100 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                  {swatch.code}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleSwatch(swatch)}
                  className={`h-8 px-3 rounded-full border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    inBox
                      ? 'bg-[#0A0A0B] text-white border-[#0A0A0B]'
                      : 'bg-zinc-50 text-[#0A0A0B] border-zinc-200 hover:border-[#0A0A0B]'
                  }`}
                >
                  {inBox ? 'In Swatch Box' : '+ Sample'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
