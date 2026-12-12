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
      className="fixed inset-0 z-50 flex justify-end bg-[#141619]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="swatch-box-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#F9FAFC] border-l border-[#B3B4BD] shadow-2xl flex flex-col justify-between overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 flex flex-col gap-6">
          <div className="flex items-start justify-between gap-4 border-b border-[#B3B4BD] pb-4">
            <div>
              <span className="font-label text-label-sm uppercase text-[#0A21C0] block mb-1">
                Physical Sample Dispatch
              </span>
              <h3
                id="swatch-box-title"
                className="font-headline text-headline-md text-[#141619]"
              >
                Your Swatch Box ({selectedSwatches.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close swatch box"
              className="w-11 h-11 rounded-full bg-[#EFF1F6] hover:bg-[#DFE3EC] active:scale-95 flex items-center justify-center text-[#141619] transition-all duration-300 cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {selectedSwatches.length === 0 ? (
            <div className="rounded-[10px] bg-[#EFF1F6] border border-[#B3B4BD] p-5 flex flex-col gap-2">
              <p className="font-title text-title-md text-[#141619]">
                No swatches selected yet
              </p>
              <p className="font-body text-body-md text-[#4C4F5E]">
                Pick finishes from any collection card below, or add from our most-requested showroom samples to bundle into your quote request.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase text-[#0A21C0]">
                  Selected Samples
                </span>
                <button
                  type="button"
                  onClick={onClearSwatches}
                  className="font-label text-xs font-semibold text-[#4C4F5E] hover:text-[#141619] cursor-pointer px-2 py-1"
                >
                  Clear all
                </button>
              </div>
              <ul className="flex flex-col gap-2">
                {selectedSwatches.map((sw) => (
                  <li
                    key={sw.id}
                    className="rounded-[10px] bg-[#EFF1F6]/75 border border-[#B3B4BD] p-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-9 h-9 rounded-md border border-[#141619]/20 shrink-0"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <div className="min-w-0">
                        <p className="font-title text-sm font-semibold text-[#141619] truncate">
                          {sw.name}
                        </p>
                        <p className="font-mono text-[11px] text-[#4C4F5E]">
                          {sw.code} · {sw.texture}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSwatch(sw)}
                      aria-label={`Remove ${sw.name}`}
                      className="w-11 h-11 rounded-full hover:bg-[#DFE3EC] active:scale-95 flex items-center justify-center text-[#4C4F5E] hover:text-[#141619] transition-all duration-300 cursor-pointer shrink-0"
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
          <div className="flex flex-col gap-2.5 pt-2 border-t border-[#B3B4BD]">
            <span className="font-label text-label-sm uppercase text-[#0A21C0]">
              Quick-Add Popular Showroom Swatches
            </span>
            <div className="grid grid-cols-1 gap-2">
              {POPULAR_SWATCHES.map(({ category, swatch }) => {
                const added = selectedSwatches.some((s) => s.id === swatch.id);
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    aria-pressed={added}
                    onClick={() => onToggleSwatch(swatch)}
                    className={`min-h-[54px] rounded-[10px] border p-2.5 flex items-center justify-between gap-3 text-left transition-all duration-300 cursor-pointer active:scale-[0.99] ${
                      added
                        ? 'bg-[#EFF1F6] border-[#127749]'
                        : 'bg-[#F9FAFC] hover:bg-[#EFF1F6] border-[#B3B4BD] hover:border-[#0A21C0]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-7 h-7 rounded-sm border border-[#141619]/20 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div className="min-w-0">
                        <span className="font-title text-sm font-semibold text-[#141619] block truncate">
                          {swatch.name}
                        </span>
                        <span className="font-body text-xs text-[#4C4F5E] block truncate">
                          {category} · {swatch.texture}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`material-symbols-outlined text-[20px] shrink-0 ${
                        added ? 'text-[#127749]' : 'text-[#0A21C0]'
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

        <div className="sticky bottom-0 p-6 bg-[#F9FAFC]/95 backdrop-blur-md border-t border-[#B3B4BD]">
          <button
            type="button"
            onClick={onProceedToQuote}
            className="w-full min-h-[44px] px-5 rounded-full bg-[#141619] text-[#FFFFFF] hover:bg-[#0A21C0] active:scale-[0.98] font-label text-label-lg inline-flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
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
