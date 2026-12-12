import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { IMAGES, PRODUCTS, SwatchOption } from '../data/catalog';

interface ShowcaseSlide {
  productId: string;
  wordTop: string;
  wordBottom: string;
  bgColor: string;
  accentColor: string;
  seriesLabel: string;
  highlightMetric: string;
  primaryImage: string;
  primaryAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  pills: [string, string];
  specLine: string;
  defaultSwatch: SwatchOption;
}

const SLIDES: ShowcaseSlide[] = [
  {
    productId: 'upholstery-fabrics',
    wordTop: 'FINE',
    wordBottom: 'FABRICS',
    bgColor: '#141619',
    accentColor: '#93A4FF',
    seriesLabel: '01 / Upholstery Library',
    highlightMetric: '100k+ Rubs',
    primaryImage: IMAGES.upholsteryFabrics,
    primaryAlt: PRODUCTS[0].imageAlt,
    secondaryImage: IMAGES.heroSofa,
    secondaryAlt: 'Curved sofa upholstered in ivory bouclé fabric',
    pills: ['140 cm Width', 'Stain Shield'],
    specLine: 'Alabaster Bouclé + Marigold Velvet + Toasted Linen',
    defaultSwatch: PRODUCTS[0].swatches[0],
  },
  {
    productId: 'custom-sofas',
    wordTop: 'CUSTOM',
    wordBottom: 'SOFAS',
    bgColor: '#050A44',
    accentColor: '#FFFFFF',
    seriesLabel: '02 / Bespoke Seating',
    highlightMetric: 'Bespoke Fit',
    primaryImage: IMAGES.customSofas,
    primaryAlt: PRODUCTS[1].imageAlt,
    secondaryImage: IMAGES.upholsteryFabrics,
    secondaryAlt: 'Curated upholstery weave swatches',
    pills: ['Kiln-Dried Frame', '10-Yr Warranty'],
    specLine: 'Tailored Dimensions + 40 kg/m³ HR Core + Feather Wrap',
    defaultSwatch: PRODUCTS[1].swatches[0],
  },
  {
    productId: 'custom-mattresses',
    wordTop: 'TAILORED',
    wordBottom: 'SLEEP',
    bgColor: '#2C2E3A',
    accentColor: '#F4F5F8',
    seriesLabel: '03 / Ergonomic Comfort',
    highlightMetric: 'Any Size',
    primaryImage: IMAGES.customMattress,
    primaryAlt: PRODUCTS[2].imageAlt,
    secondaryImage: IMAGES.vinylFlooring,
    secondaryAlt: 'Architectural plank bedroom finish palette',
    pills: ['Zoned Spring', 'Bamboo Knit'],
    specLine: 'Pocket Spring + Natural Latex + 6 to 12 in Profiles',
    defaultSwatch: PRODUCTS[2].swatches[0],
  },
  {
    productId: 'vinyl-flooring',
    wordTop: 'VINYL',
    wordBottom: 'FLOORS',
    bgColor: '#0E195E',
    accentColor: '#B3B4BD',
    seriesLabel: '04 / Acoustic Flooring',
    highlightMetric: '5.0 mm LVP',
    primaryImage: IMAGES.vinylFlooring,
    primaryAlt: PRODUCTS[3].imageAlt,
    secondaryImage: IMAGES.customSofas,
    secondaryAlt: 'Modern living room seating paired with oak planks',
    pills: ['100% Waterproof', 'IIC 68 dB'],
    specLine: '0.55 mm Wear Layer + Integrated IXPE Acoustic Pad',
    defaultSwatch: PRODUCTS[3].swatches[0],
  },
];

// Sampled exponential ease-out curve matching the WAAPI motion brief:
// decay(k, T)(t) = (e^(-k*t) - e^(-k*T)) / (1 - e^(-k*T)), lands strictly at 0 at t = T.
function decay(k: number, T: number) {
  const eT = Math.exp(-k * T);
  const denom = 1 - eT;
  return (t: number) => {
    if (t <= 0) return 1;
    if (t >= T) return 0;
    return (Math.exp(-k * t) - eT) / denom;
  };
}

function sampleKeyframes(
  durationMs: number,
  buildTransform: (progress: number, tSec: number) => string
): Keyframe[] {
  const stepMs = 20;
  const count = Math.max(2, Math.ceil(durationMs / stepMs));
  const durationSec = durationMs / 1000;
  const frames: Keyframe[] = [];
  for (let i = 0; i <= count; i++) {
    const p = i / count;
    const tSec = p * durationSec;
    frames.push({
      offset: p,
      transform: buildTransform(p, tSec),
    });
  }
  return frames;
}

interface SplitShowcaseSliderProps {
  selectedSwatches: SwatchOption[];
  onToggleSwatch: (swatch: SwatchOption) => void;
  onOpenProductById: (productId: string) => void;
}

export function SplitShowcaseSlider({
  selectedSwatches,
  onToggleSwatch,
  onOpenProductById,
}: SplitShowcaseSliderProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const bgARef = useRef<HTMLDivElement>(null);
  const bgBRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const w1Ref = useRef<HTMLDivElement>(null);
  const w2Ref = useRef<HTMLDivElement>(null);
  const smallPairRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bigPairRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [qty, setQty] = useState(2);
  const [isHovering, setIsHovering] = useState(false);

  const currentIdxRef = useRef(0);
  const activeAnimsRef = useRef<Animation[]>([]);
  const timersRef = useRef<number[]>([]);
  const autoTimerRef = useRef<number | null>(null);
  const hasEnteredRef = useRef(false);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  }, []);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finishActiveAnims = useCallback(() => {
    clearScheduled();
    activeAnimsRef.current.forEach((anim) => {
      try {
        anim.finish();
        anim.cancel();
      } catch {
        // ignore finished animations
      }
    });
    activeAnimsRef.current = [];
  }, [clearScheduled]);

  // Measure responsive frame scale units (--sf desktop, --sf-m mobile)
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    let lastW = -1;
    const updateScale = () => {
      const w = sec.clientWidth || 1280;
      if (w === lastW) return;
      lastW = w;
      const sf = Math.min(w / 1440, 1);
      const sfm = Math.min(w / 840, 0.78);
      sec.style.setProperty('--sf', sf.toFixed(4));
      sec.style.setProperty('--sf-m', sfm.toFixed(4));
    };
    updateScale();
    let ro: ResizeObserver | undefined;
    let resizeRafId = 0;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        if (resizeRafId) cancelAnimationFrame(resizeRafId);
        resizeRafId = requestAnimationFrame(updateScale);
      });
      ro.observe(sec);
    } else {
      window.addEventListener('resize', updateScale);
    }
    return () => {
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', updateScale);
    };
  }, []);

  // Entrance sequence when scrolled into view
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec || prefersReducedMotion) return;

    const runEntrance = () => {
      if (hasEnteredRef.current) return;
      hasEnteredRef.current = true;

      const frameW = frameRef.current?.getBoundingClientRect().width || sec.clientWidth;
      const unitPx = frameW / 1440;
      const smallEl = smallPairRefs.current[0];
      const bigEl = bigPairRefs.current[0];

      if (bloomRef.current) {
        const a = bloomRef.current.animate(
          [
            { opacity: 0.85, transform: 'translate(-50%, -50%) scale(1.06)' },
            { opacity: 0, transform: 'translate(-50%, -50%) scale(0.86)' },
          ],
          { duration: 360, easing: 'cubic-bezier(0.3, 0.6, 0.3, 1)', fill: 'both' }
        );
        activeAnimsRef.current.push(a);
      }

      const wordDecay = decay(5.5, 1.0);
      if (w1Ref.current) {
        const rect = w1Ref.current.getBoundingClientRect();
        const startX = -(rect.right + 16);
        const frames = sampleKeyframes(1000, (_p, t) => `translateX(${startX * wordDecay(t)}px)`);
        const a = w1Ref.current.animate(frames, { duration: 1000, delay: 120, easing: 'linear', fill: 'both' });
        activeAnimsRef.current.push(a);
      }

      if (w2Ref.current) {
        const rect = w2Ref.current.getBoundingClientRect();
        const startX = window.innerWidth - rect.left + 16;
        const frames = sampleKeyframes(1000, (_p, t) => `translateX(${startX * wordDecay(t)}px)`);
        const a = w2Ref.current.animate(frames, { duration: 1000, delay: 180, easing: 'linear', fill: 'both' });
        activeAnimsRef.current.push(a);
      }

      const slowDecay = decay(4.6, 0.9);
      const yOffset = Math.max(260, sec.clientHeight * 0.65);

      if (smallEl) {
        const L = 140 * unitPx;
        const frames = sampleKeyframes(900, (_p, t) => {
          const s = slowDecay(t);
          const y = (yOffset - L) * Math.exp(-14 * t) + L * s;
          const x = 52 * unitPx * s;
          const rot = 7 + 6 * s;
          return `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg)`;
        });
        const a = smallEl.animate(frames, { duration: 900, delay: 240, easing: 'linear', fill: 'both' });
        activeAnimsRef.current.push(a);
      }

      if (bigEl) {
        const L = 60 * unitPx;
        const frames = sampleKeyframes(900, (_p, t) => {
          const s = slowDecay(t);
          const y = (yOffset - L) * Math.exp(-14 * t) + L * s;
          const x = -26 * unitPx * s;
          const rot = -8 - 8 * s;
          return `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg)`;
        });
        const a = bigEl.animate(frames, { duration: 900, delay: 280, easing: 'linear', fill: 'both' });
        activeAnimsRef.current.push(a);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          runEntrance();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(sec);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const go = useCallback(
    (dir: 1 | -1, targetIndex?: number) => {
      const fromIdx = currentIdxRef.current;
      const toIdx =
        typeof targetIndex === 'number'
          ? targetIndex
          : (fromIdx + dir + SLIDES.length) % SLIDES.length;

      if (toIdx === fromIdx) return;

      finishActiveAnims();

      const sec = sectionRef.current;
      const bgA = bgARef.current;
      const bgB = bgBRef.current;
      const oldSmall = smallPairRefs.current[fromIdx];
      const oldBig = bigPairRefs.current[fromIdx];
      const newSmall = smallPairRefs.current[toIdx];
      const newBig = bigPairRefs.current[toIdx];

      const nextSlide = SLIDES[toIdx];
      currentIdxRef.current = toIdx;
      setCurrentIdx(toIdx);

      // Clean visibility classes cleanly
      smallPairRefs.current.forEach((el, idx) => {
        if (!el) return;
        el.classList.toggle('on', idx === fromIdx || idx === toIdx);
      });
      bigPairRefs.current.forEach((el, idx) => {
        if (!el) return;
        el.classList.toggle('on', idx === fromIdx || idx === toIdx);
      });

      if (prefersReducedMotion || !sec) {
        if (bgA) bgA.style.setProperty('--bc', nextSlide.bgColor);
        smallPairRefs.current.forEach((el, idx) => el?.classList.toggle('on', idx === toIdx));
        bigPairRefs.current.forEach((el, idx) => el?.classList.toggle('on', idx === toIdx));
        return;
      }

      const stageH = sec.clientHeight || 720;
      const frameW = frameRef.current?.getBoundingClientRect().width || sec.clientWidth;
      const unitPx = frameW / 1440;

      // 1. Old pair leaves through top (dir = +1) or bottom (dir = -1) in 280ms
      const leaveSmallFrames = sampleKeyframes(280, (p) => {
        const q = Math.pow(p, 1.5);
        const outY = dir > 0 ? -(stageH * 0.72) : stageH * 0.72;
        const x = -50 * unitPx * q;
        const rot = 7 - 8 * p;
        return `translate3d(${x}px, ${outY * q}px, 0) rotate(${rot}deg)`;
      });
      const leaveBigFrames = sampleKeyframes(280, (p) => {
        const q = Math.pow(p, 1.5);
        const outY = dir > 0 ? -(stageH * 0.78) : stageH * 0.78;
        const x = 18 * unitPx * q;
        const rot = -8 + 10 * p;
        return `translate3d(${x}px, ${outY * q}px, 0) rotate(${rot}deg)`;
      });

      if (oldSmall) {
        activeAnimsRef.current.push(
          oldSmall.animate(leaveSmallFrames, { duration: 280, easing: 'linear', fill: 'both' })
        );
      }
      if (oldBig) {
        activeAnimsRef.current.push(
          oldBig.animate(leaveBigFrames, { duration: 280, delay: 15, easing: 'linear', fill: 'both' })
        );
      }

      // 2. New pair glides in smoothly via sampled decay(7.5, 0.75)
      const arriveDecay = decay(7.5, 0.75);
      const startY = dir > 0 ? stageH * 0.76 : -(stageH * 0.76);

      if (newSmall) {
        const arriveSmallFrames = sampleKeyframes(750, (_p, t) => {
          const e = arriveDecay(t);
          const x = 53 * unitPx * e;
          const y = startY * e;
          const rot = 7 + 6 * e;
          return `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg)`;
        });
        activeAnimsRef.current.push(
          newSmall.animate(arriveSmallFrames, { duration: 750, delay: 120, easing: 'linear', fill: 'both' })
        );
      }

      if (newBig) {
        const arriveBigFrames = sampleKeyframes(750, (_p, t) => {
          const e = arriveDecay(t);
          const x = -25 * unitPx * e;
          const y = startY * e;
          const rot = -8 - 8 * e;
          return `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg)`;
        });
        activeAnimsRef.current.push(
          newBig.animate(arriveBigFrames, { duration: 750, delay: 150, easing: 'linear', fill: 'both' })
        );
      }

      // Split words subtle re-settle glide on slide switch
      const wordSettle = decay(6.8, 0.65);
      if (w1Ref.current) {
        const wordFrames = sampleKeyframes(650, (_p, t) => {
          const e = wordSettle(t);
          return `translateX(${-dir * 38 * unitPx * e}px)`;
        });
        activeAnimsRef.current.push(
          w1Ref.current.animate(wordFrames, { duration: 650, delay: 140, easing: 'linear', fill: 'both' })
        );
      }
      if (w2Ref.current) {
        const wordFrames = sampleKeyframes(650, (_p, t) => {
          const e = wordSettle(t);
          return `translateX(${dir * 42 * unitPx * e}px)`;
        });
        activeAnimsRef.current.push(
          w2Ref.current.animate(wordFrames, { duration: 650, delay: 170, easing: 'linear', fill: 'both' })
        );
      }

      // 3. Background crossfade at 470ms over 230ms
      if (bgB) {
        bgB.style.setProperty('--bc', nextSlide.bgColor);
        const fadeAnim = bgB.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 230,
          delay: 470,
          easing: 'ease-in-out',
          fill: 'both',
        });
        activeAnimsRef.current.push(fadeAnim);
      }

      // Finalize cleanly after ~940ms
      const doneTimer = window.setTimeout(() => {
        if (bgA) bgA.style.setProperty('--bc', nextSlide.bgColor);
        smallPairRefs.current.forEach((el, idx) => el?.classList.toggle('on', idx === toIdx));
        bigPairRefs.current.forEach((el, idx) => el?.classList.toggle('on', idx === toIdx));
        activeAnimsRef.current.forEach((anim) => {
          try {
            anim.cancel();
          } catch {
            // ignore
          }
        });
        activeAnimsRef.current = [];
      }, 950);

      timersRef.current.push(doneTimer);
    },
    [finishActiveAnims, prefersReducedMotion]
  );

  // Autoplay loop: waits transition (~1.0s) + 2.4s hold, pauses when hidden or hovered
  useEffect(() => {
    if (prefersReducedMotion || isHovering) return;

    const scheduleNext = () => {
      autoTimerRef.current = window.setTimeout(() => {
        if (document.visibilityState === 'visible') {
          go(1);
        }
        scheduleNext();
      }, 3400);
    };

    scheduleNext();

    const handleVisibility = () => {
      if (autoTimerRef.current) {
        window.clearTimeout(autoTimerRef.current);
        autoTimerRef.current = null;
      }
      if (document.visibilityState === 'visible') {
        scheduleNext();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      if (autoTimerRef.current) window.clearTimeout(autoTimerRef.current);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [go, isHovering, prefersReducedMotion]);

  const activeSlide = SLIDES[currentIdx];
  const activeProduct = PRODUCTS.find((p) => p.id === activeSlide.productId) ?? PRODUCTS[0];
  const swatchAdded = selectedSwatches.some((s) => s.id === activeSlide.defaultSwatch.id);

  return (
    <section
      ref={sectionRef}
      id="showcase"
      aria-label="National Furnishing Split-Word Showcase"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onPointerDown={(e) => {
        const target = e.target as HTMLElement;
        if (target.closest('button, a')) return;
        dragStartRef.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={(e) => {
        if (!dragStartRef.current) return;
        const dx = e.clientX - dragStartRef.current.x;
        const dy = e.clientY - dragStartRef.current.y;
        dragStartRef.current = null;
        if (Math.abs(dx) < 40 && Math.abs(dy) < 40) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          go(dy < 0 ? 1 : -1);
        } else {
          go(dx < 0 ? 1 : -1);
        }
      }}
      className="nf-split rounded-[10px] border border-[#B3B4BD]/35 shadow-[0_32px_72px_-20px_rgba(20,22,25,0.52)]"
      style={{ ['--c' as string]: activeSlide.bgColor, ['--accent' as string]: activeSlide.accentColor }}
    >
      {/* Dual crossfading obsidian/indigo/graphite layers */}
      <div ref={bgARef} className="nf-bg" style={{ ['--bc' as string]: SLIDES[0].bgColor }} />
      <div ref={bgBRef} className="nf-bg opacity-0" style={{ ['--bc' as string]: SLIDES[0].bgColor }} />

      {/* Top Overlay Controls */}
      <div className="nf-top-bar">
        <div className="max-w-xs">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#B3B4BD] block sm:mb-1.5 tabular-nums">
            {activeSlide.seriesLabel}
          </span>
          <p className="hidden sm:block font-body text-sm leading-relaxed text-[#F4F5F8]">
            We craft architectural upholstery fabrics, custom sofas, ergonomic mattresses, and waterproof vinyl planks — tailored for lasting spaces.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
          <div role="tablist" aria-label="Showcase services" className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {SLIDES.map((s, idx) => {
              const p = PRODUCTS.find((item) => item.id === s.productId);
              const active = idx === currentIdx;
              return (
                <button
                  key={s.productId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => go(idx > currentIdx ? 1 : -1, idx)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition duration-300 cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#FFFFFF] text-[#141619]'
                      : 'bg-white/10 text-[#F4F5F8] border border-[#B3B4BD]/45 hover:bg-white/20'
                  }`}
                >
                  {p?.eyebrow}
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-1.5 ml-1">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous service slide"
              className="w-10 h-10 rounded-full bg-white/10 border border-[#B3B4BD]/45 text-[#FFFFFF] hover:bg-white/20 inline-flex items-center justify-center transition duration-300 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next service slide"
              className="w-10 h-10 rounded-full bg-white/10 border border-[#B3B4BD]/45 text-[#FFFFFF] hover:bg-white/20 inline-flex items-center justify-center transition duration-300 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Center Split-Word + Dual-Layer Product Stage */}
      <div className="nf-stage">
        <div ref={bloomRef} className="nf-bloom" />
        <div ref={frameRef} className="nf-frame">
          {/* Layer 1: Upper condensed split word BEHIND imagery */}
          <div ref={w1Ref} className="nf-w nf-w1">
            <i>{activeSlide.wordTop}</i>
          </div>

          {/* Layer 2: Independent pair of product frames (small behind big) */}
          <div className="nf-prods">
            {SLIDES.map((s, idx) => (
              <div key={s.productId}>
                <div
                  ref={(el) => {
                    smallPairRefs.current[idx] = el;
                  }}
                  className={`nf-card nf-small ${idx === 0 ? 'on' : ''}`}
                  role="img"
                  aria-label={s.secondaryAlt}
                >
                  <img src={s.secondaryImage} alt={s.secondaryAlt} referrerPolicy="no-referrer" />
                </div>
                <div
                  ref={(el) => {
                    bigPairRefs.current[idx] = el;
                  }}
                  className={`nf-card nf-big ${idx === 0 ? 'on' : ''}`}
                  role="img"
                  aria-label={s.primaryAlt}
                >
                  <img src={s.primaryImage} alt={s.primaryAlt} referrerPolicy="no-referrer" />
                </div>
              </div>
            ))}
          </div>

          {/* Layer 3: Lower condensed split word IN FRONT of imagery */}
          <div ref={w2Ref} className="nf-w nf-w2">
            <i>{activeSlide.wordBottom}</i>
          </div>
        </div>
      </div>

      {/* Bottom Edge-Pinned Details & Interactive Controls */}
      <div className="nf-bottom-bar">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <span className="font-display text-2xl sm:text-4xl font-semibold text-white tracking-tight whitespace-nowrap">
            {activeSlide.highlightMetric}
          </span>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Fewer swatches"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-7 h-7 rounded-md border border-white/60 text-white hover:bg-white/15 inline-flex items-center justify-center transition cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                remove
              </span>
            </button>
            <span className="font-mono text-lg font-medium text-white w-5 text-center tabular-nums" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              aria-label="More swatches"
              onClick={() => setQty((q) => Math.min(9, q + 1))}
              className="w-7 h-7 rounded-md border border-white/60 text-white hover:bg-white/15 inline-flex items-center justify-center transition cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                add
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenProductById(activeProduct.id)}
              className="min-h-[44px] px-6 rounded-full bg-[#FFFFFF] text-[#141619] font-semibold text-sm hover:bg-[#0A21C0] hover:text-white hover:scale-[1.03] active:scale-[0.98] transition duration-300 cursor-pointer whitespace-nowrap"
            >
              Inspect {activeProduct.eyebrow}
            </button>
            <button
              type="button"
              onClick={() => onToggleSwatch(activeSlide.defaultSwatch)}
              className={`min-h-[44px] px-5 rounded-full border text-sm font-semibold transition duration-300 cursor-pointer whitespace-nowrap ${
                swatchAdded
                  ? 'bg-[#127749] text-white border-[#127749]'
                  : 'bg-transparent text-[#F4F5F8] border-[#B3B4BD]/60 hover:border-[#FFFFFF]'
              }`}
            >
              {swatchAdded ? '✓ Swatch Added' : `+ Swatch (${qty})`}
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:items-end gap-1.5">
          <h3 className="font-headline text-2xl sm:text-3xl text-[#FFFFFF] tracking-tight">
            {activeProduct.eyebrow} / {activeProduct.title}
          </h3>
          <p className="font-body text-xs sm:text-sm text-[#B3B4BD]">{activeSlide.specLine}</p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {activeSlide.pills.map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-[#B3B4BD]/55 px-3.5 py-1 text-xs font-medium text-[#F4F5F8]"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
