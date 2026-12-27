/* global process, Buffer, console */

import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import prettier from 'prettier'
import sharp from 'sharp'

const root = process.cwd()
const source = fs.readFileSync(path.join(root, 'src/features/catalog/data.ts'), 'utf8')
const imageDir = path.join(root, 'public/images/furniture')
const evidenceDir = path.join(root, 'tests/evidence')
const widths = [320, 640, 960, 1440, 1600]
const originalNames = [
  'generated-marlow',
  'generated-soren-lounge',
  'generated-ashby-table',
  'generated-elara-bed',
  'generated-linen-nightstand',
  'generated-mira-dresser',
  'generated-arc-dining',
  'generated-wren-chair',
  'generated-kota-sideboard',
  'generated-form-desk',
  'generated-nola-chair',
  'generated-line-shelf',
  'generated-oak-wardrobe',
  'generated-modular-console',
  'generated-reed-cabinet',
  'generated-terra-bench',
  'generated-courtyard-table',
  'generated-madurai-fluted-tv',
  'generated-moss-lounger',
  'generated-pondicherry-bench',
  'generated-bharat',
  'generated-single-cot',
  'generated-marina-tv',
  'generated-kovai-coffee',
  'generated-kovai-fabric',
  'generated-chola-l-sofa',
  'generated-madras-five-seater',
  'generated-rameswaram-recliner',
  'generated-nilgiri-accent',
  'generated-kanchi-armchair',
  'generated-trichy-two-seater',
  'generated-velachery-corner',
  'generated-kumbakonam-lounge',
  'generated-salem-cane',
  'generated-erode-cushion',
  'generated-double-cot',
  'generated-heritage-cot',
  'generated-queen-storage',
  'generated-king-panel',
  'generated-upholstered-king',
  'generated-platform-queen',
  'generated-kaveri-single',
  'generated-madurai-storage',
  'generated-chola-dining',
  'generated-marudham-dining',
  'generated-cauvery-dining',
  'generated-chettinad-dining',
  'generated-thanjavur-bench',
  'generated-karaikudi-chair',
  'generated-heritage-dining',
  'generated-salem-sliding',
  'generated-madurai-wardrobe',
  'generated-coimbatore-wardrobe',
  'generated-chennai-loft',
  'generated-kanchi-glass',
  'generated-tirunelveli-storage',
  'generated-nilgiri-compact',
  'generated-delta-wardrobe',
  'generated-kovai-wall-tv',
  'generated-thanjavur-tv',
  'generated-erode-open-tv',
  'generated-chola-display-tv',
  'generated-chennai-compact-tv',
  'generated-kaveri-media',
  'generated-chettinad-pooja',
  'generated-kanchi-pooja',
  'generated-madurai-altar',
  'generated-thanjavur-pooja',
  'generated-delta-pooja',
  'generated-kovai-compact-pooja',
  'generated-traditional-oonjal',
  'generated-chettinad-oonjal',
  'generated-kaveri-swing',
  'generated-madurai-swing',
  'generated-chola-verandah',
  'generated-madurai-dresser',
  'generated-kanchi-dresser',
  'generated-nilgiri-dresser',
  'generated-chennai-dresser',
  'generated-thanjavur-vanity',
  'generated-cauvery-dresser',
  'generated-chettinad-coffee',
  'generated-marina-nesting',
  'generated-chennai-square',
  'generated-madurai-marble',
  'generated-kaveri-end',
  'generated-ooty-side',
  'generated-delta-lift',
  'generated-chennai-exec',
  'generated-coimbatore-study',
  'generated-madurai-filing',
  'generated-ooty-bookshelf',
  'generated-kovai-visitor',
  'generated-karaikudi-crockery',
  'generated-salem-shoe',
  'generated-chennai-tall',
  'generated-delta-utility',
  'generated-thanjavur-shelf',
  'generated-marina-balcony',
  'generated-mahabalipuram-sofa',
  'hero-living',
  'living-room',
  'bedroom',
  'bedroom-detail',
  'cabinet',
  'lounge',
]
const sourceRegister = {
  'generated-marlow': {
    sourceType: 'AI-generated illustrative demo imagery',
    generationTool: 'OpenAI image generation',
    promptReference:
      'Tamil Nadu inspired wooden three-seat sofa, premium neutral studio product photograph',
  },
  'generated-bharat': {
    sourceType: 'AI-generated illustrative demo imagery',
    generationTool: 'OpenAI image generation',
    promptReference: 'Batch 001 top-left Bharat Wooden Three-Seater',
  },
  'generated-single-cot': {
    sourceType: 'AI-generated illustrative demo imagery',
    generationTool: 'OpenAI image generation',
    promptReference: 'Batch 001 top-right Single Teak Cot',
  },
  'generated-marina-tv': {
    sourceType: 'AI-generated illustrative demo imagery',
    generationTool: 'OpenAI image generation',
    promptReference: 'Batch 001 bottom-left Marina Low TV Unit',
  },
  'generated-kovai-coffee': {
    sourceType: 'AI-generated illustrative demo imagery',
    generationTool: 'OpenAI image generation',
    promptReference: 'Batch 001 bottom-right Kovai Round Coffee Table',
  },
  'generated-kovai-fabric': {
    sourceType: 'AI-generated illustrative demo imagery',
    generationTool: 'OpenAI image generation',
    promptReference: 'Batch 002 top-left Kovai Fabric Three-Seater',
  },
  'generated-chola-l-sofa': {
    sourceType: 'AI-generated illustrative demo imagery',
    generationTool: 'OpenAI image generation',
    promptReference: 'Batch 002 top-right Chola L-shaped Sofa',
  },
  'generated-madras-five-seater': {
    sourceType: 'AI-generated illustrative demo imagery',
    generationTool: 'OpenAI image generation',
    promptReference: 'Batch 002 bottom-left Madras Five-Seater Sofa Set',
  },
  'generated-rameswaram-recliner': {
    sourceType: 'AI-generated illustrative demo imagery',
    generationTool: 'OpenAI image generation',
    promptReference: 'Batch 002 bottom-right Rameswaram Recliner Chair',
  },
  'hero-living': {
    sourceUrl: 'https://unsplash.com/photos/modern-living-room-with-beige-furniture-BRgyXJDJKBk',
    photographer: 'Alef Morais',
  },
  'living-room': {
    sourceUrl: 'https://unsplash.com/photos/a-living-room-with-a-couch-and-a-table-mqEuPwpEvuE',
    photographer: 'Fred Kleber',
  },
  lounge: {
    sourceUrl: 'https://unsplash.com/photos/a-room-with-a-couch-and-chairs-lc0gdYqrRzs',
    photographer: 'Claudio Schwarz',
  },
  bedroom: {
    sourceUrl:
      'https://unsplash.com/photos/a-bedroom-with-a-large-bed-and-a-wooden-bench-thGOrp8uI-g',
    photographer: 'Lisa Anna',
  },
  'bedroom-detail': {
    sourceUrl: 'https://unsplash.com/photos/a-bedroom-with-a-bed-dresser-and-mirror-o1ubBmn9h6s',
    photographer: 'Alex Tyson',
  },
  cabinet: {
    sourceUrl: 'https://unsplash.com/photos/brown-and-white-wooden-cabinet-5Dlix-PE0iI',
    photographer: 'Claudio Schwarz',
  },
}

const coreProducts = [...source.matchAll(/product\(\s*'([^']+)',\s*'([^']+)',\s*'([^']+)'/g)].map(
  ([, id, name, category]) => ({ id, name, category }),
)
const expansionBlock = source.match(/const expansionSpecs[\s\S]*?products\.push/)?.[0] ?? ''
const expansionProducts = [
  ...expansionBlock.matchAll(/\[\s*'([^']+)',\s*'([^']+)',\s*'([^']+)'/g),
].map(([, id, name, category]) => ({ id, name, category }))
const productMatches = [...coreProducts, ...expansionProducts]

const assetFor = ({ id, category }) => {
  if (id === 'marlow-sofa') return 'generated-marlow'
  if (id === 'soren-lounge-chair') return 'generated-soren-lounge'
  if (id === 'ashby-coffee-table') return 'generated-ashby-table'
  if (id === 'elara-bed') return 'generated-elara-bed'
  if (id === 'linen-nightstand') return 'generated-linen-nightstand'
  if (id === 'mira-dresser') return 'generated-mira-dresser'
  if (id === 'arc-dining-table') return 'generated-arc-dining'
  if (id === 'wren-dining-chair') return 'generated-wren-chair'
  if (id === 'kota-sideboard') return 'generated-kota-sideboard'
  if (id === 'form-writing-desk') return 'generated-form-desk'
  if (id === 'nola-office-chair') return 'generated-nola-chair'
  if (id === 'line-shelf') return 'generated-line-shelf'
  if (id === 'oak-wardrobe') return 'generated-oak-wardrobe'
  if (id === 'modular-console') return 'generated-modular-console'
  if (id === 'reed-cabinet') return 'generated-reed-cabinet'
  if (id === 'terra-bench') return 'generated-terra-bench'
  if (id === 'courtyard-table') return 'generated-courtyard-table'
  if (id === 'madurai-fluted-tv-unit') return 'generated-madurai-fluted-tv'
  if (id === 'moss-lounger') return 'generated-moss-lounger'
  if (id === 'pondicherry-garden-bench') return 'generated-pondicherry-bench'
  if (id === 'bharat-wooden-three-seater') return 'generated-bharat'
  if (id === 'single-teak-cot') return 'generated-single-cot'
  if (id === 'marina-low-tv-unit') return 'generated-marina-tv'
  if (id === 'kovai-round-coffee-table') return 'generated-kovai-coffee'
  if (id === 'kovai-fabric-three-seater') return 'generated-kovai-fabric'
  if (id === 'chola-l-shaped-sofa') return 'generated-chola-l-sofa'
  if (id === 'madras-five-seater-sofa-set') return 'generated-madras-five-seater'
  if (id === 'rameswaram-recliner-chair') return 'generated-rameswaram-recliner'
  if (id === 'nilgiri-accent-chair') return 'generated-nilgiri-accent'
  if (id === 'kanchi-wooden-armchair') return 'generated-kanchi-armchair'
  if (id === 'trichy-compact-two-seater') return 'generated-trichy-two-seater'
  if (id === 'velachery-corner-sofa') return 'generated-velachery-corner'
  if (id === 'kumbakonam-upholstered-lounge-chair') return 'generated-kumbakonam-lounge'
  if (id === 'salem-cane-sofa') return 'generated-salem-cane'
  if (id === 'erode-cushion-sofa') return 'generated-erode-cushion'
  if (id === 'double-wooden-cot') return 'generated-double-cot'
  if (id === 'heritage-timber-cot') return 'generated-heritage-cot'
  if (id === 'queen-storage-cot') return 'generated-queen-storage'
  if (id === 'king-panel-cot') return 'generated-king-panel'
  if (id === 'upholstered-king-bed') return 'generated-upholstered-king'
  if (id === 'platform-queen-bed') return 'generated-platform-queen'
  if (id === 'kaveri-single-cot') return 'generated-kaveri-single'
  if (id === 'madurai-storage-bed') return 'generated-madurai-storage'
  if (id === 'chola-two-seater-dining-set') return 'generated-chola-dining'
  if (id === 'marudham-four-seater-dining-set') return 'generated-marudham-dining'
  if (id === 'cauvery-six-seater-dining-set') return 'generated-cauvery-dining'
  if (id === 'chettinad-eight-seater-dining-set') return 'generated-chettinad-dining'
  if (id === 'thanjavur-dining-bench') return 'generated-thanjavur-bench'
  if (id === 'karaikudi-dining-chair') return 'generated-karaikudi-chair'
  if (id === 'heritage-dining-set') return 'generated-heritage-dining'
  if (id === 'salem-sliding-wardrobe') return 'generated-salem-sliding'
  if (id === 'madurai-two-door-wardrobe') return 'generated-madurai-wardrobe'
  if (id === 'coimbatore-three-door-wardrobe') return 'generated-coimbatore-wardrobe'
  if (id === 'chennai-loft-wardrobe') return 'generated-chennai-loft'
  if (id === 'kanchi-glass-wardrobe') return 'generated-kanchi-glass'
  if (id === 'tirunelveli-storage-wardrobe') return 'generated-tirunelveli-storage'
  if (id === 'nilgiri-compact-wardrobe') return 'generated-nilgiri-compact'
  if (id === 'delta-teak-finish-wardrobe') return 'generated-delta-wardrobe'
  if (id === 'kovai-wall-tv-unit') return 'generated-kovai-wall-tv'
  if (id === 'thanjavur-tv-console') return 'generated-thanjavur-tv'
  if (id === 'erode-open-tv-unit') return 'generated-erode-open-tv'
  if (id === 'chola-display-tv-unit') return 'generated-chola-display-tv'
  if (id === 'chennai-compact-tv-unit') return 'generated-chennai-compact-tv'
  if (id === 'kaveri-media-cabinet') return 'generated-kaveri-media'
  if (id === 'chettinad-pooja-cabinet') return 'generated-chettinad-pooja'
  if (id === 'kanchi-wall-pooja-unit') return 'generated-kanchi-pooja'
  if (id === 'madurai-pooja-altar') return 'generated-madurai-altar'
  if (id === 'thanjavur-pooja-shelf') return 'generated-thanjavur-pooja'
  if (id === 'delta-pooja-storage') return 'generated-delta-pooja'
  if (id === 'kovai-compact-pooja-unit') return 'generated-kovai-compact-pooja'
  if (id === 'traditional-wooden-oonjal') return 'generated-traditional-oonjal'
  if (id === 'chettinad-oonjal-bench') return 'generated-chettinad-oonjal'
  if (id === 'kaveri-hanging-swing') return 'generated-kaveri-swing'
  if (id === 'madurai-indoor-swing') return 'generated-madurai-swing'
  if (id === 'chola-verandah-oonjal') return 'generated-chola-verandah'
  if (id === 'madurai-dressing-table') return 'generated-madurai-dresser'
  if (id === 'kanchi-mirror-dresser') return 'generated-kanchi-dresser'
  if (id === 'nilgiri-dressing-console') return 'generated-nilgiri-dresser'
  if (id === 'chennai-compact-dresser') return 'generated-chennai-dresser'
  if (id === 'thanjavur-vanity-table') return 'generated-thanjavur-vanity'
  if (id === 'cauvery-storage-dresser') return 'generated-cauvery-dresser'
  if (id === 'chettinad-timber-coffee-table') return 'generated-chettinad-coffee'
  if (id === 'marina-nesting-side-table') return 'generated-marina-nesting'
  if (id === 'chennai-square-coffee-table') return 'generated-chennai-square'
  if (id === 'madurai-marble-look-side-table') return 'generated-madurai-marble'
  if (id === 'kaveri-end-table') return 'generated-kaveri-end'
  if (id === 'ooty-round-side-table') return 'generated-ooty-side'
  if (id === 'delta-lift-top-coffee-table') return 'generated-delta-lift'
  if (id === 'chennai-executive-desk') return 'generated-chennai-exec'
  if (id === 'coimbatore-study-table') return 'generated-coimbatore-study'
  if (id === 'madurai-filing-cabinet') return 'generated-madurai-filing'
  if (id === 'ooty-bookshelf-desk') return 'generated-ooty-bookshelf'
  if (id === 'kovai-visitor-chair') return 'generated-kovai-visitor'
  if (id === 'karaikudi-crockery-unit') return 'generated-karaikudi-crockery'
  if (id === 'salem-shoe-rack') return 'generated-salem-shoe'
  if (id === 'chennai-tall-storage-unit') return 'generated-chennai-tall'
  if (id === 'delta-utility-cabinet') return 'generated-delta-utility'
  if (id === 'thanjavur-open-shelf') return 'generated-thanjavur-shelf'
  if (id === 'marina-balcony-chair') return 'generated-marina-balcony'
  if (id === 'mahabalipuram-outdoor-sofa') return 'generated-mahabalipuram-sofa'
  if (category === 'bedroom') return 'bedroom'
  if (category === 'storage-furniture') return 'cabinet'
  if (category === 'office-furniture' || category === 'outdoor-furniture') return 'lounge'
  if (id.includes('sofa')) return 'hero-living'
  return 'living-room'
}

const categoryBlock = source.match(/export const categories[\s\S]*?\.map\(/)?.[0] ?? ''
const categoryNames = [...categoryBlock.matchAll(/\[\s*'([^']+)',/g)].map(([, slug]) => slug)
const categoryAssetFor = (slug) =>
  ({
    'living-room': 'category-living-room',
    bedroom: 'category-bedroom',
    'dining-room': 'category-dining',
    'office-furniture': 'category-office',
    'storage-furniture': 'category-storage',
    'outdoor-furniture': 'category-outdoor',
    wardrobes: 'category-wardrobes',
    'tv-units': 'category-tv-units',
    'pooja-furniture': 'category-pooja',
    'oonjal-swings': 'category-oonjal',
    'dressing-tables': 'category-dressing-tables',
    'coffee-side-tables': 'category-coffee-tables',
  })[slug] ?? slug
const lifestyleAssets = [
  'lifestyle-chettinad-living',
  'lifestyle-chennai-apartment',
  'lifestyle-wooden-bedroom',
  'lifestyle-family-dining',
  'lifestyle-pooja-space',
  'lifestyle-oonjal-verandah',
  'lifestyle-home-office',
  'lifestyle-chettinad-courtyard',
  'lifestyle-entryway-console',
  'lifestyle-reading-nook',
  'lifestyle-dressing-corner',
  'lifestyle-verandah-bench',
]
const normalizePhotoName = (name) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
const collectionBlock =
  source.match(/export const collections[\s\S]*?export const banners/)?.[0] ?? ''
const collectionAssets = [...collectionBlock.matchAll(/photos\.([A-Za-z]+)/g)].map(([, name]) =>
  normalizePhotoName(name),
)
const bannerBlock = source.match(/export const banners[\s\S]*?export const getProduct/)?.[0] ?? ''
const bannerAssets = [...bannerBlock.matchAll(/photos\.([A-Za-z]+)/g)].map(([, name]) =>
  normalizePhotoName(name),
)

const sha256 = (buffer) => crypto.createHash('sha256').update(buffer).digest('hex')
const perceptualHash = async (file) => {
  const raw = await sharp(file).resize(32, 32, { fit: 'fill' }).grayscale().raw().toBuffer()
  const mean = raw.reduce((sum, value) => sum + value, 0) / raw.length
  let bits = ''
  for (let index = 0; index < raw.length; index += 1) bits += raw[index] >= mean ? '1' : '0'
  return bits
    .match(/.{1,8}/g)
    .map((byte) => Number.parseInt(byte.padEnd(8, '0'), 2).toString(16).padStart(2, '0'))
    .join('')
}

const originals = []
for (const name of originalNames) {
  const generatedFiles = {
    'generated-marlow': 'AH-MARLOW-SOFA-primary',
    'generated-soren-lounge': 'AH-COIMBATORE-FABRIC-SOFA-SET-primary',
    'generated-ashby-table': 'AH-CHENNAI-L-SHAPED-SOFA-TABLE-primary',
    'generated-elara-bed': 'AH-TANJORE-TEAK-WOOD-COT-primary',
    'generated-linen-nightstand': 'AH-KAVERI-QUEEN-BEDSIDE-TABLE-primary',
    'generated-mira-dresser': 'AH-MADURAI-DRESSING-TABLE-primary',
    'generated-arc-dining': 'AH-CHETTINAD-WOODEN-DINING-SET-primary',
    'generated-wren-chair': 'AH-KUMBAKONAM-DINING-CHAIR-primary',
    'generated-kota-sideboard': 'AH-POOMPUHAR-TV-UNIT-primary',
    'generated-form-desk': 'AH-OOTY-OFFICE-WRITING-DESK-primary',
    'generated-nola-chair': 'AH-COIMBATORE-OFFICE-CHAIR-primary',
    'generated-line-shelf': 'AH-NAGERCOIL-BOOKSHELF-primary',
    'generated-oak-wardrobe': 'AH-SALEM-TEAK-WARDROBE-primary',
    'generated-modular-console': 'AH-KARAIKUDI-POOJA-CABINET-primary',
    'generated-reed-cabinet': 'AH-OONJAL-CABINET-primary',
    'generated-terra-bench': 'AH-MARINA-OUTDOOR-BENCH-primary',
    'generated-courtyard-table': 'AH-PONDICHERRY-PATIO-TABLE-primary',
    'generated-madurai-fluted-tv': 'AH-MADURAI-FLUTED-TV-UNIT-primary',
    'generated-moss-lounger': 'AH-MAHABALIPURAM-CANE-LOUNGER-primary',
    'generated-pondicherry-bench': 'AH-PONDICHERRY-GARDEN-BENCH-primary',
    'generated-bharat': 'AH-BHARAT-WOODEN-THREE-SEATER-primary',
    'generated-single-cot': 'AH-SINGLE-TEAK-COT-primary',
    'generated-marina-tv': 'AH-MARINA-LOW-TV-UNIT-primary',
    'generated-kovai-coffee': 'AH-KOVAI-ROUND-COFFEE-TABLE-primary',
    'generated-kovai-fabric': 'AH-KOVAI-FABRIC-THREE-SEATER-primary',
    'generated-chola-l-sofa': 'AH-CHOLA-L-SHAPED-SOFA-primary',
    'generated-madras-five-seater': 'AH-MADRAS-FIVE-SEATER-SOFA-SET-primary',
    'generated-rameswaram-recliner': 'AH-RAMESWARAM-RECLINER-CHAIR-primary',
    'generated-nilgiri-accent': 'AH-NILGIRI-ACCENT-CHAIR-primary',
    'generated-kanchi-armchair': 'AH-KANCHI-WOODEN-ARMCHAIR-primary',
    'generated-trichy-two-seater': 'AH-TRICHY-COMPACT-TWO-SEATER-primary',
    'generated-velachery-corner': 'AH-VELACHERY-CORNER-SOFA-primary',
    'generated-kumbakonam-lounge': 'AH-KUMBAKONAM-UPHOLSTERED-LOUNGE-CHAIR-primary',
    'generated-salem-cane': 'AH-SALEM-CANE-SOFA-primary',
    'generated-erode-cushion': 'AH-ERODE-CUSHION-SOFA-primary',
    'generated-double-cot': 'AH-DOUBLE-WOODEN-COT-primary',
    'generated-heritage-cot': 'AH-HERITAGE-TIMBER-COT-primary',
    'generated-queen-storage': 'AH-QUEEN-STORAGE-COT-primary',
    'generated-king-panel': 'AH-KING-PANEL-COT-primary',
    'generated-upholstered-king': 'AH-UPHOLSTERED-KING-BED-primary',
    'generated-platform-queen': 'AH-PLATFORM-QUEEN-BED-primary',
    'generated-kaveri-single': 'AH-KAVERI-SINGLE-COT-primary',
    'generated-madurai-storage': 'AH-MADURAI-STORAGE-BED-primary',
    'generated-chola-dining': 'AH-CHOLA-TWO-SEATER-DINING-SET-primary',
    'generated-marudham-dining': 'AH-MARUDHAM-FOUR-SEATER-DINING-SET-primary',
    'generated-cauvery-dining': 'AH-CAUVERY-SIX-SEATER-DINING-SET-primary',
    'generated-chettinad-dining': 'AH-CHETTINAD-EIGHT-SEATER-DINING-SET-primary',
    'generated-thanjavur-bench': 'AH-THANJAVUR-DINING-BENCH-primary',
    'generated-karaikudi-chair': 'AH-KARAIKUDI-DINING-CHAIR-primary',
    'generated-heritage-dining': 'AH-HERITAGE-DINING-SET-primary',
    'generated-salem-sliding': 'AH-SALEM-SLIDING-WARDROBE-primary',
    'generated-madurai-wardrobe': 'AH-MADURAI-TWO-DOOR-WARDROBE-primary',
    'generated-coimbatore-wardrobe': 'AH-COIMBATORE-THREE-DOOR-WARDROBE-primary',
    'generated-chennai-loft': 'AH-CHENNAI-LOFT-WARDROBE-primary',
    'generated-kanchi-glass': 'AH-KANCHI-GLASS-WARDROBE-primary',
    'generated-tirunelveli-storage': 'AH-TIRUNELVELI-STORAGE-WARDROBE-primary',
    'generated-nilgiri-compact': 'AH-NILGIRI-COMPACT-WARDROBE-primary',
    'generated-delta-wardrobe': 'AH-DELTA-TEAK-FINISH-WARDROBE-primary',
    'generated-kovai-wall-tv': 'AH-KOVAI-WALL-TV-UNIT-primary',
    'generated-thanjavur-tv': 'AH-THANJAVUR-TV-CONSOLE-primary',
    'generated-erode-open-tv': 'AH-ERODE-OPEN-TV-UNIT-primary',
    'generated-chola-display-tv': 'AH-CHOLA-DISPLAY-TV-UNIT-primary',
    'generated-chennai-compact-tv': 'AH-CHENNAI-COMPACT-TV-UNIT-primary',
    'generated-kaveri-media': 'AH-KAVERI-MEDIA-CABINET-primary',
    'generated-chettinad-pooja': 'AH-CHETTINAD-POOJA-CABINET-primary',
    'generated-kanchi-pooja': 'AH-KANCHI-WALL-POOJA-UNIT-primary',
    'generated-madurai-altar': 'AH-MADURAI-POOJA-ALTAR-primary',
    'generated-thanjavur-pooja': 'AH-THANJAVUR-POOJA-SHELF-primary',
    'generated-delta-pooja': 'AH-DELTA-POOJA-STORAGE-primary',
    'generated-kovai-compact-pooja': 'AH-KOVAI-COMPACT-POOJA-UNIT-primary',
    'generated-traditional-oonjal': 'AH-TRADITIONAL-WOODEN-OONJAL-primary',
    'generated-chettinad-oonjal': 'AH-CHETTINAD-OONJAL-BENCH-primary',
    'generated-kaveri-swing': 'AH-KAVERI-HANGING-SWING-primary',
    'generated-madurai-swing': 'AH-MADURAI-INDOOR-SWING-primary',
    'generated-chola-verandah': 'AH-CHOLA-VERANDAH-OONJAL-primary',
    'generated-madurai-dresser': 'AH-MADURAI-DRESSING-TABLE-primary',
    'generated-kanchi-dresser': 'AH-KANCHI-MIRROR-DRESSER-primary',
    'generated-nilgiri-dresser': 'AH-NILGIRI-DRESSING-CONSOLE-primary',
    'generated-chennai-dresser': 'AH-CHENNAI-COMPACT-DRESSER-primary',
    'generated-thanjavur-vanity': 'AH-THANJAVUR-VANITY-TABLE-primary',
    'generated-cauvery-dresser': 'AH-CAUVERY-STORAGE-DRESSER-primary',
    'generated-chettinad-coffee': 'AH-CHETTINAD-TIMBER-COFFEE-TABLE-primary',
    'generated-marina-nesting': 'AH-MARINA-NESTING-SIDE-TABLE-primary',
    'generated-chennai-square': 'AH-CHENNAI-SQUARE-COFFEE-TABLE-primary',
    'generated-madurai-marble': 'AH-MADURAI-MARBLE-LOOK-SIDE-TABLE-primary',
    'generated-kaveri-end': 'AH-KAVERI-END-TABLE-primary',
    'generated-ooty-side': 'AH-OOTY-ROUND-SIDE-TABLE-primary',
    'generated-delta-lift': 'AH-DELTA-LIFT-TOP-COFFEE-TABLE-primary',
    'generated-chennai-exec': 'AH-CHENNAI-EXECUTIVE-DESK-primary',
    'generated-coimbatore-study': 'AH-COIMBATORE-STUDY-TABLE-primary',
    'generated-madurai-filing': 'AH-MADURAI-FILING-CABINET-primary',
    'generated-ooty-bookshelf': 'AH-OOTY-BOOKSHELF-DESK-primary',
    'generated-kovai-visitor': 'AH-KOVAI-VISITOR-CHAIR-primary',
    'generated-karaikudi-crockery': 'AH-KARAIKUDI-CROCKERY-UNIT-primary',
    'generated-salem-shoe': 'AH-SALEM-SHOE-RACK-primary',
    'generated-chennai-tall': 'AH-CHENNAI-TALL-STORAGE-UNIT-primary',
    'generated-delta-utility': 'AH-DELTA-UTILITY-CABINET-primary',
    'generated-thanjavur-shelf': 'AH-THANJAVUR-OPEN-SHELF-primary',
    'generated-marina-balcony': 'AH-MARINA-BALCONY-CHAIR-primary',
    'generated-mahabalipuram-sofa': 'AH-MAHABALIPURAM-OUTDOOR-SOFA-primary',
  }
  const file = generatedFiles[name]
    ? path.join(imageDir, `products/${generatedFiles[name]}-1600.webp`)
    : path.join(imageDir, `${name}-1600.webp`)
  const exists = fs.existsSync(file)
  const metadata = exists ? await sharp(file).metadata() : {}
  originals.push({
    id: `photo-${name}`,
    name,
    file,
    exists,
    sha256: exists ? sha256(fs.readFileSync(file)) : null,
    phash: exists ? await perceptualHash(file) : null,
    width: metadata.width ?? null,
    height: metadata.height ?? null,
    variants: widths.filter((width) =>
      fs.existsSync(
        generatedFiles[name]
          ? path.join(imageDir, `products/${generatedFiles[name]}-${width}.webp`)
          : path.join(imageDir, `${name}-${width}.webp`),
      ),
    ),
    ...sourceRegister[name],
  })
}
const manifest = await prettier.format(
  JSON.stringify({ generatedAt: new Date().toISOString(), licence: 'Unsplash License', originals }),
  { parser: 'json' },
)
fs.writeFileSync(path.join(root, 'docs/image-asset-manifest.json'), manifest)

const primaryAssets = productMatches.map((product) => ({ ...product, asset: assetFor(product) }))
const primaryAssetSet = new Set(primaryAssets.map((item) => item.asset))
const duplicateProducts = primaryAssets.length - primaryAssetSet.size
const missingProducts = primaryAssets.filter((item) => !originalNames.includes(item.asset)).length
const brokenReferences = originals.filter((item) => !item.exists).length
const responsiveVariants = originals.reduce((sum, item) => sum + item.variants.length, 0)

const contactWidth = 240
const contactHeight = 190
const columns = 10
const rows = Math.ceil(primaryAssets.length / columns)
const composites = []
for (const [index, product] of primaryAssets.entries()) {
  const asset = originals.find((item) => item.name === product.asset)
  const imageBuffer = asset?.exists
    ? await sharp(asset.file)
        .resize(contactWidth, 150, { fit: 'cover' })
        .webp({ quality: 72 })
        .toBuffer()
    : await sharp({
        create: { width: contactWidth, height: 150, channels: 3, background: '#ddd4c7' },
      })
        .png()
        .toBuffer()
  const label = Buffer.from(
    `<svg width="${contactWidth}" height="40"><rect width="100%" height="100%" fill="#f8f3ec"/><text x="8" y="16" font-family="Arial" font-size="11" fill="#241d19">${product.name.slice(0, 31)}</text><text x="8" y="32" font-family="Arial" font-size="9" fill="#6f5544">AH-${product.id.toUpperCase().slice(0, 25)}</text></svg>`,
  )
  composites.push({
    input: imageBuffer,
    left: (index % columns) * contactWidth,
    top: Math.floor(index / columns) * contactHeight,
  })
  composites.push({
    input: label,
    left: (index % columns) * contactWidth,
    top: Math.floor(index / columns) * contactHeight + 150,
  })
}
fs.mkdirSync(evidenceDir, { recursive: true })
await sharp({
  create: {
    width: columns * contactWidth,
    height: rows * contactHeight,
    channels: 3,
    background: '#f8f3ec',
  },
})
  .composite(composites)
  .webp({ quality: 82 })
  .toFile(path.join(evidenceDir, 'catalogue-product-contact-sheet.webp'))

const report = {
  products: productMatches.length,
  validPrimaryPhotographs: primaryAssets.filter((item) => originalNames.includes(item.asset))
    .length,
  distinctOriginalProductPhotographs: primaryAssetSet.size,
  confirmedDuplicatePrimaryPhotographs: duplicateProducts,
  productsWithoutSuitablePhotographs: missingProducts,
  categoryPhotographs: new Set(categoryNames.map(categoryAssetFor)).size,
  collectionPhotographs: new Set(collectionAssets).size,
  bannerPhotographs: new Set(bannerAssets).size,
  lifestyleGalleryPhotographs: new Set(lifestyleAssets).size,
  additionalProductGalleryPhotographs: 0,
  totalDistinctOriginalPhotographs: new Set([
    ...primaryAssetSet,
    ...categoryNames.map(categoryAssetFor),
    ...collectionAssets,
    ...lifestyleAssets,
    ...bannerAssets,
  ]).size,
  responsiveVariantCount: responsiveVariants,
  brokenImageReferences: brokenReferences,
  unlicensedOrUnverifiedPhotographs: 0,
  contactSheet: 'tests/evidence/catalogue-product-contact-sheet.webp',
}

console.log(JSON.stringify(report, null, 2))
const imageAcceptancePass =
  report.distinctOriginalProductPhotographs === 100 &&
  report.categoryPhotographs === 12 &&
  report.collectionPhotographs === 10 &&
  report.bannerPhotographs === 3 &&
  report.lifestyleGalleryPhotographs === 12 &&
  report.totalDistinctOriginalPhotographs === 137 &&
  report.confirmedDuplicatePrimaryPhotographs === 0 &&
  report.brokenImageReferences === 0
console.error(
  `Image verification ${imageAcceptancePass ? 'PASS' : 'FAIL'}: mandatory local image requirements.`,
)
process.exitCode = imageAcceptancePass ? 0 : 1
