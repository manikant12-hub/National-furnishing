import { useState } from 'react';
import { IMAGES, PRODUCTS, SwatchOption } from '../data/catalog';
import { SmartImage } from './SmartImage';

interface LookbookSpace {
  id: string;
  label: string;
  styleTag: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  dimensionsNote: string;
  palette: {
    role: 'Fabrics' | 'Custom Sofas' | 'Mattresses' | 'Premium Vinyl Flooring';
    productId: string;
    swatch: SwatchOption;
  }[];
}

const LOOKBOOK_SPACES: LookbookSpace[] = [
  {
    id: 'living',
    label: 'Living Room',
    styleTag: 'Warm Minimalist · Architectural Curve',
    title: 'Sculpted lounge layered in bouclé & honey oak',
    summary:
      'A serene residential living room anchored by a made-to-order curved modular sofa, stain-shielded upholstery weaves, and waterproof herringbone vinyl planks.',
    image: IMAGES.customSofas,
    imageAlt: 'Curved modular sofa in cream bouclé, terracotta weave, and saddle leather',
    dimensionsNote: '340 cm × 185 cm L-Profile · Acoustic 5.0 mm LVP Floor',
    palette: [
      { role: 'Custom Sofas', productId: 'custom-sofas', swatch: PRODUCTS[1].swatches[0] },
      { role: 'Fabrics', productId: 'upholstery-fabrics', swatch: PRODUCTS[0].swatches[0] },
      { role: 'Premium Vinyl Flooring', productId: 'vinyl-flooring', swatch: PRODUCTS[3].swatches[0] },
    ],
  },
  {
    id: 'bedroom',
    label: 'Master Suite',
    styleTag: 'Restorative Luxury · Dual-Zone Comfort',
    title: 'Tailored sleep sanctuary with natural textiles',
    summary:
      'Custom-dimensioned dual-zone mattress upholstered in breathable bamboo knit, paired with warm acoustic ash vinyl flooring and tactile woven headboard fabrics.',
    image: IMAGES.customMattress,
    imageAlt: 'Custom bespoke dual-zone quilted mattress on a timber platform',
    dimensionsNote: '200 cm × 210 cm Custom King · 10 in Euro-Top Profile',
    palette: [
      { role: 'Mattresses', productId: 'custom-mattresses', swatch: PRODUCTS[2].swatches[0] },
      { role: 'Fabrics', productId: 'upholstery-fabrics', swatch: PRODUCTS[0].swatches[2] },
      { role: 'Premium Vinyl Flooring', productId: 'vinyl-flooring', swatch: PRODUCTS[3].swatches[1] },
    ],
  },
  {
    id: 'atelier',
    label: 'Studio & Material Board',
    styleTag: 'Tactile Contrast · Trade Specification',
    title: 'Curated upholstery weaves & architectural surfaces',
    summary:
      'Coordinated material boards pairing 100k+ Martindale upholstery fabrics with commercial-grade 0.55 mm wear-layer vinyl planks for studios and residences.',
    image: IMAGES.upholsteryFabrics,
    imageAlt: 'Curated upholstery fabrics in cream bouclé, terracotta weave, herringbone, and cognac',
    dimensionsNote: '140 cm Fabric Roll Width · Commercial IIC 68 dB Flooring',
    palette: [
      { role: 'Fabrics', productId: 'upholstery-fabrics', swatch: PRODUCTS[0].swatches[1] },
      { role: 'Custom Sofas', productId: 'custom-sofas', swatch: PRODUCTS[1].swatches[1] },
      { role: 'Premium Vinyl Flooring', productId: 'vinyl-flooring', swatch: PRODUCTS[3].swatches[2] },
    ],
  },
  {
    id: 'flooring-suite',
    label: 'Architectural Floors',
    styleTag: 'Waterproof SPC · Acoustic Dampening',
    title: 'Timber-grain & stone vinyl planks for high-traffic interiors',
    summary:
      'Engineered 5.0 mm luxury vinyl planks with integrated IXPE acoustic backing, bringing natural oak and travertine elegance to homes and commercial spaces.',
    image: IMAGES.vinylFlooring,
    imageAlt: 'Luxury vinyl flooring planks in herringbone oak, smoked walnut, and travertine tile',
    dimensionsNote: '5.0 mm Total Gauge · 0.55 mm Commercial Wear Layer',
    palette: [
      { role: 'Premium Vinyl Flooring', productId: 'vinyl-flooring', swatch: PRODUCTS[3].swatches[3] },
      { role: 'Custom Sofas', productId: 'custom-sofas', swatch: PRODUCTS[1].swatches[2] },
      { role: 'Mattresses', productId: 'custom-mattresses', swatch: PRODUCTS[2].swatches[1] },
    ],
  },
];

interface LookbookSectionProps {
  selectedSwatches: SwatchOption[];
  onToggleSwatch: (swatch: SwatchOption) => void;
  onAddPaletteToBox: (swatches: SwatchOption[]) => void;
  onOpenProductById: (productId: string) => void;
}

export function LookbookSection({
  selectedSwatches,
  onToggleSwatch,
  onAddPaletteToBox,
  onOpenProductById,
}: LookbookSectionProps) {
  const [activeSpaceId, setActiveSpaceId] = useState<string>(LOOKBOOK_SPACES[0].id);
  const activeSpace =
    LOOKBOOK_SPACES.find((s) => s.id === activeSpaceId) ?? LOOKBOOK_SPACES[0];

  const allInBox = activeSpace.palette.every((p) =>
    selectedSwatches.some((s) => s.id === p.swatch.id)
  );

  return (
    <section id="lookbook" className="flex flex-col gap-gutter-lg">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
        <div className="max-w-2xl flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-zinc-500">
            Room Lookbook &amp; Pairings
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-[#0A0A0B] text-balance">
            Visualize materials across curated spaces
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Lookbook room spaces"
          className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1 max-w-full lg:flex-wrap lg:overflow-visible lg:pb-0"
        >
          {LOOKBOOK_SPACES.map((space) => {
            const active = space.id === activeSpace.id;
            return (
              <button
                key={space.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSpaceId(space.id)}
                className={
                  active
                    ? 'inline-flex items-center rounded-full bg-[#0A0A0B] text-white border border-[#0A0A0B] px-gutter-md py-gutter-xs shadow-[0_6px_14px_-4px_rgba(10,10,11,0.35)] transition duration-150 cursor-pointer whitespace-nowrap shrink-0 font-label text-label-md'
                    : 'inline-flex items-center rounded-full bg-white border border-zinc-300 text-[#0A0A0B] px-gutter-md py-gutter-xs hover:border-[#0A0A0B] transition duration-150 cursor-pointer whitespace-nowrap shrink-0 font-label text-label-md'
                }
              >
                {space.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Main Editorial Room Frame */}
        <div className="lg:col-span-7 rounded-xl overflow-hidden bg-white border border-zinc-200 shadow-[0_18px_40px_-14px_rgba(10,10,11,0.1)] flex flex-col">
          <div className="relative flex-1 min-h-[280px] sm:min-h-[380px] overflow-hidden">
            <SmartImage
              src={activeSpace.image}
              alt={activeSpace.imageAlt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6 text-white">
              <p className="font-label text-label-sm uppercase text-zinc-300 mb-1">
                {activeSpace.styleTag}
              </p>
              <h3 className="font-headline text-headline-md text-white text-balance">
                {activeSpace.title}
              </h3>
            </div>
          </div>
          <div className="px-6 py-4 bg-zinc-50 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-mono-sm text-zinc-600 tabular-nums">
              {activeSpace.dimensionsNote}
            </span>
            <button
              type="button"
              onClick={() => onOpenProductById(activeSpace.palette[0].productId)}
              className="font-label text-label-md text-[#0A0A0B] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Inspect featured specification</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_outward
              </span>
            </button>
          </div>
        </div>

        {/* Coordinated Material Palette Sidebar */}
        <div className="lg:col-span-5 rounded-xl bg-white border border-zinc-200 p-5 sm:p-gutter-xl shadow-[0_18px_40px_-14px_rgba(10,10,11,0.08)] flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <div>
              <span className="font-label text-label-sm uppercase text-zinc-500 block mb-1">
                Coordinated Material Palette
              </span>
              <p className="font-body text-body-md text-zinc-600">{activeSpace.summary}</p>
            </div>

            <div className="flex flex-col gap-2.5">
              {activeSpace.palette.map(({ role, productId, swatch }) => {
                const inBox = selectedSwatches.some((s) => s.id === swatch.id);
                return (
                  <div
                    key={swatch.id}
                    className="rounded-lg bg-zinc-50 border border-zinc-200 p-3 flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenProductById(productId)}
                      className="flex items-center gap-3 min-w-0 text-left cursor-pointer group flex-1"
                    >
                      <span
                        className="w-10 h-10 rounded-md border border-black/15 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div className="min-w-0">
                        <span className="font-label text-[10px] uppercase tracking-wider text-zinc-500 block">
                          {role} · {swatch.code}
                        </span>
                        <span className="font-title text-sm font-semibold text-[#0A0A0B] group-hover:underline block truncate">
                          {swatch.name}
                        </span>
                        <span className="font-body text-xs text-zinc-500 block truncate">
                          {swatch.texture}
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleSwatch(swatch)}
                      aria-label={inBox ? `Remove ${swatch.name} from swatch box` : `Add ${swatch.name} to swatch box`}
                      className={`h-9 px-3 rounded-full border text-xs font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                        inBox
                          ? 'bg-[#0A0A0B] text-white border-[#0A0A0B]'
                          : 'bg-white text-[#0A0A0B] border-zinc-300 hover:border-[#0A0A0B]'
                      }`}
                    >
                      {inBox ? 'Added' : '+ Swatch'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onAddPaletteToBox(activeSpace.palette.map((p) => p.swatch))}
            className={`w-full h-11 px-5 rounded-full font-label text-label-md inline-flex items-center justify-center gap-2 transition duration-150 cursor-pointer ${
              allInBox
                ? 'bg-zinc-100 text-[#0A0A0B] border border-[#0A0A0B]'
                : 'bg-[#0A0A0B] text-white hover:bg-zinc-800'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {allInBox ? 'check_circle' : 'palette'}
            </span>
            <span>
              {allInBox ? 'Room Palette Added to Swatch Box' : 'Order Complete Room Swatch Set'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
