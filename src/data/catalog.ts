import {
  STORE_CONFIG,
  buildWhatsAppUrl as configBuildWhatsAppUrl,
} from '../config/store';

export type CategoryId =
  | 'Home Sewing'
  | 'Computerized'
  | 'Electric'
  | 'Manual'
  | 'Industrial'
  | 'Boutique'
  | 'Embroidery'
  | 'Overlock'
  | 'Industrial Zig-Zag'
  | 'Bag Closer'
  | 'Buttonhole'
  | 'Accessories'
  | 'Spare Parts';

export type BrandId =
  | 'USHA'
  | 'SINGER'
  | 'BROTHER'
  | 'JACK'
  | 'REVO'
  | 'GURU'
  | 'Other Brands';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  brandFilter: BrandId;
  category: CategoryId;
  badge?: string;
  badgeTone?: 'accent' | 'primary';
  priceLabel: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  bestSeller?: boolean;
  shortDescription: string;
  fullDescription: string;
  idealFor: string[];
  highlights: string[];
  specs: ProductSpec[];
  whatsappMessage: string;
}

export interface CategoryItem {
  id: CategoryId;
  label: string;
  shortLabel: string;
  image: string;
  imageAlt: string;
  description: string;
  bestFor: string;
  typicalUsers: string;
  showOnHome?: boolean;
}

export interface BrandItem {
  id: BrandId;
  label: string;
  filterValue?: BrandId;
  tagline: string;
}

export interface MachineTypeGuide {
  id: string;
  category: CategoryId;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  overview: string;
  howItWorks: string;
  motorType: string;
  speedRange: string;
  fabricRange: string;
  powerRequirement: string;
  bestFor: string[];
  keyFeatures: string[];
  buyingTips: string[];
  popularBrands: string[];
  exampleModels: string[];
}

export interface ComparisonRow {
  type: string;
  category: CategoryId;
  primaryUse: string;
  motorDrive: string;
  typicalSpeed: string;
  fabricRange: string;
  stitchOptions: string;
  bestFor: string;
}

export interface UseCaseRecommendation {
  id: string;
  label: string;
  summary: string;
  recommendedCategories: CategoryId[];
  advice: string;
}

export interface SparePartItem {
  name: string;
  description: string;
  whatsappMessage: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  details: string[];
  turnaround: string;
  icon: 'build' | 'tune' | 'precision' | 'settings';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
}

export const STORE_INFO = STORE_CONFIG;

export const IMAGES = {
  logo: '/assets/aistudio/Screenshot_20251002_014552_WPS_Office_afe3ee9e.jpg',
  hero: '/src/assets/images/hero_usha_jack_combined_1798471951124.jpg',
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

export function buildWhatsAppUrl(message: string): string {
  return configBuildWhatsAppUrl(message);
}

export const BRANDS: BrandItem[] = [
  { id: 'USHA', label: 'USHA', filterValue: 'USHA', tagline: 'Home, manual, zig-zag & Usha Janome models' },
  { id: 'SINGER', label: 'SINGER', filterValue: 'SINGER', tagline: 'Heavy-duty, Merritt & computerized domestic models' },
  { id: 'BROTHER', label: 'BROTHER', filterValue: 'BROTHER', tagline: 'Multi-stitch domestic & computerized embroidery' },
  { id: 'JACK', label: 'JACK', filterValue: 'JACK', tagline: 'Direct-drive lockstitch, overlock & buttonhole units' },
  { id: 'REVO', label: 'REVO', filterValue: 'REVO', tagline: 'Portable bag closers & compact overlock sergers' },
  { id: 'GURU', label: 'GURU', filterValue: 'GURU', tagline: 'Multi-thread overlock, bag closer & embroidery setups' },
  { id: 'Other Brands', label: 'Other Brands', tagline: 'Servo motors, spare parts & allied accessories' },
];

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'Home Sewing',
    label: 'Home Sewing Machines',
    shortLabel: 'Home Sewing',
    image: IMAGES.catHome,
    imageAlt: 'Home Sewing Machines',
    description: 'Easy-to-use straight and multi-stitch machines designed for household mending, alterations, and daily tailoring.',
    bestFor: 'Beginners, hobbyists & home tailors',
    typicalUsers: 'Households & learners',
    showOnHome: true,
  },
  {
    id: 'Industrial',
    label: 'Industrial Sewing Machines',
    shortLabel: 'Industrial',
    image: IMAGES.catIndustrial,
    imageAlt: 'Industrial Sewing Machines',
    description: 'High-speed direct-drive lockstitch machines built for continuous daily operation with low vibration and power savings.',
    bestFor: 'Commercial tailoring, uniforms & bulk garment production',
    typicalUsers: 'Tailoring shops & factories',
    showOnHome: true,
  },
  {
    id: 'Embroidery',
    label: 'Embroidery Machines',
    shortLabel: 'Embroidery',
    image: IMAGES.catEmbroidery,
    imageAlt: 'Embroidery Machines',
    description: 'Single-head and multi-needle computerized machines for intricate blouse motifs, zari work, logos, and monogramming.',
    bestFor: 'Bridal blouse work, monograms & custom boutique designs',
    typicalUsers: 'Boutiques & embroidery studios',
    showOnHome: true,
  },
  {
    id: 'Electric',
    label: 'Electric / Zig-Zag Machines',
    shortLabel: 'Electric & Zig-Zag',
    image: IMAGES.prodZigZag,
    imageAlt: 'Electric Sewing Machines',
    description: 'Motorized free-arm and zig-zag models with foot-pedal speed control for straight, pico, stretch, and decorative seams.',
    bestFor: 'Everyday home tailoring, blouse piping & decorative hems',
    typicalUsers: 'Home sewists & small boutiques',
    showOnHome: true,
  },
  {
    id: 'Manual',
    label: 'Manual Sewing Machines',
    shortLabel: 'Manual',
    image: IMAGES.catManual,
    imageAlt: 'Manual Sewing Machines',
    description: 'Classic cast-iron straight-stitch machines powered by hand wheel or foot treadle — zero electricity required.',
    bestFor: 'Power-independent stitching, learners & training centers',
    typicalUsers: 'Homes & tailoring institutes',
    showOnHome: true,
  },
  {
    id: 'Overlock',
    label: 'Overlock / Serger Machines',
    shortLabel: 'Overlock',
    image: IMAGES.catOverlock,
    imageAlt: 'Overlock Machines',
    description: '3-thread, 4-thread, and 5-thread edge finishing machines that trim raw edges and bind seams to prevent fraying.',
    bestFor: 'Crisp garment finishing, knitwear, kurtis & T-shirts',
    typicalUsers: 'Boutiques & garment units',
    showOnHome: true,
  },
  {
    id: 'Computerized',
    label: 'Computerized Sewing Machines',
    shortLabel: 'Computerized',
    image: IMAGES.prodZigZag,
    imageAlt: 'Computerized Sewing Machines',
    description: 'Digitally controlled machines with LCD displays, push-button stitch selection, automated buttonholes, and quilting features.',
    bestFor: 'Designers, quilters & precision multi-pattern sewing',
    typicalUsers: 'Advanced hobbyists & boutiques',
  },
  {
    id: 'Boutique',
    label: 'Boutique Sewing Machines',
    shortLabel: 'Boutique',
    image: IMAGES.catHome,
    imageAlt: 'Boutique Sewing Machines',
    description: 'Heavy-duty domestic and compact commercial machines balancing speed, decorative stitch versatility, and blouse finishing.',
    bestFor: 'Custom blouse making, designer wear & home boutiques',
    typicalUsers: 'Independent boutique owners',
  },
  {
    id: 'Industrial Zig-Zag',
    label: 'Industrial Zig-Zag Machines',
    shortLabel: 'Industrial Zig-Zag',
    image: IMAGES.promoIndustrial,
    imageAlt: 'Industrial Zig-Zag Machines',
    description: 'Commercial high-speed zig-zag and pico machines engineered for continuous lace attachment, elastic, and decorative trims.',
    bestFor: 'Saree falls, pico edging, elastic & stretch apparel units',
    typicalUsers: 'Commercial finishing units',
  },
  {
    id: 'Bag Closer',
    label: 'Bag Closer Machines',
    shortLabel: 'Bag Closer',
    image: IMAGES.catIndustrial,
    imageAlt: 'Bag Closer Machines',
    description: 'Portable handheld and heavy-duty industrial sack-stitching machines built to seal jute, woven PP, and kraft paper bags.',
    bestFor: 'Rice mills, agro packaging, grain traders & logistics',
    typicalUsers: 'Mills, warehouses & traders',
  },
  {
    id: 'Buttonhole',
    label: 'Buttonhole & Specialty Machines',
    shortLabel: 'Buttonhole',
    image: IMAGES.promoIndustrial,
    imageAlt: 'Buttonhole and Specialty Machines',
    description: 'Dedicated commercial buttonhole, button-attach, flatlock, and walking-foot units built for apparel finishing speed.',
    bestFor: 'Shirt manufacturing, uniforms & heavy leather/canvas goods',
    typicalUsers: 'Garment factories & master tailors',
  },
  {
    id: 'Accessories',
    label: 'Servo Motors & Accessories',
    shortLabel: 'Accessories',
    image: IMAGES.prodServoMotor,
    imageAlt: 'Sewing Machine Accessories',
    description: 'Energy-saving brushless servo motors, stands, tables, LED lights, specialty presser feet, and quilting attachments.',
    bestFor: 'Upgrading noise levels, speed control & power savings',
    typicalUsers: 'All machine owners',
    showOnHome: true,
  },
  {
    id: 'Spare Parts',
    label: 'Spare Parts',
    shortLabel: 'Spare Parts',
    image: IMAGES.catSpareParts,
    imageAlt: 'Spare Parts',
    description: 'Genuine bobbin cases, shuttle hooks, needles, loopers, blades, belts, foot pedals, and electric control boards.',
    bestFor: 'Routine maintenance, repairs & component replacement',
    typicalUsers: 'Technicians & machine owners',
    showOnHome: true,
  },
];

export const MACHINE_TYPE_GUIDES: MachineTypeGuide[] = [
  {
    id: 'manual',
    category: 'Manual',
    title: 'Manual Sewing Machines (Hand & Treadle)',
    subtitle: 'Traditional cast-iron straight stitch — built for decades without electricity',
    image: IMAGES.catManual,
    imageAlt: 'Manual Sewing Machine',
    overview:
      'Manual machines are the timeless foundation of Indian tailoring. Operated either by turning a hand wheel or pumping a foot treadle mounted on a wooden table, they deliver reliable straight stitches anywhere — regardless of power cuts.',
    howItWorks:
      'Mechanical gears drive a reciprocating shuttle hook and straight needle bar directly from hand or foot momentum, making them exceptionally easy to oil, maintain, and repair.',
    motorType: 'None (Hand crank or foot treadle; optional external motor retrofit)',
    speedRange: 'User-controlled (~600–800 SPM)',
    fabricRange: 'Light cotton, poplin, linen & regular household fabrics',
    powerRequirement: 'Zero electricity needed',
    bestFor: ['Beginners & tailoring students', 'Homes with frequent power interruptions', 'Simple mending, falls & straight seams'],
    keyFeatures: [
      'Solid cast-iron body engineered for multi-decade durability',
      'Simple bobbin winding and manual thread tension dial',
      'Very low maintenance cost with widely stocked spares',
      'Can be upgraded later with an attachable domestic electric motor',
    ],
    buyingTips: [
      'Choose a hand-crank tabletop version for compact spaces or a full foot-treadle stand to free both hands for guiding fabric.',
      'Check shuttle smoothness and needle-bar play before purchasing.',
    ],
    popularBrands: ['USHA', 'SINGER'],
    exampleModels: ['Usha Tailor Deluxe', 'Classic Manual Straight Stitch Set'],
  },
  {
    id: 'home-electric',
    category: 'Electric',
    title: 'Home Electric & Zig-Zag Machines',
    subtitle: 'Compact free-arm machines with built-in stitches for everyday households',
    image: IMAGES.prodZigZag,
    imageAlt: 'Electric Zig-Zag Sewing Machine',
    overview:
      'Electric domestic machines replace hand cranking with a smooth foot-pedal motor and add multi-stitch versatility. Most models include free-arm beds for sleeves and cuffs along with zig-zag, pico, stretch, and buttonhole patterns.',
    howItWorks:
      'A built-in electric motor responds progressively to foot-pedal pressure while mechanical dials let you switch stitch type, stitch length, and zig-zag width quickly.',
    motorType: 'Built-in domestic electric motor (foot pedal)',
    speedRange: 'Up to 800–1,100 SPM',
    fabricRange: 'Silk, georgette, cotton, blouse materials & light-to-medium denim',
    powerRequirement: 'Standard 230V domestic plug',
    bestFor: ['Everyday home tailoring & alterations', 'Blouse stitching, pico & decorative hems', 'Hobbyists upgrading from manual sets'],
    keyFeatures: [
      'Convertible free-arm simplifies sleeves, collars & trouser hems',
      'Multiple built-in stitches: straight, zig-zag, blind hem & buttonhole',
      'Lightweight, portable body with built-in carry handle',
      'Optional twin-needle and specialty presser-foot compatibility',
    ],
    buyingTips: [
      'Look for adjustable stitch width and length rather than just a high stitch count.',
      'If you regularly sew thick jeans or layered cotton, prioritize a heavy-duty metal interior frame model.',
    ],
    popularBrands: ['USHA', 'SINGER', 'BROTHER'],
    exampleModels: ['Usha Janome Dream Stitch', 'Usha Automatic Zig-Zag', 'Singer Heavy Duty', 'Brother GS2700'],
  },
  {
    id: 'computerized',
    category: 'Computerized',
    title: 'Computerized Sewing Machines',
    subtitle: 'Digital LCD precision, automated buttonholes & designer quilting stitches',
    image: IMAGES.catHome,
    imageAlt: 'Computerized Sewing Machine',
    overview:
      'Computerized machines use digital controls and LCD displays to automate stitch selection, length, width, and tension consistency. They are popular with creative hobbyists, quilters, and boutique owners looking for flawless finishing.',
    howItWorks:
      'An internal microprocessor controls stepper motors that move the needle and feed dogs accurately for dozens or hundreds of built-in stitch patterns, letters, and 1-step buttonholes.',
    motorType: 'Precision electronic motor with speed-limiter slider',
    speedRange: 'Up to 800–1,000 SPM (adjustable)',
    fabricRange: 'Fine silks, satin, cotton, quilting layers & stretch knits',
    powerRequirement: 'Standard 230V domestic plug (surge protector recommended)',
    bestFor: ['Quilting & appliqué projects', 'Boutique decorative trims & monograms', 'Learners wanting a speed-control slider & auto needle threader'],
    keyFeatures: [
      'LCD screen displays selected stitch, recommended foot & dimensions',
      'Automatic 1-step buttonhole sizing and start/stop button option',
      'Consistent needle penetration power even at slow stitching speeds',
      'Dozens of utility, satin, stretch & heirloom quilting patterns',
    ],
    buyingTips: [
      'Pair with a basic voltage stabilizer in areas with power fluctuations to protect the control board.',
      'Ask for an in-store demo of auto-threading and buttonhole memory functions.',
    ],
    popularBrands: ['SINGER', 'USHA', 'BROTHER'],
    exampleModels: ['Singer C5205 Computerized', 'Usha Janome Quilt Magic'],
  },
  {
    id: 'boutique',
    category: 'Boutique',
    title: 'Boutique & Light Commercial Machines',
    subtitle: 'Bridging domestic versatility and daily boutique production demands',
    image: IMAGES.catHome,
    imageAlt: 'Boutique Sewing Machine',
    overview:
      'Boutique operators need clean straight seams, dependable zig-zag/pico flexibility, and durable construction that handles multiple hours of stitching each day without overheating.',
    howItWorks:
      'Combines reinforced chassis engineering with versatile stitch dials or pairs a compact high-speed lockstitch machine alongside a multi-stitch electric unit.',
    motorType: 'Heavy-duty electric or compact direct-drive servo',
    speedRange: '1,000–3,500+ SPM depending on model',
    fabricRange: 'Blouse fabrics, silk sarees, crepe, lining, cotton & bridal layers',
    powerRequirement: 'Standard 230V single-phase',
    bestFor: ['Home-based boutique businesses', 'Custom blouse & designer kurti studios', 'Tailors handling 5–15 garments daily'],
    keyFeatures: [
      'Handles delicate zari/silk linings and multi-layer piping cleanly',
      'Stronger feeding power and smoother bobbin systems than entry-level models',
      'Pairs naturally with a 3/4-thread overlock serger for showroom finishes',
    ],
    buyingTips: [
      'Many successful boutiques pair one direct-drive lockstitch (for speed) with one zig-zag machine (for buttonholes, pico & decorative work).',
    ],
    popularBrands: ['USHA', 'BROTHER', 'JACK', 'SINGER'],
    exampleModels: ['Usha Janome Wonder Stitch', 'Brother GS2700', 'Jack F4 Direct Drive'],
  },
  {
    id: 'industrial',
    category: 'Industrial',
    title: 'Industrial Lockstitch Machines (Direct-Drive)',
    subtitle: 'High-speed commercial straight-stitch workhorses built for all-day production',
    image: IMAGES.catIndustrial,
    imageAlt: 'Industrial Direct Drive Lockstitch Sewing Machine',
    overview:
      'Industrial single-needle lockstitch machines are mounted on sturdy full-size steel tables and engineered for 8–12 hours of continuous tailoring. Modern direct-drive models integrate a silent servo motor inside the machine head — saving significant electricity compared to older belt-driven clutch motors.',
    howItWorks:
      'A high-speed rotary hook and automatic oil-bath lubrication system sustain rapid, skip-free stitching. Electronic control panels let operators limit maximum speed, position the needle up/down, and run built-in LED lamps.',
    motorType: 'Integrated Direct-Drive Servo Motor (energy saving & silent)',
    speedRange: 'Up to 4,500–5,000 SPM',
    fabricRange: 'Light shirtings, suiting, cotton, uniforms & medium-heavy denim',
    powerRequirement: 'Single-phase 230V',
    bestFor: ['Professional tailoring shops', 'Uniform & shirt production lines', 'Growing boutiques scaling daily output'],
    keyFeatures: [
      'Whisper-quiet idle — consumes power only when pressing the pedal',
      'Automatic lubrication extends bearing and hook lifespan',
      'Up to 3–5× faster than standard domestic sewing machines',
      'Digital needle positioning and integrated LED needle light',
    ],
    buyingTips: [
      'Choose direct-drive over legacy clutch motors to cut power bills and noise inside your shop.',
      'Confirm table space (approx. 4 ft × 2 ft) and request technician installation on delivery.',
    ],
    popularBrands: ['JACK'],
    exampleModels: ['Jack F4 Direct Drive Lockstitch'],
  },
  {
    id: 'overlock',
    category: 'Overlock',
    title: 'Overlock / Serger Machines (3, 4 & 5 Thread)',
    subtitle: 'Simultaneous trimming and fray-free edge binding for professional garments',
    image: IMAGES.catOverlock,
    imageAlt: 'Overlock Serger Machine',
    overview:
      'Overlock machines (also called sergers) finish the raw edges inside garments in a single pass. Built-in upper and lower knives trim excess seam allowance while loopers wrap threads cleanly around the edge to stop fraying.',
    howItWorks:
      'Unlike lockstitch machines that use a bobbin, overlocks use 3, 4, or 5 cone spools routed through curved loopers. Differential feed keeps stretchy knitwear flat without puckering or waviness.',
    motorType: 'Direct-drive servo or portable domestic motor',
    speedRange: '1,200 SPM (portable) up to 5,500+ SPM (industrial)',
    fabricRange: 'Knitwear, T-shirts, kurtis, silk interiors, sarees & wovens',
    powerRequirement: 'Single-phase 230V',
    bestFor: ['Boutiques upgrading interior finish quality', 'Knitwear & T-shirt manufacturers', 'Preventing fraying on cotton, rayon & silk seams'],
    keyFeatures: [
      '3-thread: clean narrow edge overcasting & lightweight rolled hems',
      '4-thread: reinforced stretch seam combining joining + edge finish',
      '5-thread: safety stitch combining chainstitch + overedge for shirts/denim',
      'Readily stocked blades, loopers, and stretch needles',
    ],
    buyingTips: [
      'Match thread count to your work: 3/4-thread is ideal for boutiques and knitwear; 5-thread suits woven shirt & trouser units.',
      'Always keep spare cutting knives handy for heavy cotton or canvas workloads.',
    ],
    popularBrands: ['JACK', 'GURU', 'REVO'],
    exampleModels: ['Jack 4-Thread Industrial Overlock', 'Guru 81-6 Overlock Machine'],
  },
  {
    id: 'embroidery',
    category: 'Embroidery',
    title: 'Embroidery Machines (Single & Multi-Needle)',
    subtitle: 'Automated precision motifs, bridal blouse patterns & logo monogramming',
    image: IMAGES.catEmbroidery,
    imageAlt: 'Computerized Embroidery Machine',
    overview:
      'Embroidery machines automate decorative stitching using digital pattern files held in fabric hoops. Single-head domestic models work with one needle/thread change at a time, while multi-needle commercial setups switch colors automatically for rapid boutique output.',
    howItWorks:
      'The pantograph hoop moves the tautly framed fabric in X–Y directions beneath the needle according to the loaded design file, coordinating thread tension and stitch density automatically.',
    motorType: 'Computerized multi-axis stepper + drive motor',
    speedRange: '400–1,000+ SPM depending on design complexity',
    fabricRange: 'Blouse silk, cotton, velvet, caps, uniforms & badges',
    powerRequirement: 'Single-phase 230V (UPS/stabilizer strongly advised)',
    bestFor: ['Bridal blouse & maggam-style boutique studios', 'Corporate logo & uniform monogramming', 'Custom gifts, name tags & designer apparel'],
    keyFeatures: [
      'LCD preview screen for design alignment, resizing & rotation',
      'Consistent satin fill and metallic/zari thread handling',
      'Multiple hoop sizes support small badges to full blouse backs',
      'USB pattern loading for custom digitized designs',
    ],
    buyingTips: [
      'Choose single-needle for low-to-medium custom runs; move to multi-needle when color-change speed affects daily income.',
      'Budget for backing stabilizers, embroidery needles, and quality rayon/zari cones.',
    ],
    popularBrands: ['BROTHER', 'GURU', 'USHA'],
    exampleModels: ['Brother Computerized Embroidery Machine', 'Guru Multi-Needle Embroidery Setup'],
  },
  {
    id: 'industrial-zigzag',
    category: 'Industrial Zig-Zag',
    title: 'Industrial Zig-Zag & Pico Machines',
    subtitle: 'High-speed commercial zig-zagging for lace, elastic, saree falls & pico',
    image: IMAGES.promoIndustrial,
    imageAlt: 'Industrial Zig-Zag Machine',
    overview:
      'Unlike domestic zig-zag machines, industrial zig-zag units are built into full-size tables with heavy-duty hook assemblies to sustain high daily speeds on lace borders, innerwear elastic, collars, and saree pico finishing.',
    howItWorks:
      'A cam-driven or electronically oscillating needle bar combines side-to-side swing width control with robust feed dogs that handle stretch and sheer borders uniformly.',
    motorType: 'Direct-drive or external servo motor',
    speedRange: 'Up to 3,500–4,500 SPM',
    fabricRange: 'Sarees, chiffon, lace, elastic bands, lingerie & stretch trims',
    powerRequirement: 'Single-phase 230V',
    bestFor: ['Saree fall & pico finishing counters', 'Garment lace & elastic attachment', 'High-volume boutique decorative edging'],
    keyFeatures: [
      'Wide adjustable zig-zag swing width for satin borders & tacking',
      'Knee-lifter bar lets operators pivot fabric hands-free',
      'Heavy-duty steel gears resist wear under continuous use',
    ],
    buyingTips: [
      'Verify whether you need 2-step (standard zig-zag) or 3-step (elastic/tricot) stitch capability for your garment line.',
    ],
    popularBrands: ['JACK', 'Other Brands'],
    exampleModels: ['Industrial Zig-Zag & Pico Machine'],
  },
  {
    id: 'bag-closer',
    category: 'Bag Closer',
    title: 'Bag Closer Sewing Machines',
    subtitle: 'Portable & heavy-duty sack stitching for mills, agro & packaging lines',
    image: IMAGES.catIndustrial,
    imageAlt: 'Portable Bag Closer Machine',
    overview:
      'Bag closer machines are compact handheld industrial stitchers specifically built to seal filled sacks cleanly and quickly. They run a tough chain-stitch that resists tearing during transport yet unravels smoothly when the customer pulls the end cord.',
    howItWorks:
      'An integrated motor drives a heavy industrial needle and looper through thick multi-wall kraft, jute, or woven polypropylene bags as the operator walks the unit across the bag mouth.',
    motorType: 'Built-in high-torque portable AC motor',
    speedRange: '1,200–1,800 stitches/min',
    fabricRange: 'Jute, gunny, woven PP, HDPE, canvas & kraft paper sacks',
    powerRequirement: 'Single-phase 230V',
    bestFor: ['Rice mills, flour mills & grain merchants', 'Fertilizer, seed & animal feed packaging', 'Logistics hubs & agricultural warehouses'],
    keyFeatures: [
      'Lightweight balanced grip for effortless handheld sealing',
      'Semi-automatic thread cutter saves time on every sack',
      'Single-thread or double-thread heavy-duty chain stitch options',
      'Replaceable oil pump, blades, needles & thread cones stocked',
    ],
    buyingTips: [
      'Regularly blow out dust and rice bran lint and oil moving joints daily for trouble-free mill performance.',
    ],
    popularBrands: ['REVO', 'GURU'],
    exampleModels: ['Revo Portable Bag Closer Machine'],
  },
  {
    id: 'buttonhole',
    category: 'Buttonhole',
    title: 'Buttonhole & Specialty Industrial Units',
    subtitle: 'Dedicated commercial finishing machines for shirts, uniforms & heavy goods',
    image: IMAGES.promoIndustrial,
    imageAlt: 'Commercial Buttonhole Sewing Machine',
    overview:
      'As tailoring shops and factories grow, dedicated specialty machines dramatically cut finishing time. Electronic buttonhole machines stitch and slit crisp, uniform buttonholes in seconds, ensuring every shirt or uniform looks retail-ready.',
    howItWorks:
      'Automated clamp frames hold the garment flat while programmed stitch cycles execute bar-tacks, purl sides, and a clean center knife slit in one press of the pedal.',
    motorType: 'Integrated servo motor with automated cutter',
    speedRange: 'Up to 3,600 SPM',
    fabricRange: 'Shirting, suiting, trousers, uniforms & knit plackets',
    powerRequirement: 'Single-phase 230V',
    bestFor: ['Shirt & uniform manufacturers', 'Dedicated tailoring job-work centers', 'High-output apparel workshops'],
    keyFeatures: [
      'Consistent buttonhole length and dense edge finishing',
      'Built-in automatic knife cleanly cuts the slot after stitching',
      'High-speed cycle dramatically increases shirts finished per hour',
    ],
    buyingTips: [
      'Also ask our store about complementary button-attach, flatlock, and walking-foot machines if expanding your production line.',
    ],
    popularBrands: ['JACK'],
    exampleModels: ['Jack JK-T781G-Z Buttonhole Machine'],
  },
];

export const MACHINE_COMPARISON_ROWS: ComparisonRow[] = [
  {
    type: 'Manual (Hand / Treadle)',
    category: 'Manual',
    primaryUse: 'Basic home stitching & learning',
    motorDrive: 'Hand wheel / foot treadle',
    typicalSpeed: '600–800 SPM',
    fabricRange: 'Cotton, linen, light cloth',
    stitchOptions: 'Straight stitch only',
    bestFor: 'Beginners & power-free use',
  },
  {
    type: 'Electric / Zig-Zag',
    category: 'Electric',
    primaryUse: 'Home tailoring & blouse work',
    motorDrive: 'Built-in electric motor',
    typicalSpeed: '800–1,100 SPM',
    fabricRange: 'Silk to medium denim',
    stitchOptions: 'Straight, zig-zag, pico & basic',
    bestFor: 'Households & learners',
  },
  {
    type: 'Computerized',
    category: 'Computerized',
    primaryUse: 'Precision & decorative sewing',
    motorDrive: 'Digital electronic motor',
    typicalSpeed: '800–1,000 SPM',
    fabricRange: 'Fine silk, knits & quilting',
    stitchOptions: 'Dozens–100+ patterns & 1-step BH',
    bestFor: 'Quilters & creative studios',
  },
  {
    type: 'Industrial Lockstitch',
    category: 'Industrial',
    primaryUse: 'All-day commercial tailoring',
    motorDrive: 'Direct-drive servo motor',
    typicalSpeed: '4,500–5,000 SPM',
    fabricRange: 'Shirting, suiting & denim',
    stitchOptions: 'High-speed straight lockstitch',
    bestFor: 'Tailor shops & boutiques',
  },
  {
    type: 'Overlock / Serger',
    category: 'Overlock',
    primaryUse: 'Edge trimming & seam binding',
    motorDrive: 'Servo / portable motor',
    typicalSpeed: '1,200–5,500 SPM',
    fabricRange: 'Knits, kurtis, silk & wovens',
    stitchOptions: '3 / 4 / 5-thread overedge',
    bestFor: 'Boutiques & garment units',
  },
  {
    type: 'Embroidery',
    category: 'Embroidery',
    primaryUse: 'Motifs, logos & bridal work',
    motorDrive: 'Computerized multi-axis',
    typicalSpeed: '400–1,000+ SPM',
    fabricRange: 'Blouse silk, velvet, caps',
    stitchOptions: 'Digital X–Y hoop embroidery',
    bestFor: 'Bridal & monogram studios',
  },
  {
    type: 'Industrial Zig-Zag',
    category: 'Industrial Zig-Zag',
    primaryUse: 'Pico, lace & elastic trims',
    motorDrive: 'Direct-drive / servo',
    typicalSpeed: '3,500–4,500 SPM',
    fabricRange: 'Sarees, lace, elastic',
    stitchOptions: 'Wide zig-zag & satin trim',
    bestFor: 'Commercial finishing units',
  },
  {
    type: 'Bag Closer',
    category: 'Bag Closer',
    primaryUse: 'Sealing grain & PP sacks',
    motorDrive: 'Portable AC motor',
    typicalSpeed: '1,200–1,800 SPM',
    fabricRange: 'Jute, PP, HDPE & kraft',
    stitchOptions: 'Heavy-duty chain stitch',
    bestFor: 'Mills, agro & packaging',
  },
  {
    type: 'Buttonhole',
    category: 'Buttonhole',
    primaryUse: 'Automated shirt buttonholes',
    motorDrive: 'Electronic servo + cutter',
    typicalSpeed: 'Up to 3,600 SPM',
    fabricRange: 'Shirting, uniforms, suiting',
    stitchOptions: 'Auto bar-tack buttonhole',
    bestFor: 'Apparel & uniform units',
  },
];

export const USE_CASE_RECOMMENDATIONS: UseCaseRecommendation[] = [
  {
    id: 'home-learner',
    label: 'Home Use & Learning',
    summary: 'Mending, everyday tailoring, school uniforms, and learning to stitch cleanly.',
    recommendedCategories: ['Home Sewing', 'Electric', 'Manual'],
    advice:
      'Start with a compact electric free-arm zig-zag machine for convenience and versatility, or pick a classic manual cast-iron machine if you prefer zero-electricity simplicity.',
  },
  {
    id: 'boutique',
    label: 'Boutique & Blouse Studio',
    summary: 'Daily designer blouses, kurtis, piping, decorative hems, and showroom finishing.',
    recommendedCategories: ['Boutique', 'Industrial', 'Overlock', 'Computerized'],
    advice:
      'Most thriving boutiques pair one silent direct-drive lockstitch machine for fast straight seams with a 4-thread overlock serger and a zig-zag or computerized model for finishing.',
  },
  {
    id: 'garment-unit',
    label: 'Tailoring Shop & Garment Unit',
    summary: 'High daily volumes, shirts, trousers, uniforms, and shift-based durability.',
    recommendedCategories: ['Industrial', 'Overlock', 'Industrial Zig-Zag', 'Buttonhole'],
    advice:
      'Direct-drive industrial machines cut power consumption and noise drastically compared to older clutch motors. Add overlock and buttonhole units to eliminate finishing bottlenecks.',
  },
  {
    id: 'embroidery-studio',
    label: 'Embroidery & Bridal Customization',
    summary: 'Bridal blouse motifs, zari patterns, corporate logos, badges, and monogramming.',
    recommendedCategories: ['Embroidery', 'Computerized'],
    advice:
      'Choose single-head computerized embroidery for custom low-volume work, or step up to a multi-needle setup when automatic color changes speed up daily orders.',
  },
  {
    id: 'packaging',
    label: 'Rice Mills & Sack Packaging',
    summary: 'Quickly sealing filled jute, woven PP, HDPE, and kraft paper bags.',
    recommendedCategories: ['Bag Closer', 'Spare Parts'],
    advice:
      'A portable handheld bag closer seals sacks in seconds with strong chain-stitching. Stock spare needles, blades, and heavy poly cones for uninterrupted mill shifts.',
  },
];

export const PRODUCTS: ProductItem[] = [
  // Featured & Home/Electric/Computerized
  {
    id: 'usha-zigzag',
    name: 'Usha Automatic Zig-Zag Electric Machine',
    brand: 'USHA',
    brandFilter: 'USHA',
    category: 'Electric',
    badge: 'Popular',
    badgeTone: 'accent',
    priceLabel: 'Enquire for Price',
    image: IMAGES.prodZigZag,
    imageAlt: 'Usha Automatic Zig-Zag Electric Sewing Machine',
    featured: true,
    shortDescription:
      'Versatile multi-stitch electric zig-zag machine ideal for home tailoring, pico, and decorative seams.',
    fullDescription:
      'A popular domestic choice for households and small boutiques, offering smooth automatic zig-zag stitching, built-in stitch patterns, free-arm capability for cuffs and sleeves, and dependable after-sales support from our Nellore showroom.',
    idealFor: ['Home tailoring', 'Blouse & kurti finishing', 'Decorative stitching', 'Beginners & learners'],
    highlights: [
      'Free-arm design for sleeves, collars, and circular stitching',
      'Multiple built-in stitch functions including buttonhole and zig-zag',
      'Compact body with smooth electric motor and foot control',
      'In-store demonstration and service support included',
    ],
    specs: [
      { label: 'Brand', value: 'USHA' },
      { label: 'Category', value: 'Electric / Home Sewing' },
      { label: 'Stitch Type', value: 'Straight, Zig-Zag & Decorative' },
      { label: 'Drive', value: 'Electric Motor with Foot Pedal' },
      { label: 'Bed Type', value: 'Convertible Free-Arm' },
      { label: 'Service Support', value: 'Nellore Showroom & Workshop' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Usha Automatic Zig-Zag Electric Machine. Please share more details and the latest price.',
  },
  {
    id: 'singer-hd',
    name: 'Singer Heavy Duty Electric Sewing Machine',
    brand: 'SINGER',
    brandFilter: 'SINGER',
    category: 'Home Sewing',
    badge: 'Heavy Duty',
    badgeTone: 'primary',
    priceLabel: 'Enquire for Price',
    image: IMAGES.catHome,
    imageAlt: 'Singer Heavy Duty Electric Sewing Machine',
    featured: true,
    shortDescription:
      'Reinforced metal-frame domestic machine built to handle denim, heavy cotton, and layered fabrics.',
    fullDescription:
      'Designed for demanding home sewists and growing boutiques, the Singer Heavy Duty series combines a rigid interior frame with a high-speed electric motor for consistent tension across silk, cotton, and thick denim layers.',
    idealFor: ['Denim & canvas alterations', 'Boutique dressmaking', 'Regular daily stitching'],
    highlights: [
      'Heavy-duty interior metal frame for skip-free stitching',
      'Strong penetration power for multiple fabric layers',
      'Adjustable stitch length and width dials',
      'Genuine needles and presser feet stocked at our store',
    ],
    specs: [
      { label: 'Brand', value: 'SINGER' },
      { label: 'Category', value: 'Home Sewing' },
      { label: 'Frame', value: 'Heavy-Duty Metal Interior' },
      { label: 'Drive', value: 'High-Speed Electric' },
      { label: 'Fabric Range', value: 'Sheer to Heavy Denim' },
      { label: 'Warranty Support', value: 'Store-Assisted Service' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Singer Heavy Duty Electric Sewing Machine. Please share more details and the latest price.',
  },
  {
    id: 'jack-lockstitch',
    name: 'Jack F4 Direct Drive Single Needle Lockstitch',
    brand: 'JACK',
    brandFilter: 'JACK',
    category: 'Industrial',
    badge: 'Industrial',
    badgeTone: 'accent',
    priceLabel: 'Enquire for Price',
    image: IMAGES.catIndustrial,
    imageAlt: 'Jack Direct Drive Lockstitch Industrial Machine',
    featured: true,
    shortDescription:
      'Quiet, energy-saving direct-drive industrial lockstitch machine for boutiques and tailoring units.',
    fullDescription:
      'Built for all-day commercial tailoring, the Jack F4 direct-drive lockstitch eliminates noisy clutch belts and lowers electricity bills. Integrated needle positioning, speed control panel, and LED work lighting make every seam faster and cleaner.',
    idealFor: ['Tailoring shops', 'Boutique production', 'Uniform & shirt manufacturing'],
    highlights: [
      'Integrated direct-drive servo motor saves electricity',
      'Low vibration and whisper-quiet continuous operation',
      'Built-in LED needle lamp and digital speed control panel',
      'Full installation & table stand assembly guidance',
    ],
    specs: [
      { label: 'Brand', value: 'JACK' },
      { label: 'Model Series', value: 'F4 Direct Drive' },
      { label: 'Category', value: 'Industrial' },
      { label: 'Needle System', value: 'Single Needle Lockstitch' },
      { label: 'Motor', value: 'Integrated Direct-Drive Servo' },
      { label: 'Lubrication', value: 'Automatic Oil System' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Jack F4 Direct Drive Single Needle Lockstitch. Please share more details and the latest price.',
  },
  {
    id: 'brother-embroidery',
    name: 'Brother Computerized Embroidery Machine',
    brand: 'BROTHER',
    brandFilter: 'BROTHER',
    category: 'Embroidery',
    badge: 'Embroidery',
    badgeTone: 'primary',
    priceLabel: 'Enquire for Price',
    image: IMAGES.catEmbroidery,
    imageAlt: 'Brother Computerized Embroidery Machine',
    featured: true,
    shortDescription:
      'Precision computerized embroidery machine for monograms, bridal blouse motifs, and custom patterns.',
    fullDescription:
      'Create crisp, repeatable embroidery patterns for boutiques, bridal wear, and personalized textiles. Intuitive LCD controls let you preview, align, and stitch intricate designs with consistent thread tension.',
    idealFor: ['Bridal blouse embroidery', 'Custom monogramming', 'Boutique studios'],
    highlights: [
      'User-friendly LCD design selection and alignment',
      'Consistent thread tension for fine zari and rayon threads',
      'Multiple hoop sizes supported for versatile motifs',
      'Setup walkthrough and thread accessory guidance at store',
    ],
    specs: [
      { label: 'Brand', value: 'BROTHER' },
      { label: 'Category', value: 'Embroidery' },
      { label: 'Control', value: 'Computerized Digital Display' },
      { label: 'Threading', value: 'Guided Auto Threader' },
      { label: 'Application', value: 'Decorative & Monogram Work' },
      { label: 'Support', value: 'Spare Hoops & Needles Stocked' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Brother Computerized Embroidery Machine. Please share more details and the latest price.',
  },
  // Best sellers
  {
    id: 'manual-classic',
    name: 'Classic Manual Straight Stitch Set',
    brand: 'USHA / SINGER',
    brandFilter: 'USHA',
    category: 'Manual',
    priceLabel: 'Enquire for Price',
    image: IMAGES.catManual,
    imageAlt: 'Classic Manual Domestic Sewing Machine',
    bestSeller: true,
    shortDescription:
      'Timeless cast-iron straight stitch machine that runs without electricity — reliable for generations.',
    fullDescription:
      'A trusted staple in Indian homes and tailoring training centers. Engineered with solid cast-iron mechanics, this classic manual set works smoothly with a hand wheel or foot-treadle stand and requires minimal upkeep.',
    idealFor: ['Power-independent stitching', 'Home mending & tailoring', 'Training institutes'],
    highlights: [
      'Durable cast-iron head built for decades of operation',
      'Available with hand attachment or wooden treadle table',
      'Simple bobbin winding and tension adjustment',
      'Readily available spare shuttles, belts, and needles',
    ],
    specs: [
      { label: 'Brands', value: 'USHA / SINGER Options' },
      { label: 'Category', value: 'Manual' },
      { label: 'Stitch Type', value: 'Straight Stitch' },
      { label: 'Operation', value: 'Hand Crank / Foot Treadle' },
      { label: 'Body', value: 'Cast-Iron Heritage Construction' },
      { label: 'Maintenance', value: 'Standard Oil & Brush Care' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Classic Manual Straight Stitch Set. Please share more details and the latest price.',
  },
  {
    id: 'jack-overlock',
    name: 'Jack 4-Thread Industrial Overlock Machine',
    brand: 'JACK',
    brandFilter: 'JACK',
    category: 'Overlock',
    priceLabel: 'Enquire for Price',
    image: IMAGES.catOverlock,
    imageAlt: '4-Thread Overlock Machine',
    bestSeller: true,
    shortDescription:
      'High-speed 4-thread overlock serger delivering clean, stretchable garment seams and edge trimming.',
    fullDescription:
      'Essential for boutiques, knitwear makers, and commercial tailoring units. Trims and finishes raw edges in a single smooth pass, preventing fraying and giving garments a crisp factory finish.',
    idealFor: ['Knitwear & T-shirt stitching', 'Boutique garment finishing', 'Commercial workshops'],
    highlights: [
      'Crisp 3-thread or 4-thread edge finishing with built-in cutter',
      'Differential feed prevents puckering on stretch fabrics',
      'Energy-saving direct-drive performance',
      'Compatible loopers, blades, and needles stocked locally',
    ],
    specs: [
      { label: 'Brand', value: 'JACK' },
      { label: 'Category', value: 'Overlock' },
      { label: 'Thread Config', value: '4-Thread Overlock' },
      { label: 'Drive', value: 'Direct-Drive Servo' },
      { label: 'Edge Finish', value: 'Trim & Overedge Simultaneously' },
      { label: 'Spares', value: 'Blades & Loopers Available' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Jack 4-Thread Industrial Overlock Machine. Please share more details and the latest price.',
  },
  {
    id: 'servo-motor',
    name: 'Brushless Energy-Saving Servo Motor',
    brand: 'ACCESSORIES',
    brandFilter: 'Other Brands',
    category: 'Accessories',
    priceLabel: 'Enquire for Price',
    image: IMAGES.prodServoMotor,
    imageAlt: 'Energy Saving Servo Motor',
    bestSeller: true,
    shortDescription:
      'Universal industrial servo motor retrofit that cuts electricity usage and runs silently.',
    fullDescription:
      'Upgrade older clutch-motor industrial sewing machines with a modern brushless servo motor. Only draws power when the pedal is pressed, gives precise variable speed control, and eliminates loud humming in your shop.',
    idealFor: ['Upgrading clutch-motor machines', 'Reducing workshop power bills', 'Quiet boutique environments'],
    highlights: [
      'Draws minimal power when idling between seams',
      'Digital variable speed cap ideal for beginners or experts',
      'Low heat and silent brushless operation',
      'Universal mounting bracket for most industrial tables',
    ],
    specs: [
      { label: 'Type', value: 'Brushless Industrial Servo Motor' },
      { label: 'Category', value: 'Accessories' },
      { label: 'Speed Control', value: 'Adjustable Digital Controller' },
      { label: 'Compatibility', value: 'Standard Lockstitch & Overlock Tables' },
      { label: 'Noise Level', value: 'Silent Idle / Low Vibration' },
      { label: 'Installation', value: 'Technician Fitting Available' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Brushless Energy-Saving Servo Motor. Please share more details and the latest price.',
  },
  // Expanded catalog inspired by reference dealership categories
  {
    id: 'usha-dream-stitch',
    name: 'Usha Janome Dream Stitch Automatic Machine',
    brand: 'USHA',
    brandFilter: 'USHA',
    category: 'Home Sewing',
    badge: 'Home Favorite',
    badgeTone: 'accent',
    priceLabel: 'Enquire for Price',
    image: IMAGES.catHome,
    imageAlt: 'Usha Janome Dream Stitch Home Sewing Machine',
    shortDescription:
      'Easy-to-learn compact free-arm machine with 7 stitch functions and 4-step buttonhole for home beginners.',
    fullDescription:
      'One of India’s most popular starter electric machines. Its lightweight design, color-coded threading guide, and built-in stitch dial make everyday mending, dressmaking, and blouse stitching effortless for learners.',
    idealFor: ['First-time home sewists', 'Mending & alterations', 'Hobby craft projects'],
    highlights: [
      '7 built-in stitch functions including buttonhole and zig-zag',
      'Compact free-arm bed for trouser hems and sleeves',
      'Simple dial stitch selection and auto-tripping bobbin winder',
      'Strong local service and spare parts support',
    ],
    specs: [
      { label: 'Brand', value: 'USHA Janome' },
      { label: 'Category', value: 'Home Sewing / Electric' },
      { label: 'Buttonhole', value: '4-Step Built-In' },
      { label: 'Stitch Dial', value: 'Multiple Utility & Zig-Zag' },
      { label: 'Bed Type', value: 'Free-Arm Compact' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Usha Janome Dream Stitch Automatic Machine. Please share details and latest price.',
  },
  {
    id: 'usha-wonder-stitch',
    name: 'Usha Janome Wonder Stitch Boutique Machine',
    brand: 'USHA',
    brandFilter: 'USHA',
    category: 'Boutique',
    badge: 'Boutique',
    badgeTone: 'accent',
    priceLabel: 'Enquire for Price',
    image: IMAGES.prodZigZag,
    imageAlt: 'Usha Janome Wonder Stitch Boutique Sewing Machine',
    shortDescription:
      'Versatile 13-stitch electric machine with adjustable stitch length, width, and auto needle threader.',
    fullDescription:
      'A step up from basic domestic machines, tailored for creative home sewists and boutique blouse makers. Offers stretch stitches, rolled hem finishing, decorative trims, and a convenient drop-feed function for free-motion work.',
    idealFor: ['Home boutiques', 'Decorative blouse edges', 'Stretch & knit fabrics'],
    highlights: [
      '13 built-in stitch styles with adjustable length and width',
      'Automatic needle threader saves time during thread changes',
      'One-hand thread cutter and LED sewing light',
      'Compatible with optional zipper, pico & quilting feet',
    ],
    specs: [
      { label: 'Brand', value: 'USHA Janome' },
      { label: 'Category', value: 'Boutique / Electric' },
      { label: 'Built-In Stitches', value: '13 Utility & Decorative' },
      { label: 'Threading', value: 'Auto Needle Threader' },
      { label: 'Application', value: 'Home & Light Boutique' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Usha Janome Wonder Stitch Boutique Machine. Please share details and latest price.',
  },
  {
    id: 'usha-quilt-magic',
    name: 'Usha Janome Quilt Magic Computerized Machine',
    brand: 'USHA',
    brandFilter: 'USHA',
    category: 'Computerized',
    badge: 'Computerized',
    badgeTone: 'primary',
    priceLabel: 'Enquire for Price',
    image: IMAGES.catHome,
    imageAlt: 'Usha Janome Quilt Magic Computerized Sewing Machine',
    shortDescription:
      'Digitally controlled quilting and pattern sewing machine built for multi-layer creativity and precision.',
    fullDescription:
      'Designed for quilters, boutique designers, and passionate sewists seeking smooth digital stitch selection, programmable patterns, and consistent needle power across batting and layered fabrics.',
    idealFor: ['Quilting & patchwork', 'Boutique decorative borders', 'Precision dressmaking'],
    highlights: [
      'LCD stitch readout with quick digital selection controls',
      'Smooth feed handling for thick quilt sandwiches and trims',
      'Start/stop button and adjustable speed limiter',
      'Automated 1-step buttonholes for crisp garment closures',
    ],
    specs: [
      { label: 'Brand', value: 'USHA Janome' },
      { label: 'Category', value: 'Computerized / Boutique' },
      { label: 'Display', value: 'Digital LCD Panel' },
      { label: 'Specialty', value: 'Quilting & Decorative Patterns' },
      { label: 'Power Control', value: 'Speed Limiter Slider' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Usha Janome Quilt Magic Computerized Machine. Please share details and latest price.',
  },
  {
    id: 'usha-tailor-deluxe',
    name: 'Usha Tailor Deluxe Manual Sewing Machine',
    brand: 'USHA',
    brandFilter: 'USHA',
    category: 'Manual',
    priceLabel: 'Enquire for Price',
    image: IMAGES.catManual,
    imageAlt: 'Usha Tailor Deluxe Manual Sewing Machine',
    shortDescription:
      'Classic heavy-duty straight-stitch tailoring machine available with hand crank, treadle table, or motor.',
    fullDescription:
      'Trusted across generations of Indian homes and tailors. Its robust cast-iron head delivers crisp straight stitches with minimal upkeep and full compatibility with standard shuttles, belts, and needles.',
    idealFor: ['Daily home sewing', 'Power-free tailoring', 'Training institutes'],
    highlights: [
      'Proven cast-iron frame engineered for longevity',
      'Open-type shuttle race simplifies cleaning and oiling',
      'Convertible from manual hand/treadle to motorized operation',
      'Full spare parts availability at our Nellore counter',
    ],
    specs: [
      { label: 'Brand', value: 'USHA' },
      { label: 'Category', value: 'Manual' },
      { label: 'Stitch Type', value: 'Straight Stitch' },
      { label: 'Drive Options', value: 'Hand / Treadle / Motor Add-On' },
      { label: 'Maintenance', value: 'Low-Cost Mechanical Care' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Usha Tailor Deluxe Manual Sewing Machine. Please share details and latest price.',
  },
  {
    id: 'singer-c5205',
    name: 'Singer C5205 Computerized Sewing Machine',
    brand: 'SINGER',
    brandFilter: 'SINGER',
    category: 'Computerized',
    badge: 'Computerized',
    badgeTone: 'primary',
    priceLabel: 'Enquire for Price',
    image: IMAGES.prodZigZag,
    imageAlt: 'Singer C5205 Computerized Sewing Machine',
    shortDescription:
      'Feature-rich computerized domestic machine with LCD display, push-button stitch selection, and auto buttonholes.',
    fullDescription:
      'The Singer C5205 brings automated precision to your sewing table. Push buttons allow effortless stitch selection with pre-set optimal length and width, making it equally friendly for beginners and advanced designers.',
    idealFor: ['Creative home sewing', 'Designer garments', 'Fast repeatable buttonholes'],
    highlights: [
      'Clear LCD display shows stitch number, foot, and settings',
      'Automated 1-step buttonhole stitching with consistent sizing',
      'Built-in needle threader and bright LED workspace lighting',
      'Heavy-duty metal interior frame supports varied fabrics',
    ],
    specs: [
      { label: 'Brand', value: 'SINGER' },
      { label: 'Model', value: 'C5205' },
      { label: 'Category', value: 'Computerized' },
      { label: 'Control', value: 'Push-Button Digital LCD' },
      { label: 'Buttonhole', value: 'Automatic 1-Step' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Singer C5205 Computerized Sewing Machine. Please share details and latest price.',
  },
  {
    id: 'singer-merritt',
    name: 'Singer Merritt Universal Straight Stitch',
    brand: 'SINGER',
    brandFilter: 'SINGER',
    category: 'Home Sewing',
    priceLabel: 'Enquire for Price',
    image: IMAGES.catManual,
    imageAlt: 'Singer Merritt Universal Sewing Machine',
    shortDescription:
      'Dependable entry-level straight-stitch domestic machine known for smooth operation and simple care.',
    fullDescription:
      'A favorite household machine ideal for everyday repairs, curtains, cotton dressmaking, and beginner tailoring classes. Available with hand attachment, wooden base, or external motor upgrade.',
    idealFor: ['Beginners', 'Everyday mending', 'Tailoring students'],
    highlights: [
      'Classic mechanical durability built for home longevity',
      'Straightforward lever reverse stitching for seam locking',
      'Smooth spool pin and bobbin winding system',
      'Easy access to Singer-compatible bobbins and needles',
    ],
    specs: [
      { label: 'Brand', value: 'SINGER' },
      { label: 'Series', value: 'Merritt Universal' },
      { label: 'Category', value: 'Home Sewing / Manual' },
      { label: 'Stitch Type', value: 'Straight Stitch' },
      { label: 'Drive', value: 'Manual / Motor Option' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Singer Merritt Universal Straight Stitch. Please share details and latest price.',
  },
  {
    id: 'brother-gs2700',
    name: 'Brother GS2700 27-Stitch Electric Machine',
    brand: 'BROTHER',
    brandFilter: 'BROTHER',
    category: 'Boutique',
    badge: 'Popular',
    badgeTone: 'accent',
    priceLabel: 'Enquire for Price',
    image: IMAGES.prodZigZag,
    imageAlt: 'Brother GS2700 27-Stitch Sewing Machine',
    shortDescription:
      'Smooth 27-stitch free-arm machine featuring top-load bobbin, LED lighting, and 1-step buttonhole.',
    fullDescription:
      'Well-loved by hobbyists and boutique owners alike, the Brother GS2700 combines 27 practical utility and decorative stitches with a jam-resistant drop-in top bobbin and quiet electric motor performance.',
    idealFor: ['Boutique alterations', 'Home dressmaking', 'Decorative hems & stretch fabrics'],
    highlights: [
      '27 built-in stitches including blind hem, stretch, and decorative',
      'Quick-set drop-in bobbin simplifies threading and checks',
      '1-step automatic buttonhole and built-in needle threader',
      'Bright LED lighting reduces eye strain during long sessions',
    ],
    specs: [
      { label: 'Brand', value: 'BROTHER' },
      { label: 'Model', value: 'GS2700' },
      { label: 'Category', value: 'Boutique / Electric' },
      { label: 'Built-In Stitches', value: '27 Functions' },
      { label: 'Bobbin System', value: 'Quick-Set Top Load' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Brother GS2700 27-Stitch Electric Machine. Please share details and latest price.',
  },
  {
    id: 'brother-ja20',
    name: 'Brother JA20 Domestic Electric Machine',
    brand: 'BROTHER',
    brandFilter: 'BROTHER',
    category: 'Home Sewing',
    priceLabel: 'Enquire for Price',
    image: IMAGES.catHome,
    imageAlt: 'Brother JA20 Domestic Sewing Machine',
    shortDescription:
      'Compact, easy-to-use 20-stitch electric machine tailored for everyday household sewing needs.',
    fullDescription:
      'Designed for smooth learning and consistent household stitching, the Brother JA20 features 20 essential stitches, a free-arm flatbed conversion, and low-noise operation suitable for apartments and home studios.',
    idealFor: ['Beginners', 'Compact homes', 'Light-to-medium fabrics'],
    highlights: [
      '20 built-in utility and decorative stitch choices',
      'Simple rotary dial controls for fast setup',
      'LED light and reverse sewing lever included',
      'Lightweight portable frame for easy storage',
    ],
    specs: [
      { label: 'Brand', value: 'BROTHER' },
      { label: 'Model', value: 'JA20' },
      { label: 'Category', value: 'Home Sewing' },
      { label: 'Stitches', value: '20 Built-In' },
      { label: 'Bed Type', value: 'Free-Arm Convertible' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Brother JA20 Domestic Electric Machine. Please share details and latest price.',
  },
  {
    id: 'jack-buttonhole-t781',
    name: 'Jack JK-T781G-Z Buttonhole Machine Set',
    brand: 'JACK',
    brandFilter: 'JACK',
    category: 'Buttonhole',
    badge: 'Specialty',
    badgeTone: 'primary',
    priceLabel: 'Enquire for Price',
    image: IMAGES.promoIndustrial,
    imageAlt: 'Jack JK-T781G-Z Commercial Buttonhole Machine',
    shortDescription:
      'High-speed commercial electronic buttonhole machine with auto thread trimming and clean center cutter.',
    fullDescription:
      'Built for shirt makers, uniform suppliers, and high-volume tailoring units. Automates buttonhole stitching and clean center slitting with consistent tension and dense bar-tacks for crisp retail-grade garment finishing.',
    idealFor: ['Shirt & uniform factories', 'Tailoring job-work shops', 'Apparel finishing lines'],
    highlights: [
      'Automated stitch cycle + sharp center knife cutter',
      'Integrated direct-drive motor cuts power usage and noise',
      'Consistent buttonhole density on light to medium fabrics',
      'Installation and operator training support available',
    ],
    specs: [
      { label: 'Brand', value: 'JACK' },
      { label: 'Model', value: 'JK-T781G-Z' },
      { label: 'Category', value: 'Buttonhole / Specialty' },
      { label: 'Operation', value: 'Commercial Auto-Cut Buttonhole' },
      { label: 'Motor', value: 'Integrated Direct-Drive Servo' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Jack JK-T781G-Z Buttonhole Machine Set. Please share details and latest price.',
  },
  {
    id: 'guru-overlock-81-6',
    name: 'Guru 81-6 Industrial Overlock Machine',
    brand: 'GURU',
    brandFilter: 'GURU',
    category: 'Overlock',
    priceLabel: 'Enquire for Price',
    image: IMAGES.catOverlock,
    imageAlt: 'Guru 81-6 Industrial Overlock Machine',
    shortDescription:
      'Reliable multi-thread industrial overlock machine engineered for crisp edge binding and long runs.',
    fullDescription:
      'Ideal for tailoring workshops and boutique finishing counters seeking durable overcasting on sarees, kurtis, shirts, and stretch garments. Built with accessible looper covers for quick threading and blade checks.',
    idealFor: ['Tailoring finishing counters', 'Boutique production', 'Everyday overedge stitching'],
    highlights: [
      'Clean edge trim and wrap prevents fabric fraying',
      'Sturdy steel looper mechanism for daily workloads',
      'Simple tension adjustment dials for varied thread types',
      'Compatible knives, needles, and spare parts stocked',
    ],
    specs: [
      { label: 'Brand', value: 'GURU' },
      { label: 'Model', value: '81-6' },
      { label: 'Category', value: 'Overlock' },
      { label: 'Application', value: 'Commercial Edge Finishing' },
      { label: 'Support', value: 'Spares & Servicing at Store' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Guru 81-6 Industrial Overlock Machine. Please share details and latest price.',
  },
  {
    id: 'industrial-zigzag-pico',
    name: 'Commercial Industrial Zig-Zag & Pico Machine',
    brand: 'JACK',
    brandFilter: 'JACK',
    category: 'Industrial Zig-Zag',
    badge: 'Commercial',
    badgeTone: 'accent',
    priceLabel: 'Enquire for Price',
    image: IMAGES.promoIndustrial,
    imageAlt: 'Industrial Zig-Zag and Pico Sewing Machine',
    shortDescription:
      'High-speed table-mounted zig-zag and pico machine for saree falls, lace attachment, and elastic seams.',
    fullDescription:
      'Engineered for continuous commercial finishing work where domestic zig-zag machines fall short. Delivers crisp satin borders, pico edging, and stretch elastic seams smoothly all day long.',
    idealFor: ['Saree fall & pico shops', 'Lace & border attachment', 'Elastic & knitwear trims'],
    highlights: [
      'Adjustable wide zig-zag swing width for versatile trims',
      'Heavy-duty rotary hook handles sustained high speeds',
      'Compatible with energy-saving servo motor mounting',
      'Hands-free knee lifter bar speeds up fabric pivoting',
    ],
    specs: [
      { label: 'Brand', value: 'JACK' },
      { label: 'Category', value: 'Industrial Zig-Zag' },
      { label: 'Stitch Type', value: 'Straight, Zig-Zag & Pico' },
      { label: 'Setup', value: 'Full Table & Stand Unit' },
      { label: 'Drive', value: 'Direct-Drive / Servo Motor' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Commercial Industrial Zig-Zag & Pico Machine. Please share details and latest price.',
  },
  {
    id: 'guru-embroidery',
    name: 'Guru Multi-Needle Embroidery Machine Setup',
    brand: 'GURU',
    brandFilter: 'GURU',
    category: 'Embroidery',
    priceLabel: 'Enquire for Price',
    image: IMAGES.catEmbroidery,
    imageAlt: 'Guru Multi-Needle Computerized Embroidery Machine',
    shortDescription:
      'Commercial multi-needle embroidery setup built for fast color changes on bridal blouses and logos.',
    fullDescription:
      'Designed for dedicated embroidery units and busy boutiques requiring rapid turnaround on multi-color patterns, custom monogramming, uniform badges, and heavy bridal blouse designs.',
    idealFor: ['Commercial embroidery studios', 'Bridal blouse businesses', 'Logo & badge orders'],
    highlights: [
      'Automatic needle color changes reduce operator downtime',
      'Digital pattern interface with USB design loading',
      'Supports flat garment hoops, frames, and accessories',
      'Guidance on threads, backing stabilizers & servicing',
    ],
    specs: [
      { label: 'Brand', value: 'GURU' },
      { label: 'Category', value: 'Embroidery' },
      { label: 'Type', value: 'Multi-Needle Computerized' },
      { label: 'Input', value: 'USB Digital Design Files' },
      { label: 'Application', value: 'Bridal, Logo & Bulk Motifs' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Guru Multi-Needle Embroidery Machine Setup. Please share details and latest price.',
  },
  {
    id: 'revo-bag-closer',
    name: 'Revo Portable Bag Closer Sewing Machine',
    brand: 'REVO',
    brandFilter: 'REVO',
    category: 'Bag Closer',
    badge: 'Packaging',
    badgeTone: 'primary',
    priceLabel: 'Enquire for Price',
    image: IMAGES.catIndustrial,
    imageAlt: 'Revo Portable Bag Closer Sewing Machine',
    shortDescription:
      'Heavy-duty handheld sack stitcher for sealing jute, woven PP, HDPE, and kraft paper packaging bags.',
    fullDescription:
      'Widely trusted by rice mills, grain traders, fertilizer units, and warehouses across Andhra Pradesh. Quickly stitches strong chain-seams across filled bags with a built-in thread cutter and rugged cast handle.',
    idealFor: ['Rice & flour mills', 'Agro seed & grain packaging', 'Warehouses & logistics'],
    highlights: [
      'High-torque built-in motor powers through thick sacks',
      'Compact ergonomic grip for effortless single-hand operation',
      'Strong chain stitch with integrated semi-auto thread cutter',
      'Stocked with bag closer needles, blades, oil & poly cones',
    ],
    specs: [
      { label: 'Brand', value: 'REVO' },
      { label: 'Category', value: 'Bag Closer' },
      { label: 'Operation', value: 'Portable Handheld Industrial' },
      { label: 'Bag Types', value: 'Jute, PP, HDPE & Kraft Paper' },
      { label: 'Stitch', value: 'Heavy-Duty Chain Stitch' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Revo Portable Bag Closer Sewing Machine. Please share details and latest price.',
  },
  {
    id: 'genuine-spare-kit',
    name: 'Genuine Bobbin Cases, Hooks & Spares Kit',
    brand: 'MULTI-BRAND',
    brandFilter: 'Other Brands',
    category: 'Spare Parts',
    priceLabel: 'Enquire for Price',
    image: IMAGES.catSpareParts,
    imageAlt: 'Sewing machine spare parts and bobbin cases',
    shortDescription:
      'Precision-matched bobbin cases, shuttle hooks, presser feet, belts, and needles for major brands.',
    fullDescription:
      'Keep your domestic or industrial machine stitching cleanly with properly matched replacement parts. Bring your old sample or model number to our Truck Road showroom or send a photo on WhatsApp for quick identification.',
    idealFor: ['Machine repair technicians', 'Home & boutique maintenance', 'USHA, SINGER, JACK, REVO, GURU owners'],
    highlights: [
      'Stocked for domestic manual, electric, bag closer, and industrial heads',
      'Quality steel bobbin cases, hooks, loopers, and feed dogs',
      'Belts, electric boards, foot controllers, blades, and springs',
      'Quick compatibility matching via WhatsApp photo',
    ],
    specs: [
      { label: 'Category', value: 'Spare Parts' },
      { label: 'Compatibility', value: 'USHA, SINGER, BROTHER, JACK, REVO, GURU' },
      { label: 'Items', value: 'Bobbin Cases, Needles, Belts, Boards' },
      { label: 'Matching Help', value: 'Bring Sample or WhatsApp Photo' },
      { label: 'Availability', value: 'Ready Store Stock' },
    ],
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am looking for compatible spare parts (bobbin case / needles / belt / motor). Please help check availability.',
  },
];

export const SPARE_PARTS: SparePartItem[] = [
  {
    name: 'Sewing Machine Motors',
    description: 'Domestic carbon motors and industrial servo motors.',
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Sewing Machine Motors. Please share more details and the latest price.',
  },
  {
    name: 'Bobbin Cases',
    description: 'Precision steel cases for straight, zig-zag & lockstitch.',
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Bobbin Cases. Please share more details and the latest price.',
  },
  {
    name: 'Needles',
    description: 'Assorted sizes for silk, cotton, denim, bags & stretch knits.',
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Sewing Machine Needles. Please share more details and the latest price.',
  },
  {
    name: 'Presser Feet',
    description: 'Zipper, piping, buttonhole, pico, and invisible hem feet.',
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Presser Feet. Please share more details and the latest price.',
  },
  {
    name: 'Sewing Machine Belts',
    description: 'Durable rubber and leather drive belts in all lengths.',
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Sewing Machine Belts. Please share more details and the latest price.',
  },
  {
    name: 'Electric Boards & Other Parts',
    description: 'Control panels, foot pedals, tension discs, knives & loopers.',
    whatsappMessage:
      'Hello Gopal Sewing Machines, I am interested in Electric Boards and Spare Parts. Please share more details and the latest price.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'repair',
    title: 'Sewing Machine Repair',
    summary: 'Reliable repair solutions for sewing machines.',
    details: [
      'Skipped stitches, thread breakage, and timing realignment',
      'Motor, pedal, and electrical board troubleshooting',
      'Shuttle hook, looper, needle bar, and tension assembly repairs',
    ],
    turnaround: 'Most repairs assessed same day',
    icon: 'build',
  },
  {
    id: 'servicing',
    title: 'Machine Servicing',
    summary: 'Maintenance and servicing for better machine performance.',
    details: [
      'Deep lint cleaning, lubrication, and oiling check',
      'Belt tensioning and vibration noise reduction',
      'Stitch quality calibration across light and heavy fabrics',
    ],
    turnaround: 'Recommended every 6–12 months',
    icon: 'tune',
  },
  {
    id: 'installation',
    title: 'Machine Installation',
    summary: 'Installation assistance for sewing machines.',
    details: [
      'Stand, table, and direct-drive motor assembly for industrial units',
      'First-run threading, bobbin winding, and operator walkthrough',
      'Voltage and needle selection guidance for your fabric work',
    ],
    turnaround: 'Scheduled for showroom or local setup',
    icon: 'precision',
  },
  {
    id: 'spare-replacement',
    title: 'Spare Parts Replacement',
    summary: 'Replacement of sewing machine components and accessories.',
    details: [
      'Exact-fit replacement bobbin cases, feed dogs, and overlock blades',
      'Upgrading noisy clutch motors to energy-saving servo motors',
      'Compatibility check for domestic, bag closer & industrial brands',
    ],
    turnaround: 'Ready counter stock for common models',
    icon: 'settings',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Established in 1989',
    description: 'Decades of hands-on experience in sewing machine sales and service.',
    icon: 'history' as const,
  },
  {
    title: 'Multiple Reputed Brands',
    description: 'Compare USHA, SINGER, BROTHER, JACK and more under one roof.',
    icon: 'storefront' as const,
  },
  {
    title: 'Home & Industrial Solutions',
    description: 'Machines tailored for households, boutiques, mills, and garment workshops.',
    icon: 'checkroom' as const,
  },
  {
    title: 'Quality Products',
    description: 'Genuine sewing machines, motors, and compatible spare parts.',
    icon: 'verified' as const,
  },
  {
    title: 'Repair & Maintenance Support',
    description: 'Dedicated after-sales servicing to keep your machine running smoothly.',
    icon: 'handyman' as const,
  },
  {
    title: 'Dedicated Customer Assistance',
    description: 'Practical guidance to help you pick the right machine for your work.',
    icon: 'support_agent' as const,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Helpful guidance in selecting a home electric sewing machine with clear demonstration and prompt service support.',
    name: '[Customer Name 1]',
    role: 'Nellore · Sample Review Slot',
  },
  {
    id: 't2',
    quote:
      "Reliable spare parts availability and quick repair turnaround for our boutique's industrial lockstitch machines.",
    name: '[Customer Name 2]',
    role: 'Boutique Owner · Sample Review Slot',
  },
  {
    id: 't3',
    quote:
      'Trusted local dealership since 1989. Easy WhatsApp enquiry and straightforward advice on machine maintenance.',
    name: '[Customer Name 3]',
    role: 'Tailoring Studio · Sample Review Slot',
  },
];

export const MILESTONES = [
  {
    year: '1989',
    title: 'Store Founded in Nellore',
    description:
      'Gopal Sewing Machines opened its doors on Truck Road near Gandhi Bomma, serving local tailors and households with dependable straight-stitch machines and repair craft.',
  },
  {
    year: '2000s',
    title: 'Expanding Brand Partnerships',
    description:
      'Added multi-function electric machines, zig-zag models, and an extensive counter for genuine spare parts, belts, motors, and needles.',
  },
  {
    year: '2010s',
    title: 'Industrial & Boutique Growth',
    description:
      'Introduced high-speed direct-drive lockstitch, 4-thread overlock, buttonhole, bag closer, and computerized embroidery machines for Nellore’s growing boutique and packaging industries.',
  },
  {
    year: 'Today',
    title: 'Complete Sales, Spares & Service',
    description:
      'Continuing our family commitment to honest advice, genuine products, and reliable after-sales support — now with easy WhatsApp enquiries and online catalog browsing.',
  },
];
