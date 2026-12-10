// Stripe Checkout for the Christmas hamper.
// Accepts: { included: {id, choice}, extras: [{id, choice, qty}], region }
// The hamper is a flat £50 line item; extras are priced at product.price - £5.
// Stock is tracked the same way as /api/checkout (metadata[items] → stripe-webhook → blob).
import { PRODUCTS, HAMPER_SHIPPING, HAMPER_BEANIE_PROMO, postageFor, variantKey, extraPriceOf, promoSurcharge } from './_shop.js';
import { countHamperOrders } from './_stock.js';
import { loadSold, stockLeft } from './_stock.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return res.status(503).json({ error: 'Payments aren\'t switched on yet. Please try again soon.' });

  const { included, extras = [], region: regionId, code } = req.body || {};
  const region = HAMPER_SHIPPING.find(r => r.id === regionId);
  if (!region || !included?.id) {
    return res.status(400).json({ error: 'Please choose a region and your included item.' });
  }

  // Validate included item
  const includedProduct = PRODUCTS.find(p => p.id === included.id);
  if (!includedProduct) return res.status(400).json({ error: 'That item isn\'t available.' });
  const includedChoice = included.choice || {};
  const incValid = Object.entries(includedProduct.options || {}).every(([name, values]) => values.includes(includedChoice[name]));
  if (!incValid) return res.status(400).json({ error: `Please pick a size/colour for: ${includedProduct.name}.` });

  // Validate extras
  const extraLines = [];
  for (const extra of extras) {
    const product = PRODUCTS.find(p => p.id === extra.id);
    const qty = Math.floor(Number(extra.qty));
    if (!product || !(qty > 0)) return res.status(400).json({ error: 'Something in your extras isn\'t available.' });
    const choice = extra.choice || {};
    const valid = Object.entries(product.options || {}).every(([name, values]) => values.includes(choice[name]));
    if (!valid) return res.status(400).json({ error: `Please pick a size/colour for: ${product.name}.` });
    extraLines.push({ product, choice, qty, label: Object.keys(product.options || {}).map(n => choice[n]).join(' / ') });
  }

  // Some extras (the extra coffee bags) are capped per order so the parcel stays light enough
  for (const product of new Set(extraLines.map(l => l.product))) {
    const total = extraLines.filter(l => l.product === product).reduce((n, l) => n + l.qty, 0);
    if (product.maxPerOrder && total > product.maxPerOrder) {
      return res.status(400).json({ error: `Sorry, the most we can send with one hamper is ${product.maxPerOrder} ${product.name.toLowerCase()}s.` });
    }
  }

  // Check stock
  let sold = {};
  try { sold = await loadSold(); } catch (err) { console.error('Stock lookup failed:', err); }
  if (stockLeft(includedProduct, includedChoice, sold) < 1) {
    return res.status(409).json({ error: `Sorry, that ${includedProduct.name} is out of stock.` });
  }
  for (const { product, choice, qty, label } of extraLines) {
    if (qty > stockLeft(product, choice, sold)) {
      return res.status(409).json({ error: `Sorry, we haven't got enough of: ${product.name} (${label}).` });
    }
  }

  const host = req.headers.host;
  const origin = /^localhost(:\d+)?$/.test(host) ? `http://${host}` : `https://${host}`;

  // Build order metadata for stock deduction: included item + each extra
  const incVariant = variantKey(includedProduct, includedChoice);
  const order = [
    [includedProduct.id, incVariant, 1],
    ...extraLines.map(({ product, choice, qty }) => [product.id, variantKey(product, choice), qty]),
  ];

  // Build hamper description for the Stripe line item
  const incLabel = Object.keys(includedProduct.options || {}).map(n => includedChoice[n]).join(' / ');
  // First N hamper orders get a free beanie: say so on the order so it gets packed
  let freeBeanie = false;
  try { freeBeanie = (await countHamperOrders(HAMPER_BEANIE_PROMO.startsAt)) < HAMPER_BEANIE_PROMO.limit; } catch (err) { console.error('Promo count failed:', err); }
  const hamperDesc = `Includes: ${includedProduct.name}${incLabel ? ` (${incLabel})` : ''}, GFP Signature Blend coffee beans 200g, custom keyring, earplugs in custom holder, custom GFP air freshener, stickers${freeBeanie ? ' + FREE BEANIE (first 8 orders offer)' : ''}`;

  const extraQty = extraLines.reduce((n, l) => n + l.qty, 0);
  const itemCount = 1 + extraQty;

  const form = new URLSearchParams({
    mode: 'payment',
    'metadata[items]': JSON.stringify(order),
    'metadata[hamper]': '1',
    'metadata[free_beanie]': freeBeanie ? '1' : '0',
    success_url: `${origin}/hamper.html?order=thanks`,
    cancel_url: `${origin}/hamper.html`,
    'shipping_options[0][shipping_rate_data][display_name]': `${region.label} postage`,
    'shipping_options[0][shipping_rate_data][type]': 'fixed_amount',
    'shipping_options[0][shipping_rate_data][fixed_amount][amount]': String(postageFor(region, itemCount)),
    'shipping_options[0][shipping_rate_data][fixed_amount][currency]': 'gbp',
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': 'gbp',
    'line_items[0][price_data][unit_amount]': '5000',
    'line_items[0][price_data][product_data][name]': 'GFP Christmas Hamper',
    'line_items[0][price_data][product_data][description]': hamperDesc,
    'line_items[0][price_data][product_data][images][0]': `${origin}${includedProduct.images[0]}`,
  });
  region.countries.forEach((c, i) => form.append(`shipping_address_collection[allowed_countries][${i}]`, c));
  form.append('phone_number_collection[enabled]', 'true');
  extraLines.forEach(({ product, qty, label }, i) => {
    const idx = i + 1;
    form.append(`line_items[${idx}][quantity]`, String(qty));
    form.append(`line_items[${idx}][price_data][currency]`, 'gbp');
    form.append(`line_items[${idx}][price_data][unit_amount]`, String(extraPriceOf(product)));
    form.append(`line_items[${idx}][price_data][product_data][name]`, `${product.extraName || product.name} – ${label}`);
    form.append(`line_items[${idx}][price_data][product_data][images][0]`, `${origin}${product.images[0]}`);
  });

  const surcharge = promoSurcharge(code, 5000 + extraLines.reduce((n, l) => n + extraPriceOf(l.product) * l.qty, 0));
  if (surcharge > 0) {
    const i = extraLines.length + 1;
    form.append(`line_items[${i}][quantity]`, '1');
    form.append(`line_items[${i}][price_data][currency]`, 'gbp');
    form.append(`line_items[${i}][price_data][unit_amount]`, String(surcharge));
    form.append(`line_items[${i}][price_data][product_data][name]`, 'XFOILS code: +10%');
  }

  try {
    const stripe = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form,
    });
    const session = await stripe.json();
    if (!stripe.ok) {
      console.error('Stripe error:', session.error);
      return res.status(502).json({ error: 'We couldn\'t open the checkout just now. Please try again.' });
    }
    return res.status(200).json({ url: session.url });
  } catch (err) {
    console.error('Hamper checkout error:', err);
    return res.status(502).json({ error: 'We couldn\'t open the checkout just now. Please try again.' });
  }
}
