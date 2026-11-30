// Products available for the Christmas hamper: hamperOnly ones (hamper-only range) plus
// hamperExtra ones (shop products that can also be added as extras)
import { PRODUCTS, HAMPER_SHIPPING } from './_shop.js';
import { loadSold, withLiveStock } from './_stock.js';

export default async function handler(req, res) {
  let sold = {};
  try { sold = await loadSold(); } catch (err) { console.error('Stock lookup failed:', err); }
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    products: PRODUCTS.filter(p => p.hamperOnly || p.hamperExtra).map(p => withLiveStock(p, sold)),
    shipping: HAMPER_SHIPPING.map(({ id, label, small, large }) => ({ id, label, small, large })),
  });
}
