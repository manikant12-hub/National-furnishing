import { useState } from 'react';

interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'Showroom',
    question: 'Where is the National Furnishing showroom located?',
    answer:
      'Our physical showroom is located at Anchatgeri Oni, Near Moorusavir Math Rd, Hubli (Hubballi), Karnataka, India. Visitors can inspect upholstery fabric books, custom sofa profiles, mattress cores, and vinyl flooring boards in person.',
  },
  {
    category: 'Collections',
    question: 'What furnishing categories does National Furnishing specialize in?',
    answer:
      'National Furnishing focuses exclusively on four bespoke product lines: 100,000+ Martindale upholstery fabrics, made-to-order custom sofas, precision-sized dual-zone mattresses, and 5.0 mm waterproof vinyl flooring.',
  },
  {
    category: 'Swatches',
    question: 'Can I order physical fabric, sofa, and vinyl flooring swatches before placing an order?',
    answer:
      'Yes. Use the Texture Explorer or Room Lookbook to add individual finishes or complete 3-piece room swatch palettes directly into your Swatch Box for studio dispatch.',
  },
  {
    category: 'Specifications',
    question: 'What abrasion and durability ratings do your upholstery fabrics and vinyl floors offer?',
    answer:
      'Our upholstery fabrics carry 100,000+ Martindale rub ratings with a 140 cm roll width and PFC-free stain shield. Our 5.0 mm SPC luxury vinyl planks feature a 0.55 mm commercial wear layer, waterproof core, and IIC 68 dB acoustic backing.',
  },
  {
    category: 'Custom Sizing',
    question: 'Can custom sofas and mattresses be crafted to exact architectural dimensions?',
    answer:
      'Yes. Made-to-order sofas are built on kiln-dried hardwood frames in custom modular widths from 160 cm to 420 cm, and mattresses can be tailored to any custom bedroom or hospitality dimension in 6 in, 8 in, 10 in, or 12 in thicknesses.',
  },
  {
    category: 'Trade & Lead Times',
    question: 'Who does National Furnishing work with, and how quickly do orders dispatch?',
    answer:
      'We serve homeowners, interior designers, architects, furniture manufacturers, decorators, and commercial establishments. Cut-to-length fabrics ship within 24 hours, vinyl flooring ships the same week, custom mattresses fabricate in 7–10 business days, and custom sofas build in 3–4 weeks.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="rounded-[10px] bg-[#F9FAFC] border border-[#B3B4BD] p-5 sm:p-gutter-xl shadow-[0_18px_40px_-16px_rgba(20,22,25,0.1)] flex flex-col gap-gutter-lg"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm border-b border-[#B3B4BD] pb-gutter-md">
        <div className="max-w-2xl flex flex-col gap-1.5">
          <span className="font-label text-label-sm uppercase text-[#0A21C0]">
            Material &amp; Specification Guide
          </span>
          <h2
            id="faq-heading"
            className="font-headline text-display-md-mobile md:text-display-md text-[#141619] text-balance"
          >
            Frequently asked specifications
          </h2>
        </div>
        <p className="font-body text-body-md text-[#4C4F5E] max-w-sm">
          Verified performance metrics, custom sizing limits, and studio lead times for residential and trade projects.
        </p>
      </div>

      <div className="divide-y divide-[#B3B4BD]">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <article key={item.question} className="py-4 first:pt-1 last:pb-1">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="min-h-[44px] w-full flex items-center justify-between gap-4 text-left cursor-pointer group py-1 transition duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#0A21C0] shrink-0">
                    {`0${idx + 1} · ${item.category}`}
                  </span>
                  <h3 className="font-title text-sm sm:text-base font-semibold text-[#141619] group-hover:underline">
                    {item.question}
                  </h3>
                </div>

                <span
                  className={`w-11 h-11 rounded-full border grid place-items-center shrink-0 transition-all duration-300 ${
                    isOpen
                      ? 'bg-[#141619] text-[#FFFFFF] border-[#141619] rotate-45'
                      : 'bg-[#F9FAFC] border-[#B3B4BD] text-[#141619] group-hover:border-[#0A21C0]'
                  }`}
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-[18px]">add</span>
                </span>
              </button>

              {isOpen && (
                <p className="mt-2.5 sm:pl-[124px] font-body text-sm leading-relaxed text-[#4C4F5E] max-w-3xl">
                  {item.answer}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
