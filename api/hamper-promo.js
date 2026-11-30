// How many "free beanie" hamper orders are left (the first 8 paid hamper orders get one).
// The hamper, shop and home pages ask this to decide whether to show the note.
import { HAMPER_BEANIE_PROMO } from './_shop.js';
import { countHamperOrders } from './_stock.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const { limit, startsAt } = HAMPER_BEANIE_PROMO;
  let sold = 0;
  try {
    sold = await countHamperOrders(startsAt);
  } catch (err) {
    console.error('Hamper promo count failed:', err);
    return res.status(200).json({ limit, sold: limit, remaining: 0, active: false }); // fail safe: hide the note
  }
  // Local preview only: ?sold=7 pretends 7 orders have been paid, to see the note change
  const host = req.headers.host || '';
  if (!process.env.BLOB_READ_WRITE_TOKEN && /^localhost(:\d+)?$/.test(host)) {
    const q = new URL(req.url, 'http://localhost').searchParams.get('sold');
    if (q !== null && !Number.isNaN(Number(q))) sold = Number(q);
  }
  const remaining = Math.max(0, limit - sold);
  return res.status(200).json({ limit, sold, remaining, active: remaining > 0 });
}
