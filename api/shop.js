// Products, stock levels and postage for the shop page
import { PRODUCTS, SHIPPING } from './_shop.js';
import { loadSold, withLiveStock } from './_stock.js';

// Tee pages also show the photos of the crew wearing them (the hamper keeps its own lookbook)
function withWornPhotos(p) {
  const lb = p.lookbook;
  if (!lb) return p;
  const worn = [p.shopWorn, lb.worn, ...Object.entries(lb).filter(([k]) => k !== 'card' && k !== 'worn').map(([, v]) => v)]
    .flat().filter(Boolean);
  const images = [...new Set([...p.images, ...worn])];
  return { ...p, images };
}

export default async function handler(req, res) {
  let sold = {};
  try { sold = await loadSold(); } catch (err) { console.error('Stock lookup failed:', err); }
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    products: PRODUCTS.filter(p => !p.hamperOnly || p.shopToo).map(p => withWornPhotos(withLiveStock(p, sold))),
    shipping: SHIPPING.map(({ id, label, small, large, flat }) => ({ id, label, small, large, flat })),
  });
}
