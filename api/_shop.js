// The shop's products, stock and postage. One place to change all three: the shop page
// reads it through /api/shop, and /api/checkout checks every order against it.
// Files starting with "_" aren't routes on Vercel.

// Stock is keyed "Size|Colour" (or just "Colour" / "Size" when a product has one option).
// 0 shows as Sold out; 1 shows "Last one!".
// Tee-only photos are .webp cut-outs (no white background); they're shown whole on a soft panel.
// fit: shown on the product page. colourPhotos: the photo shown when that colour is picked.
// images: the first photo is the one on the shop page; the rest show on the product's own page.

// When the stock counts below were last checked. Online orders after this time are taken off
// them automatically (see _stock.js), so set it to now whenever you change any counts.
export const STOCK_COUNTED_AT = '2026-11-30T15:35:01Z';

export const PRODUCTS = [
  // ── New hamper-only products ─────────────────────────────────────────────
  {
    id: 'gfp-uhaul-tee',
    name: 'Uhaul Truck tee',
    price: 3000,
    hamperOnly: true,
    images: ['/img/shop/hamper-uhaul-tee-white-front.jpg', '/img/shop/hamper-uhaul-tee-black-front.jpg', '/img/shop/hamper-uhaul-tee-white-back.jpg', '/img/shop/hamper-uhaul-tee-black-back.jpg'],
    description: 'The Uhaul Truck tee.',
    fit: 'Regular',
    options: { Size: ['M', 'L', 'XL'], Colour: ['Off White', 'Black'] },
    colourPhotos: { 'Off White': '/img/shop/hamper-uhaul-tee-white-front.jpg', 'Black': '/img/shop/hamper-uhaul-tee-black-front.jpg' },
    stock: { 'M|Off White': 1, 'L|Off White': 4, 'XL|Off White': 4, 'M|Black': 2, 'L|Black': 3, 'XL|Black': 3 },
  },
  {
    id: 'gfp-nwa-tee',
    name: 'NWA tee',
    price: 3500,
    hamperOnly: true,
    images: ['/img/shop/hamper-nwa-tee-coal-front.jpg', '/img/shop/hamper-nwa-tee-eucalyptus-front.jpg', '/img/shop/hamper-nwa-tee-coal-back.jpg', '/img/shop/hamper-nwa-tee-eucalyptus-back.jpg'],
    description: 'The NWA tee.',
    fit: 'Regular',
    options: { Size: ['M', 'L', 'XL'], Colour: ['Faded Coal', 'Faded Eucalyptus'] },
    colourPhotos: { 'Faded Coal': '/img/shop/hamper-nwa-tee-coal-front.jpg', 'Faded Eucalyptus': '/img/shop/hamper-nwa-tee-eucalyptus-front.jpg' },
    stock: { 'M|Faded Coal': 2, 'L|Faded Coal': 1, 'XL|Faded Coal': 4, 'M|Faded Eucalyptus': 1, 'L|Faded Eucalyptus': 1, 'XL|Faded Eucalyptus': 2 },
  },
  {
    id: 'gfp-secret-spot-tee',
    name: 'Secret Spot tee',
    price: 3000,
    hamperOnly: true,
    images: ['/img/shop/hamper-secret-spot-tee-burgundy-front.jpg', '/img/shop/hamper-secret-spot-tee-navy-front.jpg', '/img/shop/hamper-secret-spot-tee-burgundy-back.jpg', '/img/shop/hamper-secret-spot-tee-navy-back.jpg'],
    description: 'The Secret Spot tee.',
    fit: 'Regular',
    options: { Size: ['M', 'L', 'XL'], Colour: ['Faded Burgundy', 'Faded Navy'] },
    colourPhotos: { 'Faded Burgundy': '/img/shop/hamper-secret-spot-tee-burgundy-front.jpg', 'Faded Navy': '/img/shop/hamper-secret-spot-tee-navy-front.jpg' },
    stock: { 'M|Faded Burgundy': 3, 'L|Faded Burgundy': 3, 'XL|Faded Burgundy': 4, 'M|Faded Navy': 2, 'L|Faded Navy': 2, 'XL|Faded Navy': 4 },
  },
  {
    id: 'gfp-logo-tee-new',
    name: 'GFP logo tee',
    price: 2500,
    hamperOnly: true,
    images: ['/img/shop/hamper-logo-tee-black-front.jpg', '/img/shop/hamper-logo-tee-black-back.jpg'],
    description: 'The GFP logo tee.',
    fit: 'Regular',
    options: { Size: ['M', 'L', 'XL'] },
    stock: { M: 3, L: 3, XL: 1 },
  },
  {
    id: 'gfp-generic-foiling-cap',
    name: 'Generic Foiling cap',
    price: 2500,
    hamperOnly: true,
    images: ['/img/shop/hamper-gf-cap-wine-front.jpg', '/img/shop/hamper-gf-cap-navywhite-front.jpg', '/img/shop/hamper-gf-cap-greenblue-front.jpg', '/img/shop/hamper-gf-cap-navyyellow-front.jpg', '/img/shop/hamper-gf-cap-black-front.jpg'],
    description: 'The Generic Foiling 5-panel camp cap.',
    options: { Colour: ['Wine & Black', 'Navy & White', 'Grey, Blue & Green', 'Navy & Yellow', 'Black'] },
    colourPhotos: { 'Wine & Black': '/img/shop/hamper-gf-cap-wine-front.jpg', 'Navy & White': '/img/shop/hamper-gf-cap-navywhite-front.jpg', 'Grey, Blue & Green': '/img/shop/hamper-gf-cap-greenblue-front.jpg', 'Navy & Yellow': '/img/shop/hamper-gf-cap-navyyellow-front.jpg', 'Black': '/img/shop/hamper-gf-cap-black-front.jpg' },
    stock: { 'Wine & Black': 2, 'Navy & White': 2, 'Grey, Blue & Green': 3, 'Navy & Yellow': 3, 'Black': 3 },
  },
  {
    id: 'gfp-podcast-cap',
    name: 'GFP Podcast cap',
    price: 2500,
    hamperOnly: true,
    images: ['/img/shop/hamper-podcast-cap-wine-front.jpg', '/img/shop/hamper-podcast-cap-navywhite-front.jpg', '/img/shop/hamper-podcast-cap-greenblue-front.jpg', '/img/shop/hamper-podcast-cap-navyyellow-front.jpg', '/img/shop/hamper-podcast-cap-black-front.jpg'],
    description: 'The GFP Podcast 5-panel camp cap.',
    options: { Colour: ['Wine & Black', 'Navy & White', 'Grey, Blue & Green', 'Navy & Yellow', 'Black'] },
    colourPhotos: { 'Wine & Black': '/img/shop/hamper-podcast-cap-wine-front.jpg', 'Navy & White': '/img/shop/hamper-podcast-cap-navywhite-front.jpg', 'Grey, Blue & Green': '/img/shop/hamper-podcast-cap-greenblue-front.jpg', 'Navy & Yellow': '/img/shop/hamper-podcast-cap-navyyellow-front.jpg', 'Black': '/img/shop/hamper-podcast-cap-black-front.jpg' },
    stock: { 'Wine & Black': 3, 'Navy & White': 3, 'Grey, Blue & Green': 3, 'Navy & Yellow': 3, 'Black': 3 },
  },
  {
    id: 'gfp-coffee-bag',
    name: 'Extra coffee bag',
    price: 1000,
    extraPrice: 800, // normally £10, £8 with a hamper
    maxPerOrder: 3,  // keeps the parcel under the 2kg small-parcel limit
    hamperOnly: true,
    images: ['/img/shop/hamper-coffee-studio.jpg', '/img/shop/hamper-coffee-outdoor.jpg'],
    description: 'GFP Signature Blend coffee, 200g of great tasting artisan coffee beans.',
    fit: '',
    options: { Size: ['200g'] },
    stock: { '200g': 9999 }, // plenty: no count kept
  },
  // ── Existing products ────────────────────────────────────────────────────
  {
    id: 'gfp-mens-logo-tee',
    name: 'Mens GFP logo tee',
    price: 2500,
    hamperExtra: true, // can also be added to the Christmas hamper as an extra
    images: ['/img/shop/gfp-tee-blue.webp', '/img/shop/gfp-tee-black.webp', '/img/shop/worn-blue-tee.webp', '/img/shop/worn-recording.jpg', '/img/shop/worn-dinner.jpg',
      '/img/shop/worn-truck.jpg', '/img/shop/worn-flitelab.jpg', '/img/shop/worn-reading.jpg', '/img/shop/worn-awsi-chat.jpg', '/img/shop/size-guide.jpg'],
    description: 'Represent the spirit of GFP everywhere you go with the simple logo tee.',
    fit: 'Regular',
    options: { Size: ['Small', 'Medium', 'Large', 'X Large'], Colour: ['Blue', 'Black'] },
    colourPhotos: { Blue: '/img/shop/gfp-tee-blue.webp', Black: '/img/shop/gfp-tee-black.webp' },
    stock: { 'X Large|Blue': 1, 'Large|Black': 0 },
  },
  {
    id: 'gfp-wang-lordz-tee',
    name: 'Mens Wang Lordz logo tee',
    price: 2500,
    hamperExtra: true, // can also be added to the Christmas hamper as an extra
    images: ['/img/shop/wang-lordz-black.webp', '/img/shop/wang-lordz-blue.webp', '/img/shop/wang-lordz-lilac.webp', '/img/shop/worn-awsi-chat.jpg',
      '/img/shop/worn-reading.jpg', '/img/shop/worn-flitelab.jpg', '/img/shop/worn-truck.jpg', '/img/shop/worn-dinner.jpg', '/img/shop/worn-recording.jpg', '/img/shop/size-guide.jpg'],
    description: 'Represent the spirit of the Wang Lordz everywhere you go with the simple logo tee.',
    fit: 'Regular',
    options: { Size: ['Small', 'Medium', 'Large', 'X Large'], Colour: ['Blue', 'Black', 'Lilac'] },
    colourPhotos: { Black: '/img/shop/wang-lordz-black.webp', Blue: '/img/shop/wang-lordz-blue.webp', Lilac: '/img/shop/wang-lordz-lilac.webp' },
    stock: { 'Small|Black': 1, 'Medium|Blue': 3, 'Medium|Black': 1, 'X Large|Blue': 2, 'X Large|Black': 2, 'Large|Lilac': 2 },
  },
  {
    id: 'gfp-beanie',
    name: 'The Famous GFP Beanie',
    price: 1200,
    images: ['/img/shop-beanie.jpg', '/img/shop/beanie-1.jpg', '/img/shop/beanie-2.jpg', '/img/shop/beanie-3.jpg', '/img/shop/beanie-4.jpg'],
    description: 'Just in time for Christmas – the best present a foiler could ever hope for! Our first range of headwear – simple, subtle, stylish….. how could you resist?!',
    options: { Colour: ['Chocolate', 'Charcoal', 'Navy', 'Burgundy'] },
    colourPhotos: { Chocolate: '/img/shop-beanie.jpg', Charcoal: '/img/shop/beanie-4.jpg', Navy: '/img/shop/beanie-1.jpg', Burgundy: '/img/shop/beanie-3.jpg' },
    stock: { Chocolate: 2, Charcoal: 1, Navy: 1, Burgundy: 0 },
  },
  {
    id: 'gfp-womens-logo-tee',
    name: 'Womens GFP logo tee',
    price: 2500,
    images: ['/img/shop-womens-gfp-tee.jpg', '/img/shop/womens-tee.webp', '/img/shop/size-guide.jpg'],
    description: 'Ladies – Represent the spirit of GFP everywhere you go with the simple Orchid coloured logo tee! Relaxed fit, heavy weight 280 GSM 100% carded cotton, preshrunk.',
    fit: 'Relaxed',
    options: { Size: ['Small', 'Medium'] },
    stock: { Small: 1 },
  },
];

// Swatch colours (the dot people tap) and wearing photos (the crew in the tees) for the hamper range.
// lookbook: a list of worn photos per colour; null means there is no wearing photo of that colour yet,
// so the old hanging photo is used until there is one. card = the photo on the picker card.
const LOOK = n => `/img/shop/hamper-crew-${n}.jpg?v=3`;
const RANGE_EXTRAS = {
  'gfp-uhaul-tee': {
    swatches: { 'Off White': '#efece4', 'Black': '#141414' },
    lookbook: { card: LOOK(2), 'Black': [LOOK(2), LOOK(7), LOOK(4), LOOK(1)], 'Off White': null },
  },
  'gfp-nwa-tee': {
    swatches: { 'Faded Coal': '#3d3e40', 'Faded Eucalyptus': '#9a9a86' },
    lookbook: { card: LOOK(3), 'Faded Eucalyptus': [LOOK(3), LOOK(1)], 'Faded Coal': null },
  },
  'gfp-secret-spot-tee': {
    swatches: { 'Faded Burgundy': '#8b4650', 'Faded Navy': '#566078' },
    lookbook: { card: LOOK(5), 'Faded Navy': [LOOK(5), LOOK(1)], 'Faded Burgundy': null },
  },
  'gfp-logo-tee-new': {
    lookbook: { card: '/img/shop/hamper-logo-worn-1.jpg?v=1', worn: ['/img/shop/hamper-logo-worn-1.jpg?v=1', '/img/shop/hamper-logo-worn-2.jpg?v=2', '/img/shop/hamper-logo-worn-3.jpg?v=1', '/img/shop/hamper-logo-worn-4.jpg?v=1'] },
  },
  'gfp-generic-foiling-cap': {
    swatches: {
      'Wine & Black': 'linear-gradient(135deg, #6e2347 50%, #1d2748 50%)',
      'Navy & White': 'linear-gradient(135deg, #1d2a4a 50%, #f2f2f2 50%)',
      'Grey, Blue & Green': 'linear-gradient(135deg, #d9ec9a 34%, #1d2748 34% 67%, #a0a4a8 67%)',
      'Navy & Yellow': 'linear-gradient(135deg, #2f5d9a 50%, #d9a521 50%)',
      'Black': '#151a2b',
    },
  },
  'gfp-podcast-cap': {
    swatches: {
      'Wine & Black': 'linear-gradient(135deg, #6e2347 50%, #1d2748 50%)',
      'Navy & White': 'linear-gradient(135deg, #1d2a4a 50%, #f2f2f2 50%)',
      'Grey, Blue & Green': 'linear-gradient(135deg, #d9ec9a 34%, #1d2748 34% 67%, #a0a4a8 67%)',
      'Navy & Yellow': 'linear-gradient(135deg, #2f5d9a 50%, #d9a521 50%)',
      'Black': '#151a2b',
    },
    lookbook: { card: '/img/shop/hamper-podcast-cap-navywhite-front.jpg', 'Navy & White': null, 'Wine & Black': null, 'Grey, Blue & Green': null, 'Navy & Yellow': null, 'Black': null },
  },
  'gfp-mens-logo-tee': { swatches: { 'Blue': '#5e7aa6', 'Black': '#141414' } },
  'gfp-wang-lordz-tee': { swatches: { 'Blue': '#5e7aa6', 'Black': '#141414', 'Lilac': '#b4a3c8' } },
};
for (const p of PRODUCTS) Object.assign(p, RANGE_EXTRAS[p.id] || {});

// Postage per order, in pence. "small" is up to 2 items, "large" is 3 or more.
export const SHIPPING = [
  { id: 'uk', label: 'UK', small: 350, large: 500, countries: ['GB'] },
  {
    id: 'europe', label: 'Europe', small: 1200, large: 1500,
    countries: ['IE', 'FR', 'DE', 'ES', 'PT', 'IT', 'NL', 'BE', 'LU', 'AT', 'CH', 'DK', 'SE', 'NO', 'FI', 'IS',
      'PL', 'CZ', 'SK', 'HU', 'SI', 'HR', 'GR', 'CY', 'MT', 'EE', 'LV', 'LT', 'RO', 'BG', 'MC', 'GI'],
  },
  { id: 'usa', label: 'USA', small: 1200, large: 1500, countries: ['US'] },
  { id: 'aus-nz', label: 'Australia / New Zealand', small: 1500, large: 1800, countries: ['AU', 'NZ'] },
];

// The Christmas hamper has its own flat postage (Royal Mail Tracked), whatever is in the box.
export const HAMPER_SHIPPING = SHIPPING.map(r => ({
  ...r,
  ...({ uk: { small: 400, large: 400 }, europe: { small: 1000, large: 1000 }, usa: { small: 2500, large: 2500 }, 'aus-nz': { small: 3000, large: 3000 } }[r.id]),
}));

// "First 8 hamper orders get a free beanie": counted from startsAt (just after the refunded test order).
// The note on the site disappears by itself once `limit` hamper orders have been paid.
export const HAMPER_BEANIE_PROMO = { limit: 8, startsAt: '2026-11-30T15:35:01Z' };

// What an extra costs next to a hamper: normally £5 off its shop price, unless it has its own extraPrice
export const extraPriceOf = p => (p.extraPrice != null ? p.extraPrice : p.price - 500);

// Joke code: 'xfoils' (any capitals) ADDS 10% to the items total. Returns the extra pence, or 0 for any other code.
export const promoSurcharge = (code, itemsPence) =>
  /^\s*xfoils\s*$/i.test(String(code || '')) ? Math.round(itemsPence * 0.1) : 0;

export const variantKey = (product, choice) =>
  Object.keys(product.options).map(name => choice[name]).join('|');

export const stockFor = (product, choice) => product.stock[variantKey(product, choice)] || 0;

export const postageFor = (region, itemCount) => (itemCount >= 3 ? region.large : region.small);
