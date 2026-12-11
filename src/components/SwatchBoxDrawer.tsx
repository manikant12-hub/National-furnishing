import { useEffect } from 'react';
import { PRODUCTS, SwatchOption } from '../data/catalog';

interface SwatchBoxDrawerProps {
  isOpen: boolean;
  selectedSwatches: SwatchOption[];
  onClose: () => void;
  onToggleSwatch: (swatch: SwatchOption) => void;
  onClearSwatches: () => void;
  onProceedToQuote: () => void;
}

const POPULAR_SWATCHES: { category: string; swatch: SwatchOption }[] = [
  { category: 'Fabrics', swatch: PRODUCTS[0].swatches[0] },
  { category: 'Fabrics', swatch: PRODUCTS[0].swatches[1] },
  { category: 'Custom Sofas', swatch: PRODUCTS[1].swatches[0] },
  { category: 'Premium Vinyl Flooring', swatch: PRODUCTS[3].swatches[0] },
];

export function SwatchBoxDrawer({
  isOpen,
  selectedSwatches,
  onClose,
  onToggleSwatch,
  onClearSwatches,
  onProceedToQuote,
}: SwatchBoxDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-brand-ink/35 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="swatch-box-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-white border-l border-zinc-200 shadow-2xl flex flex-col justify-between overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 flex flex-col gap-6">
          <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-4">
            <div>
              <span className="font-label text-label-sm uppercase text-zinc-500 block mb-1">
                Physical Sample Dispatch
              </span>
              <h3
                id="swatch-box-title"
                className="font-headline text-headline-md text-[#0A0A0B]"
              >
                Your Swatch Box ({selectedSwatches.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close swatch box"
              className="w-10 h-10 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-[#0A0A0B] transition-colors cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {selectedSwatches.length === 0 ? (
            <div className="rounded-lg bg-zinc-50 border border-zinc-200 p-5 flex flex-col gap-2">
              <p className="font-title text-title-md text-[#0A0A0B]">
                No swatches selected yet
              </p>
              <p className="font-body text-body-md text-zinc-600">
                Pick finishes from any collection card below, or add from our most-requested showroom samples to bundle into your quote request.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase text-zinc-500">
                  Selected Samples
                </span>
                <button
                  type="button"
                  onClick={onClearSwatches}
                  className="font-label text-xs font-semibold text-zinc-500 hover:text-[#0A0A0B] cursor-pointer"
                >
                  Clear all
                </button>
              </div>
              <ul className="flex flex-col gap-2">
                {selectedSwatches.map((sw) => (
                  <li
                    key={sw.id}
                    className="rounded-lg bg-white border border-zinc-200 p-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-9 h-9 rounded-md border border-black/15 shrink-0"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <div className="min-w-0">
                        <p className="font-title text-sm font-semibold text-[#0A0A0B] truncate">
                          {sw.name}
                        </p>
                        <p className="font-mono text-[11px] text-zinc-500">
                          {sw.code} · {sw.texture}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSwatch(sw)}
                      aria-label={`Remove ${sw.name}`}
                      className="w-8 h-8 rounded-full hover:bg-zinc-100 flex items-center justify-center text-zinc-500 hover:text-[#0A0A0B] cursor-pointer shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        delete_outline
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Quick-Add Popular Samples */}
          <div className="flex flex-col gap-2.5 pt-2 border-t border-zinc-200">
            <span className="font-label text-label-sm uppercase text-zinc-500">
              Quick-Add Popular Showroom Swatches
            </span>
            <div className="grid grid-cols-1 gap-2">
              {POPULAR_SWATCHES.map(({ category, swatch }) => {
                const added = selectedSwatches.some((s) => s.id === swatch.id);
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => onToggleSwatch(swatch)}
                    className="rounded-lg bg-white hover:bg-zinc-50 border border-zinc-200 p-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-7 h-7 rounded-sm border border-black/15 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div className="min-w-0">
                        <span className="font-title text-sm font-semibold text-[#0A0A0B] block truncate">
                          {swatch.name}
                        </span>
                        <span className="font-body text-xs text-zinc-500 block truncate">
                          {category} · {swatch.texture}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`material-symbols-outlined text-[20px] shrink-0 ${
                        added ? 'text-[#0A0A0B]' : 'text-zinc-400'
                      }`}
                      aria-hidden="true"
                    >
                      {added ? 'check_circle' : 'add_circle_outline'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 p-6 bg-white/95 backdrop-blur-md border-t border-zinc-200">
          <button
            type="button"
            onClick={onProceedToQuote}
            className="w-full h-11 px-5 rounded-full bg-[#0A0A0B] text-white hover:bg-zinc-800 font-label text-label-lg inline-flex items-center justify-center gap-2 transition duration-150 cursor-pointer"
          >
            <span>Send Swatch Request to Desk</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
