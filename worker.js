// Ilex – SumUp checkout worker (Cloudflare Workers, free plan)
// Secrets to set in Cloudflare: SUMUP_API_KEY, SUMUP_MERCHANT_CODE
// Variable: ALLOWED_ORIGIN (the website address, e.g. https://ilex.no)
// Prices are checked here on the server, so the customer can't change the amount in the browser.

const PRICES = {
  budola: { price: 500, kg: 1 }, pecenica: { price: 480, kg: 1 }, junece: { price: 600, kg: 1 },
  slanina: { price: 420, kg: 1 }, kolenica: { price: 300, kg: 1 }, kosti: { price: 150, kg: 1 },
  baranjski: { price: 500, kg: 1 }, kulenravni: { price: 450, kg: 1 }, cajna: { price: 450, kg: 1 },
  domaca: { price: 420, kg: 1 }, 'juneci-kulen': { price: 500, kg: 1 }, svjeza: { price: 300, kg: 1 },
  cevap: { price: 350, kg: 1 }, pljeskavica: { price: 450, kg: 1.5 }, rostilj: { price: 300, kg: 1 },
  cvarci: { price: 300, kg: 1 }, mast: { price: 300, kg: 2 },
};
const shippingFor = kg => (kg <= 0 ? 0 : kg <= 10 ? 239 : kg <= 25 ? 416 : null);

const cors = env => ({
  'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
});
const json = (env, data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', ...cors(env) } });

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(env) });
    const auth = { Authorization: 'Bearer ' + env.SUMUP_API_KEY, 'Content-Type': 'application/json' };

    if (url.pathname === '/checkout' && req.method === 'POST') {
      const order = await req.json();
      let sub = 0, kg = 0;
      const lines = [];
      for (const [key, qty] of Object.entries(order.items || {})) {
        const id = key.split('|')[0], p = PRICES[id], q = Number(qty);
        if (!p || !(q > 0) || q > 100) return json(env, { error: 'bad item' }, 400);
        sub += p.price * q; kg += p.kg * q; lines.push(key + ' x' + q);
      }
      if (!lines.length) return json(env, { error: 'empty' }, 400);
      const ship = order.deliv === 'post' ? shippingFor(kg) : 0;
      if (ship == null) return json(env, { error: 'over 25 kg – contact Ilija' }, 400);
      const amount = Math.round((sub + ship) * 100) / 100;
      const c = order.customer || {};
      const description = [order.ref, lines.join(', '), c.name, c.phone, order.deliv === 'post' ? c.address : 'henting', c.note]
        .filter(Boolean).join(' | ').slice(0, 500);

      const r = await fetch('https://api.sumup.com/v0.1/checkouts', {
        method: 'POST', headers: auth,
        body: JSON.stringify({
          checkout_reference: String(order.ref || crypto.randomUUID()).slice(0, 64),
          amount, currency: 'NOK', merchant_code: env.SUMUP_MERCHANT_CODE, description,
        }),
      });
      const data = await r.json();
      if (!r.ok) return json(env, { error: 'sumup', detail: data }, 502);
      return json(env, { checkoutId: data.id, amount });
    }

    if (url.pathname === '/verify') {
      const id = url.searchParams.get('id');
      const r = await fetch('https://api.sumup.com/v0.1/checkouts/' + encodeURIComponent(id), { headers: auth });
      const data = await r.json();
      return json(env, { status: data.status });
    }
    return json(env, { error: 'not found' }, 404);
  },
};
