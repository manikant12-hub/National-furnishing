import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { IMAGES, PRODUCTS, SwatchOption } from '../data/catalog';
import { SmartImage } from './SmartImage';

interface SpacePin {
  index: 1 | 2 | 3;
  leftPct: number;
  topPct: number;
  flipTip?: boolean;
}

interface LookbookPaletteItem {
  role: 'Fabrics' | 'Custom Sofas' | 'Mattresses' | 'Premium Vinyl Flooring';
  productId: string;
  tag?: string;
  defaultSwatch: SwatchOption;
  pin: SpacePin;
}

interface LookbookSpace {
  id: string;
  shortLabel: string;
  label: string;
  styleTag: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  dimensionsNote: string;
  palette: LookbookPaletteItem[];
}

const LOOKBOOK_SPACES: LookbookSpace[] = [
  {
    id: 'living',
    shortLabel: 'Living Room',
    label: 'Living Room Architecture',
    styleTag: 'Warm Minimalist · Architectural Curve',
    title: 'Sculpted lounge layered in bouclé & honey oak',
    summary:
      'A serene living space anchored by a custom curved sectional, stain-shielded upholstery fabrics, and acoustic 5.0 mm vinyl flooring.',
    image: IMAGES.customSofas,
    imageAlt: 'Custom curved modular sofa in ivory shearling with camel and terracotta textiles',
    dimensionsNote: '340 cm × 185 cm L-Profile · Acoustic 5.0 mm LVP Floor',
    palette: [
      {
        role: 'Custom Sofas',
        productId: 'custom-sofas',
        tag: 'Bespoke',
        defaultSwatch: PRODUCTS[1].swatches[0],
        pin: { index: 1, leftPct: 45, topPct: 49 },
      },
      {
        role: 'Fabrics',
        productId: 'upholstery-fabrics',
        defaultSwatch: PRODUCTS[0].swatches[0],
        pin: { index: 2, leftPct: 71, topPct: 43, flipTip: true },
      },
      {
        role: 'Premium Vinyl Flooring',
        productId: 'vinyl-flooring',
        defaultSwatch: PRODUCTS[3].swatches[0],
        pin: { index: 3, leftPct: 33, topPct: 81 },
      },
    ],
  },
  {
    id: 'bedroom',
    shortLabel: 'Master Suite',
    label: 'Master Suite Sanctuary',
    styleTag: 'Restorative Luxury · Dual-Zone Comfort',
    title: 'Tailored sleep sanctuary with natural textiles',
    summary:
      'Custom-dimensioned dual-zone mattress in breathable bamboo knit paired with matte Nordic ash planks and textured headboard upholstery.',
    image: IMAGES.customMattress,
    imageAlt: 'Bespoke dual-zone quilted mattress on an architectural timber bed frame',
    dimensionsNote: '200 cm × 210 cm Custom King · 10 in Euro-Top Profile',
    palette: [
      {
        role: 'Mattresses',
        productId: 'custom-mattresses',
        tag: 'Custom Fit',
        defaultSwatch: PRODUCTS[2].swatches[0],
        pin: { index: 1, leftPct: 48, topPct: 51 },
      },
      {
        role: 'Fabrics',
        productId: 'upholstery-fabrics',
        defaultSwatch: PRODUCTS[0].swatches[2],
        pin: { index: 2, leftPct: 68, topPct: 33, flipTip: true },
      },
      {
        role: 'Premium Vinyl Flooring',
        productId: 'vinyl-flooring',
        defaultSwatch: PRODUCTS[3].swatches[1],
        pin: { index: 3, leftPct: 28, topPct: 83 },
      },
    ],
  },
  {
    id: 'atelier',
    shortLabel: 'Material Board',
    label: 'Studio Material Board',
    styleTag: 'Tactile Contrast · Trade Specification',
    title: 'Curated upholstery weaves & architectural surfaces',
    summary:
      'Coordinated trade material composition pairing 100k+ Martindale fabrics with bespoke seating trims and commercial-grade vinyl surfaces.',
    image: IMAGES.upholsteryFabrics,
    imageAlt: 'Curated upholstery fabrics in cream bouclé, marigold velvet, toasted linen, and umber',
    dimensionsNote: '140 cm Fabric Roll Width · Commercial IIC 68 dB Flooring',
    palette: [
      {
        role: 'Fabrics',
        productId: 'upholstery-fabrics',
        tag: '100k Rubs',
        defaultSwatch: PRODUCTS[0].swatches[1],
        pin: { index: 1, leftPct: 43, topPct: 47 },
      },
      {
        role: 'Custom Sofas',
        productId: 'custom-sofas',
        defaultSwatch: PRODUCTS[1].swatches[1],
        pin: { index: 2, leftPct: 70, topPct: 57, flipTip: true },
      },
      {
        role: 'Premium Vinyl Flooring',
        productId: 'vinyl-flooring',
        defaultSwatch: PRODUCTS[3].swatches[2],
        pin: { index: 3, leftPct: 28, topPct: 74 },
      },
    ],
  },
  {
    id: 'flooring-suite',
    shortLabel: 'Acoustic Floors',
    label: 'Architectural Flooring',
    styleTag: 'Waterproof SPC · Acoustic Dampening',
    title: 'Timber-grain & stone vinyl planks for high-traffic rooms',
    summary:
      'Engineered 5.0 mm luxury vinyl planks with integrated acoustic backing, balancing quiet underfoot feel across residential and hospitality rooms.',
    image: IMAGES.vinylFlooring,
    imageAlt: 'Premium vinyl flooring planks in herringbone oak, smoked walnut, and stone tile',
    dimensionsNote: '5.0 mm Total Gauge · 0.55 mm Commercial Wear Layer',
    palette: [
      {
        role: 'Premium Vinyl Flooring',
        productId: 'vinyl-flooring',
        tag: '5.0 mm LVP',
        defaultSwatch: PRODUCTS[3].swatches[3],
        pin: { index: 1, leftPct: 48, topPct: 60 },
      },
      {
        role: 'Custom Sofas',
        productId: 'custom-sofas',
        defaultSwatch: PRODUCTS[1].swatches[2],
        pin: { index: 2, leftPct: 69, topPct: 37, flipTip: true },
      },
      {
        role: 'Mattresses',
        productId: 'custom-mattresses',
        defaultSwatch: PRODUCTS[2].swatches[1],
        pin: { index: 3, leftPct: 27, topPct: 44 },
      },
    ],
  },
];

const BODY_COUNT = 8; // 2 cycles of 4 spaces so ring slots never pop
const SPRING_K = 95;
const SPRING_C = 2 * Math.sqrt(SPRING_K); // Critically damped ~19.49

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
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const itemsListRef = useRef<HTMLUListElement | null>(null);
  const lbModelRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<number, HTMLLIElement | null>>({});

  // Carousel indices & spring physics state
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [panelHover, setPanelHover] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [sweepKey, setSweepKey] = useState(0);
  const [hotPin, setHotPin] = useState<number | null>(null);
  const [openPickerSlot, setOpenPickerSlot] = useState<number | null>(null);
  const [justAddedSlot, setJustAddedSlot] = useState<number | null>(null);
  const [bundleGlow, setBundleGlow] = useState(false);

  // Per-space customized swatches (defaulting to each space's palette defaults)
  const [chosenSwatches, setChosenSwatches] = useState<Record<string, SwatchOption>>({});

  // Lightbox popup + FLIP grow transition state
  const [isZoomed, setIsZoomed] = useState(false);
  const [lbVisible, setLbVisible] = useState(false);
  const [lbTransform, setLbTransform] = useState<string | undefined>(undefined);
  const [lbTransitionActive, setLbTransitionActive] = useState(false);
  const sourceRectRef = useRef<DOMRect | null>(null);

  // Cursor pointer-fine detection
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'view' | 'link' | 'drag'>('default');
  const [cursorOn, setCursorOn] = useState(false);

  // Reduced motion check
  const reducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Mutable animation loop refs
  const bodyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const animStateRef = useRef({
    cur: 0,
    target: 0,
    vel: 0,
    still: true,
    dragging: false,
    unit: 220,
    stageW: 720,
    stageH: 460,
    rafId: 0,
    lastTime: 0,
  });

  const dragRef = useRef<{
    active: boolean;
    captured: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    startTarget: number;
    samples: { x: number; t: number }[];
    suppressClickUntil: number;
  }>({
    active: false,
    captured: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startTarget: 0,
    samples: [],
    suppressClickUntil: 0,
  });

  const cursorPosRef = useRef({
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
    rafId: 0,
  });

  const activeSpace = LOOKBOOK_SPACES[activeIndex];

  const getSlotSwatch = useCallback(
    (spaceId: string, slotIdx: number, fallback: SwatchOption) =>
      chosenSwatches[`${spaceId}:${slotIdx}`] ?? fallback,
    [chosenSwatches]
  );

  const activePaletteWithSelections = useMemo(
    () =>
      activeSpace.palette.map((item, idx) => ({
        ...item,
        slotNumber: idx + 1,
        swatch: getSlotSwatch(activeSpace.id, idx, item.defaultSwatch),
      })),
    [activeSpace, getSlotSwatch]
  );

  const allInBox = activePaletteWithSelections.every((p) =>
    selectedSwatches.some((s) => s.id === p.swatch.id)
  );

  // Detect pointer capabilities
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setHasFinePointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Render positions for all 8 carousel frames on a recessed depth runway ring
  const renderCarousel = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const state = animStateRef.current;
    const W = stage.clientWidth || 720;
    const H = stage.clientHeight || 460;
    const isPhone = W < 640;

    state.stageW = W;
    state.stageH = H;
    state.unit = Math.max(120, W * (isPhone ? 0.42 : 0.28));

    const cx = W * 0.5;
    const R = W * (isPhone ? 0.54 : 0.42);
    const P = W * (isPhone ? 1.5 : 1.35);
    const step = (2 * Math.PI) / BODY_COUNT;
    const baseBottom = isPhone ? 24 : 30;
    const horizonDrop = isPhone ? 34 : 52;

    for (let a = 0; a < BODY_COUNT; a++) {
      const el = bodyRefs.current[a];
      if (!el) continue;

      let phi = ((a - state.cur) * step) % (2 * Math.PI);
      if (phi > Math.PI) phi -= 2 * Math.PI;
      if (phi <= -Math.PI) phi += 2 * Math.PI;

      const zDepth = R * (1 - Math.cos(phi));
      const persp = P / (P + zDepth);
      const sl = Math.abs(phi) / step;
      const frontBoost = 1 + 0.06 * Math.max(0, Math.min(1, 1 - sl));
      const scale = persp * frontBoost;
      const x = cx + R * Math.sin(phi) * persp;
      const bottom = baseBottom + (1 - persp) * horizonDrop;
      const blur = sl <= 1 ? 1.5 * sl : Math.min(1.5 + (sl - 1) * 1.6, 5.2);
      const opacity = Math.max(0, Math.min(1, (Math.cos(phi) + 0.5) / 0.45));
      const zIndex = Math.round(scale * 100);

      el.style.transform = `translate3d(${x.toFixed(1)}px, ${(-bottom).toFixed(1)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(zIndex);
      el.style.visibility = opacity < 0.02 ? 'hidden' : 'visible';
      el.style.pointerEvents = opacity < 0.45 ? 'none' : 'auto';
      el.style.filter = blur > 0.08 && !isPhone ? `blur(${blur.toFixed(1)}px)` : '';
    }
  }, []);

  const kickLoop = useCallback(() => {
    const state = animStateRef.current;
    if (state.rafId) return;

    const tick = (now: number) => {
      if (!isVisible || document.hidden) {
        state.rafId = 0;
        state.lastTime = 0;
        return;
      }

      const dt = state.lastTime ? Math.min(0.034, (now - state.lastTime) / 1000) : 1 / 60;
      state.lastTime = now;

      if (reducedMotion || state.dragging) {
        state.cur = state.target;
        state.vel = 0;
      } else {
        const sub = 3;
        const h = dt / sub;
        for (let s = 0; s < sub; s++) {
          const acc = -SPRING_K * (state.cur - state.target) - SPRING_C * state.vel;
          state.vel += acc * h;
          state.cur += state.vel * h;
        }
      }

      const settled =
        !state.dragging &&
        Math.abs(state.cur - state.target) <= 0.0005 &&
        Math.abs(state.vel) <= 0.0005;

      if (settled) {
        state.cur = state.target;
        state.vel = 0;
        state.still = true;
        renderCarousel();
        state.rafId = 0;
        state.lastTime = 0;
        return;
      }

      state.still = false;
      renderCarousel();
      state.rafId = requestAnimationFrame(tick);
    };

    state.rafId = requestAnimationFrame(tick);
  }, [isVisible, reducedMotion, renderCarousel]);

  // Measure on resize and observe visibility
  useEffect(() => {
    const sec = sectionRef.current;
    const stage = stageRef.current;
    if (!sec || !stage) return;

    const visObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        setIsVisible(visible);
      },
      { threshold: 0.05 }
    );
    visObserver.observe(sec);

    let resizeRafId = 0;
    const ro = new ResizeObserver(() => {
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(renderCarousel);
    });
    ro.observe(stage);

    renderCarousel();

    return () => {
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      visObserver.disconnect();
      ro.disconnect();
      if (animStateRef.current.rafId) cancelAnimationFrame(animStateRef.current.rafId);
    };
  }, [renderCarousel]);

  useEffect(() => {
    if (isVisible) kickLoop();
  }, [isVisible, kickLoop]);

  // Move to a continuous ring slot T (can be negative or > 3)
  const moveTo = useCallback(
    (T: number, silent = false) => {
      const state = animStateRef.current;
      state.target = T;
      state.still = false;
      const modIdx = ((Math.round(T) % 4) + 4) % 4;
      setActiveIndex(modIdx);
      setHotPin(null);
      setOpenPickerSlot(null);
      setIsZoomed(false);
      setLbVisible(false);
      if (!silent && !reducedMotion) {
        setSweepKey((k) => k + 1);
      }
      kickLoop();
    },
    [kickLoop, reducedMotion]
  );

  const nextLook = useCallback(() => {
    moveTo(Math.round(animStateRef.current.target) + 1);
  }, [moveTo]);

  const prevLook = useCallback(() => {
    moveTo(Math.round(animStateRef.current.target) - 1);
  }, [moveTo]);

  const goLook = useCallback(
    (targetModIdx: number) => {
      const curIdx = ((Math.round(animStateRef.current.target) % 4) + 4) % 4;
      let delta = (targetModIdx - curIdx + 4) % 4;
      if (delta > 2) delta -= 4;
      if (delta === 0) return;
      moveTo(Math.round(animStateRef.current.target) + delta);
    },
    [moveTo]
  );

  // Autoplay loop (5s)
  const canAutoAdvance =
    isPlaying &&
    !reducedMotion &&
    isVisible &&
    !isDragging &&
    !panelHover &&
    !isZoomed &&
    !engaged;

  useEffect(() => {
    if (!canAutoAdvance) return;
    const timer = window.setTimeout(() => {
      nextLook();
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [canAutoAdvance, activeIndex, nextLook]);

  // Hot-link a pin & row + optionally scroll row into view
  const handleHotLink = useCallback(
    (pinNum: number | null, scrollRow = false) => {
      setHotPin(pinNum);
      if (pinNum !== null) {
        setEngaged(true);
        setIsPlaying(false);
      }
      if (scrollRow && pinNum !== null) {
        const cardEl = cardRefs.current[pinNum];
        const listEl = itemsListRef.current;
        if (cardEl && listEl) {
          const behavior: ScrollBehavior = reducedMotion ? 'auto' : 'smooth';
          if (listEl.scrollWidth > listEl.clientWidth + 8) {
            listEl.scrollTo({
              left: Math.max(0, cardEl.offsetLeft - 20),
              behavior,
            });
          } else {
            cardEl.scrollIntoView({ behavior, block: 'nearest' });
          }
        }
      }
    },
    [reducedMotion]
  );

  // FLIP-grow Lightbox open / close
  const openLightbox = useCallback(
    (sourceEl?: HTMLElement | null) => {
      setEngaged(true);
      setIsPlaying(false);
      setHotPin(null);

      const frontBodyIdx = bodyRefs.current.findIndex(
        (el) => el && Number(el.style.zIndex) >= 103
      );
      const targetEl =
        sourceEl ?? (frontBodyIdx >= 0 ? bodyRefs.current[frontBodyIdx] : null);
      const rect = targetEl?.getBoundingClientRect() ?? null;
      sourceRectRef.current = rect;

      setIsZoomed(true);
      setLbVisible(true);

      if (!reducedMotion && rect) {
        setLbTransitionActive(false);
        requestAnimationFrame(() => {
          const lbEl = lbModelRef.current;
          if (!lbEl) return;
          const b = lbEl.getBoundingClientRect();
          if (b.height > 0 && rect.height > 0) {
            const dx = rect.left - b.left;
            const dy = rect.bottom - b.bottom;
            const sc = rect.height / b.height;
            setLbTransform(`translate3d(${dx}px, ${dy}px, 0) scale(${sc})`);
            requestAnimationFrame(() => {
              setLbTransitionActive(true);
              setLbTransform('none');
            });
          }
        });
      } else {
        setLbTransitionActive(false);
        setLbTransform('none');
      }
    },
    [reducedMotion]
  );

  const closeLightbox = useCallback(() => {
    if (!isZoomed) return;
    if (!reducedMotion && sourceRectRef.current && lbModelRef.current) {
      const a = sourceRectRef.current;
      const b = lbModelRef.current.getBoundingClientRect();
      if (b.height > 0 && a.height > 0) {
        const dx = a.left - b.left;
        const dy = a.bottom - b.bottom;
        const sc = a.height / b.height;
        setLbTransitionActive(true);
        setLbTransform(`translate3d(${dx}px, ${dy}px, 0) scale(${sc})`);
        setIsZoomed(false);
        window.setTimeout(() => {
          setLbVisible(false);
          setLbTransform(undefined);
        }, 650);
        return;
      }
    }
    setIsZoomed(false);
    setLbVisible(false);
    setLbTransform(undefined);
  }, [isZoomed, reducedMotion]);

  // Escape key closes lightbox or open swatch picker
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (openPickerSlot !== null) {
          setOpenPickerSlot(null);
        } else if (isZoomed) {
          closeLightbox();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeLightbox, isZoomed, openPickerSlot]);

  // Desktop custom cursor inertia rAF loop
  const scheduleCursorMove = useCallback(
    (clientX: number, clientY: number) => {
      if (!hasFinePointer || !stageRef.current || !cursorRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const tx = clientX - rect.left;
      const ty = clientY - rect.top;
      const c = cursorPosRef.current;
      c.tx = tx;
      c.ty = ty;

      if (!cursorOn) {
        c.x = tx;
        c.y = ty;
        cursorRef.current.style.transform = `translate3d(${c.x}px, ${c.y}px, 0)`;
        setCursorOn(true);
      }

      if (c.rafId) return;
      const step = () => {
        const k = reducedMotion ? 1 : 0.18;
        c.x += (c.tx - c.x) * k;
        c.y += (c.ty - c.y) * k;
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${c.x}px, ${c.y}px, 0)`;
        }
        if (Math.hypot(c.tx - c.x, c.ty - c.y) > 0.25) {
          c.rafId = requestAnimationFrame(step);
        } else {
          c.x = c.tx;
          c.y = c.ty;
          if (cursorRef.current) {
            cursorRef.current.style.transform = `translate3d(${c.x}px, ${c.y}px, 0)`;
          }
          c.rafId = 0;
        }
      };
      c.rafId = requestAnimationFrame(step);
    },
    [cursorOn, hasFinePointer, reducedMotion]
  );

  // Stage pointer drag / swipe
  const onStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button')) return;

    const d = dragRef.current;
    d.active = true;
    d.captured = false;
    d.pointerId = e.pointerId;
    d.startX = e.clientX;
    d.startY = e.clientY;
    d.startTarget = animStateRef.current.target;
    d.samples = [{ x: e.clientX, t: performance.now() }];
  };

  const onStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    scheduleCursorMove(e.clientX, e.clientY);

    const d = dragRef.current;
    if (!d.active) return;

    if (e.pointerType === 'mouse' && e.buttons === 0) {
      d.active = false;
      animStateRef.current.dragging = false;
      setIsDragging(false);
      return;
    }

    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;

    if (!d.captured) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        d.active = false;
        return;
      }
      if (Math.abs(dx) > 8 && Math.abs(dx) > 1.15 * Math.abs(dy)) {
        d.captured = true;
        animStateRef.current.dragging = true;
        setIsDragging(true);
        setCursorMode('drag');
        stageRef.current?.setPointerCapture?.(e.pointerId);
      } else {
        return;
      }
    }

    const now = performance.now();
    d.samples.push({ x: e.clientX, t: now });
    if (d.samples.length > 6) d.samples.shift();

    animStateRef.current.target = d.startTarget - dx / animStateRef.current.unit;
    kickLoop();
  };

  const endStageDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active) return;
    const wasCaptured = d.captured;
    d.active = false;
    d.captured = false;
    animStateRef.current.dragging = false;
    setIsDragging(false);
    setCursorMode('default');

    if (!wasCaptured) return;
    try {
      stageRef.current?.releasePointerCapture?.(e.pointerId);
    } catch {
      // ignore
    }

    d.suppressClickUntil = performance.now() + 90;

    const first = d.samples[0];
    const last = d.samples[d.samples.length - 1];
    const dt = last && first ? Math.max(1, last.t - first.t) : 1;
    const vx = last && first ? (last.x - first.x) / dt : 0;
    const dx = e.clientX - d.startX;
    const from = Math.round(d.startTarget);

    if (window.innerWidth < 768) {
      if (Math.abs(dx) > 28 || Math.abs(vx) > 0.28) {
        moveTo(from + (dx > 0 ? -1 : 1));
      } else {
        moveTo(from);
      }
    } else {
      let i = Math.round(animStateRef.current.target - (vx * 140) / animStateRef.current.unit);
      if (i === from && Math.abs(vx) > 0.3) {
        i += vx > 0 ? -1 : 1;
      }
      i = Math.max(from - 2, Math.min(from + 2, i));
      moveTo(i);
    }
  };

  const handleChooseAlternativeSwatch = (slotIdx: number, swatch: SwatchOption) => {
    setEngaged(true);
    setIsPlaying(false);
    setChosenSwatches((prev) => ({
      ...prev,
      [`${activeSpace.id}:${slotIdx}`]: swatch,
    }));
  };

  const handleConfirmSlotSwatch = (slotIdx: number, swatch: SwatchOption) => {
    setEngaged(true);
    setIsPlaying(false);
    const alreadyInBox = selectedSwatches.some((s) => s.id === swatch.id);
    if (!alreadyInBox) {
      setJustAddedSlot(slotIdx);
      window.setTimeout(() => setJustAddedSlot(null), 950);
    }
    onToggleSwatch(swatch);
    setOpenPickerSlot(null);
  };

  const handleOrderCompletePalette = () => {
    setEngaged(true);
    setIsPlaying(false);
    if (allInBox) return;
    setBundleGlow(true);
    window.setTimeout(() => setBundleGlow(false), 1600);
    onAddPaletteToBox(activePaletteWithSelections.map((p) => p.swatch));
  };

  const progressRatio = ((activeIndex + 1) / LOOKBOOK_SPACES.length).toFixed(3);

  return (
    <section
      id="lookbook"
      ref={sectionRef}
      style={{ '--rw-progress': progressRatio } as React.CSSProperties}
      className={`rw-nf rounded-[10px] border border-[#B3B4BD] bg-[#F9FAFC] shadow-[0_24px_60px_-24px_rgba(20,22,25,0.16)] overflow-hidden ${
        hasFinePointer ? 'rw--cursor' : ''
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_390px] xl:grid-cols-[minmax(0,1fr)_410px]">
        {/* LEFT COLUMN: RUNWAY STAGE + CONTROLS + FLIP LIGHTBOX */}
        <div className="relative flex flex-col bg-[#F9FAFC] overflow-hidden min-h-[460px] lg:min-h-[640px]">
          {/* Head */}
          <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 px-5 pt-6 sm:px-9 sm:pt-8">
            <div className="max-w-xl flex flex-col gap-1.5">
              <span className="font-label text-label-sm uppercase text-[#0A21C0]">
                Room Lookbook · Try the Space
              </span>
              <h2 className="font-headline text-[26px] sm:text-[38px] leading-[1.05] tracking-[-0.02em] text-[#141619] text-balance">
                Four spaces, styled wall to floor.
              </h2>
              <p className="font-body text-xs sm:text-[13px] text-[#4C4F5E] max-w-[46ch]">
                Drag the runway or inspect a room to pinpoint fabrics, custom seating, mattresses, and flooring.
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#4C4F5E] tabular-nums">
              <span>{`0${activeIndex + 1} / 0${LOOKBOOK_SPACES.length}`}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#141619] font-semibold">{activeSpace.shortLabel}</span>
            </div>

            <span className="rw-sr" aria-live="polite" aria-atomic="true">
              {`Space ${activeIndex + 1}: ${activeSpace.label}`}
            </span>
          </div>

          {/* 3D Depth Runway Stage */}
          <div
            ref={stageRef}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Room Lookbook runway — use arrow keys or drag to switch spaces"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                setEngaged(true);
                setIsPlaying(false);
                nextLook();
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                setEngaged(true);
                setIsPlaying(false);
                prevLook();
              }
            }}
            onPointerDown={onStagePointerDown}
            onPointerMove={onStagePointerMove}
            onPointerUp={endStageDrag}
            onPointerCancel={endStageDrag}
            onPointerLeave={() => {
              setCursorOn(false);
              setCursorMode('default');
            }}
            className="rw-stage relative flex-1 min-h-[270px] sm:min-h-[380px] w-full overflow-hidden touch-pan-y select-none outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0A21C0]"
          >
            {/* Ring Carousel Bodies */}
            <div className="absolute inset-0">
              {Array.from({ length: BODY_COUNT }).map((_, bodyIdx) => {
                const spaceIdx = bodyIdx % LOOKBOOK_SPACES.length;
                const space = LOOKBOOK_SPACES[spaceIdx];
                const isFrontBody = spaceIdx === activeIndex;

                return (
                  <div
                    key={bodyIdx}
                    ref={(el) => {
                      bodyRefs.current[bodyIdx] = el;
                    }}
                    data-space-index={spaceIdx}
                    style={{
                      transformOrigin: '50% 100%',
                      willChange: 'transform, opacity',
                    }}
                    className="absolute left-0 bottom-0"
                  >
                    <div className="relative w-[225px] sm:w-[320px] md:w-[350px] aspect-[4/3] sm:aspect-[5/4]">
                      <span className="rw-ground-shadow" aria-hidden="true" />
                      <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#EFF1F6] border border-[#141619]/20 shadow-[0_24px_48px_-18px_rgba(20,22,25,0.34)]">
                        <SmartImage
                          src={space.image}
                          alt={space.imageAlt}
                          className="w-full h-full object-cover pointer-events-none select-none"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#141619]/90 via-[#050A44]/40 to-transparent pointer-events-none" />
                        <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-2 text-[#FFFFFF] pointer-events-none">
                          <div className="min-w-0">
                            <span className="font-mono text-[9px] uppercase tracking-widest text-[#B3B4BD] block">
                              {`0${spaceIdx + 1} · ${space.shortLabel}`}
                            </span>
                            <p className="font-headline text-sm sm:text-base leading-tight truncate text-[#FFFFFF]">
                              {space.title}
                            </p>
                          </div>
                          {isFrontBody && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFFFF]/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#141619] shrink-0">
                              <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                                zoom_in
                              </span>
                              Inspect
                            </span>
                          )}
                        </div>

                        {/* Interactive Click Overlay */}
                        <button
                          type="button"
                          aria-label={
                            isFrontBody
                              ? `Inspect pins in ${space.label}`
                              : `Bring ${space.label} to front`
                          }
                          onMouseEnter={() => {
                            setCursorMode(isFrontBody ? 'view' : 'link');
                          }}
                          onMouseLeave={() => {
                            setCursorMode('default');
                          }}
                          onClick={(e) => {
                            if (performance.now() < dragRef.current.suppressClickUntil) return;
                            const distFromCenter =
                              ((bodyIdx - animStateRef.current.target) % BODY_COUNT + BODY_COUNT) %
                              BODY_COUNT;
                            const signed =
                              distFromCenter > BODY_COUNT / 2
                                ? distFromCenter - BODY_COUNT
                                : distFromCenter;
                            if (Math.abs(signed) < 0.35) {
                              openLightbox(e.currentTarget.closest('.relative') as HTMLElement);
                            } else {
                              setEngaged(true);
                              setIsPlaying(false);
                              moveTo(Math.round(animStateRef.current.target) + signed);
                            }
                          }}
                          className="absolute inset-0 z-10 w-full h-full bg-transparent cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Diagonal Light Sweep on space change */}
            <span key={sweepKey} className={`rw-sweep ${sweepKey > 0 ? 'is-sweep' : ''}`} aria-hidden="true" />

            {/* Desktop Custom Inertia Cursor */}
            {hasFinePointer && !isZoomed && (
              <div
                ref={cursorRef}
                className={`rw-cursor ${cursorOn ? 'is-on' : ''} ${
                  cursorMode === 'view'
                    ? 'is-view'
                    : cursorMode === 'link'
                      ? 'is-link'
                      : cursorMode === 'drag'
                        ? 'is-drag'
                        : ''
                }`}
                aria-hidden="true"
              >
                <span className="rw-cursor-in">
                  <span className="rw-cursor-label rw-cursor-drag">Drag</span>
                  <span className="rw-cursor-label rw-cursor-view">View</span>
                </span>
              </div>
            )}

            {/* Mobile Progress Walk Line */}
            <div className="sm:hidden absolute left-1/2 bottom-2.5 -translate-x-1/2 w-[min(140px,38%)] z-20 pointer-events-none">
              <div className="h-[2px] w-full bg-[#B3B4BD] overflow-hidden rounded-full">
                <div className="rw-walk-fill h-full w-full bg-[#0A21C0]" />
              </div>
            </div>
          </div>

          {/* Desktop Controls Row + Mobile Quick Action Strip */}
          <div className="relative z-10 border-t border-[#B3B4BD] bg-[#EFF1F6]/80 px-4 py-3 sm:px-9 sm:py-4 flex items-center justify-between gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => {
                setEngaged(true);
                setIsPlaying(false);
                prevLook();
              }}
              aria-label="Previous space"
              className="rw-icon-btn rw-icon-prev shrink-0"
            >
              <svg width="24" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M25 7H1M7 1L1 7l6 6" />
              </svg>
            </button>

            {/* Desktop 01-04 Runway Progress Ticks */}
            <div className="hidden sm:flex flex-1 items-center gap-2 min-w-0">
              {LOOKBOOK_SPACES.map((space, idx) => {
                const current = idx === activeIndex;
                const past = idx < activeIndex;
                return (
                  <button
                    key={space.id}
                    type="button"
                    aria-current={current ? 'true' : 'false'}
                    aria-label={`Space 0${idx + 1}: ${space.shortLabel}`}
                    onClick={() => {
                      setEngaged(true);
                      setIsPlaying(false);
                      goLook(idx);
                    }}
                    className={`rw-tick ${past ? 'is-past' : ''} ${
                      current && canAutoAdvance ? 'is-run' : ''
                    }`}
                  >
                    <span className="rw-tick-bar">
                      <span
                        key={current && canAutoAdvance ? `run-${activeIndex}-${sweepKey}` : `idle-${idx}`}
                        className="rw-tick-fill"
                      />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.12em] uppercase whitespace-nowrap truncate tabular-nums">
                      {`0${idx + 1}`}
                      <span className="rw-tick-name">{`  ${space.shortLabel}`}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Active Label + Quick Inspect Button */}
            <div className="flex sm:hidden flex-1 items-center justify-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => openLightbox()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#141619] hover:bg-[#0A21C0] text-[#FFFFFF] px-3.5 py-1.5 text-[11px] font-semibold tracking-wide transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  pin_drop
                </span>
                <span>{`0${activeIndex + 1} · Inspect ${activeSpace.shortLabel}`}</span>
              </button>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-pressed={isPlaying && !engaged}
                aria-label={isPlaying && !engaged ? 'Pause runway autoplay' : 'Play runway autoplay'}
                onClick={() => {
                  if (engaged || !isPlaying) {
                    setEngaged(false);
                    setIsPlaying(true);
                  } else {
                    setIsPlaying(false);
                  }
                }}
                className="rw-icon-btn hidden sm:grid"
              >
                {isPlaying && !engaged ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 4.5v15l12.5-7.5z" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setEngaged(true);
                  setIsPlaying(false);
                  nextLook();
                }}
                aria-label="Next space"
                className="rw-icon-btn rw-icon-next"
              >
                <svg width="24" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 7h24M19 1l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>

          {/* FLIP-GROW "VIEW SPACE" LIGHTBOX POPUP WITH NUMBERED PINS */}
          {lbVisible && (
            <div
              role="region"
              aria-label={`Inspecting ${activeSpace.label}`}
              className={`absolute inset-0 z-40 flex flex-col justify-between p-4 sm:p-7 transition-opacity duration-500 ${
                isZoomed ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
              }`}
            >
              {/* Scrim Backdrop */}
              <div
                onClick={closeLightbox}
                className="absolute inset-0 bg-[#F9FAFC]/95 backdrop-blur-md cursor-zoom-out"
                aria-hidden="true"
              />

              {/* Top Bar */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0A21C0] tabular-nums block">
                    {`Space 0${activeIndex + 1} · Pinpoint Material View`}
                  </span>
                  <h3 className="font-headline text-lg sm:text-2xl text-[#141619]">
                    {activeSpace.label}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close room inspection"
                  className="w-11 h-11 rounded-full border border-[#B3B4BD] bg-[#F9FAFC]/90 backdrop-blur-md text-[#141619] grid place-items-center cursor-pointer transition-transform duration-500 hover:rotate-90 hover:border-[#0A21C0]"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M5 5l14 14M19 5L5 19" />
                  </svg>
                </button>
              </div>

              {/* FLIP Enlarged Room Frame with Interactive Pins */}
              <div
                onClick={(e) => {
                  if (e.target === e.currentTarget) closeLightbox();
                }}
                className="relative z-10 flex-1 flex items-center justify-center py-3 cursor-zoom-out"
              >
                <div
                  ref={lbModelRef}
                  style={{
                    transformOrigin: '0 100%',
                    transform: lbTransform,
                    transition: lbTransitionActive
                      ? 'transform 0.85s cubic-bezier(0.16, 1, 0.3, 1)'
                      : 'none',
                  }}
                  className="rw-lb-model relative w-full max-w-[580px] aspect-[4/3] rounded-2xl overflow-hidden bg-[#EFF1F6] border border-[#141619]/20 shadow-[0_28px_70px_-20px_rgba(20,22,25,0.35)] cursor-default"
                >
                  <SmartImage
                    src={activeSpace.image}
                    alt={activeSpace.imageAlt}
                    className="w-full h-full object-cover"
                  />

                  {/* Interactive Numbered Pins */}
                  {activePaletteWithSelections.map((item) => {
                    const isHot = hotPin === item.pin.index;
                    return (
                      <button
                        key={item.pin.index}
                        type="button"
                        data-tip={`${item.pin.index} · ${item.swatch.name}`}
                        style={{
                          left: `${item.pin.leftPct}%`,
                          top: `${item.pin.topPct}%`,
                          '--pi': item.pin.index,
                        } as React.CSSProperties}
                        aria-label={`Pin ${item.pin.index}: ${item.swatch.name} (${item.role})`}
                        onMouseEnter={() => handleHotLink(item.pin.index, false)}
                        onMouseLeave={() => setHotPin(null)}
                        onClick={() => {
                          handleHotLink(item.pin.index, true);
                          setOpenPickerSlot(item.pin.index - 1);
                        }}
                        className={`rw-pin ${item.pin.flipTip ? 'rw-pin-flip' : ''} ${
                          isHot ? 'is-hot' : ''
                        }`}
                      >
                        <span className="rw-pin-dot">{item.pin.index}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Hint */}
              <div className="relative z-10 flex items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.16em] text-[#4C4F5E]">
                <span>Tap any numbered pin to configure swatch finish</span>
                <span className="hidden sm:inline text-[#141619]">{activeSpace.dimensionsNote}</span>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: "IN THIS SPACE" CURTAIN REVEAL PANEL & FINISH PICKER */}
        <aside
          onMouseEnter={() => setPanelHover(true)}
          onMouseLeave={() => {
            setPanelHover(false);
            setHotPin(null);
          }}
          className="relative flex flex-col justify-between bg-[#F9FAFC] border-t lg:border-t-0 lg:border-l border-[#B3B4BD]"
        >
          <div>
            {/* Panel Header */}
            <div className="flex items-baseline justify-between gap-3 px-5 pt-5 pb-3 sm:px-7 sm:pt-7 sm:pb-4 border-b border-[#B3B4BD]">
              <div>
                <h3 className="font-headline text-lg sm:text-xl text-[#141619] leading-none">
                  In this space
                </h3>
                <p className="font-body text-xs text-[#4C4F5E] mt-1 line-clamp-2">
                  {activeSpace.summary}
                </p>
              </div>
              <span
                key={`count-${activeIndex}`}
                className="rw-panel-fade font-mono text-[10px] uppercase tracking-[0.16em] text-[#0A21C0] shrink-0 tabular-nums"
              >
                {`${activePaletteWithSelections.length} finishes`}
              </span>
            </div>

            {/* Numbered Curtain-Reveal Product Rows (Desktop vertical list / Mobile horizontal snap) */}
            <ul
              key={activeSpace.id}
              ref={itemsListRef}
              role="list"
              className="rw-look-active flex lg:flex-col overflow-x-auto lg:overflow-visible snap-x snap-mandatory gap-4 lg:gap-0 px-5 py-4 lg:px-7 lg:py-2 scroll-smooth"
            >
              {activePaletteWithSelections.map((item, idx) => {
                const slotNum = item.slotNumber;
                const productObj =
                  PRODUCTS.find((p) => p.id === item.productId) ?? PRODUCTS[0];
                const inBox = selectedSwatches.some((s) => s.id === item.swatch.id);
                const isPicking = openPickerSlot === idx;
                const isHot = hotPin === slotNum;

                return (
                  <li
                    key={`${activeSpace.id}-${item.productId}`}
                    ref={(el) => {
                      cardRefs.current[slotNum] = el;
                    }}
                    style={{ '--i': slotNum } as React.CSSProperties}
                    onMouseEnter={() => handleHotLink(slotNum, false)}
                    onMouseLeave={() => setHotPin(null)}
                    className={`rw-item shrink-0 w-[84%] sm:w-[62%] lg:w-full snap-start rounded-[10px] lg:rounded-none border border-[#B3B4BD] lg:border-0 lg:border-b lg:border-[#B3B4BD] p-3.5 lg:p-0 lg:py-4 bg-[#EFF1F6]/65 lg:bg-transparent flex flex-col ${
                      isHot ? 'is-hot' : ''
                    }`}
                  >
                    <div className="grid grid-cols-[74px_minmax(0,1fr)_44px] sm:grid-cols-[84px_minmax(0,1fr)_44px] gap-3.5 items-center relative">
                      {/* Hanging Swing Spec Tag */}
                      {item.tag && (
                        <span
                          aria-hidden="true"
                          className="rw-swing-tag absolute top-[-6px] left-1.5 z-10 flex flex-col pointer-events-none"
                        >
                          <span className="block w-px h-2 bg-[#0A21C0]/60 ml-2.5" />
                          <span className="bg-[#0A21C0] text-[#FFFFFF] font-mono text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-[2px]">
                            {item.tag}
                          </span>
                        </span>
                      )}

                      {/* Curtain Thumbnail + Number Badge */}
                      <button
                        type="button"
                        aria-hidden="true"
                        tabIndex={-1}
                        onClick={() => onOpenProductById(item.productId)}
                        className="rw-media relative aspect-[4/5] w-full overflow-hidden rounded-[8px] bg-[#EFF1F6] border border-[#B3B4BD] cursor-pointer group"
                      >
                        <SmartImage
                          src={productObj.image}
                          alt={productObj.title}
                          className="rw-media-fill w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <span
                          className="absolute inset-x-0 bottom-0 h-5 flex items-center justify-between px-1.5 text-[9px] font-mono text-[#FFFFFF]"
                          style={{
                            background: `linear-gradient(to top, rgba(20,22,25,0.86), transparent)`,
                          }}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-[#F9FAFC]/85 shrink-0"
                            style={{ backgroundColor: item.swatch.hex }}
                          />
                          <span>{item.swatch.code}</span>
                        </span>
                        <span className="rw-num absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#F9FAFC]/95 text-[#141619] text-[10px] font-bold grid place-items-center transition-all duration-300 shadow-sm tabular-nums">
                          {slotNum}
                        </span>
                      </button>

                      {/* Info Column */}
                      <div className="min-w-0 flex flex-col gap-1">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0A21C0] truncate">
                          {item.role}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenProductById(item.productId)}
                          className="text-left font-title text-[13px] font-semibold text-[#141619] leading-snug hover:underline cursor-pointer truncate"
                        >
                          {item.swatch.name}
                        </button>
                        <span className="font-body text-xs text-[#4C4F5E] truncate">
                          {item.swatch.texture}
                        </span>
                      </div>

                      {/* Runway + / Check-Draw Burst Toggle */}
                      <button
                        type="button"
                        aria-expanded={isPicking}
                        aria-label={
                          isPicking
                            ? `Close finish options for ${item.swatch.name}`
                            : `Select finish or sample for ${item.swatch.name}`
                        }
                        onClick={() => {
                          setEngaged(true);
                          setIsPlaying(false);
                          setOpenPickerSlot(isPicking ? null : idx);
                        }}
                        className={`rw-add-btn justify-self-end ${
                          isPicking ? 'is-picking' : ''
                        } ${justAddedSlot === idx || inBox ? 'is-added' : ''}`}
                      >
                        {inBox && !isPicking ? (
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#127749"
                            strokeWidth="2.1"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path className="rw-check-path" d="M4.5 12.5l5 5L19.5 7" />
                          </svg>
                        ) : (
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#141619"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            className={`transition-transform duration-300 ${
                              isPicking ? 'rotate-45' : ''
                            }`}
                          >
                            <path d="M12 4v16M4 12h16" />
                          </svg>
                        )}
                      </button>
                    </div>

                    {/* Inline Expandable Finish Picker (Pills + Confirm Swatch) */}
                    {isPicking && (
                      <div className="rw-picker-drop mt-3.5 pt-3.5 border-t border-[#B3B4BD] flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-[11px] uppercase tracking-wider text-[#141619]">
                            Select {item.role} Finish
                          </span>
                          <span className="font-mono text-[10px] text-[#4C4F5E]">
                            {item.swatch.code}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {productObj.swatches.map((option) => {
                            const selected = option.id === item.swatch.id;
                            return (
                              <button
                                key={option.id}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => handleChooseAlternativeSwatch(idx, option)}
                                className={`min-h-[36px] inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all duration-300 cursor-pointer ${
                                  selected
                                    ? 'bg-[#141619] text-[#FFFFFF] border-[#141619]'
                                    : 'bg-[#F9FAFC] text-[#141619] border-[#B3B4BD] hover:border-[#0A21C0]'
                                }`}
                              >
                                <span
                                  className="w-2.5 h-2.5 rounded-full border border-[#141619]/25 shrink-0"
                                  style={{ backgroundColor: option.hex }}
                                />
                                <span>{option.name}</span>
                              </button>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleConfirmSlotSwatch(idx, item.swatch)}
                          className={`rw-cta-shine min-h-[44px] w-full rounded-full font-label text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors duration-300 ${
                            inBox
                              ? 'bg-[#127749] text-white hover:bg-[#0e5e39]'
                              : 'bg-[#141619] text-[#FFFFFF] hover:bg-[#0A21C0]'
                          }`}
                        >
                          <span>
                            {inBox ? `Remove ${item.swatch.name} from Box` : `Add ${item.swatch.name} to Box`}
                          </span>
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Bundle Footer & Full Space Swatch CTA */}
          <div className="border-t border-[#B3B4BD] bg-[#F9FAFC] px-5 py-4 sm:px-7 sm:py-5 flex flex-col gap-3.5">
            <div className="flex items-end justify-between gap-3">
              <div>
                <span className="font-title text-[13px] font-semibold text-[#141619] block">
                  Complete space sample kit
                </span>
                <span className="font-body text-xs text-[#4C4F5E] block">
                  Dispatch all 3 coordinated physical swatches
                </span>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#0A21C0] shrink-0 tabular-nums">
                {`${
                  activePaletteWithSelections.filter((p) =>
                    selectedSwatches.some((s) => s.id === p.swatch.id)
                  ).length
                }/3 Selected`}
              </span>
            </div>

            <button
              type="button"
              onClick={handleOrderCompletePalette}
              className={`rw-cta-shine min-h-[50px] w-full rounded-full px-5 font-label text-xs sm:text-[13px] font-semibold tracking-wide flex items-center justify-center gap-2.5 cursor-pointer transition-all duration-300 active:scale-[0.98] ${
                allInBox
                  ? 'bg-[#127749]/10 text-[#127749] border border-[#127749]'
                  : 'bg-[#141619] text-[#FFFFFF] hover:bg-[#0A21C0] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-14px_rgba(10,33,192,0.45)]'
              } ${bundleGlow ? 'rw-cta-glow' : ''}`}
            >
              <span>
                {allInBox ? 'Room Swatch Set in Box' : 'Order Complete Room Swatches'}
              </span>
              {!allInBox ? (
                <svg
                  width="20"
                  height="12"
                  viewBox="0 0 26 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M1 7h24M19 1l6 6-6 6" />
                </svg>
              ) : (
                <span className="material-symbols-outlined text-[18px] text-[#127749]" aria-hidden="true">
                  check_circle
                </span>
              )}
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
