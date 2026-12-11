export const IMAGES = {
  logo: '/assets/aistudio/image_e4359304.png',
  heroSofa:
    'https://lh3.googleusercontent.com/aida/ALJJyrDMvDHMdzyJDsyQEJT5jRS88UCaPGmaT9_bdFJUA_ib0lioccyEbJEjiJreWRPv-AbPlsMKUAyil1RsywvW4mOoJDuo_l9Gi8Di3BsE3cq8cJPEnmKErE26lhSi29cSnjWIK3Mr8RqrcyDfOFv_uI1cWTtveoCgtgPis5zXmR8gT0lLzSQwiV5CqBrWnJQTEfi55q3cgbo-b61YX3pPtGgfoTj88l8raO2KuvO6iWkDsSbPNRG06YfxPR-zAsb2',
  heroLivingRoom:
    'https://lh3.googleusercontent.com/aida/ALJJyrD5hAl0JXUQeV1zXWGUsRuRUiKdgMeQ3kWcIw83tUEASGlhMGe41JPkBAt2MgHv2vVXDCm68X2XsL5GqFnl2KPnsZeEycPYKFLaMgT-zvtNfe6vClyGiIEVOtfVCFRnjmN1jGT1-sG_sYbGxYNQ8hFYwXgZJItDB-E2qSxC1LJgmbPA9qXxVcbOQJ3UAhT4CUQvure8DjOxyNvHFuHOCVusL1Wg5iYcHfYN4J8zGRNEYmkf2LRokCDJww',
  upholsteryFabrics: '/assets/aistudio/Gemini_Generated_Image_dyttoqdyttoqdytt_725fd820.png',
  customSofas: '/assets/aistudio/Gemini_Generated_Image_l6ryshl6ryshl6ry_badc78e0.png',
  customMattress: '/assets/aistudio/Gemini_Generated_Image_2bv1m02bv1m02bv1_1c82aa36.png',
  vinylFlooring: '/assets/aistudio/Gemini_Generated_Image_ldhbm7ldhbm7ldhb_3a2cb41b.png',
} as const;

export type FilterCategory = 'all' | 'fabrics' | 'sofas' | 'mattresses' | 'flooring';

export interface SwatchOption {
  id: string;
  name: string;
  code: string;
  hex: string;
  texture: string;
}

export interface ProductItem {
  id: string;
  category: Exclude<FilterCategory, 'all'>;
  eyebrow: string;
  title: string;
  badge: string;
  badgeTone: 'dark' | 'light';
  description: string;
  image: string;
  imageAlt: string;
  leadTime: string;
  specs: { label: string; value: string }[];
  swatches: SwatchOption[];
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'upholstery-fabrics',
    category: 'fabrics',
    eyebrow: 'Fabrics',
    title: 'Textures, Weaves & Velvets',
    badge: '100k+ Rubs',
    badgeTone: 'light',
    description:
      'An extensive selection of premium upholstery fabrics in diverse colours, textures, patterns, and stain-resistant finishes to complement any interior style.',
    image: IMAGES.upholsteryFabrics,
    imageAlt: 'Curated upholstery fabrics in cream bouclé, terracotta weave, herringbone, and cognac swatches on travertine',
    leadTime: 'In stock · Cut-to-length dispatch in 24h',
    specs: [
      { label: 'Abrasion Resistance', value: '100,000+ Martindale' },
      { label: 'Roll Width', value: '140 cm (55 in)' },
      { label: 'Treatment', value: 'PFC-Free Stain Shield' },
      { label: 'Application', value: 'Residential & Contract Seating' },
    ],
    swatches: [
      { id: 'uf-boucle', name: 'Alabaster Bouclé', code: 'NF-104', hex: '#F3ECE2', texture: 'Looped Wool Blend' },
      { id: 'uf-marigold', name: 'Marigold Velvet', code: 'NF-218', hex: '#D98A16', texture: 'Matte Cotton Pile' },
      { id: 'uf-oat', name: 'Toasted Linen', code: 'NF-309', hex: '#C7B299', texture: 'Heavy Slub Weave' },
      { id: 'uf-espresso', name: 'Roasted Umber', code: 'NF-412', hex: '#4B3A2C', texture: 'Chenille Twill' },
    ],
  },
  {
    id: 'custom-sofas',
    category: 'sofas',
    eyebrow: 'Custom Sofas',
    title: 'Made-to-Order Seating',
    badge: 'Bespoke Fit',
    badgeTone: 'light',
    description:
      'Tailored sofa solutions built around your exact room dimensions, silhouette preferences, cushion firmness, and chosen upholstery.',
    image: IMAGES.customSofas,
    imageAlt: 'Bespoke curved modular sectional sofa in cream bouclé, terracotta weave, and saddle leather',
    leadTime: '3–4 weeks bespoke workshop build',
    specs: [
      { label: 'Frame Construction', value: 'Kiln-Dried Hardwood' },
      { label: 'Seat Core', value: '40 kg/m³ HR Foam + Feather Wrap' },
      { label: 'Custom Widths', value: '160 cm to 420 cm Modular' },
      { label: 'Frame Warranty', value: '10 Years Structural' },
    ],
    swatches: [
      { id: 'cs-cream', name: 'Ivory Shearling', code: 'SF-01', hex: '#EFE9DF', texture: 'Curved Sectional' },
      { id: 'cs-camel', name: 'Camel Suede', code: 'SF-04', hex: '#B4834E', texture: 'Tailored Track Arm' },
      { id: 'cs-slate', name: 'Mineral Slate', code: 'SF-09', hex: '#5D666D', texture: 'Deep Lounge Profile' },
      { id: 'cs-olive', name: 'Moss Mohair', code: 'SF-12', hex: '#6D7156', texture: 'Plinth Base' },
    ],
  },
  {
    id: 'custom-mattresses',
    category: 'mattresses',
    eyebrow: 'Mattresses',
    title: 'Precision Comfort & Sizing',
    badge: 'Any Dimension',
    badgeTone: 'light',
    description:
      'Custom-built mattresses combining ergonomic support, breathable quilting, and tailored firmness for residential bedrooms and hospitality suites.',
    image: IMAGES.customMattress,
    imageAlt: 'Custom bespoke dual-zone quilted mattress with leather handles on a timber platform',
    leadTime: '7–10 business days custom fabrication',
    specs: [
      { label: 'Support System', value: 'Zoned Pocket Spring + Latex' },
      { label: 'Thickness Options', value: '6 in, 8 in, 10 in, 12 in' },
      { label: 'Firmness Scale', value: 'Plush / Medium / Ortho Firm' },
      { label: 'Top Tick', value: 'Organic Bamboo Knit' },
    ],
    swatches: [
      { id: 'cm-plush', name: 'Cloud Euro-Top', code: 'MT-10', hex: '#FAF6F0', texture: 'Quilted Cashmere Knit' },
      { id: 'cm-ortho', name: 'Ortho Hybrid', code: 'MT-22', hex: '#E8DFD3', texture: 'Ventilated Border' },
      { id: 'cm-hotel', name: 'Hospitality Suite', code: 'MT-35', hex: '#D8CEBF', texture: 'Dual-Sided Support' },
    ],
  },
  {
    id: 'vinyl-flooring',
    category: 'flooring',
    eyebrow: 'Premium Vinyl Flooring',
    title: 'Modern Acoustic Planks',
    badge: '5.0 mm LVP',
    badgeTone: 'dark',
    description:
      'Stylish, waterproof, and versatile vinyl flooring engineered to transform modern homes, offices, and high-traffic commercial interiors.',
    image: IMAGES.vinylFlooring,
    imageAlt: 'Luxury vinyl flooring planks in herringbone oak, smoked walnut, and stone tile on travertine blocks',
    leadTime: 'In stock · Same-week site delivery',
    specs: [
      { label: 'Total Thickness', value: '5.0 mm (incl. IXPE Pad)' },
      { label: 'Wear Layer', value: '0.55 mm Commercial Grade' },
      { label: 'Water Resistance', value: '100% Waterproof SPC Core' },
      { label: 'Acoustic Rating', value: 'IIC 68 dB Sound Dampening' },
    ],
    swatches: [
      { id: 'vf-honey', name: 'Honey Oak Herringbone', code: 'LVP-401', hex: '#C6965E', texture: 'Embossed Register' },
      { id: 'vf-nordic', name: 'Nordic Ash', code: 'LVP-408', hex: '#D8CCB9', texture: 'Matte Wire-Brushed' },
      { id: 'vf-walnut', name: 'Smoked Walnut', code: 'LVP-415', hex: '#6E5039', texture: 'Deep Grain Finish' },
      { id: 'vf-travertine', name: 'Warm Travertine Tile', code: 'LVP-422', hex: '#E1D4C2', texture: 'Micro-Bevel Stone' },
    ],
  },
];

export const CLIENT_PROFILES = [
  { id: 'Homeowners', label: 'Homeowners', icon: 'home', note: 'Custom sofas, mattresses & vinyl flooring' },
  { id: 'Interior Designers', label: 'Interior Designers', icon: 'design_services', note: 'Curated fabric books & custom sofas' },
  { id: 'Architects', label: 'Architects', icon: 'architecture', note: 'Acoustic vinyl planks & contract specs' },
  { id: 'Furniture Manufacturers', label: 'Furniture Manufacturers', icon: 'chair', note: 'Bulk upholstery fabrics & tailored seating' },
  { id: 'Decorators', label: 'Decorators', icon: 'palette', note: 'Fine upholstery weaves, textures & velvets' },
  { id: 'Commercial Establishments', label: 'Commercial Establishments', icon: 'storefront', note: '100k+ rub fabrics, mattresses & LVP flooring' },
] as const;

export const OVERVIEW_PILLARS = [
  { label: 'Quality', icon: 'verified' },
  { label: 'Variety', icon: 'palette' },
  { label: 'Craftsmanship', icon: 'design_services' },
  { label: 'Satisfaction', icon: 'sentiment_satisfied' },
] as const;
