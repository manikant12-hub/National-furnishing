import { useEffect, useState } from 'react';
import { CollectionsSection } from './components/CollectionsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { LookbookSection } from './components/LookbookSection';
import { OrbitHero } from './components/OrbitHero';
import { OverviewSection } from './components/OverviewSection';
import { ProductDetailDrawer } from './components/ProductDetailDrawer';
import { QuoteSection, SubmittedQuote } from './components/QuoteSection';
import { SplitShowcaseSlider } from './components/SplitShowcaseSlider';
import { SwatchBoxDrawer } from './components/SwatchBoxDrawer';
import { TextureExplorerSection } from './components/TextureExplorerSection';
import { VisionAndTradeSection } from './components/VisionAndTradeSection';
import { FilterCategory, IMAGES, PRODUCTS, ProductItem, SwatchOption } from './data/catalog';

const STORAGE_SWATCHES_KEY = 'nf_swatch_box_v1';
const STORAGE_QUOTES_KEY = 'nf_submitted_quotes_v1';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [productOriginRect, setProductOriginRect] = useState<DOMRect | null>(null);
  const [isSwatchDrawerOpen, setIsSwatchDrawerOpen] = useState(false);
  const [selectedClientRole, setSelectedClientRole] = useState<string>('Interior Designers');
  const [inquiryFocus, setInquiryFocus] = useState<string>('Custom Sofas');

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;

    const absImage = new URL(IMAGES.customSofas, window.location.origin).href;
    const ogImg = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    const twImg = document.querySelector<HTMLMetaElement>('meta[name="twitter:image"]');
    if (ogImg) ogImg.content = absImage;
    if (twImg) twImg.content = absImage;
  }, []);

  const [selectedSwatches, setSelectedSwatches] = useState<SwatchOption[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SWATCHES_KEY);
      return saved ? (JSON.parse(saved) as SwatchOption[]) : [];
    } catch {
      return [];
    }
  });

  const [submittedQuotes, setSubmittedQuotes] = useState<SubmittedQuote[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_QUOTES_KEY);
      return saved ? (JSON.parse(saved) as SubmittedQuote[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SWATCHES_KEY, JSON.stringify(selectedSwatches));
    } catch {
      // ignore storage errors
    }
  }, [selectedSwatches]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_QUOTES_KEY, JSON.stringify(submittedQuotes));
    } catch {
      // ignore storage errors
    }
  }, [submittedQuotes]);

  const handleToggleSwatch = (swatch: SwatchOption) => {
    setSelectedSwatches((prev) =>
      prev.some((s) => s.id === swatch.id)
        ? prev.filter((s) => s.id !== swatch.id)
        : [...prev, swatch]
    );
  };

  const handleAddPaletteToBox = (swatches: SwatchOption[]) => {
    setSelectedSwatches((prev) => {
      const existingIds = new Set(prev.map((s) => s.id));
      const additions = swatches.filter((s) => !existingIds.has(s.id));
      return additions.length > 0 ? [...prev, ...additions] : prev;
    });
    setIsSwatchDrawerOpen(true);
  };

  const handleSelectCategoryAndScroll = (category: FilterCategory) => {
    setActiveFilter(category);
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenProductById = (productId: string) => {
    const found = PRODUCTS.find((p) => p.id === productId);
    if (found) {
      setProductOriginRect(null);
      setActiveProduct(found);
    }
  };

  const handleRequestQuoteForProduct = (product: ProductItem, chosenSwatch: SwatchOption) => {
    setSelectedSwatches((prev) =>
      prev.some((s) => s.id === chosenSwatch.id) ? prev : [...prev, chosenSwatch]
    );

    if (product.id === 'vinyl-flooring') setInquiryFocus('Premium Vinyl Flooring');
    else if (product.id === 'custom-mattresses') setInquiryFocus('Mattresses');
    else if (product.id === 'upholstery-fabrics') setInquiryFocus('Fabrics');
    else setInquiryFocus('Custom Sofas');

    setActiveProduct(null);
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleProceedFromSwatchBox = () => {
    setInquiryFocus('Fabrics');
    setIsSwatchDrawerOpen(false);
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleQuoteSubmitted = (quote: SubmittedQuote) => {
    setSubmittedQuotes((prev) => [quote, ...prev].slice(0, 6));
    setSelectedSwatches([]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#top"
        className="sr-only focus:not-sr-only fixed top-3 left-3 z-[100] rounded-full bg-[#141619] text-[#FFFFFF] px-5 py-2.5 text-xs font-semibold shadow-lg"
      >
        Skip to main content
      </a>
      <OrbitHero
        swatchCount={selectedSwatches.length}
        onOpenSwatchBox={() => setIsSwatchDrawerOpen(true)}
        onSelectCategoryAndScroll={handleSelectCategoryAndScroll}
        onOpenProductById={handleOpenProductById}
      />

      <main
        id="top"
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-gutter-lg py-6 sm:py-gutter-xl flex flex-col gap-10 sm:gap-section-lg"
      >
        <OverviewSection
          onJumpToCollections={() => handleSelectCategoryAndScroll('all')}
        />

        <SplitShowcaseSlider
          selectedSwatches={selectedSwatches}
          onToggleSwatch={handleToggleSwatch}
          onOpenProductById={handleOpenProductById}
        />

        <CollectionsSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectProduct={(product, originRect) => {
            setProductOriginRect(originRect ?? null);
            setActiveProduct(product);
          }}
        />

        <LookbookSection
          selectedSwatches={selectedSwatches}
          onToggleSwatch={handleToggleSwatch}
          onAddPaletteToBox={handleAddPaletteToBox}
          onOpenProductById={handleOpenProductById}
        />

        <TextureExplorerSection
          selectedSwatches={selectedSwatches}
          onToggleSwatch={handleToggleSwatch}
          onOpenProductById={handleOpenProductById}
        />

        <VisionAndTradeSection
          selectedClientRole={selectedClientRole}
          onSelectClientRole={setSelectedClientRole}
        />

        <QuoteSection
          selectedClientRole={selectedClientRole}
          onClientRoleChange={setSelectedClientRole}
          inquiryFocus={inquiryFocus}
          onInquiryFocusChange={setInquiryFocus}
          selectedSwatches={selectedSwatches}
          onRemoveSwatch={(id) => setSelectedSwatches((prev) => prev.filter((s) => s.id !== id))}
          submittedQuotes={submittedQuotes}
          onQuoteSubmitted={handleQuoteSubmitted}
        />

        <FaqSection />
      </main>

      <Footer />

      <ProductDetailDrawer
        product={activeProduct}
        originRect={productOriginRect}
        selectedSwatches={selectedSwatches}
        onClose={() => {
          setActiveProduct(null);
          setProductOriginRect(null);
        }}
        onSelectProduct={(product) => setActiveProduct(product)}
        onToggleSwatch={handleToggleSwatch}
        onRequestQuoteForProduct={handleRequestQuoteForProduct}
      />

      <SwatchBoxDrawer
        isOpen={isSwatchDrawerOpen}
        selectedSwatches={selectedSwatches}
        onClose={() => setIsSwatchDrawerOpen(false)}
        onToggleSwatch={handleToggleSwatch}
        onClearSwatches={() => setSelectedSwatches([])}
        onProceedToQuote={handleProceedFromSwatchBox}
      />
    </div>
  );
}
