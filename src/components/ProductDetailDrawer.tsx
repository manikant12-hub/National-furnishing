import { useEffect, useState } from 'react';
import { ProductItem, SwatchOption } from '../data/catalog';
import { SmartImage } from './SmartImage';

interface ProductDetailDrawerProps {
  product: ProductItem | null;
  selectedSwatches: SwatchOption[];
  onClose: () => void;
  onToggleSwatch: (swatch: SwatchOption) => void;
  onRequestQuoteForProduct: (product: ProductItem, chosenSwatch: SwatchOption) => void;
}

export function ProductDetailDrawer({
  product,
  selectedSwatches,
  onClose,
  onToggleSwatch,
  onRequestQuoteForProduct,
}: ProductDetailDrawerProps) {
  const [activeSwatchId, setActiveSwatchId] = useState<string>('');

  useEffect(() => {
    if (product && product.swatches.length > 0) {
      setActiveSwatchId(product.swatches[0].id);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeSwatch =
    product.swatches.find((s) => s.id === activeSwatchId) ?? product.swatches[0];
  const isSavedInBox = activeSwatch
    ? selectedSwatches.some((s) => s.id === activeSwatch.id)
    : false;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-brand-ink/35 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-product-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg h-full bg-white border-l border-zinc-200 shadow-2xl overflow-y-auto flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 flex flex-col gap-6">
          <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-4">
            <div>
              <span className="font-label text-label-sm uppercase text-zinc-500 block mb-1">
                {product.eyebrow}
              </span>
              <h3
                id="drawer-product-title"
                className="font-headline text-headline-md text-[#0A0A0B]"
              >
                {product.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close specifications"
              className="w-10 h-10 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-[#0A0A0B] transition-colors cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {product.image && (
            <div className="rounded-lg overflow-hidden border border-zinc-200">
              <SmartImage
                src={product.image}
                alt={product.imageAlt ?? product.title}
                className="w-full h-52 object-cover"
              />
            </div>
          )}

          <p className="font-body text-body-md text-zinc-600">
            {product.description}
          </p>

          {/* Interactive Finish / Material Swatch Selector */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm uppercase text-zinc-500">
                Available Finishes &amp; Grades
              </span>
              <span className="font-mono text-mono-sm text-zinc-500 tabular-nums">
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
                    onClick={() => setActiveSwatchId(sw.id)}
                    className={`rounded-lg p-3 border text-left transition duration-150 flex items-center gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-zinc-50 border-[#0A0A0B] shadow-sm'
                        : 'bg-white border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <span
                      className="w-8 h-8 rounded-md border border-black/15 shrink-0"
                      style={{ backgroundColor: sw.hex }}
                    />
                    <div className="min-w-0 flex-1">
                      <span className="font-title text-sm font-semibold text-[#0A0A0B] block truncate">
                        {sw.name}
                      </span>
                      <span className="font-body text-xs text-zinc-500 block truncate">
                        {inBox ? 'In Swatch Box' : sw.texture}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Technical Specifications */}
          <div className="flex flex-col gap-2.5">
            <span className="font-label text-label-sm uppercase text-zinc-500">
              Material Specifications
            </span>
            <dl className="rounded-lg bg-zinc-50 border border-zinc-200 divide-y divide-zinc-200">
              {product.specs.map((spec) => (
                <div key={spec.label} className="px-4 py-2.5 flex items-center justify-between gap-4 text-sm">
                  <dt className="font-body text-zinc-600">{spec.label}</dt>
                  <dd className="font-mono text-mono-sm text-[#0A0A0B] font-medium text-right tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="sticky bottom-0 p-6 bg-white/95 backdrop-blur-md border-t border-zinc-200 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => activeSwatch && onToggleSwatch(activeSwatch)}
            className={`flex-1 h-11 px-4 rounded-full border font-label text-label-md inline-flex items-center justify-center gap-2 transition duration-150 cursor-pointer whitespace-nowrap ${
              isSavedInBox
                ? 'bg-zinc-100 border-[#0A0A0B] text-[#0A0A0B]'
                : 'bg-white border-zinc-300 text-[#0A0A0B] hover:border-[#0A0A0B]'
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
            className="flex-1 h-11 px-5 rounded-full bg-[#0A0A0B] text-white hover:bg-zinc-800 font-label text-label-md inline-flex items-center justify-center gap-2 transition duration-150 cursor-pointer whitespace-nowrap"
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
