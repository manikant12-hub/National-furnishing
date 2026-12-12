import { IMAGES, OVERVIEW_PILLARS } from '../data/catalog';
import { SmartImage } from './SmartImage';

interface OverviewSectionProps {
  onJumpToCollections: () => void;
}

export function OverviewSection({ onJumpToCollections }: OverviewSectionProps) {
  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
    >
      <div className="lg:col-span-5 flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-[#0A21C0]">Overview</span>
          <h2
            id="overview-heading"
            className="font-headline text-display-md-mobile md:text-display-md text-[#141619] text-balance"
          >
            Everything your space needs,{' '}
            <span className="italic font-medium text-[#0A21C0]">tailored under one roof.</span>
          </h2>
        </div>

        <button
          type="button"
          onClick={onJumpToCollections}
          className="group relative rounded-[10px] overflow-hidden border border-[#B3B4BD] shadow-[0_20px_44px_-16px_rgba(20,22,25,0.18)] text-left cursor-pointer"
        >
          <SmartImage
            src={IMAGES.heroLivingRoom}
            alt="Custom upholstered living room showcase with subtle textures and vinyl flooring"
            className="w-full h-52 sm:h-64 object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-x-3 bottom-3 rounded-[8px] bg-[#F9FAFC]/94 backdrop-blur-md border border-[#B3B4BD] px-3 sm:px-gutter-md py-2 sm:py-gutter-sm flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-xs sm:text-label-md text-[#141619]">
              Fabrics · Custom Sofas · Mattresses · Premium Vinyl Flooring
            </span>
            <span
              className="material-symbols-outlined text-[18px] text-[#0A21C0] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              arrow_outward
            </span>
          </div>
        </button>
      </div>

      <div className="lg:col-span-7 rounded-[10px] bg-[#F9FAFC] border border-[#B3B4BD] p-5 sm:p-gutter-xl shadow-[0_18px_40px_-14px_rgba(20,22,25,0.1)] flex flex-col gap-gutter-md sm:gap-gutter-lg">
        <p className="font-headline text-headline-sm text-[#141619] leading-snug text-balance">
          National Furnishing is your one-stop destination for upholstery fabrics, custom sofas, mattresses, and premium vinyl flooring.
        </p>

        <p className="font-body text-body-lg text-[#4C4F5E]">
          We offer a wide variety of colours, patterns, textures and designs, along with customised furnishing solutions tailored to your style, comfort and space requirements.
        </p>

        <blockquote className="border-l-2 border-[#0A21C0] pl-gutter-md font-body text-body-md text-[#4C4F5E]">
          Our focus is on quality, variety, craftsmanship and customer satisfaction, helping transform spaces with comfort and elegance.
        </blockquote>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md pt-gutter-md border-t border-[#B3B4BD]">
          {OVERVIEW_PILLARS.map((pillar) => (
            <div key={pillar.label} className="flex items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-[18px] text-[#0A21C0]" aria-hidden="true">
                {pillar.icon}
              </span>
              <span className="font-label text-label-md text-[#141619]">{pillar.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
