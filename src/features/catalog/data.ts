import type { Category, Collection, ImageAsset, Product } from './types'
const photo = (name: string) => `/images/furniture/${name}-1600.webp`
const editorialPhoto = (name: string) => `/images/furniture/editorial/${name}-1600.webp`
const photoSet = (name: string) =>
  [320, 640, 960, 1440, 1600]
    .map((width) => `${name.replace('-1600.webp', `-${width}.webp`)} ${width}w`)
    .join(', ')
const image = (id: string, alt: string, theme: string, src?: string): ImageAsset => ({
  id,
  alt,
  theme,
  kind: src ? 'remote' : 'placeholder',
  src,
  srcSet: src ? photoSet(src) : undefined,
  width: 1600,
  height: 1200,
})
const photos = {
  heroLiving: photo('hero-living'),
  livingRoom: photo('living-room'),
  bedroom: photo('bedroom'),
  bedroomDetail: photo('bedroom-detail'),
  cabinet: photo('cabinet'),
  lounge: photo('lounge'),
  categoryDining: editorialPhoto('category-dining'),
  categoryOffice: editorialPhoto('category-office'),
  categoryWardrobes: editorialPhoto('category-wardrobes'),
  categoryTvUnits: editorialPhoto('category-tv-units'),
  categoryStorage: editorialPhoto('category-storage'),
  categoryPooja: editorialPhoto('category-pooja'),
  categoryOonjal: editorialPhoto('category-oonjal'),
  categoryOutdoor: editorialPhoto('category-outdoor'),
  categoryCoffeeTables: editorialPhoto('category-coffee-tables'),
  categoryLivingRoom: editorialPhoto('category-living-room'),
  categoryBedroom: editorialPhoto('category-bedroom'),
  categoryDressingTables: editorialPhoto('category-dressing-tables'),
  collectionFamilyDining: editorialPhoto('collection-family-dining'),
  collectionCompactLiving: editorialPhoto('collection-compact-living'),
  collectionSacredSpaces: editorialPhoto('collection-sacred-spaces'),
  collectionWorkStudy: editorialPhoto('collection-work-study'),
  collectionTimelessTeak: editorialPhoto('collection-timeless-teak'),
  collectionOutdoorRetreat: editorialPhoto('collection-outdoor-retreat'),
  collectionTimelessElegance: editorialPhoto('collection-timeless-elegance'),
  collectionModernLiving: editorialPhoto('collection-modern-living'),
  collectionNaturalComfort: editorialPhoto('collection-natural-comfort'),
  collectionSignatureLiving: editorialPhoto('collection-signature-living'),
}
const generatedMarlowPrimary: ImageAsset = {
  id: 'marlow-sofa-generated-primary',
  alt: 'Thanjavur Wooden Sofa Set, illustrative generated primary view',
  kind: 'remote',
  theme: 'sand',
  src: '/images/furniture/products/AH-MARLOW-SOFA-primary-1600.webp',
  srcSet: [320, 640, 960, 1440, 1600]
    .map((width) => `/images/furniture/products/AH-MARLOW-SOFA-primary-${width}.webp ${width}w`)
    .join(', '),
  width: 1600,
  height: 1200,
}
const generatedAssetFileById: Record<string, string> = {
  'soren-lounge-chair': 'AH-COIMBATORE-FABRIC-SOFA-SET',
  'ashby-coffee-table': 'AH-CHENNAI-L-SHAPED-SOFA-TABLE',
  'elara-bed': 'AH-TANJORE-TEAK-WOOD-COT',
  'linen-nightstand': 'AH-KAVERI-QUEEN-BEDSIDE-TABLE',
  'mira-dresser': 'AH-MADURAI-DRESSING-TABLE',
  'arc-dining-table': 'AH-CHETTINAD-WOODEN-DINING-SET',
  'wren-dining-chair': 'AH-KUMBAKONAM-DINING-CHAIR',
  'kota-sideboard': 'AH-POOMPUHAR-TV-UNIT',
  'form-writing-desk': 'AH-OOTY-OFFICE-WRITING-DESK',
  'nola-office-chair': 'AH-COIMBATORE-OFFICE-CHAIR',
  'line-shelf': 'AH-NAGERCOIL-BOOKSHELF',
  'oak-wardrobe': 'AH-SALEM-TEAK-WARDROBE',
  'modular-console': 'AH-KARAIKUDI-POOJA-CABINET',
  'reed-cabinet': 'AH-OONJAL-CABINET',
  'terra-bench': 'AH-MARINA-OUTDOOR-BENCH',
  'courtyard-table': 'AH-PONDICHERRY-PATIO-TABLE',
  'moss-lounger': 'AH-MADURAI-FLUTED-TV-UNIT',
}
const generatedBatchPrimary = (id: string, alt: string, theme: string): ImageAsset => {
  const file = generatedAssetFileById[id] ?? `AH-${id.toUpperCase()}`
  return {
    id: `${id}-generated-primary`,
    alt: `${alt}, illustrative generated primary view`,
    kind: 'remote',
    theme,
    src: `/images/furniture/products/${file}-primary-1600.webp`,
    srcSet: [320, 640, 960, 1440, 1600]
      .map((width) => `/images/furniture/products/${file}-primary-${width}.webp ${width}w`)
      .join(', '),
    width: 1600,
    height: 1200,
  }
}
const generatedBatchPrimaries: Record<string, ImageAsset> = {
  'madurai-fluted-tv-unit': generatedBatchPrimary(
    'madurai-fluted-tv-unit',
    'Madurai Fluted TV Unit',
    'ink',
  ),
  'moss-lounger': generatedBatchPrimary('moss-lounger', 'Mahabalipuram Cane Lounger', 'rose'),
  'pondicherry-garden-bench': generatedBatchPrimary(
    'pondicherry-garden-bench',
    'Pondicherry Garden Bench',
    'sand',
  ),
  'modular-console': generatedBatchPrimary('modular-console', 'Karaikudi Pooja Cabinet', 'sand'),
  'reed-cabinet': generatedBatchPrimary(
    'reed-cabinet',
    'Traditional Wooden Oonjal Cabinet',
    'clay',
  ),
  'terra-bench': generatedBatchPrimary('terra-bench', 'Marina Outdoor Bench', 'olive'),
  'courtyard-table': generatedBatchPrimary('courtyard-table', 'Pondicherry Patio Table', 'rose'),
  'form-writing-desk': generatedBatchPrimary(
    'form-writing-desk',
    'Ooty Office Writing Desk',
    'sand',
  ),
  'nola-office-chair': generatedBatchPrimary(
    'nola-office-chair',
    'Coimbatore Office Chair',
    'rose',
  ),
  'line-shelf': generatedBatchPrimary('line-shelf', 'Nagercoil Bookshelf', 'clay'),
  'oak-wardrobe': generatedBatchPrimary('oak-wardrobe', 'Salem Teak Wardrobe', 'olive'),
  'mira-dresser': generatedBatchPrimary('mira-dresser', 'Madurai Dressing Table', 'ink'),
  'arc-dining-table': generatedBatchPrimary(
    'arc-dining-table',
    'Chettinad Wooden Dining Set',
    'sand',
  ),
  'wren-dining-chair': generatedBatchPrimary(
    'wren-dining-chair',
    'Kumbakonam Dining Chair',
    'clay',
  ),
  'kota-sideboard': generatedBatchPrimary('kota-sideboard', 'Poompuhar TV Unit', 'olive'),
  'soren-lounge-chair': generatedBatchPrimary(
    'soren-lounge-chair',
    'Coimbatore Fabric Sofa Set',
    'sand',
  ),
  'ashby-coffee-table': generatedBatchPrimary(
    'ashby-coffee-table',
    'Chennai L-shaped Sofa Table',
    'clay',
  ),
  'elara-bed': generatedBatchPrimary('elara-bed', 'Tanjore Teak Wood Cot', 'rose'),
  'linen-nightstand': generatedBatchPrimary(
    'linen-nightstand',
    'Kaveri Queen Bedside Table',
    'sand',
  ),
  'bharat-wooden-three-seater': generatedBatchPrimary(
    'bharat-wooden-three-seater',
    'Bharat Wooden Three-Seater',
    'sand',
  ),
  'single-teak-cot': generatedBatchPrimary('single-teak-cot', 'Single Teak Cot', 'clay'),
  'marina-low-tv-unit': generatedBatchPrimary('marina-low-tv-unit', 'Marina Low TV Unit', 'olive'),
  'kovai-round-coffee-table': generatedBatchPrimary(
    'kovai-round-coffee-table',
    'Kovai Round Coffee Table',
    'ink',
  ),
  'kovai-fabric-three-seater': generatedBatchPrimary(
    'kovai-fabric-three-seater',
    'Kovai Fabric Three-Seater',
    'clay',
  ),
  'chola-l-shaped-sofa': generatedBatchPrimary(
    'chola-l-shaped-sofa',
    'Chola L-shaped Sofa',
    'olive',
  ),
  'madras-five-seater-sofa-set': generatedBatchPrimary(
    'madras-five-seater-sofa-set',
    'Madras Five-Seater Sofa Set',
    'ink',
  ),
  'rameswaram-recliner-chair': generatedBatchPrimary(
    'rameswaram-recliner-chair',
    'Rameswaram Recliner Chair',
    'rose',
  ),
  'nilgiri-accent-chair': generatedBatchPrimary(
    'nilgiri-accent-chair',
    'Nilgiri Accent Chair',
    'sand',
  ),
  'kanchi-wooden-armchair': generatedBatchPrimary(
    'kanchi-wooden-armchair',
    'Kanchi Wooden Armchair',
    'clay',
  ),
  'trichy-compact-two-seater': generatedBatchPrimary(
    'trichy-compact-two-seater',
    'Trichy Compact Two-Seater',
    'olive',
  ),
  'velachery-corner-sofa': generatedBatchPrimary(
    'velachery-corner-sofa',
    'Velachery Corner Sofa',
    'ink',
  ),
  'kumbakonam-upholstered-lounge-chair': generatedBatchPrimary(
    'kumbakonam-upholstered-lounge-chair',
    'Kumbakonam Upholstered Lounge Chair',
    'rose',
  ),
  'salem-cane-sofa': generatedBatchPrimary('salem-cane-sofa', 'Salem Cane Sofa', 'sand'),
  'erode-cushion-sofa': generatedBatchPrimary('erode-cushion-sofa', 'Erode Cushion Sofa', 'clay'),
  'double-wooden-cot': generatedBatchPrimary('double-wooden-cot', 'Double Wooden Cot', 'olive'),
  'heritage-timber-cot': generatedBatchPrimary(
    'heritage-timber-cot',
    'Heritage Timber Cot',
    'sand',
  ),
  'queen-storage-cot': generatedBatchPrimary('queen-storage-cot', 'Queen Storage Cot', 'clay'),
  'king-panel-cot': generatedBatchPrimary('king-panel-cot', 'King Panel Cot', 'olive'),
  'upholstered-king-bed': generatedBatchPrimary(
    'upholstered-king-bed',
    'Upholstered King Bed',
    'ink',
  ),
  'platform-queen-bed': generatedBatchPrimary('platform-queen-bed', 'Platform Queen Bed', 'sand'),
  'kaveri-single-cot': generatedBatchPrimary('kaveri-single-cot', 'Kaveri Single Cot', 'clay'),
  'madurai-storage-bed': generatedBatchPrimary(
    'madurai-storage-bed',
    'Madurai Storage Bed',
    'olive',
  ),
  'chola-two-seater-dining-set': generatedBatchPrimary(
    'chola-two-seater-dining-set',
    'Chola Two-Seater Dining Set',
    'ink',
  ),
  'marudham-four-seater-dining-set': generatedBatchPrimary(
    'marudham-four-seater-dining-set',
    'Marudham Four-Seater Dining Set',
    'sand',
  ),
  'cauvery-six-seater-dining-set': generatedBatchPrimary(
    'cauvery-six-seater-dining-set',
    'Cauvery Six-Seater Dining Set',
    'clay',
  ),
  'chettinad-eight-seater-dining-set': generatedBatchPrimary(
    'chettinad-eight-seater-dining-set',
    'Chettinad Eight-Seater Dining Set',
    'olive',
  ),
  'thanjavur-dining-bench': generatedBatchPrimary(
    'thanjavur-dining-bench',
    'Thanjavur Dining Bench',
    'ink',
  ),
  'karaikudi-dining-chair': generatedBatchPrimary(
    'karaikudi-dining-chair',
    'Karaikudi Dining Chair',
    'sand',
  ),
  'heritage-dining-set': generatedBatchPrimary(
    'heritage-dining-set',
    'Heritage Dining Set',
    'clay',
  ),
  'salem-sliding-wardrobe': generatedBatchPrimary(
    'salem-sliding-wardrobe',
    'Salem Sliding Wardrobe',
    'olive',
  ),
  'madurai-two-door-wardrobe': generatedBatchPrimary(
    'madurai-two-door-wardrobe',
    'Madurai Two-Door Wardrobe',
    'ink',
  ),
  'coimbatore-three-door-wardrobe': generatedBatchPrimary(
    'coimbatore-three-door-wardrobe',
    'Coimbatore Three-Door Wardrobe',
    'sand',
  ),
  'chennai-loft-wardrobe': generatedBatchPrimary(
    'chennai-loft-wardrobe',
    'Chennai Loft Wardrobe',
    'clay',
  ),
  'kanchi-glass-wardrobe': generatedBatchPrimary(
    'kanchi-glass-wardrobe',
    'Kanchi Glass Wardrobe',
    'olive',
  ),
  'tirunelveli-storage-wardrobe': generatedBatchPrimary(
    'tirunelveli-storage-wardrobe',
    'Tirunelveli Storage Wardrobe',
    'ink',
  ),
  'nilgiri-compact-wardrobe': generatedBatchPrimary(
    'nilgiri-compact-wardrobe',
    'Nilgiri Compact Wardrobe',
    'sand',
  ),
  'delta-teak-finish-wardrobe': generatedBatchPrimary(
    'delta-teak-finish-wardrobe',
    'Delta Teak-Finish Wardrobe',
    'clay',
  ),
  'kovai-wall-tv-unit': generatedBatchPrimary('kovai-wall-tv-unit', 'Kovai Wall TV Unit', 'olive'),
  'thanjavur-tv-console': generatedBatchPrimary(
    'thanjavur-tv-console',
    'Thanjavur TV Console',
    'ink',
  ),
  'erode-open-tv-unit': generatedBatchPrimary('erode-open-tv-unit', 'Erode Open TV Unit', 'sand'),
  'chola-display-tv-unit': generatedBatchPrimary(
    'chola-display-tv-unit',
    'Chola Display TV Unit',
    'clay',
  ),
  'chennai-compact-tv-unit': generatedBatchPrimary(
    'chennai-compact-tv-unit',
    'Chennai Compact TV Unit',
    'olive',
  ),
  'kaveri-media-cabinet': generatedBatchPrimary(
    'kaveri-media-cabinet',
    'Kaveri Media Cabinet',
    'ink',
  ),
  'chettinad-pooja-cabinet': generatedBatchPrimary(
    'chettinad-pooja-cabinet',
    'Chettinad Pooja Cabinet',
    'sand',
  ),
  'kanchi-wall-pooja-unit': generatedBatchPrimary(
    'kanchi-wall-pooja-unit',
    'Kanchi Wall Pooja Unit',
    'clay',
  ),
  'madurai-pooja-altar': generatedBatchPrimary(
    'madurai-pooja-altar',
    'Madurai Pooja Altar',
    'olive',
  ),
  'thanjavur-pooja-shelf': generatedBatchPrimary(
    'thanjavur-pooja-shelf',
    'Thanjavur Pooja Shelf',
    'ink',
  ),
  'delta-pooja-storage': generatedBatchPrimary(
    'delta-pooja-storage',
    'Delta Pooja Storage',
    'sand',
  ),
  'kovai-compact-pooja-unit': generatedBatchPrimary(
    'kovai-compact-pooja-unit',
    'Kovai Compact Pooja Unit',
    'clay',
  ),
  'traditional-wooden-oonjal': generatedBatchPrimary(
    'traditional-wooden-oonjal',
    'Traditional Wooden Oonjal',
    'olive',
  ),
  'chettinad-oonjal-bench': generatedBatchPrimary(
    'chettinad-oonjal-bench',
    'Chettinad Oonjal Bench',
    'ink',
  ),
  'kaveri-hanging-swing': generatedBatchPrimary(
    'kaveri-hanging-swing',
    'Kaveri Hanging Swing',
    'sand',
  ),
  'madurai-indoor-swing': generatedBatchPrimary(
    'madurai-indoor-swing',
    'Madurai Indoor Swing',
    'clay',
  ),
  'chola-verandah-oonjal': generatedBatchPrimary(
    'chola-verandah-oonjal',
    'Chola Verandah Oonjal',
    'olive',
  ),
  'madurai-dressing-table': generatedBatchPrimary(
    'madurai-dressing-table',
    'Madurai Dressing Table',
    'ink',
  ),
  'kanchi-mirror-dresser': generatedBatchPrimary(
    'kanchi-mirror-dresser',
    'Kanchi Mirror Dresser',
    'sand',
  ),
  'nilgiri-dressing-console': generatedBatchPrimary(
    'nilgiri-dressing-console',
    'Nilgiri Dressing Console',
    'clay',
  ),
  'chennai-compact-dresser': generatedBatchPrimary(
    'chennai-compact-dresser',
    'Chennai Compact Dresser',
    'olive',
  ),
  'thanjavur-vanity-table': generatedBatchPrimary(
    'thanjavur-vanity-table',
    'Thanjavur Vanity Table',
    'ink',
  ),
  'cauvery-storage-dresser': generatedBatchPrimary(
    'cauvery-storage-dresser',
    'Cauvery Storage Dresser',
    'sand',
  ),
  'chettinad-timber-coffee-table': generatedBatchPrimary(
    'chettinad-timber-coffee-table',
    'Chettinad Timber Coffee Table',
    'clay',
  ),
  'marina-nesting-side-table': generatedBatchPrimary(
    'marina-nesting-side-table',
    'Marina Nesting Side Table',
    'olive',
  ),
  'chennai-square-coffee-table': generatedBatchPrimary(
    'chennai-square-coffee-table',
    'Chennai Square Coffee Table',
    'ink',
  ),
  'madurai-marble-look-side-table': generatedBatchPrimary(
    'madurai-marble-look-side-table',
    'Madurai Marble-Look Side Table',
    'sand',
  ),
  'kaveri-end-table': generatedBatchPrimary('kaveri-end-table', 'Kaveri End Table', 'clay'),
  'ooty-round-side-table': generatedBatchPrimary(
    'ooty-round-side-table',
    'Ooty Round Side Table',
    'olive',
  ),
  'delta-lift-top-coffee-table': generatedBatchPrimary(
    'delta-lift-top-coffee-table',
    'Delta Lift-Top Coffee Table',
    'ink',
  ),
  'chennai-executive-desk': generatedBatchPrimary(
    'chennai-executive-desk',
    'Chennai Executive Desk',
    'sand',
  ),
  'coimbatore-study-table': generatedBatchPrimary(
    'coimbatore-study-table',
    'Coimbatore Study Table',
    'clay',
  ),
  'madurai-filing-cabinet': generatedBatchPrimary(
    'madurai-filing-cabinet',
    'Madurai Filing Cabinet',
    'olive',
  ),
  'ooty-bookshelf-desk': generatedBatchPrimary('ooty-bookshelf-desk', 'Ooty Bookshelf Desk', 'ink'),
  'kovai-visitor-chair': generatedBatchPrimary(
    'kovai-visitor-chair',
    'Kovai Visitor Chair',
    'sand',
  ),
  'karaikudi-crockery-unit': generatedBatchPrimary(
    'karaikudi-crockery-unit',
    'Karaikudi Crockery Unit',
    'clay',
  ),
  'salem-shoe-rack': generatedBatchPrimary('salem-shoe-rack', 'Salem Shoe Rack', 'olive'),
  'chennai-tall-storage-unit': generatedBatchPrimary(
    'chennai-tall-storage-unit',
    'Chennai Tall Storage Unit',
    'ink',
  ),
  'delta-utility-cabinet': generatedBatchPrimary(
    'delta-utility-cabinet',
    'Delta Utility Cabinet',
    'clay',
  ),
  'thanjavur-open-shelf': generatedBatchPrimary(
    'thanjavur-open-shelf',
    'Thanjavur Open Shelf',
    'olive',
  ),
  'marina-balcony-chair': generatedBatchPrimary(
    'marina-balcony-chair',
    'Marina Balcony Chair',
    'ink',
  ),
  'mahabalipuram-outdoor-sofa': generatedBatchPrimary(
    'mahabalipuram-outdoor-sofa',
    'Mahabalipuram Outdoor Sofa',
    'rose',
  ),
}

export const categories: Category[] = [
  ['living-room', 'Sofas & Seating', 'Seating and surfaces for slower evenings.', 'sand'],
  ['bedroom', 'Beds & Cots', 'Quiet pieces for a softer start and finish.', 'clay'],
  ['dining-room', 'Dining Furniture', 'Gathering places made to be lived around.', 'olive'],
  ['office-furniture', 'Office Furniture', 'Composed, comfortable pieces for focus.', 'ink'],
  ['storage-furniture', 'Storage Furniture', 'Order, texture and room to breathe.', 'ochre'],
  ['outdoor-furniture', 'Outdoor Furniture', 'Relaxed forms for open-air rituals.', 'rose'],
  ['wardrobes', 'Wardrobes', 'Organised storage with a warm Tamil Nadu character.', 'ink'],
  ['tv-units', 'TV Units', 'Low, composed media storage for family rooms.', 'sand'],
  ['pooja-furniture', 'Pooja Furniture', 'Quiet home shrines and respectful storage.', 'ochre'],
  ['oonjal-swings', 'Oonjal & Swings', 'Verandah and courtyard pieces for unhurried time.', 'rose'],
  [
    'dressing-tables',
    'Dressing Tables',
    'Mirrors, drawers and daily rituals in one place.',
    'clay',
  ],
  [
    'coffee-side-tables',
    'Coffee & Side Tables',
    'Useful surfaces that finish a room with ease.',
    'olive',
  ],
].map(([slug, name, description, theme]) => ({
  id: slug,
  slug,
  name,
  description,
  image: image(
    `category-${slug}`,
    `${name} furniture collection`,
    theme,
    slug === 'bedroom'
      ? photos.categoryBedroom
      : slug === 'dining-room'
        ? photos.categoryDining
        : slug === 'office-furniture'
          ? photos.categoryOffice
          : slug === 'wardrobes'
            ? photos.categoryWardrobes
            : slug === 'tv-units'
              ? photos.categoryTvUnits
              : slug === 'storage-furniture'
                ? photos.categoryStorage
                : slug === 'pooja-furniture'
                  ? photos.categoryPooja
                  : slug === 'oonjal-swings'
                    ? photos.categoryOonjal
                    : slug === 'outdoor-furniture'
                      ? photos.categoryOutdoor
                      : slug === 'coffee-side-tables'
                        ? photos.categoryCoffeeTables
                        : slug === 'dressing-tables'
                          ? photos.categoryDressingTables
                          : photos.categoryLivingRoom,
  ),
}))

const product = (
  id: string,
  name: string,
  categorySlug: string,
  categoryName: string,
  price: number,
  theme: string,
  extras: Partial<Product> = {},
): Product => ({
  id,
  slug: id,
  name,
  sku: `AH-${id.toUpperCase()}`,
  categorySlug,
  categoryName,
  description:
    'A demonstration catalogue piece for Tamil Nadu homes, shown with indicative specifications for client review.',
  material: 'Solid timber and natural upholstery',
  colour: 'Warm teak and oat',
  dimensions: 'W 210 × D 92 × H 78 cm',
  care: 'Dust with a soft, dry cloth. Treat spills promptly.',
  price,
  availability: 'Made to order',
  customizable: true,
  status: 'published',
  image:
    generatedBatchPrimaries[id] ??
    image(
      `${id}-hero`,
      `${name}, ${categoryName}`,
      theme,
      categorySlug === 'bedroom'
        ? photos.bedroom
        : categorySlug === 'storage-furniture'
          ? photos.cabinet
          : categorySlug === 'office-furniture' || categorySlug === 'outdoor-furniture'
            ? photos.lounge
            : id.includes('sofa')
              ? photos.heroLiving
              : photos.livingRoom,
    ),
  // Until a second verified view of this exact item is licensed, show only the
  // accurate primary photograph rather than combining unrelated furniture.
  gallery: [
    generatedBatchPrimaries[id] ??
      image(
        `${id}-hero`,
        `${name}, primary view`,
        theme,
        categorySlug === 'bedroom'
          ? photos.bedroom
          : categorySlug === 'storage-furniture'
            ? photos.cabinet
            : categorySlug === 'office-furniture' || categorySlug === 'outdoor-furniture'
              ? photos.lounge
              : id.includes('sofa')
                ? photos.heroLiving
                : photos.livingRoom,
      ),
  ],
  ...extras,
})

export const products: Product[] = [
  product(
    'marlow-sofa',
    'Thanjavur Wooden Sofa Set',
    'living-room',
    'Living room',
    128000,
    'sand',
    {
      featured: true,
      discountPrice: 112000,
      availability: 'In stock',
      image: generatedMarlowPrimary,
      gallery: [generatedMarlowPrimary],
    },
  ),
  product(
    'soren-lounge-chair',
    'Coimbatore Fabric Sofa Set',
    'living-room',
    'Living room',
    42000,
    'clay',
    {
      featured: true,
    },
  ),
  product(
    'ashby-coffee-table',
    'Chennai L-shaped Sofa Table',
    'living-room',
    'Living room',
    28000,
    'olive',
    { newArrival: true },
  ),
  product('elara-bed', 'Tanjore Teak Wood Cot', 'bedroom', 'Bedroom', 96000, 'rose', {
    featured: true,
  }),
  product('linen-nightstand', 'Kaveri Queen Bedside Table', 'bedroom', 'Bedroom', 18500, 'sand', {
    newArrival: true,
  }),
  product('mira-dresser', 'Madurai Dressing Table', 'bedroom', 'Bedroom', 54000, 'ochre'),
  product(
    'arc-dining-table',
    'Chettinad Wooden Dining Set',
    'dining-room',
    'Dining room',
    76000,
    'ink',
    {
      featured: true,
    },
  ),
  product(
    'wren-dining-chair',
    'Kumbakonam Dining Chair',
    'dining-room',
    'Dining room',
    12000,
    'clay',
    {
      discountPrice: 9800,
    },
  ),
  product('kota-sideboard', 'Poompuhar TV Unit', 'dining-room', 'Dining room', 62000, 'olive', {
    newArrival: true,
  }),
  product(
    'form-writing-desk',
    'Ooty Office Writing Desk',
    'office-furniture',
    'Office furniture',
    34000,
    'ochre',
    { featured: true },
  ),
  product(
    'nola-office-chair',
    'Coimbatore Office Chair',
    'office-furniture',
    'Office furniture',
    22000,
    'rose',
  ),
  product(
    'line-shelf',
    'Nagercoil Bookshelf',
    'office-furniture',
    'Office furniture',
    26000,
    'sand',
    {
      newArrival: true,
    },
  ),
  product(
    'oak-wardrobe',
    'Salem Teak Wardrobe',
    'storage-furniture',
    'Storage furniture',
    88000,
    'ink',
    {
      featured: true,
    },
  ),
  product(
    'modular-console',
    'Karaikudi Pooja Cabinet',
    'storage-furniture',
    'Storage furniture',
    47000,
    'olive',
  ),
  product(
    'reed-cabinet',
    'Traditional Wooden Oonjal Cabinet',
    'storage-furniture',
    'Storage furniture',
    39000,
    'clay',
    {
      newArrival: true,
    },
  ),
  product(
    'terra-bench',
    'Marina Outdoor Bench',
    'outdoor-furniture',
    'Outdoor furniture',
    31000,
    'ochre',
    {
      featured: true,
    },
  ),
  product(
    'courtyard-table',
    'Pondicherry Patio Table',
    'outdoor-furniture',
    'Outdoor furniture',
    58000,
    'rose',
  ),
  product(
    'moss-lounger',
    'Mahabalipuram Cane Lounger',
    'outdoor-furniture',
    'Outdoor furniture',
    36000,
    'sand',
    {
      newArrival: true,
    },
  ),
]

const expansionSpecs: Array<[string, string, string, string, number, string]> = [
  [
    'bharat-wooden-three-seater',
    'Bharat Wooden Three-Seater',
    'living-room',
    'Sofas & Seating',
    68000,
    'sand',
  ],
  [
    'kovai-fabric-three-seater',
    'Kovai Fabric Three-Seater',
    'living-room',
    'Sofas & Seating',
    74000,
    'clay',
  ],
  ['chola-l-shaped-sofa', 'Chola L-shaped Sofa', 'living-room', 'Sofas & Seating', 118000, 'olive'],
  [
    'madras-five-seater-sofa-set',
    'Madras Five-Seater Sofa Set',
    'living-room',
    'Sofas & Seating',
    132000,
    'ink',
  ],
  [
    'rameswaram-recliner-chair',
    'Rameswaram Recliner Chair',
    'living-room',
    'Sofas & Seating',
    39000,
    'rose',
  ],
  ['nilgiri-accent-chair', 'Nilgiri Accent Chair', 'living-room', 'Sofas & Seating', 28000, 'sand'],
  [
    'kanchi-wooden-armchair',
    'Kanchi Wooden Armchair',
    'living-room',
    'Sofas & Seating',
    32000,
    'clay',
  ],
  [
    'trichy-compact-two-seater',
    'Trichy Compact Two-Seater',
    'living-room',
    'Sofas & Seating',
    56000,
    'olive',
  ],
  [
    'velachery-corner-sofa',
    'Velachery Corner Sofa',
    'living-room',
    'Sofas & Seating',
    108000,
    'ink',
  ],
  [
    'kumbakonam-upholstered-lounge-chair',
    'Kumbakonam Upholstered Lounge Chair',
    'living-room',
    'Sofas & Seating',
    36000,
    'rose',
  ],
  ['salem-cane-sofa', 'Salem Cane Sofa', 'living-room', 'Sofas & Seating', 62000, 'sand'],
  ['erode-cushion-sofa', 'Erode Cushion Sofa', 'living-room', 'Sofas & Seating', 58000, 'clay'],
  ['single-teak-cot', 'Single Teak Cot', 'bedroom', 'Beds & Cots', 42000, 'sand'],
  ['double-wooden-cot', 'Double Wooden Cot', 'bedroom', 'Beds & Cots', 62000, 'clay'],
  ['queen-storage-cot', 'Queen Storage Cot', 'bedroom', 'Beds & Cots', 88000, 'olive'],
  ['king-panel-cot', 'King Panel Cot', 'bedroom', 'Beds & Cots', 104000, 'ink'],
  ['upholstered-king-bed', 'Upholstered King Bed', 'bedroom', 'Beds & Cots', 118000, 'rose'],
  ['platform-queen-bed', 'Platform Queen Bed', 'bedroom', 'Beds & Cots', 76000, 'sand'],
  ['heritage-timber-cot', 'Heritage Timber Cot', 'bedroom', 'Beds & Cots', 94000, 'clay'],
  ['kaveri-single-cot', 'Kaveri Single Cot', 'bedroom', 'Beds & Cots', 46000, 'olive'],
  ['madurai-storage-bed', 'Madurai Storage Bed', 'bedroom', 'Beds & Cots', 92000, 'ink'],
  [
    'chola-two-seater-dining-set',
    'Chola Two-Seater Dining Set',
    'dining-room',
    'Dining Furniture',
    36000,
    'sand',
  ],
  [
    'marudham-four-seater-dining-set',
    'Marudham Four-Seater Dining Set',
    'dining-room',
    'Dining Furniture',
    62000,
    'clay',
  ],
  [
    'cauvery-six-seater-dining-set',
    'Cauvery Six-Seater Dining Set',
    'dining-room',
    'Dining Furniture',
    98000,
    'olive',
  ],
  [
    'chettinad-eight-seater-dining-set',
    'Chettinad Eight-Seater Dining Set',
    'dining-room',
    'Dining Furniture',
    128000,
    'ink',
  ],
  [
    'thanjavur-dining-bench',
    'Thanjavur Dining Bench',
    'dining-room',
    'Dining Furniture',
    28000,
    'rose',
  ],
  [
    'karaikudi-dining-chair',
    'Karaikudi Dining Chair',
    'dining-room',
    'Dining Furniture',
    14500,
    'sand',
  ],
  ['heritage-dining-set', 'Heritage Dining Set', 'dining-room', 'Dining Furniture', 112000, 'clay'],
  ['salem-sliding-wardrobe', 'Salem Sliding Wardrobe', 'wardrobes', 'Wardrobes', 98000, 'olive'],
  [
    'madurai-two-door-wardrobe',
    'Madurai Two-Door Wardrobe',
    'wardrobes',
    'Wardrobes',
    72000,
    'ink',
  ],
  [
    'coimbatore-three-door-wardrobe',
    'Coimbatore Three-Door Wardrobe',
    'wardrobes',
    'Wardrobes',
    108000,
    'rose',
  ],
  ['chennai-loft-wardrobe', 'Chennai Loft Wardrobe', 'wardrobes', 'Wardrobes', 86000, 'sand'],
  ['kanchi-glass-wardrobe', 'Kanchi Glass Wardrobe', 'wardrobes', 'Wardrobes', 92000, 'clay'],
  [
    'tirunelveli-storage-wardrobe',
    'Tirunelveli Storage Wardrobe',
    'wardrobes',
    'Wardrobes',
    68000,
    'olive',
  ],
  ['nilgiri-compact-wardrobe', 'Nilgiri Compact Wardrobe', 'wardrobes', 'Wardrobes', 59000, 'ink'],
  [
    'delta-teak-finish-wardrobe',
    'Delta Teak-Finish Wardrobe',
    'wardrobes',
    'Wardrobes',
    112000,
    'rose',
  ],
  ['marina-low-tv-unit', 'Marina Low TV Unit', 'tv-units', 'TV Units', 42000, 'sand'],
  ['kovai-wall-tv-unit', 'Kovai Wall TV Unit', 'tv-units', 'TV Units', 52000, 'clay'],
  ['thanjavur-tv-console', 'Thanjavur TV Console', 'tv-units', 'TV Units', 64000, 'olive'],
  ['madurai-fluted-tv-unit', 'Madurai Fluted TV Unit', 'tv-units', 'TV Units', 72000, 'ink'],
  ['erode-open-tv-unit', 'Erode Open TV Unit', 'tv-units', 'TV Units', 36000, 'rose'],
  ['chola-display-tv-unit', 'Chola Display TV Unit', 'tv-units', 'TV Units', 78000, 'sand'],
  ['chennai-compact-tv-unit', 'Chennai Compact TV Unit', 'tv-units', 'TV Units', 32000, 'clay'],
  ['kaveri-media-cabinet', 'Kaveri Media Cabinet', 'tv-units', 'TV Units', 68000, 'olive'],
  [
    'chettinad-pooja-cabinet',
    'Chettinad Pooja Cabinet',
    'pooja-furniture',
    'Pooja Furniture',
    54000,
    'ink',
  ],
  [
    'kanchi-wall-pooja-unit',
    'Kanchi Wall Pooja Unit',
    'pooja-furniture',
    'Pooja Furniture',
    28000,
    'rose',
  ],
  [
    'madurai-pooja-altar',
    'Madurai Pooja Altar',
    'pooja-furniture',
    'Pooja Furniture',
    36000,
    'sand',
  ],
  [
    'thanjavur-pooja-shelf',
    'Thanjavur Pooja Shelf',
    'pooja-furniture',
    'Pooja Furniture',
    22000,
    'clay',
  ],
  [
    'delta-pooja-storage',
    'Delta Pooja Storage',
    'pooja-furniture',
    'Pooja Furniture',
    46000,
    'olive',
  ],
  [
    'kovai-compact-pooja-unit',
    'Kovai Compact Pooja Unit',
    'pooja-furniture',
    'Pooja Furniture',
    31000,
    'ink',
  ],
  [
    'traditional-wooden-oonjal',
    'Traditional Wooden Oonjal',
    'oonjal-swings',
    'Oonjal & Swings',
    88000,
    'rose',
  ],
  [
    'chettinad-oonjal-bench',
    'Chettinad Oonjal Bench',
    'oonjal-swings',
    'Oonjal & Swings',
    64000,
    'sand',
  ],
  [
    'kaveri-hanging-swing',
    'Kaveri Hanging Swing',
    'oonjal-swings',
    'Oonjal & Swings',
    72000,
    'clay',
  ],
  [
    'madurai-indoor-swing',
    'Madurai Indoor Swing',
    'oonjal-swings',
    'Oonjal & Swings',
    58000,
    'olive',
  ],
  [
    'chola-verandah-oonjal',
    'Chola Verandah Oonjal',
    'oonjal-swings',
    'Oonjal & Swings',
    92000,
    'ink',
  ],
  [
    'madurai-dressing-table',
    'Madurai Dressing Table',
    'dressing-tables',
    'Dressing Tables',
    54000,
    'rose',
  ],
  [
    'kanchi-mirror-dresser',
    'Kanchi Mirror Dresser',
    'dressing-tables',
    'Dressing Tables',
    62000,
    'sand',
  ],
  [
    'nilgiri-dressing-console',
    'Nilgiri Dressing Console',
    'dressing-tables',
    'Dressing Tables',
    48000,
    'clay',
  ],
  [
    'chennai-compact-dresser',
    'Chennai Compact Dresser',
    'dressing-tables',
    'Dressing Tables',
    39000,
    'olive',
  ],
  [
    'thanjavur-vanity-table',
    'Thanjavur Vanity Table',
    'dressing-tables',
    'Dressing Tables',
    68000,
    'ink',
  ],
  [
    'cauvery-storage-dresser',
    'Cauvery Storage Dresser',
    'dressing-tables',
    'Dressing Tables',
    74000,
    'rose',
  ],
  [
    'kovai-round-coffee-table',
    'Kovai Round Coffee Table',
    'coffee-side-tables',
    'Coffee & Side Tables',
    28000,
    'sand',
  ],
  [
    'chettinad-timber-coffee-table',
    'Chettinad Timber Coffee Table',
    'coffee-side-tables',
    'Coffee & Side Tables',
    36000,
    'clay',
  ],
  [
    'marina-nesting-side-table',
    'Marina Nesting Side Table',
    'coffee-side-tables',
    'Coffee & Side Tables',
    24000,
    'olive',
  ],
  [
    'chennai-square-coffee-table',
    'Chennai Square Coffee Table',
    'coffee-side-tables',
    'Coffee & Side Tables',
    32000,
    'ink',
  ],
  [
    'madurai-marble-look-side-table',
    'Madurai Marble-Look Side Table',
    'coffee-side-tables',
    'Coffee & Side Tables',
    26000,
    'rose',
  ],
  [
    'kaveri-end-table',
    'Kaveri End Table',
    'coffee-side-tables',
    'Coffee & Side Tables',
    18000,
    'sand',
  ],
  [
    'ooty-round-side-table',
    'Ooty Round Side Table',
    'coffee-side-tables',
    'Coffee & Side Tables',
    22000,
    'clay',
  ],
  [
    'delta-lift-top-coffee-table',
    'Delta Lift-Top Coffee Table',
    'coffee-side-tables',
    'Coffee & Side Tables',
    42000,
    'olive',
  ],
  [
    'chennai-executive-desk',
    'Chennai Executive Desk',
    'office-furniture',
    'Office Furniture',
    62000,
    'ink',
  ],
  [
    'coimbatore-study-table',
    'Coimbatore Study Table',
    'office-furniture',
    'Office Furniture',
    28000,
    'rose',
  ],
  [
    'madurai-filing-cabinet',
    'Madurai Filing Cabinet',
    'office-furniture',
    'Office Furniture',
    34000,
    'sand',
  ],
  [
    'ooty-bookshelf-desk',
    'Ooty Bookshelf Desk',
    'office-furniture',
    'Office Furniture',
    46000,
    'clay',
  ],
  [
    'kovai-visitor-chair',
    'Kovai Visitor Chair',
    'office-furniture',
    'Office Furniture',
    16000,
    'olive',
  ],
  [
    'karaikudi-crockery-unit',
    'Karaikudi Crockery Unit',
    'storage-furniture',
    'Storage Furniture',
    76000,
    'ink',
  ],
  ['salem-shoe-rack', 'Salem Shoe Rack', 'storage-furniture', 'Storage Furniture', 22000, 'rose'],
  [
    'chennai-tall-storage-unit',
    'Chennai Tall Storage Unit',
    'storage-furniture',
    'Storage Furniture',
    48000,
    'sand',
  ],
  [
    'delta-utility-cabinet',
    'Delta Utility Cabinet',
    'storage-furniture',
    'Storage Furniture',
    39000,
    'clay',
  ],
  [
    'thanjavur-open-shelf',
    'Thanjavur Open Shelf',
    'storage-furniture',
    'Storage Furniture',
    26000,
    'olive',
  ],
  [
    'marina-balcony-chair',
    'Marina Balcony Chair',
    'outdoor-furniture',
    'Outdoor Furniture',
    18000,
    'ink',
  ],
  [
    'mahabalipuram-outdoor-sofa',
    'Mahabalipuram Outdoor Sofa',
    'outdoor-furniture',
    'Outdoor Furniture',
    68000,
    'rose',
  ],
  [
    'pondicherry-garden-bench',
    'Pondicherry Garden Bench',
    'outdoor-furniture',
    'Outdoor Furniture',
    32000,
    'sand',
  ],
]

products.push(
  ...expansionSpecs.map(([id, name, categorySlug, categoryName, price, theme], index) =>
    product(id, name, categorySlug, categoryName, price, theme, {
      featured: index < 5,
      newArrival: index >= 5 && index < 11,
    }),
  ),
)

export const lifestyleGalleryAssets: ImageAsset[] = [
  ['chettinad-living', 'Traditional Chettinad living room'],
  ['chennai-apartment', 'Contemporary Chennai apartment'],
  ['wooden-bedroom', 'Premium wooden bedroom'],
  ['family-dining', 'South Indian family dining room'],
  ['pooja-space', 'South Indian pooja space'],
  ['oonjal-verandah', 'Traditional oonjal verandah'],
  ['home-office', 'Contemporary home office'],
  ['chettinad-courtyard', 'Chettinad courtyard lounge'],
  ['entryway-console', 'Chennai apartment entryway'],
  ['reading-nook', 'Tamil Nadu reading nook'],
  ['dressing-corner', 'Teak bedroom dressing corner'],
  ['verandah-bench', 'Tamil Nadu verandah bench'],
].map(([slug, alt], index) =>
  image(
    `lifestyle-${slug}`,
    `${alt}, illustrative editorial photograph`,
    ['sand', 'clay', 'olive'][index % 3],
    editorialPhoto(`lifestyle-${slug}`),
  ),
)

export const collections: Collection[] = [
  {
    id: 'modern-living',
    slug: 'modern-living',
    name: 'Modern Living',
    description: 'Clean-lined forms with room for the way you actually live.',
    image: image(
      'collection-modern-living',
      'Modern Living collection',
      'ink',
      photos.collectionModernLiving,
    ),
    productSlugs: [
      'marlow-sofa',
      'ashby-coffee-table',
      'soren-lounge-chair',
      'bharat-wooden-three-seater',
      'kovai-round-coffee-table',
      'marina-low-tv-unit',
    ],
  },
  {
    id: 'natural-comfort',
    slug: 'natural-comfort',
    name: 'Natural Comfort',
    description: 'Soft textures, warm timber and the ease of coming home.',
    image: image(
      'collection-natural-comfort',
      'Natural Comfort collection',
      'sand',
      photos.collectionNaturalComfort,
    ),
    productSlugs: [
      'elara-bed',
      'linen-nightstand',
      'wren-dining-chair',
      'single-teak-cot',
      'madurai-dressing-table',
      'kanchi-mirror-dresser',
    ],
  },
  {
    id: 'timeless-elegance',
    slug: 'timeless-elegance',
    name: 'Timeless Elegance',
    description: 'A quieter vocabulary of proportion, grain and lasting utility.',
    image: image(
      'collection-timeless-elegance',
      'Timeless Elegance collection',
      'clay',
      photos.collectionTimelessElegance,
    ),
    productSlugs: [
      'arc-dining-table',
      'oak-wardrobe',
      'kota-sideboard',
      'chettinad-eight-seater-dining-set',
      'salem-sliding-wardrobe',
      'thanjavur-tv-console',
    ],
  },
  {
    id: 'timeless-teak',
    slug: 'timeless-teak',
    name: 'Timeless Teak',
    description: 'Warm timber silhouettes selected for everyday durability.',
    image: image(
      'collection-timeless-teak',
      'Timeless Teak collection',
      'sand',
      photos.collectionTimelessTeak,
    ),
    productSlugs: [
      'oak-wardrobe',
      'single-teak-cot',
      'heritage-timber-cot',
      'salem-cane-sofa',
      'karaikudi-crockery-unit',
      'thanjavur-open-shelf',
    ],
  },
  {
    id: 'signature-living',
    slug: 'signature-living',
    name: 'Signature Living',
    description: 'Statement seating and useful surfaces for welcoming rooms.',
    image: image(
      'collection-signature-living',
      'Signature Living collection',
      'ink',
      photos.collectionSignatureLiving,
    ),
    productSlugs: [
      'marlow-sofa',
      'chola-l-shaped-sofa',
      'madras-five-seater-sofa-set',
      'velachery-corner-sofa',
      'chennai-square-coffee-table',
      'delta-lift-top-coffee-table',
    ],
  },
  {
    id: 'family-dining',
    slug: 'family-dining',
    name: 'Family Dining',
    description: 'Dining pieces designed around long lunches and shared stories.',
    image: image(
      'collection-family-dining',
      'Family Dining collection',
      'olive',
      photos.collectionFamilyDining,
    ),
    productSlugs: [
      'arc-dining-table',
      'wren-dining-chair',
      'chola-two-seater-dining-set',
      'cauvery-six-seater-dining-set',
      'thanjavur-dining-bench',
      'karaikudi-dining-chair',
    ],
  },
  {
    id: 'compact-living',
    slug: 'compact-living',
    name: 'Compact Living',
    description: 'Thoughtful proportions for apartments, studios and guest rooms.',
    image: image(
      'collection-compact-living',
      'Compact Living collection',
      'clay',
      photos.collectionCompactLiving,
    ),
    productSlugs: [
      'trichy-compact-two-seater',
      'nilgiri-compact-wardrobe',
      'chennai-compact-tv-unit',
      'kovai-compact-pooja-unit',
      'chennai-compact-dresser',
      'kaveri-end-table',
    ],
  },
  {
    id: 'sacred-spaces',
    slug: 'sacred-spaces',
    name: 'Sacred Spaces',
    description: 'Calm storage and altar pieces for daily devotional rituals.',
    image: image(
      'collection-sacred-spaces',
      'Sacred Spaces collection',
      'ochre',
      photos.collectionSacredSpaces,
    ),
    productSlugs: [
      'modular-console',
      'chettinad-pooja-cabinet',
      'kanchi-wall-pooja-unit',
      'madurai-pooja-altar',
      'thanjavur-pooja-shelf',
      'delta-pooja-storage',
    ],
  },
  {
    id: 'work-study',
    slug: 'work-study',
    name: 'Work & Study',
    description: 'Desks, shelves and supportive seating for focused days.',
    image: image(
      'collection-work-study',
      'Work and Study collection',
      'ink',
      photos.collectionWorkStudy,
    ),
    productSlugs: [
      'form-writing-desk',
      'nola-office-chair',
      'line-shelf',
      'chennai-executive-desk',
      'coimbatore-study-table',
      'ooty-bookshelf-desk',
    ],
  },
  {
    id: 'outdoor-retreat',
    slug: 'outdoor-retreat',
    name: 'Outdoor Retreat',
    description: 'Relaxed forms for balconies, verandahs and garden corners.',
    image: image(
      'collection-outdoor-retreat',
      'Outdoor Retreat collection',
      'rose',
      photos.collectionOutdoorRetreat,
    ),
    productSlugs: [
      'terra-bench',
      'courtyard-table',
      'moss-lounger',
      'marina-balcony-chair',
      'mahabalipuram-outdoor-sofa',
      'pondicherry-garden-bench',
    ],
  },
]

export const banners = [
  {
    id: 'banner-tamil-homes',
    title: 'Made for Tamil homes',
    subtitle: 'A considered catalogue of timber, comfort and everyday rituals.',
    image: image('banner-tamil-homes', 'Warm living room furniture', 'sand', photos.heroLiving),
    ctaLabel: 'Explore the catalogue',
    ctaUrl: '/shop',
  },
  {
    id: 'banner-bedroom-rituals',
    title: 'Quiet bedroom rituals',
    subtitle: 'Beds, dressers and storage shaped for slower mornings.',
    image: image('banner-bedroom-rituals', 'Bedroom furniture collection', 'clay', photos.bedroom),
    ctaLabel: 'View bedroom pieces',
    ctaUrl: '/category/bedroom',
  },
  {
    id: 'banner-chettinad-detail',
    title: 'The Chettinad spirit',
    subtitle: 'Heritage-inspired forms with a clean, contemporary point of view.',
    image: image('banner-chettinad-detail', 'Timber cabinet detail', 'ink', photos.cabinet),
    ctaLabel: 'Browse collections',
    ctaUrl: '/collections',
  },
]

export const getProduct = (slug: string) =>
  products.find((item) => item.slug === slug && item.status === 'published')
export const getCategory = (slug: string) => categories.find((item) => item.slug === slug)
export const getCollection = (slug: string) => collections.find((item) => item.slug === slug)
export const getProductsForCategory = (slug: string) =>
  products.filter((item) => item.categorySlug === slug && item.status === 'published')
export const getProductsForCollection = (slug: string) => {
  const collection = getCollection(slug)
  return collection
    ? collection.productSlugs.map(getProduct).filter((item): item is Product => Boolean(item))
    : []
}
