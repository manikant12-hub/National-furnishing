import { FilterCategory, PRODUCTS, ProductItem } from '../data/catalog';
import { SmartImage } from './SmartImage';

interface CollectionsSectionProps {
  activeFilter: FilterCategory;
  onFilterChange: (category: FilterCategory) => void;
  onSelectProduct: (product: ProductItem) => void;
}

const FILTER_OPTIONS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fabrics', label: 'Fabrics' },
  { id: 'sofas', label: 'Custom Sofas' },
  { id: 'mattresses', label: 'Mattresses' },
  { id: 'flooring', label: 'Premium Vinyl Flooring' },
];

export function CollectionsSection({
  activeFilter,
  onFilterChange,
  onSelectProduct,
}: CollectionsSectionProps) {
  const visibleProducts =
    activeFilter === 'all' ? PRODUCTS : PRODUCTS.filter((item) => item.category === activeFilter);

  return (
    <section id="collections" className="flex flex-col gap-gutter-lg">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
        <div className="max-w-2xl flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-zinc-500">
            Products &amp; Services
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-[#0A0A0B] text-balance">
            Curated materials &amp; made-to-order solutions
          </h2>
        </div>

        {/* Interactive Filter Chips */}
        <div role="group" aria-label="Filter product categories" className="flex flex-wrap items-center gap-gutter-sm">
          {FILTER_OPTIONS.map((option) => {
            const active = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => onFilterChange(option.id)}
                className={
                  active
                    ? 'inline-flex items-center gap-gutter-xs rounded-full bg-[#0A0A0B] text-white border border-[#0A0A0B] px-gutter-md py-gutter-xs shadow-[0_6px_14px_-4px_rgba(10,10,11,0.35)] transition duration-150 cursor-pointer whitespace-nowrap shrink-0'
                    : 'inline-flex items-center rounded-full bg-white border border-zinc-300 text-[#0A0A0B] px-gutter-md py-gutter-xs hover:border-[#0A0A0B] transition duration-150 cursor-pointer whitespace-nowrap shrink-0'
                }
              >
                {active && (
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    check
                  </span>
                )}
                <span className="font-label text-label-md">{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2x2 Balanced Product Grid */}
      <div id="product-grid" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {visibleProducts.map((product) => {
          const badgeClasses =
            product.badgeTone === 'dark'
              ? 'font-mono text-mono-sm text-white bg-[#0A0A0B] px-gutter-sm py-gutter-xs rounded-sm shrink-0'
              : 'font-mono text-mono-sm text-[#0A0A0B] bg-zinc-100 border border-zinc-200 px-gutter-sm py-gutter-xs rounded-sm shrink-0';

          return (
            <article
              key={product.id}
              id={product.id === 'custom-sofas' ? 'custom-sofas' : undefined}
              onClick={() => onSelectProduct(product)}
              className="product-card group h-full rounded-lg bg-white border border-zinc-200/90 p-gutter-lg shadow-[0_12px_32px_-8px_rgba(10,10,11,0.06)] hover:shadow-[0_18px_38px_-10px_rgba(10,10,11,0.14)] hover:border-zinc-300 hover:-translate-y-0.5 transition duration-200 flex flex-col gap-gutter-md cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-md border border-zinc-200">
                <SmartImage
                  src={product.image}
                  alt={product.imageAlt}
                  className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md px-2.5 py-1 border border-zinc-200 opacity-95 group-hover:opacity-100 transition-opacity">
                  {product.swatches.slice(0, 3).map((sw) => (
                    <span
                      key={sw.id}
                      className="w-2.5 h-2.5 rounded-full border border-black/20"
                      style={{ backgroundColor: sw.hex }}
                      title={sw.name}
                    />
                  ))}
                  <span className="font-label text-[10px] font-semibold text-[#0A0A0B] ml-1">
                    {product.swatches.length} finishes
                  </span>
                </div>
              </div>

              <header className="flex items-start justify-between gap-gutter-sm">
                <div>
                  <span className="font-label text-label-sm uppercase text-zinc-500 block mb-gutter-xs">
                    {product.eyebrow}
                  </span>
                  <h3 className="font-headline text-headline-sm text-[#0A0A0B]">
                    {product.title}
                  </h3>
                </div>
                <span className={badgeClasses}>{product.badge}</span>
              </header>

              <p className="font-body text-body-md text-zinc-600 text-balance flex-1">
                {product.description}
              </p>

              <div className="pt-gutter-sm border-t border-zinc-200 flex items-center justify-between text-xs">
                <span className="font-body text-zinc-500">{product.leadTime}</span>
                <span className="font-label font-semibold text-[#0A0A0B] inline-flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                  Specs &amp; swatches
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
