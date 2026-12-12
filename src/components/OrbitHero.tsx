import { useEffect, useMemo, useRef, useState } from 'react';
import { FilterCategory, IMAGES } from '../data/catalog';
import { SmartImage } from './SmartImage';

interface OrbitHeroProps {
  swatchCount: number;
  onOpenSwatchBox: () => void;
  onSelectCategoryAndScroll: (category: FilterCategory) => void;
  onOpenProductById: (productId: string) => void;
}

interface OrbitItem {
  type: 'glass' | 'tile' | 'drk';
  title?: string;
  sub?: string;
  iconKey?: 'fabric' | 'sofa' | 'mattress' | 'floor' | 'cushion' | 'foam';
  ic?: 'ic-a' | 'ic-t' | 'ic-s' | 'ic-d';
  img?: string;
  y: number;
}

const ICONS_SVG: Record<NonNullable<OrbitItem['iconKey']>, string> = {
  fabric:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5h12M2 11h12M5 2v12M11 2v12"/></svg>',
  sofa:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3M1 9h14v3H1zM3 12v2M13 12v2"/></svg>',
  mattress:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1.5" y="5" width="13" height="6" rx="1.5"/><path d="M4 5v6M8 5v6M12 5v6"/></svg>',
  floor:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4l6-2 6 2-6 2-6-2zM2 8l6 2 6-2M2 12l6 2 6-2"/></svg>',
  cushion:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="10" height="10" rx="3"/><path d="M6 6h4v4H6z"/></svg>',
  foam:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="6" r="1.5"/><circle cx="10.5" cy="5.5" r="1.5"/><circle cx="8" cy="10.5" r="1.5"/><rect x="2" y="2" width="12" height="12" rx="2"/></svg>',
};

const ORBIT_ITEMS: OrbitItem[] = [
  { type: 'glass', title: 'Fabrics', sub: '400+ weaves', iconKey: 'fabric', ic: 'ic-a', y: -12 },
  { type: 'tile', img: IMAGES.upholsteryFabrics, y: 20 },
  { type: 'glass', title: 'Custom Sofas', sub: 'Made to order', iconKey: 'sofa', ic: 'ic-s', y: -8 },
  { type: 'tile', img: IMAGES.heroSofa, y: 32 },
  { type: 'glass', title: 'Mattresses', sub: 'Tailored comfort', iconKey: 'mattress', ic: 'ic-t', y: -22 },
  { type: 'drk', title: 'Vinyl Floors', sub: '5.0 mm acoustic LVP', iconKey: 'floor', ic: 'ic-d', y: 14 },
  { type: 'glass', title: 'Fabrics', sub: 'Velvets & textures', iconKey: 'fabric', ic: 'ic-a', y: -16 },
  { type: 'tile', img: IMAGES.vinylFlooring, y: 28 },
  { type: 'glass', title: 'Custom Sofas', sub: 'Bespoke dimensions', iconKey: 'sofa', ic: 'ic-s', y: -24 },
  { type: 'tile', img: IMAGES.customSofas, y: 16 },
  { type: 'glass', title: 'Mattresses', sub: 'Any custom size', iconKey: 'mattress', ic: 'ic-d', y: -10 },
  { type: 'tile', img: IMAGES.customMattress, y: 30 },
  { type: 'glass', title: 'Trade Studio', sub: 'Architects & designers', iconKey: 'fabric', ic: 'ic-t', y: -18 },
  { type: 'tile', img: IMAGES.upholsteryFabrics, y: 22 },
];

export function OrbitHero({
  swatchCount,
  onOpenSwatchBox,
  onSelectCategoryAndScroll,
  onOpenProductById,
}: OrbitHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);
  const mobileHeroRef = useRef<HTMLDivElement>(null);
  const mobileSpinRef = useRef<HTMLDivElement>(null);
  const [activeNav, setActiveNav] = useState<'collections' | 'lookbook' | 'textures' | 'trade'>('collections');

  const isStill = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return navigator.webdriver || /[?&]still/.test(window.location.search) || prefersReduced;
  }, []);

  useEffect(() => {
    const orbitHero = heroRef.current;
    const orbitSpin = spinRef.current;
    const mobileHero = mobileHeroRef.current;
    const mobileSpin = mobileSpinRef.current;

    let lastDesktopW = -1;
    let lastMobileW = -1;
    const updateScale = () => {
      if (orbitHero && orbitHero.clientWidth > 0 && orbitHero.clientWidth !== lastDesktopW) {
        lastDesktopW = orbitHero.clientWidth;
        orbitHero.style.setProperty('--oh-s', (lastDesktopW / 1440).toFixed(4));
      }
      if (mobileHero && mobileHero.clientWidth > 0 && mobileHero.clientWidth !== lastMobileW) {
        lastMobileW = mobileHero.clientWidth;
        mobileHero.style.setProperty('--ohm-s', (lastMobileW / 780).toFixed(4));
      }
    };
    updateScale();

    let ro: ResizeObserver | undefined;
    let resizeRafId = 0;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        if (resizeRafId) cancelAnimationFrame(resizeRafId);
        resizeRafId = requestAnimationFrame(updateScale);
      });
      if (orbitHero) ro.observe(orbitHero);
      if (mobileHero) ro.observe(mobileHero);
    } else {
      window.addEventListener('resize', updateScale);
    }

    const buildOrbitRing = (
      targetSpin: HTMLDivElement | null,
      radius: number,
      ringRadii: [number, number]
    ) => {
      if (!targetSpin) return [];
      targetSpin.innerHTML = '';

      ringRadii.forEach((r) => {
        const pathEl = document.createElement('div');
        pathEl.className = 'path';
        pathEl.style.width = `${r * 2}px`;
        pathEl.style.height = `${r * 2}px`;
        pathEl.style.left = `${-r}px`;
        pathEl.style.top = `${-r}px`;
        pathEl.style.transform = 'rotateX(90deg)';
        targetSpin.appendChild(pathEl);
      });

      const W = 176;
      const H = 82;
      const STRIPS = 6;
      const sw = W / STRIPS;
      const els: { el: HTMLDivElement; baseDeg: number }[] = [];

      ORBIT_ITEMS.forEach((item, idx) => {
        const baseDeg = (idx / ORBIT_ITEMS.length) * 360;
        const pnl = document.createElement('div');
        pnl.className = 'pnl';

        for (let s = 0; s < STRIPS; s++) {
          const st = document.createElement('div');
          st.className = 'st';
          const offset = (s - (STRIPS - 1) / 2) * sw;
          const stripDeg = (offset / radius) * (180 / Math.PI);
          st.style.width = `${sw + 1.5}px`;
          st.style.height = `${H}px`;
          st.style.left = `${-sw / 2}px`;
          st.style.top = `${-H / 2 + item.y}px`;
          st.style.transform = `rotateY(${stripDeg}deg) translateZ(${radius}px)`;

          const pn = document.createElement('div');
          pn.className = `pn ${item.type}`;
          pn.style.width = `${W}px`;
          pn.style.height = `${H}px`;
          pn.style.left = `${-s * sw}px`;
          if (item.type === 'tile' && item.img) {
            pn.style.backgroundImage = `url('${item.img}')`;
          }

          if (item.type !== 'tile') {
            const ct = document.createElement('div');
            ct.className = 'ct';
            const textColor = item.type === 'drk' ? '#FFFFFF' : '#141619';
            const subColor = item.type === 'drk' ? '#B3B4BD' : '#4C4F5E';
            const iconColor = item.ic === 'ic-a' || item.ic === 'ic-t' ? '#FFFFFF' : '#141619';
            const iconSvg = item.iconKey ? ICONS_SVG[item.iconKey] : '';
            ct.innerHTML = `<i class="${item.ic ?? 'ic-a'}" style="color:${iconColor}">${iconSvg}</i><b style="top:19px;color:${textColor}">${item.title ?? ''}</b><small style="top:43px;color:${subColor}">${item.sub ?? ''}</small>`;
            pn.appendChild(ct);
          }

          st.appendChild(pn);
          pnl.appendChild(st);
        }

        targetSpin.appendChild(pnl);
        els.push({ el: pnl, baseDeg });
      });

      return els;
    };

    const desktopPanels = buildOrbitRing(orbitSpin, 435, [440, 488]);
    const mobilePanels = buildOrbitRing(mobileSpin, 320, [324, 356]);
    const allPanels = [...desktopPanels, ...mobilePanels];

    const place = (rotDeg: number) => {
      allPanels.forEach(({ el, baseDeg }) => {
        const deg = (baseDeg + rotDeg) % 360;
        const rad = (deg * Math.PI) / 180;
        const isBack = Math.cos(rad) < 0.2;
        el.style.transform = `rotateY(${deg}deg)`;
        el.classList.toggle('bk', isBack);
      });
    };

    place(12);

    let rafId = 0;
    if (!isStill) {
      let start: number | null = null;
      const tick = (ts: number) => {
        if (start === null) start = ts;
        const elapsed = (ts - start) / 1000;
        place(12 + elapsed * 5.5);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', updateScale);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isStill]);

  const scrollToSection = (id: string, navKey?: 'collections' | 'lookbook' | 'textures' | 'trade') => {
    if (navKey) setActiveNav(navKey);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Desktop & Tablet 3D Orbit Stage (faithful 1440px proportional stage) */}
      <section
        ref={heroRef}
        id="orbit-hero"
        className={`oh hidden md:block ${isStill ? 'still' : ''}`}
        aria-label="National Furnishing hero"
      >
        <div className="oh-stage">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="abs logo in-nav"
          >
            <SmartImage src={IMAGES.logo} alt="National Furnishing logo" fallbackLabel="NF" />
            <span>National Furnishing</span>
          </a>

          <nav aria-label="Primary navigation" className="abs menu in-nav">
            <a
              href="#collections"
              onClick={(e) => {
                e.preventDefault();
                setActiveNav('collections');
                onSelectCategoryAndScroll('all');
              }}
              className={activeNav === 'collections' ? 'on' : ''}
            >
              Collections
            </a>
            <a
              href="#lookbook"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('lookbook', 'lookbook');
              }}
              className={activeNav === 'lookbook' ? 'on' : ''}
            >
              Lookbook
            </a>
            <a
              href="#textures"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('textures', 'textures');
              }}
              className={activeNav === 'textures' ? 'on' : ''}
            >
              Textures
            </a>
            <a
              href="#trade"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('trade', 'trade');
              }}
              className={activeNav === 'trade' ? 'on' : ''}
            >
              Trade
            </a>
          </nav>

          <a
            href="#quote"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('quote');
            }}
            className="abs app in-nav"
          >
            {swatchCount > 0 ? `Quote (${swatchCount})` : 'Request quote'}
            <svg
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 9L9 3M4 3h5v5" />
            </svg>
          </a>

          <h1 className="abs h1">
            <span className="l1">Tailored comfort</span>
            <span className="l2">for modern spaces.</span>
          </h1>

          <p className="abs sub">
            One-stop destination for upholstery fabrics, custom sofas,
            <br />
            mattresses, and architectural vinyl flooring.
          </p>

          <a
            href="#collections"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategoryAndScroll('all');
            }}
            className="abs btn go"
          >
            Explore collections
            <svg
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M1.5 6h9M7 2.5L10.5 6 7 9.5" />
            </svg>
          </a>

          <button
            type="button"
            onClick={onOpenSwatchBox}
            className="abs btn watch border-0"
          >
            <i aria-hidden="true">
              <svg viewBox="0 0 8 8">
                <path d="M1 .6v6.8L7 4z" fill="#FFFFFF" />
              </svg>
            </i>
            {swatchCount > 0 ? `Swatches (${swatchCount})` : 'Order swatches'}
          </button>

          <svg className="abs lines" viewBox="0 0 1440 981" aria-hidden="true">
            <path className="base" style={{ ['--len' as string]: 240 }} d="M219 446C219 520 262 598 420 612" />
            <path className="base" style={{ ['--len' as string]: 230 }} d="M1216 548C1214 604 1176 646 1016 662" />
            <path className="pulse" d="M219 446C219 520 262 598 420 612" />
            <path className="pulse r" d="M1216 548C1214 604 1176 646 1016 662" />
          </svg>

          <div className="abs scene">
            <div className="world">
              <img
                className="man"
                src={IMAGES.heroSofa}
                alt="Custom curved cream bouclé sofa with marigold velvet cushion"
                referrerPolicy="no-referrer"
              />
              <div className="ringwrap">
                <div className="orb">
                  <div className="spin" ref={spinRef} id="orbit-spin" />
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenProductById('custom-sofas')}
            aria-label="Inspect Custom Sofas specifications"
            className="card cardL border-0 text-left"
          >
            <div className="float card" style={{ position: 'absolute', inset: 0, boxShadow: 'none', background: 'transparent' }}>
              <span className="wave" aria-hidden="true">
                <b />
                <b />
                <b />
                <b />
                <b />
              </span>
              <h4>
                Custom sofas,
                <br />
                built to fit.
              </h4>
              <p>
                Tailored dimensions,
                <br />
                foam &amp; fabric.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectCategoryAndScroll('fabrics')}
            aria-label="Browse 400+ fabrics and vinyl finishes"
            className="card cardR border-0 text-left"
          >
            <div className="float card" style={{ position: 'absolute', inset: 0, boxShadow: 'none', background: 'transparent' }}>
              <span className="stack" aria-hidden="true">
                <i style={{ backgroundImage: `url('${IMAGES.upholsteryFabrics}')` }} />
                <i style={{ backgroundImage: `url('${IMAGES.vinylFlooring}')` }} />
                <i style={{ backgroundImage: `url('${IMAGES.customSofas}')` }} />
                <i className="plus">+</i>
              </span>
              <h4>
                400+ fabrics &amp;
                <br />
                vinyl finishes.
              </h4>
              <p>
                Curated for homes
                <br />
                &amp; trade studios.
              </p>
            </div>
          </button>

          <div className="abs badge" aria-hidden="true">
            <svg className="orb" viewBox="0 0 90 90">
              <defs>
                <path id="oh-circ" d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" />
              </defs>
              <text>
                <textPath href="#oh-circ" startOffset="0" textLength="222">
                  NATIONAL FURNISHING • BESPOKE CRAFT —
                </textPath>
              </text>
            </svg>
            <svg className="star" viewBox="-15 -15 30 30">
              <path
                d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z"
                fill="#0A21C0"
              />
            </svg>
          </div>

          <span className="abs tl-line corner" aria-hidden="true" />
          <p className="abs trusted corner">
            Trusted by homeowners,
            <br />
            architects &amp; designers.
          </p>
          <div className="abs avs" aria-hidden="true">
            <i style={{ backgroundImage: `url('${IMAGES.upholsteryFabrics}')` }} />
            <i style={{ backgroundImage: `url('${IMAGES.customMattress}')` }} />
            <i style={{ backgroundImage: `url('${IMAGES.vinylFlooring}')` }} />
            <i style={{ backgroundImage: `url('${IMAGES.customSofas}')` }} />
            <i className="plus">+</i>
          </div>

          <svg className="abs br-star" viewBox="-11 -12 22 24" aria-hidden="true">
            <path
              d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z"
              fill="#0A21C0"
            />
          </svg>
          <span className="abs br-line corner" aria-hidden="true" />
          <p className="abs calm corner">
            Quality materials.
            <br />
            Tailored comfort.
          </p>
        </div>
      </section>

      {/* Mobile Responsive Hero (< 768px) preserving full legibility and touch targets */}
      <section className="md:hidden px-4 pt-3 pb-6 flex flex-col gap-5" aria-label="National Furnishing mobile hero">
        <header className="flex items-center justify-between gap-2">
          <a href="#top" className="flex items-center gap-2 font-display text-base sm:text-lg font-semibold text-[#141619] min-w-0">
            <SmartImage
              src={IMAGES.logo}
              alt="National Furnishing logo"
              className="w-9 h-9 object-contain rounded-lg bg-[#F9FAFC] p-0.5 border border-[#B3B4BD] shadow-xs shrink-0"
            />
            <span className="truncate">National Furnishing</span>
          </a>
          <button
            type="button"
            onClick={() => scrollToSection('quote')}
            className="min-h-[38px] px-3.5 rounded-full bg-[#141619] hover:bg-[#0A21C0] text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition duration-300 cursor-pointer"
          >
            <span>{swatchCount > 0 ? `Quote (${swatchCount})` : 'Quote'}</span>
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">arrow_outward</span>
          </button>
        </header>

        <nav aria-label="Mobile sections" className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
          {[
            { label: 'Collections', action: () => onSelectCategoryAndScroll('all') },
            { label: 'Lookbook', action: () => scrollToSection('lookbook') },
            { label: 'Textures', action: () => scrollToSection('textures') },
            { label: 'Trade', action: () => scrollToSection('trade') },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="px-3.5 py-2 rounded-full bg-[#F9FAFC] border border-[#B3B4BD] hover:border-[#0A21C0] text-xs font-semibold text-[#141619] whitespace-nowrap shrink-0 transition duration-300 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="text-center flex flex-col items-center gap-2.5 pt-1">
          <h2 className="font-display text-[32px] leading-[1.12] font-semibold text-[#141619] text-balance">
            Tailored comfort{' '}
            <span className="italic font-medium text-[#0A21C0] block">for modern spaces.</span>
          </h2>
          <p className="text-[13px] leading-relaxed text-[#4C4F5E] max-w-xs">
            Fabrics, custom sofas, mattresses, and architectural vinyl flooring.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onSelectCategoryAndScroll('all')}
              className="min-h-[42px] px-4 rounded-full bg-[#141619] hover:bg-[#0A21C0] text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition duration-300 cursor-pointer"
            >
              <span>Explore collections</span>
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">arrow_forward</span>
            </button>
            <button
              type="button"
              onClick={onOpenSwatchBox}
              className="min-h-[42px] px-4 rounded-full bg-[#F9FAFC] border border-[#B3B4BD] hover:border-[#0A21C0] text-[#141619] text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap transition duration-300 cursor-pointer"
            >
              <span className="w-4 h-4 rounded-full bg-[#0A21C0] inline-flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-[11px]" aria-hidden="true">play_arrow</span>
              </span>
              <span>{swatchCount > 0 ? `Swatches (${swatchCount})` : 'Order swatches'}</span>
            </button>
          </div>
        </div>

        <div className="relative rounded-[10px] overflow-hidden border border-[#B3B4BD] bg-[#F9FAFC] shadow-[0_20px_44px_-16px_rgba(20,22,25,0.18)]">
          <div ref={mobileHeroRef} className="oh-mobile">
            <div className="oh-mobile-stage">
              <div className="scene">
                <div className="world">
                  <img
                    className="man"
                    src={IMAGES.heroSofa}
                    alt="Custom curved cream bouclé sofa with marigold velvet cushion"
                    referrerPolicy="no-referrer"
                  />
                  <div className="ringwrap">
                    <div className="orb">
                      <div className="spin" ref={mobileSpinRef} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-[#F9FAFC]/95 backdrop-blur-md border-t border-[#B3B4BD] flex items-center justify-between gap-3">
            <div>
              <p className="font-display text-base font-semibold text-[#141619]">Custom sofas, built to fit.</p>
              <p className="text-xs text-[#4C4F5E]">400+ fabrics &amp; vinyl finishes.</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenProductById('custom-sofas')}
              className="min-h-[38px] px-4 rounded-full bg-[#141619] hover:bg-[#0A21C0] text-[#FFFFFF] text-xs font-semibold whitespace-nowrap shrink-0 transition duration-300 cursor-pointer"
            >
              View specs
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
