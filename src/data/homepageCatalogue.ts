import type { CatalogueBrand } from './products';

export type HomeCategoryId =
  | 'industrial'
  | 'domestic-electric'
  | 'tailoring'
  | 'embroidery'
  | 'overlock-special'
  | 'bag-closer';

export interface TrustedBrandItem {
  id: string;
  name: string;
  /** Matches an existing CatalogueBrand filter in AllProductsPage when available */
  catalogueBrand?: CatalogueBrand;
  /** Target category section on the homepage for brands without a dedicated AllProducts filter */
  targetSectionId: string;
}

export interface HomepageProductEntry {
  id: string;
  name: string;
  brand: string;
  image: string | null;
  imageAlt?: string;
  /** Existing route slug in PRODUCTS_DB — only set when a matching product record already exists */
  productSlug?: string;
}

export interface HomepageCategorySection {
  id: HomeCategoryId;
  sectionId: string;
  title: string;
  items: HomepageProductEntry[];
}

export const HOME_TRUSTED_BRANDS: TrustedBrandItem[] = [
  { id: 'usha', name: 'Usha', catalogueBrand: 'Usha', targetSectionId: 'category-domestic-electric' },
  { id: 'singer', name: 'Singer', catalogueBrand: 'Singer', targetSectionId: 'category-domestic-electric' },
  { id: 'jack', name: 'Jack', catalogueBrand: 'Jack', targetSectionId: 'category-industrial' },
  { id: 'zoje', name: 'Zoje', targetSectionId: 'category-industrial' },
  { id: 'daisen', name: 'Daisen', targetSectionId: 'category-industrial' },
  { id: 'meritt', name: 'Meritt', targetSectionId: 'category-tailoring' },
  { id: 'sanaxo', name: 'Sanaxo', targetSectionId: 'category-tailoring' },
  { id: 'ahuja', name: 'Ahuja', targetSectionId: 'category-tailoring' },
  { id: 'ranew', name: 'Ranew', targetSectionId: 'category-tailoring' },
  { id: 'ume', name: 'UME', targetSectionId: 'category-embroidery' },
  { id: 'hsw', name: 'HSW', targetSectionId: 'category-embroidery' },
  { id: 'pallus', name: 'Pallus', targetSectionId: 'category-embroidery' },
  { id: 'revo', name: 'Revo', targetSectionId: 'category-bag-closer' },
  { id: 'guru', name: 'Guru', targetSectionId: 'category-overlock-special' },
];

export const HOME_PRODUCT_SECTIONS: HomepageCategorySection[] = [
  {
    id: 'industrial',
    sectionId: 'category-industrial',
    title: 'Industrial Sewing Machines',
    items: [
      {
        id: 'jack-f6',
        name: 'Jack F6',
        brand: 'Jack',
        image: '/images/products/jack/jack-f6-2.webp',
        imageAlt: 'Jack F6 industrial lockstitch sewing machine',
        productSlug: 'jack-f6',
      },
      {
        id: 'jack-a2c',
        name: 'Jack A2C',
        brand: 'Jack',
        image: '/images/products/jack/jack-a2c-1.webp',
        imageAlt: 'Jack A2C industrial lockstitch sewing machine',
        productSlug: 'jack-a2c',
      },
      {
        id: 'jack-a3c',
        name: 'Jack A3C',
        brand: 'Jack',
        image: '/assets/products/industrial/jack-a3c.webp',
        imageAlt: 'Jack A3C computerized industrial lockstitch sewing machine',
      },
      {
        id: 'usha-s2',
        name: 'Usha S2',
        brand: 'Usha',
        image: '/images/products/usha/usha-industrial-lockstitch-2.webp',
        imageAlt: 'Usha S2 industrial direct-drive lockstitch sewing machine',
        productSlug: 'usha-industrial-lockstitch',
      },
      {
        id: 'usha-usb-5',
        name: 'Usha USB 5',
        brand: 'Usha',
        image: '/assets/products/industrial/usha-usb-5.webp',
        imageAlt: 'Usha USB 5 direct-drive industrial lockstitch sewing machine',
      },
      {
        id: 'singer-9900-h',
        name: 'Singer 9900 H',
        brand: 'Singer',
        image: '/assets/products/industrial/singer-9900-h.webp',
        imageAlt: 'Singer 9900H-Y industrial single-needle lockstitch sewing machine',
      },
      {
        id: 'zoje-a6000',
        name: 'Zoje A6000',
        brand: 'Zoje',
        image: '/assets/products/industrial/zoje-a6000.webp',
        imageAlt: 'Zoje A6000 direct-drive industrial lockstitch sewing machine',
      },
      {
        id: 'daisen-dsz2',
        name: 'Daisen DSZ2',
        brand: 'Daisen',
        image: '/assets/products/industrial/daisen-dsz2.webp',
        imageAlt: 'Daisen DS-Z2 direct-drive industrial lockstitch sewing machine',
      },
    ],
  },
  {
    id: 'domestic-electric',
    sectionId: 'category-domestic-electric',
    title: 'Domestic Electric Machines',
    items: [
      {
        id: 'usha-marvella',
        name: 'Usha Marvella',
        brand: 'Usha',
        image: '/assets/products/domestic/usha-marvella.webp',
        imageAlt: 'Usha Janome Marvela domestic electric sewing machine',
      },
      {
        id: 'usha-stitch-queen',
        name: 'Usha Stitch Queen',
        brand: 'Usha',
        image: '/assets/products/domestic/usha-stitch-queen.webp',
        imageAlt: 'Usha Stitch Queen electric zig-zag sewing machine',
      },
      {
        id: 'usha-allure-dlx',
        name: 'Usha Allure DLX',
        brand: 'Usha',
        image: '/images/products/usha/usha-allure-dlx-1.webp',
        imageAlt: 'Usha Allure DLX domestic electric sewing machine',
        productSlug: 'usha-allure-dlx',
      },
      {
        id: 'usha-excella',
        name: 'Usha Excella',
        brand: 'Usha',
        image: '/assets/products/domestic/usha-excella.webp',
        imageAlt: 'Usha Janome Excella DLX domestic electric sewing machine',
      },
      {
        id: 'usha-wonder-stitch',
        name: 'Usha Wonder Stitch',
        brand: 'Usha',
        image: '/images/products/usha/usha-wonder-stitch-1.webp',
        imageAlt: 'Usha Wonder Stitch domestic electric sewing machine',
        productSlug: 'usha-wonder-stitch',
      },
      {
        id: 'singer-8280',
        name: 'Singer 8280',
        brand: 'Singer',
        image: '/assets/products/domestic/singer-8280.webp',
        imageAlt: 'Singer 8280 domestic electric sewing machine',
      },
      {
        id: 'singer-1409',
        name: 'Singer 1409',
        brand: 'Singer',
        image: '/assets/products/domestic/singer-1409.webp',
        imageAlt: 'Singer Promise FM 1409 domestic electric sewing machine',
      },
    ],
  },
  {
    id: 'tailoring',
    sectionId: 'category-tailoring',
    title: 'Tailoring Machines',
    items: [
      {
        id: 'meritt-workmate',
        name: 'Meritt Workmate',
        brand: 'Meritt',
        image: '/assets/products/tailoring/meritt-workmate.webp',
        imageAlt: 'Merritt Workmate tailoring sewing machine head',
      },
      {
        id: 'meritt-universal',
        name: 'Meritt Universal',
        brand: 'Meritt',
        image: '/images/products/singer/singer-merritt-manual-treadle-2.webp',
        imageAlt: 'Meritt Universal tailoring sewing machine with treadle stand',
        productSlug: 'singer-merritt-manual-treadle',
      },
      {
        id: 'meritt-tailor-deluxe',
        name: 'Meritt Tailor Deluxe',
        brand: 'Meritt',
        image: '/assets/products/tailoring/meritt-tailor-deluxe.webp',
        imageAlt: 'Meritt Tailor Deluxe manual tailoring sewing machine head',
      },
      {
        id: 'usha-craftmaster',
        name: 'Usha Craftmaster',
        brand: 'Usha',
        image: '/assets/products/tailoring/usha-craftmaster.webp',
        imageAlt: 'Usha Craft Master Deluxe tailoring sewing machine with stand',
      },
      {
        id: 'usha-magic-master',
        name: 'Usha Magic Master',
        brand: 'Usha',
        image: '/assets/products/tailoring/usha-magic-master.webp',
        imageAlt: 'Usha Magic Master zig-zag tailoring sewing machine',
      },
      {
        id: 'usha-tailor-deluxe',
        name: 'Usha Tailor Deluxe',
        brand: 'Usha',
        image: '/images/products/usha/usha-tailor-deluxe-manual-1.webp',
        imageAlt: 'Usha Tailor Deluxe manual tailoring sewing machine',
        productSlug: 'usha-tailor-deluxe-manual',
      },
      {
        id: 'sanaxo-zig-zag',
        name: 'Sanaxo Zig Zag',
        brand: 'Sanaxo',
        image: '/assets/products/tailoring/sanaxo-zig-zag.webp',
        imageAlt: 'Snaxo zig-zag tailoring sewing machine head',
      },
      {
        id: 'ahuja-zig-zag',
        name: 'Ahuja Zig Zag',
        brand: 'Ahuja',
        image: null,
      },
      {
        id: 'ranew-zig-zag',
        name: 'Ranew Zig Zag',
        brand: 'Ranew',
        image: '/assets/products/tailoring/ranew-zig-zag.webp',
        imageAlt: 'Ranew 130 DX zig-zag tailoring sewing machine head',
      },
      {
        id: 'usha-zig-zag',
        name: 'Usha Zig Zag',
        brand: 'Usha',
        image: '/assets/products/tailoring/usha-zig-zag.webp',
        imageAlt: 'Usha zig-zag tailoring sewing machine head',
      },
    ],
  },
  {
    id: 'embroidery',
    sectionId: 'category-embroidery',
    title: 'Computerized Embroidery Machines',
    items: [
      {
        id: 'usha-memory-craft-450e',
        name: 'Usha Memory Craft 450E',
        brand: 'Usha',
        image: '/images/products/usha/usha-memory-craft-450e-1.webp',
        imageAlt: 'Usha Memory Craft 450E computerized embroidery machine',
        productSlug: 'usha-memory-craft-450e',
      },
      {
        id: 'usha-memory-craft-550e',
        name: 'Usha Memory Craft 550E',
        brand: 'Usha',
        image: '/assets/products/embroidery/usha-memory-craft-550e.webp',
        imageAlt: 'Usha Janome Memory Craft 550E computerized embroidery machine',
      },
      {
        id: 'ume-embroidery-model-1',
        name: 'UME Embroidery – Model 1',
        brand: 'UME',
        image: '/images/products/embroidery/single-head-embroidery-machine-1.webp',
        imageAlt: 'UME single-head computerized embroidery machine',
        productSlug: 'single-head-embroidery-machine',
      },
      {
        id: 'ume-embroidery-model-2',
        name: 'UME Embroidery – Model 2',
        brand: 'UME',
        image: '/images/products/embroidery/double-head-embroidery-machine-1.webp',
        imageAlt: 'UME double-head computerized embroidery machine',
        productSlug: 'double-head-embroidery-machine',
      },
      {
        id: 'ume-embroidery-model-3',
        name: 'UME Embroidery – Model 3',
        brand: 'UME',
        image: '/assets/products/embroidery/ume-embroidery-model-3.webp',
        imageAlt: 'UME compact tabletop 9-needle single-head computerized embroidery machine',
      },
      {
        id: 'ume-embroidery-model-4',
        name: 'UME Embroidery – Model 4',
        brand: 'UME',
        image: '/assets/products/embroidery/ume-embroidery-model-4.webp',
        imageAlt: 'UME single-head 12-needle computerized embroidery machine with sequin and bead attachments',
      },
      {
        id: 'hsw-embroidery-model-1',
        name: 'HSW Embroidery – Model 1',
        brand: 'HSW',
        image: '/assets/products/embroidery/hsw-1216-ultra.webp',
        imageAlt: 'HSW 1216 Ultra single-head computerized embroidery machine',
      },
      {
        id: 'hsw-embroidery-model-2',
        name: 'HSW Embroidery – Model 2',
        brand: 'HSW',
        image: '/assets/products/embroidery/hsw-2032-ultra.webp',
        imageAlt: 'HSW 2032 Ultra single-head computerized embroidery machine',
      },
      {
        id: 'hsw-embroidery-model-3',
        name: 'HSW Embroidery – Model 3',
        brand: 'HSW',
        image: '/assets/products/embroidery/hsw-2032-turbo-15.webp',
        imageAlt: 'HSW 2032 Turbo 1.5 computerized embroidery machine',
      },
      {
        id: 'hsw-embroidery-model-4',
        name: 'HSW Embroidery – Model 4',
        brand: 'HSW',
        image: '/assets/products/embroidery/hsw-1216-neo.webp',
        imageAlt: 'HSW 1216 Neo computerized embroidery machine',
      },
      {
        id: 'pallus-embroidery-model-1',
        name: 'Pallus Embroidery – Model 1',
        brand: 'Pallus',
        image: '/assets/products/embroidery/pallus-embroidery-model-1.webp',
        imageAlt: 'Pallus Basic Model single-head computerized embroidery machine',
      },
      {
        id: 'pallus-embroidery-model-2',
        name: 'Pallus Embroidery – Model 2',
        brand: 'Pallus',
        image: '/assets/products/embroidery/pallus-embroidery-model-2.webp',
        imageAlt: 'Pallus Classic Model single-head computerized embroidery machine',
      },
      {
        id: 'pallus-embroidery-model-3',
        name: 'Pallus Embroidery – Model 3',
        brand: 'Pallus',
        image: '/assets/products/embroidery/pallus-embroidery-model-3.webp',
        imageAlt: 'Pallus Butterfly Model single-head computerized embroidery machine',
      },
      {
        id: 'pallus-embroidery-model-4',
        name: 'Pallus Embroidery – Model 4',
        brand: 'Pallus',
        image: '/assets/products/embroidery/pallus-embroidery-model-4.webp',
        imageAlt: 'Pallus Heavy Body Pro single-head computerized embroidery machine',
      },
    ],
  },
  {
    id: 'overlock-special',
    sectionId: 'category-overlock-special',
    title: 'Overlock & Special Purpose Machines',
    items: [
      {
        id: 'merit-overlock',
        name: 'Merit Overlock',
        brand: 'Merit',
        image: '/assets/products/overlock/merit-overlock.webp',
        imageAlt: 'Merritt Finedge 181MA00 overlock sewing machine',
      },
      {
        id: 'sanaxo-overlock',
        name: 'Sanaxo Overlock',
        brand: 'Sanaxo',
        image: '/assets/products/overlock/sanaxo-overlock.webp',
        imageAlt: 'Snaxo 81-6 overlock sewing machine head',
      },
      {
        id: 'guru-overlock',
        name: 'Guru Overlock',
        brand: 'Guru',
        image: '/images/products/overlock/3-thread-overlock-machine-1.webp',
        imageAlt: 'Guru overlock sewing machine',
        productSlug: '3-thread-overlock-machine',
      },
      {
        id: 'ahuja-overlock',
        name: 'Ahuja Overlock',
        brand: 'Ahuja',
        image: '/assets/products/overlock/ahuja-overlock.webp',
        imageAlt: 'Ahuja overlock sewing machine head',
      },
      {
        id: 'ranew-overlock',
        name: 'Ranew Overlock',
        brand: 'Ranew',
        image: '/assets/products/overlock/ranew-overlock.webp',
        imageAlt: 'Ranew 81K overlock sewing machine head',
      },
    ],
  },
  {
    id: 'bag-closer',
    sectionId: 'category-bag-closer',
    title: 'Bag Closer Machines',
    items: [
      {
        id: 'revo-single-needle-bag-closer',
        name: 'Revo Single Needle Bag Closer',
        brand: 'Revo',
        image: '/assets/products/bag-closer/revo-single-needle-bag-closer.webp',
        imageAlt: 'Revo DA portable single-needle bag closer machine',
      },
      {
        id: 'revo-double-needle-bag-closer',
        name: 'Revo Double Needle Bag Closer',
        brand: 'Revo',
        image: '/assets/products/bag-closer/revo-double-needle-bag-closer.webp',
        imageAlt: 'Revo DAD portable double-needle bag closer machine',
      },
    ],
  },
];
