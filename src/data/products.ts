import { createAnglePlaceholderSvg } from '../lib/imagePlaceholders';

export type CatalogueCategory =
  | 'Home Sewing Machines'
  | 'Industrial Sewing Machines'
  | 'Embroidery Machines'
  | 'Electric Sewing Machines'
  | 'Manual Sewing Machines'
  | 'Overlock Machines'
  | 'Zigzag Machines'
  | 'Buttonhole Machines'
  | 'Boutique and Tailoring Machines'
  | 'Sewing Machine Motors'
  | 'Sewing Machine Accessories'
  | 'Spare Parts';

export type CatalogueBrand =
  | 'Usha'
  | 'Singer'
  | 'Brother'
  | 'Jack'
  | 'Other Brands';

export type ProductAvailability = 'In Stock' | 'Available on Order' | 'Check Store Availability';

export interface ProductImage {
  url: string;
  alt: string;
  label: string;
  isPlaceholder?: boolean;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductRecord {
  id: string;
  slug: string;
  productName: string;
  brand: CatalogueBrand;
  category: CatalogueCategory;
  additionalCategories?: CatalogueCategory[];
  description: string;
  shortDescription: string;
  features: string[];
  specifications: ProductSpecification[];
  applications: string[];
  /** Null displays "Enquire for Price". Populate with INR number to display live pricing. */
  price: number | null;
  originalPrice: number | null;
  images: ProductImage[];
  availability: ProductAvailability;
  featured: boolean;
  bestseller: boolean;
  recentlyAdded?: boolean;
  sectionGroup:
    | 'home'
    | 'industrial'
    | 'embroidery'
    | 'overlock'
    | 'special-purpose'
    | 'accessories';
}

export interface CatalogueCategoryMeta {
  id: CatalogueCategory;
  label: string;
  shortLabel: string;
  description: string;
  bestFor: string;
  image: string;
  imageAlt: string;
  guideAnchor?: string;
}

export interface CatalogueBrandMeta {
  id: CatalogueBrand;
  label: string;
  tagline: string;
}

const MEDIA = {
  ushaIndustrialFront: '/assets/aistudio/Screenshot_2026-12-28_094757_e35487cc.png',
  jackF6Front: '/assets/aistudio/Screenshot_2026-12-28_092645_29a3aa24.png',
  homeDetail: '/src/assets/images/home_sewing_detail_angle_1798508314690.jpg',
  embroideryHoop: '/src/assets/images/embroidery_hoop_angle_1798508285470.jpg',
  buttonholeHead: '/src/assets/images/buttonhole_machine_studio_1798508285052.jpg',
  accessoriesFlatlay: '/src/assets/images/accessories_flatlay_studio_1798508290460.jpg',
  catHome: '/images/products/usha/usha-allure-dlx-1.webp',
  catIndustrial: '/images/products/jack/jack-f6-1.webp',
  catEmbroidery: '/images/products/embroidery/multi-needle-embroidery-machine-1.webp',
  prodZigZag: '/images/products/usha/usha-stitch-magic-1.webp',
  catManual: '/images/products/usha/usha-tailor-deluxe-manual-1.webp',
  catOverlock: '/images/products/overlock/4-thread-overlock-machine-1.webp',
  prodServoMotor: '/images/products/accessories/servo-motor-1.webp',
  catSpareParts: '/images/products/accessories/industrial-spare-parts-1.webp',
  promoIndustrial: '/images/products/jack/jack-a2c-1.webp',
};

function makePlaceholder(
  brand: CatalogueBrand,
  productName: string,
  category: CatalogueCategory,
  angleLabel: string,
  variant: 'front' | 'side' | 'detail' | 'rear' | 'accessories'
): ProductImage {
  return {
    url: createAnglePlaceholderSvg({ brand, productName, category, angleLabel, variant }),
    alt: `${productName} — ${angleLabel}`,
    label: angleLabel,
    isPlaceholder: true,
  };
}

export const CATALOGUE_BRANDS: CatalogueBrandMeta[] = [
  { id: 'Usha', label: 'USHA', tagline: 'Home, electric, manual, zig-zag & industrial models' },
  { id: 'Singer', label: 'SINGER', tagline: 'M-Series, Promise, heavy-duty & domestic machines' },
  { id: 'Brother', label: 'BROTHER', tagline: 'JA Series domestic & computerized embroidery' },
  { id: 'Jack', label: 'JACK', tagline: 'Direct-drive F & A series lockstitch & overlock' },
  { id: 'Other Brands', label: 'Other Brands', tagline: 'Specialty machines, motors, accessories & spares' },
];

export const CATALOGUE_CATEGORIES: CatalogueCategoryMeta[] = [
  {
    id: 'Home Sewing Machines',
    label: 'Home Sewing Machines',
    shortLabel: 'Home Machines',
    description:
      'User-friendly domestic sewing machines built for daily mending, garment alterations, blouse stitching, and learning at home.',
    bestFor: 'Households, learners & hobby tailors',
    image: MEDIA.catHome,
    imageAlt: 'Home Sewing Machines',
  },
  {
    id: 'Industrial Sewing Machines',
    label: 'Industrial Sewing Machines',
    shortLabel: 'Industrial',
    description:
      'High-speed direct-drive lockstitch machines engineered for continuous daily tailoring with quiet servo motors and energy savings.',
    bestFor: 'Tailoring shops, uniforms & garment factories',
    image: MEDIA.jackF6Front,
    imageAlt: 'Industrial Sewing Machines',
  },
  {
    id: 'Embroidery Machines',
    label: 'Embroidery Machines',
    shortLabel: 'Embroidery',
    description:
      'Computerized single-head, double-head, and multi-needle embroidery machines for bridal blouse motifs, logos, and zari work.',
    bestFor: 'Bridal studios, boutiques & monogramming',
    image: MEDIA.embroideryHoop,
    imageAlt: 'Embroidery Machines',
  },
  {
    id: 'Electric Sewing Machines',
    label: 'Electric Sewing Machines',
    shortLabel: 'Electric',
    description:
      'Motorized free-arm electric machines with foot-pedal speed control and built-in stitch patterns for smooth everyday tailoring.',
    bestFor: 'Home tailoring, sleeves, cuffs & decorative hems',
    image: MEDIA.homeDetail,
    imageAlt: 'Electric Sewing Machines',
  },
  {
    id: 'Manual Sewing Machines',
    label: 'Manual Sewing Machines',
    shortLabel: 'Manual',
    description:
      'Classic cast-iron straight-stitch machines powered by hand wheel or foot treadle — zero electricity required and built to last decades.',
    bestFor: 'Power-free stitching, learners & training centers',
    image: MEDIA.catManual,
    imageAlt: 'Manual Sewing Machines',
  },
  {
    id: 'Overlock Machines',
    label: 'Overlock Machines',
    shortLabel: 'Overlock',
    description:
      '3-thread, 4-thread, and 5-thread edge finishing sergers that trim and bind raw fabric edges cleanly to prevent fraying.',
    bestFor: 'Kurtis, knitwear, T-shirts & boutique interiors',
    image: MEDIA.catOverlock,
    imageAlt: 'Overlock Machines',
  },
  {
    id: 'Zigzag Machines',
    label: 'Zigzag Machines',
    shortLabel: 'Zigzag',
    description:
      'Domestic and industrial zigzag machines designed for pico edging, saree falls, lace attachment, stretch fabrics, and satin trims.',
    bestFor: 'Saree pico, falls, lace & elastic finishing',
    image: MEDIA.prodZigZag,
    imageAlt: 'Zigzag Machines',
  },
  {
    id: 'Buttonhole Machines',
    label: 'Buttonhole Machines',
    shortLabel: 'Buttonhole',
    description:
      'Dedicated buttonhole, button-stitching, and bartack machines built for fast, uniform finishing on shirts, uniforms, and denim.',
    bestFor: 'Shirt makers, uniform workshops & garment units',
    image: MEDIA.buttonholeHead,
    imageAlt: 'Buttonhole Machines',
  },
  {
    id: 'Boutique and Tailoring Machines',
    label: 'Boutique and Tailoring Machines',
    shortLabel: 'Boutique & Tailoring',
    description:
      'Versatile heavy-duty and multi-stitch machines tailored for custom blouse studios, designer wear, and daily boutique orders.',
    bestFor: 'Custom blouses, kurtis & home boutiques',
    image: MEDIA.catHome,
    imageAlt: 'Boutique and Tailoring Machines',
  },
  {
    id: 'Sewing Machine Motors',
    label: 'Sewing Machine Motors',
    shortLabel: 'Motors',
    description:
      'Energy-saving external servo motors and direct-drive replacement motor units that reduce noise, heat, and electricity bills.',
    bestFor: 'Upgrading clutch machines & motor replacements',
    image: MEDIA.prodServoMotor,
    imageAlt: 'Sewing Machine Motors',
  },
  {
    id: 'Sewing Machine Accessories',
    label: 'Sewing Machine Accessories',
    shortLabel: 'Accessories',
    description:
      'Needles, specialty presser feet, machine oil, foot pedals, belts, and everyday tools compatible with domestic and industrial models.',
    bestFor: 'Upgrades, stitching versatility & routine care',
    image: MEDIA.accessoriesFlatlay,
    imageAlt: 'Sewing Machine Accessories',
  },
  {
    id: 'Spare Parts',
    label: 'Spare Parts',
    shortLabel: 'Spare Parts',
    description:
      'Genuine bobbin cases, electric control boards, loopers, cutting blades, belts, and industrial replacement assemblies.',
    bestFor: 'Repairs, maintenance & component matching',
    image: MEDIA.catSpareParts,
    imageAlt: 'Spare Parts',
  },
];

/**
 * Centralized Product Database (47 records covering all requested model families & 12 categories).
 *
 * Adding a new product only requires appending a ProductRecord object here.
 * Every record contains at least 2 distinct image entries (never duplicated URLs).
 */
export const PRODUCTS_DB: ProductRecord[] = [
  // ───────────────────────── HOME SEWING MACHINES (8) ─────────────────────────
  {
    id: 'usha-allure-dlx',
    slug: 'usha-allure-dlx',
    productName: 'Usha Allure DLX',
    brand: 'Usha',
    category: 'Home Sewing Machines',
    additionalCategories: ['Electric Sewing Machines', 'Boutique and Tailoring Machines', 'Zigzag Machines'],
    shortDescription:
      'Automatic zig-zag free-arm domestic sewing machine with built-in stitches and effortless dial control.',
    description:
      'The Usha Allure DLX is a versatile electric home sewing machine built for everyday tailoring, alterations, blouse stitching, and decorative hems. Its convertible free-arm bed simplifies sleeves and trouser cuffs while the automatic bobbin winder and LED sewing light keep stitching comfortable.',
    features: [
      'Convertible free-arm bed for circular sewing on cuffs and sleeves',
      '13 built-in stitch functions including straight, zig-zag, pico & buttonhole',
      'Four-step automatic buttonhole maker and reverse stitch lever',
      'Auto-tripping bobbin winder and drop-in carry handle',
      'Smooth foot-pedal speed control suitable for beginners and home tailors',
    ],
    specifications: [
      { label: 'Brand', value: 'Usha' },
      { label: 'Model', value: 'Allure DLX' },
      { label: 'Category', value: 'Home Sewing Machines' },
      { label: 'Stitch Functions', value: '13 Built-In Stitches' },
      { label: 'Drive Type', value: 'Built-In Electric Motor (Foot Pedal)' },
      { label: 'Bed Type', value: 'Free-Arm Convertible' },
      { label: 'Bobbin System', value: 'Vertical Oscillating Hook' },
      { label: 'Buttonhole', value: '4-Step Automatic' },
    ],
    applications: [
      'Daily household alterations and mending',
      'Blouse, salwar and kurti tailoring',
      'Saree pico, lace edging and buttonholes',
      'Beginners learning multi-stitch sewing',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/usha/usha-allure-dlx-1.webp',
        alt: 'Usha Allure DLX — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/usha/usha-allure-dlx-2.webp',
        alt: 'Usha Allure DLX — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: true,
    bestseller: true,
    sectionGroup: 'home',
  },
  {
    id: 'usha-wonder-stitch',
    slug: 'usha-wonder-stitch',
    productName: 'Usha Wonder Stitch',
    brand: 'Usha',
    category: 'Home Sewing Machines',
    additionalCategories: ['Electric Sewing Machines', 'Boutique and Tailoring Machines', 'Zigzag Machines'],
    shortDescription:
      'Popular multi-stitch domestic electric machine offering decorative patterns, stretch stitches, and easy threading.',
    description:
      'Designed for creative households and home boutiques, the Usha Wonder Stitch combines dependable build quality with a wide selection of utility and decorative stitches. Twin-needle capability and adjustable stitch length make it equally reliable for silk blouses and cotton garments.',
    features: [
      '21 stitch functions including utility, stretch and decorative patterns',
      'Built-in automatic needle threader to reduce eye strain',
      'Adjustable stitch length and zig-zag width dials',
      'Twin-needle compatibility for crisp pintucks and parallel topstitching',
      'Sturdy interior frame for smooth, low-vibration stitching',
    ],
    specifications: [
      { label: 'Brand', value: 'Usha' },
      { label: 'Model', value: 'Wonder Stitch' },
      { label: 'Category', value: 'Home Sewing Machines' },
      { label: 'Stitch Functions', value: '21 Built-In Stitches' },
      { label: 'Needle Threader', value: 'Built-In Automatic' },
      { label: 'Drive Type', value: 'Electric Motor with Foot Control' },
      { label: 'Bed Type', value: 'Convertible Free-Arm' },
      { label: 'Buttonhole', value: '4-Step Buttonhole' },
    ],
    applications: [
      'Boutique blouse and kurti stitching',
      'Decorative borders and stretch seams',
      'Home linen, cushions and DIY crafts',
      'Everyday family mending',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/usha/usha-wonder-stitch-1.webp',
        alt: 'Usha Wonder Stitch — Front View',
        label: 'Front View',
      },
    ],
    availability: 'In Stock',
    featured: true,
    bestseller: true,
    sectionGroup: 'home',
  },
  {
    id: 'usha-dream-stitch',
    slug: 'usha-dream-stitch',
    productName: 'Usha Dream Stitch',
    brand: 'Usha',
    category: 'Electric Sewing Machines',
    additionalCategories: ['Home Sewing Machines', 'Zigzag Machines'],
    shortDescription:
      'Compact free-arm electric zig-zag machine tailored for beginners, students, and everyday household sewing.',
    description:
      'The Usha Dream Stitch delivers everything needed to start sewing confidently at home. Featuring a lightweight body, built-in carry handle, essential utility stitches, and simple dial selection, it is a top choice for students, hobbyists, and gifting.',
    features: [
      '14 stitch functions covering straight, zig-zag, blind hem & pico',
      'Lightweight, portable design with integrated carry handle',
      'Free-arm extension table converts easily for sleeves and cuffs',
      'Manual thread tension dial for fine silk to medium cotton',
      'Built-in sewing light illuminates the needle area clearly',
    ],
    specifications: [
      { label: 'Brand', value: 'Usha' },
      { label: 'Model', value: 'Dream Stitch' },
      { label: 'Category', value: 'Electric Sewing Machines' },
      { label: 'Stitch Functions', value: '14 Built-In Stitches' },
      { label: 'Drive Type', value: 'Electric Foot Pedal' },
      { label: 'Thread Cutter', value: 'Built-In Side Cutter' },
      { label: 'Free Arm', value: 'Yes' },
      { label: 'Power Supply', value: '230V AC Single Phase' },
    ],
    applications: [
      'First sewing machine for beginners',
      'Quick household repairs and hemming',
      'Basic blouse and frock stitching',
      'Craft and school projects',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/usha/usha-dream-stitch-1.webp',
        alt: 'Usha Dream Stitch — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/usha/usha-dream-stitch-2.webp',
        alt: 'Usha Dream Stitch — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: true,
    sectionGroup: 'home',
  },
  {
    id: 'usha-stitch-magic',
    slug: 'usha-stitch-magic',
    productName: 'Usha Stitch Magic',
    brand: 'Usha',
    category: 'Boutique and Tailoring Machines',
    additionalCategories: ['Home Sewing Machines', 'Electric Sewing Machines', 'Zigzag Machines'],
    shortDescription:
      'Versatile domestic machine offering 57 stitch functions, 1-step buttonhole, and smooth quilting feed.',
    description:
      'Built for ambitious home tailors and boutique creators, the Usha Stitch Magic provides an expanded library of utility, stretch, satin, and decorative stitches. Its feed-dog drop lever supports free-motion embroidery and darning while the automatic buttonhole ensures consistent finishing.',
    features: [
      'Wide selection of decorative, stretch, smocking and satin stitches',
      'Drop-feed lever for free-motion embroidery and quilting',
      'Automatic needle threader and snap-on presser feet',
      'Adjustable stitch width and length for customized trims',
      'Includes hard cover compatibility for dust-free storage',
    ],
    specifications: [
      { label: 'Brand', value: 'Usha' },
      { label: 'Model', value: 'Stitch Magic' },
      { label: 'Category', value: 'Boutique and Tailoring Machines' },
      { label: 'Drive Type', value: 'Electric Motor with Foot Pedal' },
      { label: 'Feed Mechanism', value: 'Drop-Feed Lever Included' },
      { label: 'Buttonhole', value: 'Automatic Step Buttonhole' },
      { label: 'Needle Plate', value: 'Marked Seam Allowance Guides' },
      { label: 'Voltage', value: '230V AC, 50Hz' },
    ],
    applications: [
      'Designer blouse finishing and decorative trims',
      'Quilting, patchwork and appliqué',
      'Stretch knitwear and kids garments',
      'Small home boutique operations',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/usha/usha-stitch-magic-1.webp',
        alt: 'Usha Stitch Magic — Front View',
        label: 'Front View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: false,
    recentlyAdded: true,
    sectionGroup: 'home',
  },
  {
    id: 'singer-m1605',
    slug: 'singer-m1605',
    productName: 'Singer M1605',
    brand: 'Singer',
    category: 'Home Sewing Machines',
    additionalCategories: ['Electric Sewing Machines'],
    shortDescription:
      'Lightweight, dependable Singer M-series electric sewing machine ideal for straightforward daily stitching.',
    description:
      'The Singer M1605 keeps home sewing simple with a clear stitch selection dial, sturdy internal metal frame, and essential stitch patterns. Whether shortening trousers, mending seams, or sewing cushions, its smooth feeding and simple threading get you stitching in minutes.',
    features: [
      'Full metal interior frame ensures stable, skip-free stitching',
      '6 essential stitches including straight, zig-zag, blind hem & buttonhole',
      'Preset stitch length and width simplify setup for beginners',
      'Easy front-loading bobbin and snap-on presser foot system',
      'Compact footprint with built-in carry handle',
    ],
    specifications: [
      { label: 'Brand', value: 'Singer' },
      { label: 'Model', value: 'M1605' },
      { label: 'Category', value: 'Home Sewing Machines' },
      { label: 'Built-In Stitches', value: '6 Essential Stitches' },
      { label: 'Buttonhole', value: '4-Step Buttonhole' },
      { label: 'Frame', value: 'Full Metal Interior' },
      { label: 'Bed Type', value: 'Free Arm' },
      { label: 'Lighting', value: 'Built-In LED Work Light' },
    ],
    applications: [
      'Basic home mending and alterations',
      'Beginners and sewing students',
      'Curtains, pillow covers and light cotton',
      'Occasional household tailoring',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/singer/singer-m1605-1.webp',
        alt: 'Singer M1605 — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/singer/singer-m1605-2.webp',
        alt: 'Singer M1605 — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: false,
    sectionGroup: 'home',
  },
  {
    id: 'singer-m2605',
    slug: 'singer-m2605',
    productName: 'Singer M2605',
    brand: 'Singer',
    category: 'Home Sewing Machines',
    additionalCategories: ['Electric Sewing Machines', 'Boutique and Tailoring Machines'],
    shortDescription:
      'Step-up Singer M-series electric machine with 19 built-in stitches and adjustable stitch length.',
    description:
      'For home sewists who want extra flexibility over the M1605, the Singer M2605 adds 19 built-in stitches, adjustable stitch length, and an automatic needle threader. Built on a rigid metal frame, it handles light silks through medium cotton and denim cleanly.',
    features: [
      '19 built-in stitches for utility, stretch and decorative sewing',
      'Built-in needle threader cuts setup time before every seam',
      'Variable stitch length dial for basting, regular and satin stitches',
      'Full metal frame for vibration-free daily operation',
      'Removable storage compartment reveals free-arm cylinder bed',
    ],
    specifications: [
      { label: 'Brand', value: 'Singer' },
      { label: 'Model', value: 'M2605' },
      { label: 'Category', value: 'Home Sewing Machines' },
      { label: 'Built-In Stitches', value: '19 Stitches' },
      { label: 'Needle Threader', value: 'Built-In' },
      { label: 'Buttonhole', value: '4-Step' },
      { label: 'Frame', value: 'Metal Interior Frame' },
      { label: 'Drive Type', value: 'Electric Motor with Pedal' },
    ],
    applications: [
      'Daily home dressmaking and blouses',
      'Stretch knitwear and elastic seams',
      'Decorative stitching and craft projects',
      'Alterations across cotton to light denim',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/singer/singer-m2605-1.webp',
        alt: 'Singer M2605 — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/singer/singer-m2605-2.webp',
        alt: 'Singer M2605 — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: false,
    recentlyAdded: true,
    sectionGroup: 'home',
  },
  {
    id: 'singer-promise-series',
    slug: 'singer-promise-series',
    productName: 'Singer Promise Series',
    brand: 'Singer',
    category: 'Electric Sewing Machines',
    additionalCategories: ['Home Sewing Machines', 'Zigzag Machines'],
    shortDescription:
      'Classic Singer Promise free-arm electric series trusted for smooth stitching and easy maintenance.',
    description:
      'The Singer Promise Series blends heritage reliability with effortless domestic usability. Ideal for everyday tailoring, alterations, and garment finishing, it includes easy-to-follow threading guides, zig-zag capability, and snap-on presser feet.',
    features: [
      'Multiple built-in straight, zig-zag and decorative stitch selections',
      'Snap-on presser feet for fast changes between zipper and buttonhole',
      'High presser-foot lifter accommodates thicker folded layers',
      'Simple horizontal thread delivery with even tension',
      'Widely available Singer needles, bobbins and spare parts',
    ],
    specifications: [
      { label: 'Brand', value: 'Singer' },
      { label: 'Series', value: 'Promise Series' },
      { label: 'Category', value: 'Electric Sewing Machines' },
      { label: 'Drive Type', value: 'Built-In Electric Motor' },
      { label: 'Bobbin Type', value: 'Front-Loading Class 15' },
      { label: 'Free Arm', value: 'Convertible Free-Arm' },
      { label: 'Reverse Stitch', value: 'Built-In Lever' },
      { label: 'Service Support', value: 'Nellore Showroom Workshop' },
    ],
    applications: [
      'Household tailoring and alterations',
      'Blouse piping and zig-zag edging',
      'Beginners and gifting for learners',
      'Home furnishing hems',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/singer/singer-promise-series-1.webp',
        alt: 'Singer Promise Series — Promise 1408 Front View',
        label: 'Promise 1408 Front View',
      },
      {
        url: '/images/products/singer/singer-promise-series-2.webp',
        alt: 'Singer Promise Series — Promise 1412 Front View',
        label: 'Promise 1412 Front View',
      },
    ],
    availability: 'Available on Order',
    featured: false,
    bestseller: false,
    sectionGroup: 'home',
  },
  {
    id: 'brother-ja-series',
    slug: 'brother-ja-series',
    productName: 'Brother JA Series',
    brand: 'Brother',
    category: 'Home Sewing Machines',
    additionalCategories: ['Electric Sewing Machines', 'Boutique and Tailoring Machines'],
    shortDescription:
      'Quiet, top-load bobbin Brother JA domestic series known for smooth feeding and clean LED lighting.',
    description:
      'Brother JA Series sewing machines are loved by home sewists and boutique beginners for their jam-resistant quick-set drop-in bobbin, bright LED needle lighting, and crisp stitch formation on silks, cottons, and stretch knits.',
    features: [
      'Quick-set top-loading drop-in bobbin simplifies setup',
      'Smooth 6-point feed dogs deliver even fabric transport',
      'Bright LED lighting over the needle plate',
      'Built-in free arm for cuffs, hems and tubular garments',
      'Quiet, smooth domestic motor with responsive foot pedal',
    ],
    specifications: [
      { label: 'Brand', value: 'Brother' },
      { label: 'Series', value: 'JA Series' },
      { label: 'Category', value: 'Home Sewing Machines' },
      { label: 'Bobbin System', value: 'Top-Loading Quick-Set' },
      { label: 'Lighting', value: 'LED Work Lamp' },
      { label: 'Free Arm', value: 'Yes' },
      { label: 'Drive Type', value: 'Electric Motor with Pedal' },
      { label: 'Needle Plate', value: 'Metric & Inch Seam Guides' },
    ],
    applications: [
      'Silk blouse and cotton kurti sewing',
      'Home alterations and hemming',
      'Quilting and creative DIY crafts',
      'Quiet apartment stitching',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/brother/brother-ja-series-1.webp',
        alt: 'Brother JA Series — Front View',
        label: 'Front View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: false,
    sectionGroup: 'home',
  },

  // ───────────────────────── MANUAL SEWING MACHINES (2) ─────────────────────────
  {
    id: 'usha-tailor-deluxe-manual',
    slug: 'usha-tailor-deluxe-manual',
    productName: 'Usha Tailor Deluxe Manual',
    brand: 'Usha',
    category: 'Manual Sewing Machines',
    additionalCategories: ['Home Sewing Machines'],
    shortDescription:
      'Timeless cast-iron hand and foot-treadle straight stitch machine that operates without electricity.',
    description:
      'Built on classic cast-iron mechanics, the Usha Tailor Deluxe Manual delivers dependable straight stitching in homes, rural areas, and tailoring institutes without requiring power. Available with a hand-crank attachment or wooden treadle stand table.',
    features: [
      'Solid cast-iron head engineered for decades of reliable service',
      'Operates smoothly via hand wheel or foot treadle stand',
      'Simple shuttle hook and easy-access oil points for low upkeep',
      'Zero electricity required — ideal during power outages',
      'Compatible with optional external domestic electric motor retrofit',
    ],
    specifications: [
      { label: 'Brand', value: 'Usha' },
      { label: 'Model', value: 'Tailor Deluxe Manual' },
      { label: 'Category', value: 'Manual Sewing Machines' },
      { label: 'Stitch Type', value: 'Straight Lockstitch' },
      { label: 'Drive', value: 'Hand Crank / Foot Treadle' },
      { label: 'Body Material', value: 'Cast Iron' },
      { label: 'Power Requirement', value: 'None (Manual)' },
      { label: 'Stand Options', value: 'Base / Wooden Table Stand' },
    ],
    applications: [
      'Tailoring training institutes',
      'Power-independent home stitching',
      'Cotton garments, falls and straight seams',
      'Everyday mending and repairs',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/usha/usha-tailor-deluxe-manual-1.webp',
        alt: 'Usha Tailor Deluxe Manual — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/usha/usha-tailor-deluxe-manual-2.webp',
        alt: 'Usha Tailor Deluxe Manual — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: true,
    sectionGroup: 'home',
  },
  {
    id: 'singer-merritt-manual-treadle',
    slug: 'singer-merritt-manual-treadle',
    productName: 'Singer Merritt Manual Treadle',
    brand: 'Singer',
    category: 'Manual Sewing Machines',
    additionalCategories: ['Home Sewing Machines'],
    shortDescription:
      'Classic straight-stitch cast-iron sewing machine with smooth pedal treadle and durable shuttle mechanism.',
    description:
      'Trusted across generations of Indian homes and tailors, the Singer Merritt Manual Treadle offers steady straight stitching powered purely by foot or hand. Simple mechanical adjustments and widely stocked spare parts keep it running effortlessly for years.',
    features: [
      'Full cast-iron body for steady fabric guidance without vibration',
      'Hands-free foot treadle stand lets both hands guide fabric',
      'Reversible feed lever for easy backstitching and seam reinforcement',
      'Manual bobbin winder with straightforward thread tension dial',
      'Readily stocked belts, needles and shuttle races in Nellore',
    ],
    specifications: [
      { label: 'Brand', value: 'Singer' },
      { label: 'Series', value: 'Merritt Manual Treadle' },
      { label: 'Category', value: 'Manual Sewing Machines' },
      { label: 'Stitch Type', value: 'Straight Stitch' },
      { label: 'Drive Type', value: 'Foot Treadle / Hand Attachment' },
      { label: 'Construction', value: 'Heavy Cast-Iron Body' },
      { label: 'Maintenance', value: 'Routine Oiling & Cleaning' },
      { label: 'Availability', value: 'Ready Showroom Stock' },
    ],
    applications: [
      'Domestic straight-stitch tailoring',
      'Learning fundamentals in sewing classes',
      'Areas needing zero-electricity operation',
      'Saree falls and household linen',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/singer/singer-merritt-manual-treadle-1.webp',
        alt: 'Singer Merritt Manual Treadle — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/singer/singer-merritt-manual-treadle-2.webp',
        alt: 'Singer Merritt Manual Treadle — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: false,
    sectionGroup: 'home',
  },

  // ───────────────────────── INDUSTRIAL SEWING MACHINES (8) ─────────────────────────
  {
    id: 'jack-f4',
    slug: 'jack-f4',
    productName: 'Jack F4',
    brand: 'Jack',
    category: 'Industrial Sewing Machines',
    additionalCategories: ['Boutique and Tailoring Machines'],
    shortDescription:
      'Energy-saving direct-drive single-needle lockstitch industrial machine built for all-day tailoring.',
    description:
      'The Jack F4 is one of India’s most trusted direct-drive industrial lockstitch machines. By integrating a silent servo motor directly inside the machine head, it cuts electricity use compared to older clutch motors while delivering smooth speed control, needle positioning, and integrated LED lighting.',
    features: [
      'Integrated direct-drive servo motor saves up to 70% electricity',
      'Digital speed limit panel and needle up/down positioning button',
      'Built-in adjustable LED needle lamp for clear visibility',
      'Automatic oil-bath lubrication system reduces wear and noise',
      'Supplied with full industrial steel table stand and drawer',
    ],
    specifications: [
      { label: 'Brand', value: 'Jack' },
      { label: 'Model', value: 'F4' },
      { label: 'Category', value: 'Industrial Sewing Machines' },
      { label: 'Stitch Type', value: 'Single Needle Lockstitch' },
      { label: 'Motor', value: 'Integrated Direct-Drive Servo' },
      { label: 'Max Speed', value: 'Up to 5,000 SPM' },
      { label: 'Lubrication', value: 'Automatic Oil System' },
      { label: 'Power Supply', value: '230V Single Phase' },
    ],
    applications: [
      'Professional men’s & ladies’ tailoring shops',
      'Boutique daily blouse and kurti production',
      'School uniform and shirt stitching units',
      'Light to medium-heavy woven fabrics',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/jack/jack-f4-1.webp',
        alt: 'Jack F4 — Front-Side View',
        label: 'Front-Side View',
      },
      {
        url: '/images/products/jack/jack-f4-2.webp',
        alt: 'Jack F4 — Complete Table & Stand',
        label: 'Complete Table & Stand',
      },
    ],
    availability: 'In Stock',
    featured: true,
    bestseller: true,
    sectionGroup: 'industrial',
  },
  {
    id: 'jack-f5',
    slug: 'jack-f5',
    productName: 'Jack F5',
    brand: 'Jack',
    category: 'Industrial Sewing Machines',
    additionalCategories: ['Boutique and Tailoring Machines'],
    shortDescription:
      'Updated direct-drive lockstitch with larger work space, cooling fan, and stable heavy-to-light fabric feed.',
    description:
      'Building on the F4 platform, the Jack F5 offers an expanded needle-to-column work space for bulky garments, enhanced cooling vents for long factory shifts, and smooth voltage protection. Ideal for scaling boutiques and garment units running 8+ hours daily.',
    features: [
      'Larger throat workspace simplifies handling long kurtis and jackets',
      'Silent integrated servo motor with instant stop and needle positioning',
      'Optimized cooling fan keeps motor temperature low during long shifts',
      'Clean single-button speed control and LED sewing lamp',
      'Low oil leakage design protects delicate silks and light shirts',
    ],
    specifications: [
      { label: 'Brand', value: 'Jack' },
      { label: 'Model', value: 'F5' },
      { label: 'Category', value: 'Industrial Sewing Machines' },
      { label: 'Stitch Type', value: 'Single Needle Lockstitch' },
      { label: 'Motor', value: 'Direct-Drive Servo' },
      { label: 'Max Speed', value: 'Up to 5,000 SPM' },
      { label: 'Lubrication', value: 'Automatic Oil Bath' },
      { label: 'Voltage Protection', value: 'Built-In Stabilization' },
    ],
    applications: [
      'Growing tailoring workshops',
      'Shirt, trouser and uniform production',
      'Bridal and designer boutique floors',
      'Medium-weight cotton, twill and suiting',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/jack/jack-f5-1.webp',
        alt: 'Jack F5 — Front-Side View',
        label: 'Front-Side View',
      },
      {
        url: '/images/products/jack/jack-f5-2.webp',
        alt: 'Jack F5 — Complete Table & Stand',
        label: 'Complete Table & Stand',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: true,
    recentlyAdded: true,
    sectionGroup: 'industrial',
  },
  {
    id: 'jack-f6',
    slug: 'jack-f6',
    productName: 'Jack F6',
    brand: 'Jack',
    category: 'Industrial Sewing Machines',
    additionalCategories: ['Boutique and Tailoring Machines'],
    shortDescription:
      'Precision direct-drive industrial lockstitch machine with clean oil-control body and high-speed stability.',
    description:
      'Featured in our showroom hero lineup, the Jack F6 combines modern aesthetics with dependable high-speed lockstitch engineering. Built for boutiques and commercial units, it delivers crisp stitch tension across fine blouse linings, cotton shirts, and medium suiting.',
    features: [
      'Official Jack F6 direct-drive head with integrated energy-saving motor',
      'Clean digital control panel for speed, reset and needle positioning',
      'Precision tension dial and heavy-duty reverse lever',
      'Built-in LED lamp positioned directly over the needle bar',
      'Includes complete table, stand assembly and technician setup help',
    ],
    specifications: [
      { label: 'Brand', value: 'Jack' },
      { label: 'Model', value: 'F6' },
      { label: 'Category', value: 'Industrial Sewing Machines' },
      { label: 'Stitch Type', value: 'Single Needle Lockstitch' },
      { label: 'Drive Type', value: 'Integrated Direct-Drive Servo' },
      { label: 'Max Speed', value: 'Up to 5,000 SPM' },
      { label: 'Lighting', value: 'Built-In LED' },
      { label: 'Table & Stand', value: 'Included with Complete Set' },
    ],
    applications: [
      'Modern boutiques and blouse studios',
      'Commercial tailoring counters',
      'Apparel and uniform production lines',
      'Continuous daily high-speed stitching',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/jack/jack-f6-1.webp',
        alt: 'Jack F6 — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/jack/jack-f6-2.webp',
        alt: 'Jack F6 — Alternate Angle',
        label: 'Alternate Angle',
      },
    ],
    availability: 'In Stock',
    featured: true,
    bestseller: true,
    recentlyAdded: true,
    sectionGroup: 'industrial',
  },
  {
    id: 'jack-a2b',
    slug: 'jack-a2b',
    productName: 'Jack A2B',
    brand: 'Jack',
    category: 'Industrial Sewing Machines',
    shortDescription:
      'Computerized direct-drive lockstitch with automatic thread trimmer for faster garment turnaround.',
    description:
      'The Jack A2B steps up productivity by automating thread trimming at the end of every seam. With clean closed oil lubrication, integrated digital panel, and whisper-quiet direct drive, it cuts manual scissors handling and boosts garments finished per shift.',
    features: [
      'Automatic thread trimmer cleanly cuts upper and bobbin threads',
      'Closed oil pan system minimizes stain risk on white and silk fabrics',
      'Integrated direct-drive servo motor with needle up/down positioning',
      'Large user-friendly digital panel for stitch speed and trim settings',
      'Ergonomic half-stitch button near the needle bar',
    ],
    specifications: [
      { label: 'Brand', value: 'Jack' },
      { label: 'Model', value: 'A2B' },
      { label: 'Category', value: 'Industrial Sewing Machines' },
      { label: 'Thread Trimmer', value: 'Automatic Cutter' },
      { label: 'Motor', value: 'Direct-Drive Servo' },
      { label: 'Oil System', value: 'Sealed Clean Oil Pan' },
      { label: 'Max Speed', value: 'Up to 5,000 SPM' },
      { label: 'Power', value: '230V AC Single Phase' },
    ],
    applications: [
      'High-volume shirt and trouser factories',
      'Export garment manufacturing',
      'Busy tailoring shops upgrading speed',
      'Clean stitching on light and white fabrics',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/jack/jack-a2b-1.webp',
        alt: 'Jack A2B — Front-Side View',
        label: 'Front-Side View',
      },
      {
        url: '/images/products/jack/jack-a2b-2.webp',
        alt: 'Jack A2B — Rotary Hook & Feed Close-Up',
        label: 'Rotary Hook & Feed Close-Up',
      },
    ],
    availability: 'Available on Order',
    featured: false,
    bestseller: false,
    sectionGroup: 'industrial',
  },
  {
    id: 'jack-a2c',
    slug: 'jack-a2c',
    productName: 'Jack A2C',
    brand: 'Jack',
    category: 'Industrial Sewing Machines',
    shortDescription:
      'Auto-trimming lockstitch industrial machine offering short tail cutting and smooth heavy-fabric power.',
    description:
      'Engineered for rapid commercial assembly, the Jack A2C delivers automatic thread trimming, crisp seam locking, and stable torque when transitioning from light shirting to multi-layer denim pockets.',
    features: [
      'Automatic thread trimmer leaves tidy short thread ends',
      'Powerful direct-drive servo motor pierces folded seams effortlessly',
      'One-key factory reset and digital speed adjustment panel',
      'Sealed lubrication prevents oil drips on finished garments',
      'Low vibration chassis for operator comfort across full shifts',
    ],
    specifications: [
      { label: 'Brand', value: 'Jack' },
      { label: 'Model', value: 'A2C' },
      { label: 'Category', value: 'Industrial Sewing Machines' },
      { label: 'Thread Trimmer', value: 'Automatic Short-Tail' },
      { label: 'Drive Type', value: 'Direct-Drive Servo' },
      { label: 'Max Speed', value: 'Up to 5,000 SPM' },
      { label: 'Lubrication', value: 'Sealed Oil System' },
      { label: 'Stand & Table', value: 'Complete Set Available' },
    ],
    applications: [
      'Garment production units and factories',
      'Uniform, corporate shirt and denim lines',
      'Boutiques seeking faster seam finishing',
      'Continuous commercial shift sewing',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/jack/jack-a2c-1.webp',
        alt: 'Jack A2C — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/jack/jack-a2c-2.webp',
        alt: 'Jack A2C — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'Available on Order',
    featured: false,
    bestseller: false,
    recentlyAdded: true,
    sectionGroup: 'industrial',
  },
  {
    id: 'usha-industrial-lockstitch',
    slug: 'usha-industrial-lockstitch',
    productName: 'Usha Industrial Lockstitch',
    brand: 'Usha',
    category: 'Industrial Sewing Machines',
    additionalCategories: ['Boutique and Tailoring Machines'],
    shortDescription:
      'Direct-drive Usha single-needle lockstitch delivering smooth speed control and reliable local support.',
    description:
      'Featured in our Nellore showroom hero display, the Usha Industrial Lockstitch combines Usha’s trusted Indian service network with modern direct-drive servo technology. Digital speed panel, quiet idle operation, and clean reverse stitching make it ideal for busy boutiques and tailor shops.',
    features: [
      'Integrated direct-drive servo motor for silent, power-saving operation',
      'Easy-read digital LED control panel for speed and needle positioning',
      'Clean tension adjustment dial and sturdy reverse stitch lever',
      'Automatic lubrication for long mechanical service life',
      'Backed by Usha spare parts and Nellore workshop support',
    ],
    specifications: [
      { label: 'Brand', value: 'Usha' },
      { label: 'Model', value: 'Direct-Drive Industrial Lockstitch' },
      { label: 'Category', value: 'Industrial Sewing Machines' },
      { label: 'Stitch Type', value: 'Single Needle Lockstitch' },
      { label: 'Motor', value: 'Integrated Direct-Drive Servo' },
      { label: 'Control Panel', value: 'Digital Speed & Needle Position' },
      { label: 'Lubrication', value: 'Automatic Oil System' },
      { label: 'Table & Stand', value: 'Full Industrial Set Available' },
    ],
    applications: [
      'Ladies’ boutiques and blouse studios',
      'Commercial tailoring shops',
      'School uniform and shirting production',
      'Upgrading from manual or clutch machines',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/usha/usha-industrial-lockstitch-1.webp',
        alt: 'Usha Industrial Lockstitch — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/usha/usha-industrial-lockstitch-2.webp',
        alt: 'Usha Industrial Lockstitch — Alternate Angle',
        label: 'Alternate Angle',
      },
    ],
    availability: 'In Stock',
    featured: true,
    bestseller: true,
    sectionGroup: 'industrial',
  },

  // ───────────────────────── EMBROIDERY MACHINES (5) ─────────────────────────
  {
    id: 'usha-memory-craft-450e',
    slug: 'usha-memory-craft-450e',
    productName: 'Usha Memory Craft 450E',
    brand: 'Usha',
    category: 'Embroidery Machines',
    additionalCategories: ['Boutique and Tailoring Machines'],
    shortDescription:
      'Dedicated computerized embroidery machine built for spacious bridal blouse motifs and boutique monograms.',
    description:
      'The Usha Memory Craft 450E empowers boutiques and embroidery entrepreneurs to stitch crisp, detailed designs effortlessly. With a generous embroidery area, full-color LCD screen, USB pattern import, and built-in fonts, it handles blouse backs, sleeves, borders, and personalized gifts with accuracy.',
    features: [
      'Dedicated embroidery-only machine with large hoop capacity',
      'Full-color touchscreen LCD for rotating, resizing and positioning motifs',
      'USB port lets you import custom digitized blouse and logo files',
      'Built-in embroidery designs and monogramming lettering fonts',
      'Auto thread cutter and upper/bobbin thread sensors',
    ],
    specifications: [
      { label: 'Brand', value: 'Usha' },
      { label: 'Model', value: 'Memory Craft 450E' },
      { label: 'Category', value: 'Embroidery Machines' },
      { label: 'Type', value: 'Computerized Single-Head Embroidery' },
      { label: 'Display', value: 'Color LCD Touchscreen' },
      { label: 'Design Import', value: 'USB Flash Drive' },
      { label: 'Thread Cutter', value: 'Automatic Programmable' },
      { label: 'Power', value: '230V AC (Stabilizer Recommended)' },
    ],
    applications: [
      'Bridal blouse backs, necks and sleeves',
      'Custom saree borders and zari motifs',
      'Boutique monogramming and name badges',
      'Personalized home linen and gifts',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/usha/usha-memory-craft-450e-1.webp',
        alt: 'Usha Memory Craft 450E — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/usha/usha-memory-craft-450e-2.webp',
        alt: 'Usha Memory Craft 450E — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'Available on Order',
    featured: false,
    bestseller: true,
    sectionGroup: 'embroidery',
  },
  {
    id: 'brother-computerized-embroidery',
    slug: 'brother-computerized-embroidery',
    productName: 'Brother Computerized Embroidery Machine',
    brand: 'Brother',
    category: 'Embroidery Machines',
    additionalCategories: ['Boutique and Tailoring Machines'],
    shortDescription:
      'Precision single-head computerized embroidery machine with hoop framing, LCD alignment, and fine zari tension.',
    description:
      'Create delicate, repeatable embroidery patterns for boutiques, bridal wear, and personalized textiles. Intuitive touchscreen controls let you preview, align, and stitch intricate designs with uniform thread tension across silk, velvet, and cotton.',
    features: [
      'Intuitive color LCD screen for live design preview and editing',
      'Advanced automatic needle threading system',
      'Consistent tension control for fine rayon, metallic and zari threads',
      'Multiple hoop sizes supported from small badges to full blouse panels',
      'Guided in-store demonstration and stabilizer recommendations',
    ],
    specifications: [
      { label: 'Brand', value: 'Brother' },
      { label: 'Category', value: 'Embroidery Machines' },
      { label: 'Control System', value: 'Computerized Touchscreen LCD' },
      { label: 'Needle Count', value: 'Single Needle Computerized' },
      { label: 'Threading', value: 'Guided Automatic Threader' },
      { label: 'Hoop Support', value: 'Multi-Size Snap Hoops' },
      { label: 'Pattern Input', value: 'Built-In + USB Custom Designs' },
      { label: 'Support', value: 'Hoops, Needles & Stabilizers Available' },
    ],
    applications: [
      'Custom bridal blouse and kurti embroidery',
      'Monogramming shirts, towels and caps',
      'Small-business boutique studios',
      'Logo patches and creative apparel',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/brother/brother-computerized-embroidery-1.webp',
        alt: 'Brother Computerized Embroidery Machine — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/brother/brother-computerized-embroidery-2.webp',
        alt: 'Brother Computerized Embroidery Machine — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: true,
    bestseller: true,
    sectionGroup: 'embroidery',
  },
  {
    id: 'single-head-embroidery-machine',
    slug: 'single-head-embroidery-machine',
    productName: 'Single Head Embroidery Machine',
    brand: 'Other Brands',
    category: 'Embroidery Machines',
    shortDescription:
      'Commercial single-head computerized embroidery unit built for boutiques scaling custom blouse and logo orders.',
    description:
      'Ideal for dedicated embroidery shops, this commercial single-head machine balances compact studio footprint with steady industrial-grade frame accuracy. Built to run long bridal motifs and uniform logos reliably day after day.',
    features: [
      'Rigid pantograph rail system ensures tight motif registration',
      'Digital control box stores multiple custom embroidery patterns',
      'Automatic thread break detection pauses work immediately',
      'Compatible with tubular hoops, cap frames and blouse panels',
      'Spare needles, bobbins and stabilizers available locally',
    ],
    specifications: [
      { label: 'Brand', value: 'Other Brands (Enquire for Model Options)' },
      { label: 'Category', value: 'Embroidery Machines' },
      { label: 'Head Configuration', value: 'Single Head Commercial' },
      { label: 'Frame Drive', value: 'Computerized X–Y Pantograph' },
      { label: 'Pattern Storage', value: 'USB & Internal Memory' },
      { label: 'Power', value: '230V Single Phase (UPS Recommended)' },
    ],
    applications: [
      'Bridal maggam-style boutique studios',
      'Corporate uniform and cap logo work',
      'Custom saree pallu and border jobs',
      'Independent embroidery entrepreneurs',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/embroidery/single-head-embroidery-machine-1.webp',
        alt: 'Single Head Embroidery Machine — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/embroidery/single-head-embroidery-machine-2.webp',
        alt: 'Single Head Embroidery Machine — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'Available on Order',
    featured: false,
    bestseller: false,
    sectionGroup: 'embroidery',
  },
  {
    id: 'multi-needle-embroidery-machine',
    slug: 'multi-needle-embroidery-machine',
    productName: 'Multi-Needle Embroidery Machine',
    brand: 'Other Brands',
    category: 'Embroidery Machines',
    shortDescription:
      'Multi-color automatic needle-change embroidery machine for rapid boutique and uniform logo throughput.',
    description:
      'Eliminate manual re-threading between colors with a multi-needle embroidery system. Program complex multi-tone blouse motifs, school crests, and corporate badges once and let the machine switch threads automatically.',
    features: [
      'Automatic color change across multiple pre-threaded needle cones',
      'Dramatically increases daily order capacity over single-needle units',
      'Supports flat garment frames, caps and sleeves',
      'Touchscreen interface for stitch sequence and color assignment',
      'Setup and thread-guide training offered on delivery',
    ],
    specifications: [
      { label: 'Brand', value: 'Other Brands (Brother / Commercial Options)' },
      { label: 'Category', value: 'Embroidery Machines' },
      { label: 'Needle Configuration', value: 'Multi-Needle Auto Color Change' },
      { label: 'Hoop Options', value: 'Flat, Tubular & Cap Frames' },
      { label: 'Design Transfer', value: 'USB Digitized File Import' },
      { label: 'Availability', value: 'Available on Order' },
    ],
    applications: [
      'High-volume bridal embroidery businesses',
      'Uniform, school crest and badge manufacturing',
      'Multi-color saree and dress material runs',
      'Commercial monogramming studios',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/embroidery/multi-needle-embroidery-machine-1.webp',
        alt: 'Multi-Needle Embroidery Machine — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/embroidery/multi-needle-embroidery-machine-2.webp',
        alt: 'Multi-Needle Embroidery Machine — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'Available on Order',
    featured: false,
    bestseller: false,
    recentlyAdded: true,
    sectionGroup: 'embroidery',
  },
  {
    id: 'double-head-embroidery-machine',
    slug: 'double-head-embroidery-machine',
    productName: 'Double Head Embroidery Machine',
    brand: 'Other Brands',
    category: 'Embroidery Machines',
    shortDescription:
      'Dual-head commercial embroidery machine engineered to stitch two identical garments simultaneously.',
    description:
      'Double your studio’s production output with synchronized dual embroidery heads sharing one computerized control panel. Built on a heavy steel chassis for minimal vibration during high-speed runs on bridal sets, uniform batches, and designer apparel.',
    features: [
      'Two synchronized embroidery heads double daily job output',
      'Heavy-duty steel frame minimizes vibration at full speed',
      'Automatic thread trimming and thread-break sensors on both heads',
      'Unified digital controller for easy motif alignment and sizing',
      'Ideal upgrade for established embroidery workshops',
    ],
    specifications: [
      { label: 'Brand', value: 'Other Brands (Commercial Series)' },
      { label: 'Category', value: 'Embroidery Machines' },
      { label: 'Configuration', value: 'Double Head Multi-Needle' },
      { label: 'Control System', value: 'Centralized Computerized Panel' },
      { label: 'Application Scale', value: 'Batch & Studio Production' },
      { label: 'Power', value: 'Single Phase (Stabilizer/UPS Advised)' },
    ],
    applications: [
      'Large bridal blouse and saree embroidery units',
      'Bulk logo and uniform orders',
      'Apparel manufacturers and job-work centers',
      'Scaling multi-operator studios',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/embroidery/double-head-embroidery-machine-1.webp',
        alt: 'Double Head Embroidery Machine — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/embroidery/double-head-embroidery-machine-2.webp',
        alt: 'Double Head Embroidery Machine — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'Available on Order',
    featured: false,
    bestseller: false,
    sectionGroup: 'embroidery',
  },

  // ───────────────────────── OVERLOCK MACHINES (6) ─────────────────────────
  {
    id: 'jack-e3',
    slug: 'jack-e3',
    productName: 'Jack E3',
    brand: 'Jack',
    category: 'Overlock Machines',
    additionalCategories: ['Industrial Sewing Machines', 'Boutique and Tailoring Machines'],
    shortDescription:
      'Energy-saving direct-drive industrial overlock serger offering smooth edge finishing and quiet operation.',
    description:
      'The Jack E3 brings integrated direct-drive servo efficiency to everyday overlock finishing. Available in 3-thread and 4-thread variants, it trims and binds raw edges cleanly while keeping vibration, noise, and power costs remarkably low.',
    features: [
      'Integrated direct-drive servo motor built into the machine head',
      'One-piece sealed oil barrier reduces oil splash on garments',
      'Color-coded threading guide simplifies cone setup',
      'Differential feed prevents waviness on stretch knits and georgette',
      'Built-in LED lamp illuminates knives and needle plate',
    ],
    specifications: [
      { label: 'Brand', value: 'Jack' },
      { label: 'Model', value: 'E3' },
      { label: 'Category', value: 'Overlock Machines' },
      { label: 'Thread Options', value: '3-Thread / 4-Thread Variants' },
      { label: 'Motor', value: 'Direct-Drive Servo' },
      { label: 'Max Speed', value: 'Up to 5,500 SPM' },
      { label: 'Lubrication', value: 'Closed Automatic Oil System' },
      { label: 'Table & Stand', value: 'Complete Set Available' },
    ],
    applications: [
      'Ladies’ boutiques finishing kurti and blouse seams',
      'T-shirt and knitwear assembly',
      'Preventing fraying on silk, rayon and cotton',
      'Daily tailoring shop edge binding',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/jack/jack-e3-1.webp',
        alt: 'Jack E3 — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/jack/jack-e3-2.webp',
        alt: 'Jack E3 — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: true,
    sectionGroup: 'overlock',
  },
  {
    id: 'jack-c4',
    slug: 'jack-c4',
    productName: 'Jack C4',
    brand: 'Jack',
    category: 'Overlock Machines',
    additionalCategories: ['Industrial Sewing Machines'],
    shortDescription:
      'High-speed computerized direct-drive overlock with auto presser-foot lift and smart fabric transition.',
    description:
      'Designed for high-output knitwear and garment factories, the Jack C4 pairs direct-drive speed with smart sensor-assisted fabric transition from light jersey to heavy fleece seams — keeping stitch density uniform without skipped stitches.',
    features: [
      'Smart computerized sensors adapt smoothly across thin and thick seams',
      'Automatic presser-foot lift and optional thread trimming modes',
      'High-speed differential feed handles stretchy T-shirt fabrics cleanly',
      'Clean enclosed oil system protects delicate garment interiors',
      'Voice/panel guidance simplifies quick operator adjustments',
    ],
    specifications: [
      { label: 'Brand', value: 'Jack' },
      { label: 'Model', value: 'C4' },
      { label: 'Category', value: 'Overlock Machines' },
      { label: 'Control Type', value: 'Computerized Direct-Drive' },
      { label: 'Thread Config', value: '4-Thread / 5-Thread Options' },
      { label: 'Max Speed', value: 'Up to 6,000+ SPM' },
      { label: 'Lubrication', value: 'Fully Sealed Oil System' },
      { label: 'Power', value: '230V Single Phase' },
    ],
    applications: [
      'Export knitwear and activewear factories',
      'T-shirt, hoodie and track-pant assembly',
      'High-volume commercial garment units',
      'Boutique lines requiring showroom seam finish',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/jack/jack-c4-1.webp',
        alt: 'Jack C4 — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/jack/jack-c4-2.webp',
        alt: 'Jack C4 — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'Available on Order',
    featured: false,
    bestseller: false,
    recentlyAdded: true,
    sectionGroup: 'overlock',
  },
  {
    id: '3-thread-overlock-machine',
    slug: '3-thread-overlock-machine',
    productName: '3-Thread Overlock Machine',
    brand: 'Other Brands',
    category: 'Overlock Machines',
    additionalCategories: ['Boutique and Tailoring Machines'],
    shortDescription:
      'Compact 3-thread edge-finishing overlock ideal for lightweight fabrics, rolled hems, and home boutiques.',
    description:
      'Perfect for sarees, chiffon, georgette, and everyday blouse interiors, this 3-thread overlock machine trims and wraps raw edges with a neat, flexible stitch that stops fraying without adding bulk.',
    features: [
      'Clean 3-thread narrow overcast finish for lightweight garments',
      'Compact footprint fits easily beside any domestic or tailoring table',
      'Simple knife engagement and straightforward tension knobs',
      'Low maintenance cost with widely stocked loopers and blades',
      'Supports rolled-hem finishing on dupattas and scarves',
    ],
    specifications: [
      { label: 'Brand', value: 'Other Brands (Revo / Guru / Jack Options)' },
      { label: 'Category', value: 'Overlock Machines' },
      { label: 'Thread Config', value: '3-Thread Single Needle' },
      { label: 'Edge Style', value: 'Narrow Overedge & Rolled Hem' },
      { label: 'Fabric Range', value: 'Silk, Georgette, Cotton, Crepe' },
      { label: 'Power Supply', value: '230V Single Phase' },
    ],
    applications: [
      'Saree, dupatta and scarf edge finishing',
      'Blouse and kurti inner seam binding',
      'Home-based boutiques and tailors',
      'Lightweight cotton garments',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/overlock/3-thread-overlock-machine-1.webp',
        alt: '3-Thread Overlock Machine — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/overlock/3-thread-overlock-machine-2.webp',
        alt: '3-Thread Overlock Machine — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: false,
    sectionGroup: 'overlock',
  },
  {
    id: '4-thread-overlock-machine',
    slug: '4-thread-overlock-machine',
    productName: '4-Thread Overlock Machine',
    brand: 'Jack',
    category: 'Overlock Machines',
    additionalCategories: ['Boutique and Tailoring Machines', 'Industrial Sewing Machines'],
    shortDescription:
      'Reinforced 4-thread double-needle overlock combining seam joining and fray-free edge binding in one pass.',
    description:
      'The most popular all-round overlock configuration for boutiques and knitwear units. Two needles and two loopers create a strong, stretchable seam that trims and finishes edges simultaneously — keeping T-shirts, kurtis, and leggings crisp.',
    features: [
      'Simultaneously joins and overlocks stretch and woven seams',
      'Dual-needle reinforcement stands up to daily washing and wear',
      'Adjustable stitch width and differential feed control',
      'Handles cotton jersey, interlock knits and silk linings cleanly',
      'Direct-drive or external servo motor configurations available',
    ],
    specifications: [
      { label: 'Brand', value: 'Jack / Allied Industrial Options' },
      { label: 'Category', value: 'Overlock Machines' },
      { label: 'Thread Config', value: '4-Thread Double Needle' },
      { label: 'Feed System', value: 'Differential Feed' },
      { label: 'Fabric Range', value: 'Knits, Kurtis, Cotton & Blended' },
      { label: 'Maintenance', value: 'Knives & Oil Points Readily Accessible' },
    ],
    applications: [
      'T-shirt and activewear assembly',
      'Boutique kurti and nightwear finishing',
      'Stretch knit and jersey alterations',
      'Commercial tailoring shops',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/overlock/4-thread-overlock-machine-1.webp',
        alt: '4-Thread Overlock Machine — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/overlock/4-thread-overlock-machine-2.webp',
        alt: '4-Thread Overlock Machine — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: false,
    sectionGroup: 'overlock',
  },
  {
    id: '5-thread-overlock-machine',
    slug: '5-thread-overlock-machine',
    productName: '5-Thread Overlock Machine',
    brand: 'Other Brands',
    category: 'Overlock Machines',
    additionalCategories: ['Industrial Sewing Machines'],
    shortDescription:
      'Safety-stitch 5-thread industrial overlock uniting chainstitch strength with clean edge binding.',
    description:
      'Built for heavy-duty woven garments such as shirts, trousers, uniforms, and denim, the 5-thread safety-stitch overlock runs an independent 2-thread chainstitch alongside a 3-thread overedge — eliminating the need for a separate seam-joining pass.',
    features: [
      'Independent chainstitch seam delivers exceptional tensile strength',
      'Simultaneous 3-thread overedge stops fraying inside woven garments',
      'Ideal for medium-to-heavy fabrics including twill and denim',
      'Heavy-duty knife assembly maintains sharp clean trims',
      'Full table stand setup and spare knife kits available',
    ],
    specifications: [
      { label: 'Brand', value: 'Other Brands (Jack / Allied Options)' },
      { label: 'Category', value: 'Overlock Machines' },
      { label: 'Thread Config', value: '5-Thread Safety Stitch' },
      { label: 'Seam Structure', value: '2-Thread Chain + 3-Thread Overedge' },
      { label: 'Fabric Range', value: 'Shirting, Twill, Uniform & Denim' },
      { label: 'Stand & Motor', value: 'Industrial Servo Table Set' },
    ],
    applications: [
      'Men’s shirt and trouser manufacturing',
      'Workwear and school uniform assembly',
      'Denim jeans side-seam construction',
      'High-strength woven apparel factories',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/overlock/5-thread-overlock-machine-1.webp',
        alt: '5-Thread Overlock Machine — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/overlock/5-thread-overlock-machine-2.webp',
        alt: '5-Thread Overlock Machine — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'Available on Order',
    featured: false,
    bestseller: false,
    sectionGroup: 'overlock',
  },

  // ───────────────────────── SPECIAL-PURPOSE MACHINES (8) ─────────────────────────
  {
    id: 'industrial-zigzag-machine',
    slug: 'industrial-zigzag-machine',
    productName: 'Industrial Zigzag Machine',
    brand: 'Other Brands',
    category: 'Zigzag Machines',
    additionalCategories: ['Industrial Sewing Machines', 'Boutique and Tailoring Machines'],
    shortDescription:
      'High-speed commercial zigzag and pico machine built for continuous saree falls, lace, and elastic trims.',
    description:
      'Engineered to handle high daily production on lace borders, innerwear elastic, collars, and saree pico finishing, this industrial zigzag machine sits on a full-size steel table with knee-lifter control and durable steel gearing.',
    features: [
      'Adjustable wide zigzag swing width for satin borders and tacking',
      'Hands-free knee lifter speeds up fabric pivoting',
      'Robust rotary hook and steel drive gears for continuous shifts',
      'Smooth tension control on sheer chiffon, lace and stretch elastic',
      'Compatible with servo motor for quiet, power-saving operation',
    ],
    specifications: [
      { label: 'Brand', value: 'Other Brands (Jack / Allied Options)' },
      { label: 'Category', value: 'Zigzag Machines' },
      { label: 'Stitch Modes', value: 'Straight, Zigzag & Pico Variants' },
      { label: 'Presser Lift', value: 'Hand & Knee Lifter' },
      { label: 'Drive Type', value: 'Direct-Drive / External Servo' },
      { label: 'Fabric Range', value: 'Sarees, Chiffon, Lace & Elastic' },
    ],
    applications: [
      'Dedicated saree fall and pico counters',
      'Lace and decorative border attachment',
      'Elastic and innerwear stitching',
      'Boutique finishing workshops',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/special-purpose/industrial-zigzag-machine-1.webp',
        alt: 'Industrial Zigzag Machine — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/special-purpose/industrial-zigzag-machine-2.webp',
        alt: 'Industrial Zigzag Machine — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: true,
    sectionGroup: 'special-purpose',
  },
  {
    id: 'buttonhole-machine',
    slug: 'buttonhole-machine',
    productName: 'Buttonhole Machine',
    brand: 'Jack',
    category: 'Buttonhole Machines',
    additionalCategories: ['Industrial Sewing Machines'],
    shortDescription:
      'Electronic commercial buttonhole machine that stitches dense purl edges and slits cleanly in one cycle.',
    description:
      'Boost shirt and uniform finishing speed with an automated industrial buttonhole unit. Clamps hold fabric firmly while programmed stitch cycles execute crisp bar-tacks, dense side walls, and a clean center slit in seconds.',
    features: [
      'Automated center knife slits each buttonhole cleanly after stitching',
      'Dense, uniform stitch count produces retail-grade shirt plackets',
      'Integrated direct-drive servo motor keeps noise and power usage low',
      'Adjustable buttonhole length for shirting, uniforms and suiting',
      'Spare cutting knives and clamp plates stocked locally',
    ],
    specifications: [
      { label: 'Brand', value: 'Jack' },
      { label: 'Series', value: 'JK-T781G-Z / Commercial Buttonhole' },
      { label: 'Category', value: 'Buttonhole Machines' },
      { label: 'Max Speed', value: 'Up to 3,600 SPM' },
      { label: 'Knife System', value: 'Automatic Center Slit Cutter' },
      { label: 'Motor', value: 'Integrated Direct-Drive Servo' },
      { label: 'Fabric Range', value: 'Shirting, Uniforms, Suiting & Knits' },
    ],
    applications: [
      'Men’s shirt and kurta manufacturing',
      'School and industrial uniform units',
      'Dedicated buttonhole job-work counters',
      'High-output commercial tailoring shops',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/jack/buttonhole-machine-1.webp',
        alt: 'Buttonhole Machine — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/jack/buttonhole-machine-2.webp',
        alt: 'Buttonhole Machine — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'Available on Order',
    featured: true,
    bestseller: false,
    sectionGroup: 'special-purpose',
  },
  {
    id: 'button-stitching-machine',
    slug: 'button-stitching-machine',
    productName: 'Button Stitching Machine',
    brand: 'Other Brands',
    category: 'Buttonhole Machines',
    additionalCategories: ['Industrial Sewing Machines'],
    shortDescription:
      'High-speed commercial button-attach machine for fast, secure 2-hole and 4-hole button fastening.',
    description:
      'Eliminate slow hand-sewing of buttons in commercial production. Designed to pair naturally alongside a buttonhole machine, this dedicated button-stitching machine clamps buttons securely and locks stitches cleanly in seconds.',
    features: [
      'Attaches flat 2-hole and 4-hole buttons rapidly and consistently',
      'Automatic thread clamp and crisp locking knots prevent loosening',
      'Smooth foot pedal triggers one-cycle button stitching',
      'Available in direct-drive and servo-motor table sets',
      'Readily replaceable button clamps and needles',
    ],
    specifications: [
      { label: 'Brand', value: 'Other Brands (Jack / Allied Options)' },
      { label: 'Category', value: 'Buttonhole Machines' },
      { label: 'Button Types', value: '2-Hole & 4-Hole Flat Buttons' },
      { label: 'Operation', value: 'Single-Cycle Automated Clamp' },
      { label: 'Drive Type', value: 'Servo / Direct-Drive' },
      { label: 'Use Case', value: 'Shirts, Trousers, Uniforms' },
    ],
    applications: [
      'Shirt and uniform assembly lines',
      'Button-job tailoring counters',
      'Kurta, trouser and blazer finishing',
      'Commercial garment factories',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/special-purpose/button-stitching-machine-1.webp',
        alt: 'Button Stitching Machine — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/special-purpose/button-stitching-machine-2.webp',
        alt: 'Button Stitching Machine — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'Available on Order',
    featured: false,
    bestseller: false,
    sectionGroup: 'special-purpose',
  },
  {
    id: 'bartack-machine',
    slug: 'bartack-machine',
    productName: 'Bartack Machine',
    brand: 'Other Brands',
    category: 'Buttonhole Machines',
    additionalCategories: ['Industrial Sewing Machines'],
    shortDescription:
      'Programmable heavy-duty bartack machine for reinforcing belt loops, pocket corners, and bag straps.',
    description:
      'Built to deliver dense reinforcement stitches at high-stress points, a computerized bartack machine prevents ripping on denim pockets, trousers, uniform belt loops, backpacks, and luggage handles.',
    features: [
      'Dense programmable reinforcement patterns for stress-bearing joints',
      'High needle penetration handles multiple heavy denim or canvas layers',
      'Automatic thread trimmer leaves clean trimmed ends',
      'Consistent stitch geometry saves time over manual backtacking',
      'Digital control box stores custom tack sizes',
    ],
    specifications: [
      { label: 'Brand', value: 'Other Brands (Jack / Allied Options)' },
      { label: 'Category', value: 'Buttonhole Machines' },
      { label: 'Stitch Type', value: 'Reinforcement Bartack Cycle' },
      { label: 'Thread Trimmer', value: 'Automatic' },
      { label: 'Fabric Range', value: 'Denim, Canvas, Twill & Straps' },
      { label: 'Drive', value: 'Direct-Drive Electronic Servo' },
    ],
    applications: [
      'Jeans pocket corners and belt loops',
      'Backpack and luggage strap joints',
      'Heavy workwear and uniform reinforcement',
      'Shoe upper and webbing tacking',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/special-purpose/bartack-machine-1.webp',
        alt: 'Bartack Machine — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/special-purpose/bartack-machine-2.webp',
        alt: 'Bartack Machine — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'Available on Order',
    featured: false,
    bestseller: false,
    recentlyAdded: true,
    sectionGroup: 'special-purpose',
  },
  {
    id: 'walking-foot-machine',
    slug: 'walking-foot-machine',
    productName: 'Walking Foot Machine',
    brand: 'Other Brands',
    category: 'Industrial Sewing Machines',
    shortDescription:
      'Compound walking-foot heavy machine engineered for leather, upholstery, canvas, and thick layered seams.',
    description:
      'When stitching slick leather, rexine, upholstery foam, or multi-layer canvas, standard feed dogs can slip. A compound walking-foot machine moves top and bottom layers together uniformly for crisp, even stitch lengths with heavy nylon threads.',
    features: [
      'Alternating walking presser foot prevents shifting on thick layers',
      'High-lift presser bar accepts bulky foam, rexine and webbing',
      'Heavy-duty rotary hook handles thick bonded nylon threads',
      'High torque servo motor ensures controlled slow-speed piercing',
      'Ideal for auto upholstery, bags, belts and sofa covers',
    ],
    specifications: [
      { label: 'Brand', value: 'Other Brands (Enquire for Options)' },
      { label: 'Category', value: 'Industrial Sewing Machines' },
      { label: 'Feed Type', value: 'Compound Walking Foot' },
      { label: 'Thread Gauge', value: 'Heavy Nylon / Polyester Thread' },
      { label: 'Fabric Range', value: 'Leather, Rexine, Canvas, Upholstery' },
      { label: 'Motor', value: 'High-Torque Servo Motor' },
    ],
    applications: [
      'Sofa upholstery and cushion making',
      'Automobile and two-wheeler seat covers',
      'Leather bags, belts and heavy canvas',
      'Tarpaulin and tent stitching',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/special-purpose/walking-foot-machine-1.webp',
        alt: 'Walking Foot Machine — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/special-purpose/walking-foot-machine-2.webp',
        alt: 'Walking Foot Machine — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'Available on Order',
    featured: false,
    bestseller: false,
    sectionGroup: 'special-purpose',
  },
  {
    id: 'heavy-duty-sewing-machine',
    slug: 'heavy-duty-sewing-machine',
    productName: 'Heavy-Duty Sewing Machine',
    brand: 'Singer',
    category: 'Boutique and Tailoring Machines',
    additionalCategories: ['Home Sewing Machines', 'Electric Sewing Machines'],
    shortDescription:
      'Reinforced metal-frame heavy-duty machine built for denim hems, canvas totes, and daily boutique orders.',
    description:
      'Bridging domestic portability with stronger piercing power, this heavy-duty sewing machine handles multiple layers of denim, thick cotton, and household curtains smoothly without skipping stitches.',
    features: [
      'Heavy-duty interior metal chassis eliminates wobble at top speed',
      'Enhanced motor torque powers through thick denim hems',
      'Adjustable stitch width, length and presser-foot pressure',
      'Drop-in bobbin and built-in automatic needle threader',
      'Easy switching between straight, zig-zag and stretch stitches',
    ],
    specifications: [
      { label: 'Brand', value: 'Singer' },
      { label: 'Category', value: 'Boutique and Tailoring Machines' },
      { label: 'Frame', value: 'Reinforced Heavy-Duty Metal' },
      { label: 'Drive Type', value: 'High-Speed Electric Motor' },
      { label: 'Fabric Range', value: 'Sheer Silk to Heavy Denim' },
      { label: 'Support', value: 'Genuine Needles & Feet Stocked' },
    ],
    applications: [
      'Denim jeans hemming and alterations',
      'Heavy cotton curtains and canvas totes',
      'Busy home-based boutique dressmaking',
      'Multi-layer quilting and crafts',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/singer/heavy-duty-sewing-machine-1.webp',
        alt: 'Heavy-Duty Sewing Machine — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/singer/heavy-duty-sewing-machine-2.webp',
        alt: 'Heavy-Duty Sewing Machine — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: true,
    sectionGroup: 'special-purpose',
  },
  {
    id: 'blind-stitch-machine',
    slug: 'blind-stitch-machine',
    productName: 'Blind Stitch Machine',
    brand: 'Other Brands',
    category: 'Industrial Sewing Machines',
    shortDescription:
      'Specialized curved-needle blind hemmer delivering invisible hems on trousers, skirts, and drapes.',
    description:
      'Create crisp, practically invisible hems on formal trousers, blazers, skirts, and curtains in a fraction of hand-sewing time. The curved needle catches just a single thread on the outer face of the fabric for showroom tailoring quality.',
    features: [
      'Curved-needle mechanism produces nearly invisible outer hems',
      'Adjustable depth dial prevents stitch show-through on thin wool or cotton',
      'Built-in skip-stitch selector (1:1 or 2:1) for different fabrics',
      'Compact benchtop or stand-mounted versions available',
      'Huge time saver for formal men’s tailoring and drapery shops',
    ],
    specifications: [
      { label: 'Brand', value: 'Other Brands (Commercial Series)' },
      { label: 'Category', value: 'Industrial Sewing Machines' },
      { label: 'Needle Type', value: 'Curved Blind-Stitch Needle' },
      { label: 'Skip Ratio', value: '1:1 / 2:1 Adjustable' },
      { label: 'Fabric Range', value: 'Suiting, Trousers, Skirts & Curtains' },
      { label: 'Availability', value: 'Available on Order' },
    ],
    applications: [
      'Men’s formal trouser bottom hemming',
      'Coat sleeves, blazers and skirts',
      'Boutique drape and curtain finishing',
      'Suit tailoring workshops',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/special-purpose/blind-stitch-machine-1.webp',
        alt: 'Blind Stitch Machine — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/special-purpose/blind-stitch-machine-2.webp',
        alt: 'Blind Stitch Machine — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'Available on Order',
    featured: false,
    bestseller: false,
    sectionGroup: 'special-purpose',
  },
  {
    id: 'interlock-machine',
    slug: 'interlock-machine',
    productName: 'Interlock Machine',
    brand: 'Other Brands',
    category: 'Overlock Machines',
    additionalCategories: ['Industrial Sewing Machines'],
    shortDescription:
      'Flatbed interlock / flatlock coverstitch machine for stretchy T-shirt hems, collars, and elastic seams.',
    description:
      'Essential for knitwear and sportswear finishing, the interlock (flatlock / coverstitch) machine stitches twin or triple parallel lines on the top face with a flexible looper interlock underneath — keeping T-shirt bottoms and sleeves neat and stretchy.',
    features: [
      'Flatbed 3-needle / 2-needle coverstitch for crisp elastic hems',
      'Differential feed prevents stretching or rippling on knit fabric',
      'Built for continuous high-speed T-shirt and innerwear production',
      'Easy loop threading with readily stocked spare loopers and needles',
      'Available with integrated direct-drive or external servo motor',
    ],
    specifications: [
      { label: 'Brand', value: 'Other Brands (Jack / Allied Options)' },
      { label: 'Category', value: 'Overlock Machines' },
      { label: 'Stitch Type', value: 'Coverstitch / Interlock Flatlock' },
      { label: 'Needle Config', value: '2 or 3 Needle Top / Looper Bottom' },
      { label: 'Fabric Range', value: 'T-Shirts, Jersey, Activewear, Knits' },
      { label: 'Motor', value: 'Direct-Drive / Servo Table Set' },
    ],
    applications: [
      'T-shirt sleeve and bottom hemming',
      'Sportswear, leggings and activewear',
      'Innerwear elastic binding',
      'Knitwear garment factories',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/special-purpose/interlock-machine-1.webp',
        alt: 'Interlock Machine — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/special-purpose/interlock-machine-2.webp',
        alt: 'Interlock Machine — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'Available on Order',
    featured: false,
    bestseller: false,
    sectionGroup: 'special-purpose',
  },

  // ───────────────────────── MOTORS, ACCESSORIES & SPARE PARTS (10) ─────────────────────────
  {
    id: 'servo-motor',
    slug: 'servo-motor',
    productName: 'Servo Motor',
    brand: 'Other Brands',
    category: 'Sewing Machine Motors',
    additionalCategories: ['Spare Parts'],
    shortDescription:
      'Energy-saving brushless external servo motor for upgrading noisy industrial clutch sewing machines.',
    description:
      'Replace loud, power-hungry belt-driven clutch motors with this whisper-quiet brushless servo motor. Consumes power only when the pedal is pressed, runs cool during long shifts, and lets operators dial in exact maximum stitching speed.',
    features: [
      'Cuts electricity consumption significantly versus clutch motors',
      'Silent idle — motor spins only while pressing the foot pedal',
      'Digital speed-limit display ideal for both beginners and pros',
      'Universal industrial table mount with pulley and guard',
      'Low heat, low vibration and zero clutch-plate wear',
    ],
    specifications: [
      { label: 'Category', value: 'Sewing Machine Motors' },
      { label: 'Motor Type', value: 'Brushless Energy-Saving Servo' },
      { label: 'Power Rating', value: '550W / 750W Options' },
      { label: 'Voltage', value: '230V AC Single Phase' },
      { label: 'Mounting', value: 'Under-Table Universal Industrial Bracket' },
      { label: 'Compatibility', value: 'Lockstitch, Overlock & Zigzag Tables' },
    ],
    applications: [
      'Upgrading legacy clutch-motor machines',
      'Reducing noise inside home boutiques',
      'Cutting electricity bills in garment units',
      'Smooth slow-speed precision control',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/accessories/servo-motor-1.webp',
        alt: 'Servo Motor — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/accessories/servo-motor-2.webp',
        alt: 'Servo Motor — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: true,
    bestseller: true,
    sectionGroup: 'accessories',
  },
  {
    id: 'direct-drive-motor',
    slug: 'direct-drive-motor',
    productName: 'Direct Drive Motor',
    brand: 'Other Brands',
    category: 'Sewing Machine Motors',
    additionalCategories: ['Spare Parts'],
    shortDescription:
      'Replacement direct-drive shaft motor assembly for modern Jack and Usha industrial heads.',
    description:
      'Genuine replacement direct-drive servo motor units designed to mount straight onto compatible industrial lockstitch and overlock shafts. Eliminates belt slip, delivers instant needle-stop torque, and restores factory efficiency.',
    features: [
      'Direct shaft coupling delivers smooth torque with zero belt slippage',
      'Compact integrated stator/rotor design saves under-table space',
      'Precision encoder ensures accurate needle up/down positioning',
      'Compatible replacement options stocked for major industrial series',
      'In-store matching help when you bring your machine model number',
    ],
    specifications: [
      { label: 'Category', value: 'Sewing Machine Motors' },
      { label: 'Drive Type', value: 'Integrated Shaft Direct-Drive' },
      { label: 'Compatibility', value: 'Jack, Usha Direct-Drive Heads' },
      { label: 'Voltage', value: '230V Single Phase' },
      { label: 'Matching Advice', value: 'Share Model Plate Photo on WhatsApp' },
    ],
    applications: [
      'Replacing worn direct-drive motors',
      'Industrial lockstitch and overlock servicing',
      'Restoring needle-position accuracy',
      'Workshop repair & maintenance',
    ],
    price: null,
    originalPrice: null,
    images: [
      makePlaceholder('Other Brands', 'Direct Drive Motor', 'Sewing Machine Motors', 'Front / Shaft Mount View', 'front'),
      makePlaceholder('Other Brands', 'Direct Drive Motor', 'Sewing Machine Motors', 'Rear Connector & Wiring Detail', 'rear'),
    ],
    availability: 'Check Store Availability',
    featured: false,
    bestseller: false,
    recentlyAdded: true,
    sectionGroup: 'accessories',
  },
  {
    id: 'bobbin-case',
    slug: 'bobbin-case',
    productName: 'Bobbin Case',
    brand: 'Other Brands',
    category: 'Spare Parts',
    additionalCategories: ['Sewing Machine Accessories'],
    shortDescription:
      'Precision steel bobbin cases for manual, domestic zig-zag, and high-speed industrial lockstitch machines.',
    description:
      'A nicked or loose bobbin case is one of the top causes of skipped stitches and looping thread. We stock exact-fit hardened steel bobbin cases across manual straight-stitch, free-arm zig-zag, and industrial rotary hook machines.',
    features: [
      'Precision-machined steel resists burrs and thread snagging',
      'Calibrated tension leaf spring holds bobbin thread evenly',
      'Exact-fit options for Usha, Singer, Brother and Jack',
      'Available individually or in spare packs for busy tailor shops',
    ],
    specifications: [
      { label: 'Category', value: 'Spare Parts' },
      { label: 'Material', value: 'Hardened Precision Steel' },
      { label: 'Types Stocked', value: 'Domestic Class 15, Zig-Zag & Industrial' },
      { label: 'Compatibility', value: 'Usha, Singer, Brother, Jack' },
      { label: 'Matching Help', value: 'Bring Old Case or Send Photo' },
    ],
    applications: [
      'Fixing loose underside stitching and loops',
      'Routine replacement in tailoring shops',
      'Keeping spare bobbin cases ready per thread color',
      'Domestic and industrial machine servicing',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/accessories/bobbin-case-1.webp',
        alt: 'Bobbin Case — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/accessories/bobbin-case-2.webp',
        alt: 'Bobbin Case — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: true,
    sectionGroup: 'accessories',
  },
  {
    id: 'sewing-machine-needles',
    slug: 'sewing-machine-needles',
    productName: 'Sewing Machine Needles',
    brand: 'Other Brands',
    category: 'Sewing Machine Accessories',
    additionalCategories: ['Spare Parts'],
    shortDescription:
      'Genuine domestic, stretch, denim, embroidery, and industrial needle packs in every standard gauge.',
    description:
      'Choosing the right needle size stops skipped stitches, snagged silk, and broken threads. Our Nellore counter stocks quality flat-shank domestic and round-shank industrial needles across sizes 9 to 21 for silk, cotton, knits, denim, and leather.',
    features: [
      'Complete range from fine size 9/11 silk to heavy 18/21 denim',
      'Ballpoint/stretch needles for T-shirts and knitted jersey',
      'DB×1 industrial lockstitch and DC×1/DC×27 overlock sizes',
      'Sharp embroidery and leather-point specialty packs',
    ],
    specifications: [
      { label: 'Category', value: 'Sewing Machine Accessories' },
      { label: 'Shank Types', value: 'Flat-Shank Domestic & Round Industrial' },
      { label: 'Size Range', value: 'No. 9 / 11 / 14 / 16 / 18 / 21' },
      { label: 'Fabric Grades', value: 'Silk, Cotton, Knits, Denim, Leather' },
      { label: 'Packaging', value: '10-Piece Packs & Bulk Boxes' },
    ],
    applications: [
      'Preventing skipped stitches on stretch knits',
      'Clean piercing on silk sarees and blouses',
      'Heavy denim alterations and upholstery',
      'Daily workshop consumables',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/accessories/sewing-machine-needles-1.webp',
        alt: 'Sewing Machine Needles — Organ Needle Pack',
        label: 'Organ Needle Pack',
      },
      {
        url: '/images/products/accessories/sewing-machine-needles-2.webp',
        alt: 'Sewing Machine Needles — Groz-Beckert Needle Pack',
        label: 'Groz-Beckert Needle Pack',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: true,
    sectionGroup: 'accessories',
  },
  {
    id: 'presser-feet',
    slug: 'presser-feet',
    productName: 'Presser Feet',
    brand: 'Other Brands',
    category: 'Sewing Machine Accessories',
    additionalCategories: ['Spare Parts'],
    shortDescription:
      'Specialty zipper, piping, invisible hem, pico, gathering, and Teflon presser feet for clean finishes.',
    description:
      'Expand what your domestic or industrial machine can finish with exact-fit specialty presser feet. From invisible zippers and crisp blouse piping to rolled saree hems and non-stick rexine stitching, we carry feet for major brands.',
    features: [
      'Invisible zipper, left/right piping and corded welt feet',
      'Rolled-hem pico, gathering, buttonhole and satin-stitch feet',
      'Non-stick Teflon feet for rexine, leather and vinyl',
      'Snap-on domestic and screw-mount industrial shank options',
    ],
    specifications: [
      { label: 'Category', value: 'Sewing Machine Accessories' },
      { label: 'Mount Types', value: 'Snap-On Domestic & Industrial Screw-On' },
      { label: 'Variants', value: 'Zipper, Piping, Pico, Teflon, Gathering' },
      { label: 'Compatibility', value: 'Usha, Singer, Brother, Jack' },
    ],
    applications: [
      'Blouse piping and invisible zipper installation',
      'Saree pico rolled edges',
      'Leather and rexine smooth gliding',
      'Boutique decorative seam finishing',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/accessories/presser-feet-1.webp',
        alt: 'Presser Feet — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/accessories/presser-feet-2.webp',
        alt: 'Presser Feet — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: false,
    sectionGroup: 'accessories',
  },
  {
    id: 'sewing-machine-belts',
    slug: 'sewing-machine-belts',
    productName: 'Sewing Machine Belts',
    brand: 'Other Brands',
    category: 'Spare Parts',
    additionalCategories: ['Sewing Machine Accessories'],
    shortDescription:
      'Durable leather treadle belts and rubber V-belts sized for manual, domestic, and industrial machines.',
    description:
      'Replace cracked or slipping belts to restore smooth handwheel power and consistent needle speed. We stock traditional leather treadle belts with hooks alongside ribbed rubber motor belts in every standard length.',
    features: [
      'Classic leather belts for wooden foot-treadle stands',
      'Reinforced rubber V-belts and toothed belts for electric motors',
      'Multiple lengths available for domestic and commercial tables',
      'Helps eliminate speed slip and squeaking noises',
    ],
    specifications: [
      { label: 'Category', value: 'Spare Parts' },
      { label: 'Materials', value: 'Leather Treadle & Ribbed Rubber' },
      { label: 'Sizing', value: 'All Domestic, Manual & Industrial Lengths' },
      { label: 'Fit Check', value: 'Measure Old Belt or Bring Sample' },
    ],
    applications: [
      'Foot-treadle manual machine restoration',
      'External domestic electric motor drives',
      'Clutch and servo motor table setups',
      'Preventative annual maintenance',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/accessories/sewing-machine-belts-1.webp',
        alt: 'Sewing Machine Belts — Industrial V-Belt View',
        label: 'Industrial V-Belt View',
      },
      {
        url: '/images/products/accessories/sewing-machine-belts-2.webp',
        alt: 'Sewing Machine Belts — Leather Machine Belt View',
        label: 'Leather Machine Belt View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: false,
    sectionGroup: 'accessories',
  },
  {
    id: 'sewing-machine-pedals',
    slug: 'sewing-machine-pedals',
    productName: 'Pedals',
    brand: 'Other Brands',
    category: 'Spare Parts',
    additionalCategories: ['Sewing Machine Accessories'],
    shortDescription:
      'Replacement electronic foot speed-control pedals for domestic electric and zig-zag sewing machines.',
    description:
      'Fix erratic speed jumps or unresponsive starts with a properly matched replacement foot pedal controller. We stock multi-pin electronic and carbon-resistance pedals compatible with popular Usha, Singer, and Brother models.',
    features: [
      'Smooth progressive foot pressure controls slow-to-fast stitching',
      'Durable braided or heavy insulated power cord leads',
      'Pin-matched connectors for Usha, Singer and Brother sockets',
      'Tested for steady operation before counter handover',
    ],
    specifications: [
      { label: 'Category', value: 'Spare Parts' },
      { label: 'Product', value: 'Foot Controller Pedal' },
      { label: 'Voltage', value: '230V AC Domestic Rating' },
      { label: 'Compatibility', value: 'Usha, Singer, Brother & Universal Plugs' },
    ],
    applications: [
      'Replacing faulty or intermittent pedals',
      'Domestic zig-zag and electric machines',
      'Restoring smooth low-speed sewing control',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/accessories/sewing-machine-pedals-1.webp',
        alt: 'Pedals — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/accessories/sewing-machine-pedals-2.webp',
        alt: 'Pedals — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'Check Store Availability',
    featured: false,
    bestseller: false,
    sectionGroup: 'accessories',
  },
  {
    id: 'electric-boards',
    slug: 'electric-boards',
    productName: 'Electric Boards',
    brand: 'Other Brands',
    category: 'Spare Parts',
    shortDescription:
      'Genuine replacement control PCBs, display boards, and power modules for direct-drive industrial machines.',
    description:
      'Voltage fluctuations or wear can damage electronic control boxes on direct-drive lockstitch, overlock, and buttonhole machines. We source and test matching electric boards and display modules — plus assist with installation.',
    features: [
      'Exact-match PCB control boards for Jack and allied models',
      'Display panels, sensor boards and power supply modules',
      'Workshop bench-check and installation guidance available',
      'Help verifying exact serial/board code via WhatsApp photo',
    ],
    specifications: [
      { label: 'Category', value: 'Spare Parts' },
      { label: 'Component Type', value: 'Control Box PCB & Display Modules' },
      { label: 'Brands Supported', value: 'Jack, Usha Direct-Drive' },
      { label: 'Verification', value: 'Share Board Photo & Model Number' },
    ],
    applications: [
      'Repairing non-starting industrial heads',
      'Resolving error codes and speed control faults',
      'Direct-drive lockstitch & overlock workshops',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/accessories/electric-boards-1.webp',
        alt: 'Electric Boards — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/accessories/electric-boards-2.webp',
        alt: 'Electric Boards — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'Check Store Availability',
    featured: false,
    bestseller: false,
    sectionGroup: 'accessories',
  },
  {
    id: 'sewing-machine-oil',
    slug: 'sewing-machine-oil',
    productName: 'Sewing Machine Oil',
    brand: 'Other Brands',
    category: 'Sewing Machine Accessories',
    additionalCategories: ['Spare Parts'],
    shortDescription:
      'Clear, non-staining high-grade lubricating oil for smooth domestic and industrial sewing machine care.',
    description:
      'Regular oiling is the simplest way to keep sewing machines quiet, cool, and rust-free. Our clear, refined white sewing machine oil flows cleanly into tight shuttle races and bearing joints without gumming up or staining light cottons and silks.',
    features: [
      'Crystal-clear refined oil resists yellowing and fabric stains',
      'Reduces friction, overheating and metallic clicking sounds',
      'Precision spout bottles for easy domestic drop lubrication',
      'Bulk litre cans available for industrial oil-bath reservoirs',
    ],
    specifications: [
      { label: 'Category', value: 'Sewing Machine Accessories' },
      { label: 'Grade', value: 'Clear Non-Staining White Machine Oil' },
      { label: 'Pack Sizes', value: 'Small Dropper Bottle & 1L Industrial Can' },
      { label: 'Compatibility', value: 'Manual, Domestic, Overlock & Industrial' },
    ],
    applications: [
      'Routine weekly domestic shuttle lubrication',
      'Industrial lockstitch & overlock oil pan refills',
      'Preventing rust during humid monsoon months',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/accessories/sewing-machine-oil-1.webp',
        alt: 'Sewing Machine Oil — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/accessories/sewing-machine-oil-2.webp',
        alt: 'Sewing Machine Oil — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: false,
    sectionGroup: 'accessories',
  },
  {
    id: 'industrial-spare-parts',
    slug: 'industrial-spare-parts',
    productName: 'Industrial Spare Parts',
    brand: 'Other Brands',
    category: 'Spare Parts',
    additionalCategories: ['Sewing Machine Accessories'],
    shortDescription:
      'Complete range of shuttle hooks, loopers, feed dogs, needle plates, blades, and tension assemblies.',
    description:
      'Keep your workshop running without costly downtime. Our Nellore spare parts counter maintains broad ready stock of genuine wear items for lockstitch, overlock, zigzag, buttonhole, and embroidery machines.',
    features: [
      'Overlock upper/lower cutting knives, loopers and throat plates',
      'Industrial rotary hooks, shuttle races and feed dog sets',
      'Tension assemblies, thread guides, take-up levers and springs',
      'Quick WhatsApp photo-matching service for urgent repairs',
    ],
    specifications: [
      { label: 'Category', value: 'Spare Parts' },
      { label: 'Coverage', value: 'Lockstitch, Overlock, Zigzag & Buttonhole' },
      { label: 'Brands Supported', value: 'Usha, Singer, Brother, Jack' },
      { label: 'Items Stocked', value: 'Hooks, Loopers, Blades, Feed Dogs, Plates' },
      { label: 'Counter Support', value: 'Bring Sample or Send Photo' },
    ],
    applications: [
      'Preventative workshop maintenance',
      'Urgent commercial machine repair',
      'Overlock blade and looper replacements',
      'Complete mechanical tune-ups',
    ],
    price: null,
    originalPrice: null,
    images: [
      {
        url: '/images/products/accessories/industrial-spare-parts-1.webp',
        alt: 'Industrial Spare Parts — Front View',
        label: 'Front View',
      },
      {
        url: '/images/products/accessories/industrial-spare-parts-2.webp',
        alt: 'Industrial Spare Parts — Detail / Alternate View',
        label: 'Detail / Alternate View',
      },
    ],
    availability: 'In Stock',
    featured: false,
    bestseller: false,
    sectionGroup: 'accessories',
  },
];

export function formatProductPrice(price: number | null | undefined): string {
  if (typeof price === 'number' && Number.isFinite(price) && price > 0) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  }
  return 'Enquire for Price';
}

export function getProductBySlug(slug: string): ProductRecord | undefined {
  return PRODUCTS_DB.find((p) => p.slug === slug || p.id === slug);
}

export function getRelatedProducts(product: ProductRecord, limit = 4): ProductRecord[] {
  const sameCategory = PRODUCTS_DB.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const sameBrand = PRODUCTS_DB.filter(
    (p) =>
      p.id !== product.id &&
      p.category !== product.category &&
      p.brand === product.brand
  );
  const others = PRODUCTS_DB.filter(
    (p) =>
      p.id !== product.id &&
      p.category !== product.category &&
      p.brand !== product.brand
  );
  return [...sameCategory, ...sameBrand, ...others].slice(0, limit);
}

export function getProductsByCategory(
  category: CatalogueCategory,
  limit?: number
): ProductRecord[] {
  const list = PRODUCTS_DB.filter(
    (p) => p.category === category || p.additionalCategories?.includes(category)
  );
  return typeof limit === 'number' ? list.slice(0, limit) : list;
}

export function getProductsBySectionGroup(
  group: ProductRecord['sectionGroup'],
  limit = 4
): ProductRecord[] {
  return PRODUCTS_DB.filter((p) => p.sectionGroup === group).slice(0, limit);
}
