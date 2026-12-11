import { IMAGES } from '../data/catalog';
import { SmartImage } from './SmartImage';

export function Footer() {
  return (
    <footer className="bg-[#0A0A0B] text-zinc-300 border-t border-white/10 mt-gutter-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg py-6 sm:py-gutter-lg flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-gutter-md text-center md:text-left">
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-gutter-md">
          <SmartImage
            src={IMAGES.logo}
            alt="National Furnishing emblem"
            className="h-11 w-11 sm:h-12 sm:w-12 object-contain rounded-md bg-white p-0.5 border border-white/20 shadow-xs shrink-0"
          />
          <div className="flex flex-col gap-0.5">
            <span className="font-body text-xs sm:text-body-sm text-zinc-200 font-medium">
              National Furnishing · Fabrics, Custom Sofas, Mattresses &amp; Premium Vinyl Flooring
            </span>
            <span className="font-body text-[11px] text-zinc-400">
              Anchatgeri Oni, Near Moorusavir Math Rd, Hubli, Karnataka
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-gutter-lg">
          <a
            href="#collections"
            className="font-label text-label-md text-zinc-400 hover:text-white transition duration-150"
          >
            Collections
          </a>
          <a
            href="#lookbook"
            className="font-label text-label-md text-zinc-400 hover:text-white transition duration-150"
          >
            Lookbook
          </a>
          <a
            href="#textures"
            className="font-label text-label-md text-zinc-400 hover:text-white transition duration-150"
          >
            Textures
          </a>
          <a
            href="#vision"
            className="font-label text-label-md text-zinc-400 hover:text-white transition duration-150"
          >
            About
          </a>
          <a
            href="#quote"
            className="font-label text-label-md text-zinc-400 hover:text-white transition duration-150"
          >
            Consultation
          </a>
          <a
            href="#faq"
            className="font-label text-label-md text-zinc-400 hover:text-white transition duration-150"
          >
            Specs FAQ
          </a>
        </div>
      </div>
    </footer>
  );
}
