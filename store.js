/* ====== Ilex – contact and prices (from ilex.no) ====== */
const ILIJA_PHONE = '+4790076973';
const ILIJA_PHONE_TXT = '(+47) 900 76 973';
const ILIJA_EMAIL = 'ilij_cupic@hotmail.com';
/* Shipping with Posten: up to 10 kg 189 + 50 handling, 10–25 kg 316 + 100 handling */
const shippingFor = kg => kg <= 0 ? 0 : kg <= 10 ? 239 : kg <= 25 ? 416 : null;

const UNIT_KG = {kg:1, pak10:1.5, pak2:2};
const PRODUCTS = [
  {id:'budola', cat:'suho', img:'suho-meso', unit:'kg', price:500,
   name:{no:'Suvi vrat – buđola',sr:'Suvi vrat – buđola'}, sub:{no:'Tørket svinenakke',sr:'Suvi svinjski vrat'},
   desc:{no:'Svinenakke som saltes, røykes og lufttørkes. Skjæres i tynne skiver.',sr:'Svinjski vrat, salamuren, dimljen i sušen. Seče se na tanke listove.'}},
  {id:'pecenica', cat:'suho', img:'roykeri', unit:'kg', price:480,
   name:{no:'Suva svinjska pečenica',sr:'Suva svinjska pečenica'}, sub:{no:'Tørket svinefilet',sr:'Suva svinjska pečenica'},
   desc:{no:'Ytre del av svineryggen, renset for ben og fett, saltet, røkt og tørket.',sr:'Spoljni deo svinjskih leđa, očišćen od kostiju i masnoće, usoljen, dimljen i sušen.'}},
  {id:'junece', cat:'suho', img:'suho-meso', unit:'kg', price:600,
   name:{no:'Juneće dimljeno meso',sr:'Juneće dimljeno meso'}, sub:{no:'Røkt storfekjøtt',sr:'Dimljena junetina'},
   desc:{no:'Røkt og tørket storfekjøtt – klassisk meze med ost og brød.',sr:'Dimljena i sušena junetina – klasično meze uz sir i hleb.'}},
  {id:'slanina', cat:'suho', img:'slanina', unit:'kg', price:420,
   name:{no:'Domaća slanina',sr:'Domaća slanina'}, sub:{no:'Hjemmelaget røkt bacon',sr:'Domaća dimljena slanina'},
   desc:{no:'Saltet og røkt flesk. Til frokost, bønnegryte eller rett på brødet.',sr:'Usoljena i dimljena slanina. Za doručak, pasulj ili samo uz hleb.'}},
  {id:'kolenica', cat:'suho', img:'roykeri', unit:'kg', price:300,
   name:{no:'Dimljena svinjska kolenica',sr:'Dimljena svinjska kolenica'}, sub:{no:'Røkt svineknoke',sr:'Dimljena kolenica'},
   desc:{no:'Røkt svineknoke – perfekt i gryte, bønnesuppe eller med surkål.',sr:'Dimljena kolenica – savršena za pasulj, čorbu ili uz kiseli kupus.'}},
  {id:'kosti', cat:'suho', img:'roykeri', unit:'kg', price:150,
   name:{no:'Dimljene kosti',sr:'Dimljene kosti'}, sub:{no:'Røkte bein til kraft og gryte',sr:'Za pasulj i čorbe'},
   desc:{no:'Røkte svinebein som gir dyp smak til supper, bønnegryter og kål.',sr:'Dimljene kosti koje daju pun ukus pasulju, čorbama i kupusu.'}},
  {id:'baranjski', cat:'kob', img:'kulen', unit:'kg', price:500,
   name:{no:'Baranjski kulen',sr:'Baranjski kulen'}, sub:{no:'Kulen fra Baranja',sr:'Pravi baranjski kulen'},
   desc:{no:'Langtidsmodnet pølse med mye rød paprika. Den kjente spesialiteten fra Baranja.',sr:'Dugo zreo kulen s mnogo crvene paprike – poznati specijalitet iz Baranje.'}},
  {id:'kulenravni', cat:'kob', img:'sudzuk', unit:'kg', price:450,
   name:{no:'Kulen ravni',sr:'Kulen ravni'}, sub:{no:'Kulenova seka',sr:'Kulenova seka'},
   desc:{no:'Rett, tynnere kulen med samme krydder – lettere å skjære og servere.',sr:'Ravni, tanji kulen istog ukusa – lakši za sečenje i serviranje.'}},
  {id:'cajna', cat:'kob', img:'sudzuk', unit:'kg', price:450,
   name:{no:'Čajna kobasica',sr:'Čajna kobasica'}, sub:{no:'Tørket spekepølse',sr:'Trajna suva kobasica'},
   desc:{no:'Fast, tørket pølse – skjæres tynt til pålegg og meze.',sr:'Tvrda suva kobasica – seče se tanko za sendviče i meze.'}},
  {id:'domaca', cat:'kob', img:'kobasica', unit:'kg', price:420,
   variants:[{id:'blaga',no:'Mild',sr:'Blaga'},{id:'poluljuta',no:'Medium',sr:'Poluljuta'},{id:'ljuta',no:'Sterk',sr:'Ljuta'}],
   name:{no:'Domaća kobasica',sr:'Domaća kobasica'}, sub:{no:'Hjemmelaget røkt pølse',sr:'Domaća dimljena kobasica'},
   desc:{no:'Røkt og tørket svinepølse med paprika og hvitløk. Velg styrke.',sr:'Dimljena i sušena svinjska kobasica s paprikom i belim lukom. Izaberite jačinu.'}},
  {id:'juneci-kulen', cat:'kob', img:'kulen', unit:'kg', price:500,
   name:{no:'Juneći kulen',sr:'Juneći kulen'}, sub:{no:'Kulen av storfe',sr:'Kulen od junetine'},
   desc:{no:'Kulen laget av storfekjøtt – for deg som ikke spiser svin.',sr:'Kulen od junećeg mesa – za one koji ne jedu svinjetinu.'}},
  {id:'svjeza', cat:'kob', img:'grill', unit:'kg', price:300,
   name:{no:'Domaća sveža kobasica',sr:'Domaća sveža kobasica'}, sub:{no:'Fersk pølse til steking',sr:'Sveža kobasica za pečenje'},
   desc:{no:'Fersk hjemmelaget pølse – stek i panne, i ovn eller på grillen.',sr:'Sveža domaća kobasica – za tiganj, rernu ili roštilj.'}},
  {id:'cevap', cat:'grill', img:'cevapi', unit:'kg', price:350, frozen:true,
   name:{no:'Juneći ćevap',sr:'Juneći ćevap'}, sub:{no:'Ćevapi av storfe',sr:'Ćevapi od junetine'},
   desc:{no:'Saftige ćevapi av storfekjøtt. Serveres i lepinja med løk og kajmak.',sr:'Sočni ćevapi od junetine. Služe se u lepinji s lukom i kajmakom.'}},
  {id:'pljeskavica', cat:'grill', img:'pljeskavica', unit:'pak10', price:450, frozen:true,
   name:{no:'Svinjska pljeskavica',sr:'Svinjska pljeskavica'}, sub:{no:'10 stk à 150 g',sr:'10 kom po 150 g'},
   desc:{no:'Balkanburger av svinekjøtt, klar for grill eller panne.',sr:'Pljeskavica od svinjskog mesa, spremna za roštilj ili tiganj.'}},
  {id:'rostilj', cat:'grill', img:'grill', unit:'kg', price:300, frozen:true,
   variants:[{id:'blaga',no:'Mild',sr:'Blaga'},{id:'ljuta',no:'Sterk',sr:'Ljuta'}],
   name:{no:'Roštilj kobasica',sr:'Roštilj kobasica'}, sub:{no:'Grillpølse',sr:'Kobasica za roštilj'},
   desc:{no:'Grillpølse som blir sprø utenpå og saftig inni. Mild eller sterk.',sr:'Kobasica koja je hrskava spolja i sočna iznutra. Blaga ili ljuta.'}},
  {id:'cvarci', cat:'ost', img:'cvarci', unit:'kg', price:300,
   name:{no:'Čvarci',sr:'Čvarci'}, sub:{no:'Sprø fleskebiter',sr:'Hrskavi čvarci'},
   desc:{no:'Langsomt stekte, sprø og salte biter. Perfekt som snacks og meze.',sr:'Polako prženi, hrskavi i slani. Savršeni kao meze.'}},
  {id:'mast', cat:'ost', img:'slanina', unit:'pak2', price:300,
   name:{no:'Mast',sr:'Mast'}, sub:{no:'Svinefett, 2 kg',sr:'Svinjska mast, 2 kg'},
   desc:{no:'Ren svinemast til steking og baking – slik bestemor brukte.',sr:'Čista svinjska mast za prženje i pečenje – kao kod bake.'}}
];


/* ====== Ilex demo database (localStorage) ======
   Demo only: everything lives in this browser. A real version keeps the same data
   in a server database (e.g. Cloudflare D1) behind the worker. */
const HERO_IMAGES = ['grill','cevapi','roykeri','ilija','kulen','kobasica','suho-meso','slanina','sudzuk','pljeskavica','cvarci'];
const IlexDB = (() => {
  const KEY = 'ilex-db-v3', IS_ADMIN = window.ILEX_CTX === 'admin';
  const SESSION = IS_ADMIN ? 'ilex-session-admin' : 'ilex-session';
  const sessKey = u => u.role === 'admin' ? 'ilex-session-admin' : 'ilex-session';
  const VAT_FOOD = 0.15, VAT_SHIP = 0.25;   // check with Ilija's accountant that Ilex AS is MVA-registered
  const ACCOUNT_NO = '[KONTONUMMER]';
  const ls = {get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
  const listeners = [];
  let mem = null;

  function rng(seed){ return () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }
  const pick = (r, a) => a[Math.floor(r() * a.length)];
  const prod = id => PRODUCTS.find(p => p.id === id);

  function calc(items, deliv, priceOf){
    let sub = 0, kg = 0;
    const lines = Object.entries(items).map(([key, qty]) => {
      const [id, v] = key.split('|'), p = prod(id); if (!p) return null;
      const price = priceOf ? priceOf(id) : p.price;
      const vObj = v && p.variants ? p.variants.find(x => x.id === v) : null;
      sub += price * qty; kg += UNIT_KG[p.unit] * qty;
      return {key, id, variant: v || null, name: {no: p.name.no + (vObj ? ' – ' + vObj.no : ''), sr: p.name.sr + (vObj ? ' – ' + vObj.sr : '')}, unit: p.unit, qty, price, total: price * qty, cat: p.cat};
    }).filter(Boolean);
    const ship = deliv === 'post' ? (shippingFor(kg) || 0) : 0;
    return {lines, sub, kg, ship, total: sub + ship};
  }

  function seed(){
    const r = rng(20261129), now = Date.now(), day = 864e5;
    const db = {v: 3, seq: 1000, orders: [], notifs: [], settings: {hero: 'grill'}, stock: {},
      users: [
        {id: 'u-admin', role: 'admin', email: 'admin@ilex.no', pass: 'admin123', name: 'Ilija Čupić', phone: '+47 900 76 973'},
        {id: 'u-demo', role: 'user', email: 'kupac@demo.no', pass: 'demo123', name: 'Marko Petrović', phone: '+47 912 34 567', address: 'Storgata 12', zip: '2050', city: 'Jessheim', lang: 'sr'}
      ]};
    PRODUCTS.forEach(p => db.stock[p.id] = {available: true, qty: p.unit === 'kg' ? Math.round(8 + r() * 30) : Math.round(4 + r() * 20), price: p.price});
    db.stock.kosti.available = false;
    db.stock.cajna.qty = 3;
    const names = ['Ana Jovanović','Nikola Ilić','Ola Hansen','Kari Nilsen','Emir Hodžić','Jelena Marić','Lars Berg','Ingrid Dahl','Stefan Kovač','Mia Solberg','Dragan Simić','Sara Haugen','Petar Đorđević','Jonas Lie','Milica Stanković','Goran Babić','Tone Aas','Zoran Lukić','Ivana Perić','Henrik Moe'];
    const towns = [['Oslo','0150'],['Lillestrøm','2000'],['Jessheim','2050'],['Eidsvoll','2080'],['Hamar','2317'],['Drammen','3015'],['Bergen','5003'],['Trondheim','7010'],['Stavanger','4006'],['Dal','2072'],['Gjøvik','2815'],['Ski','1400']];
    const popular = ['baranjski','domaca','domaca','budola','cevap','cevap','pljeskavica','slanina','pecenica','kulenravni','rostilj','junece','cvarci','juneci-kulen','svjeza','kolenica','mast','cajna'];
    const custs = names.map((n, i) => {const tw = pick(r, towns); return {name: n, phone: '+47 9' + String(10000000 + Math.floor(r() * 8999999)).slice(0, 7), email: n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace('đ','dj').replace(/\s+/g, '.') + '@example.no', address: 'Eksempelveien ' + (i + 3), zip: tw[1], city: tw[0], lang: /ić|ović|ač|ar$/.test(n) ? 'sr' : 'no'};});
    for (let i = 0; i < 86; i++) {
      const daysAgo = i >= 74 ? Math.floor(r() * 4) : Math.floor(Math.pow(r(), 0.8) * 90), ts = now - daysAgo * day - Math.floor(r() * day);
      const c = i % 9 === 4 ? {...db.users[1], userId: 'u-demo'} : pick(r, custs);
      const items = {}; const n = 1 + Math.floor(r() * 4);
      for (let k = 0; k < n; k++) { const id = pick(r, popular), p = prod(id); const key = p.variants ? id + '|' + pick(r, p.variants).id : id; items[key] = (items[key] || 0) + (p.unit === 'kg' ? pick(r, [0.5, 1, 1, 1.5, 2, 3]) : 1 + Math.floor(r() * 2)); }
      const deliv = r() < 0.8 ? 'post' : 'pickup', pay = r() < 0.65 ? 'card' : 'invoice';
      const ageStatus = daysAgo > 9 ? 'shipped' : daysAgo > 4 ? (r() < 0.6 ? 'shipped' : 'paid') : (pay === 'card' ? 'paid' : (r() < 0.4 ? 'new' : 'paid'));
      const o = makeOrder(db, {items, deliv, pay, lang: c.lang || 'no', userId: c.userId || null, customer: {name: c.name, phone: c.phone, email: c.email, address: c.address, zip: c.zip, city: c.city, note: ''}}, ts, ageStatus);
      if (o.status === 'shipped') { o.shippedAt = ts + (2 + Math.floor(r() * 6)) * day; if (o.shippedAt > now) o.shippedAt = now - 3600e3; if (deliv === 'post') o.tracking = '70' + Math.floor(1e13 + r() * 8e13); }
    }
    db.orders.sort((a, b) => a.ts - b.ts);
    db.orders.forEach((o, i) => { o.ref = 'ILEX-' + (1001 + i); o.no = 1001 + i; });
    db.seq = 1000 + db.orders.length;
    db.orders.filter(o => o.userId === 'u-demo' && o.status === 'shipped').slice(-2).forEach(o => db.notifs.push({id: 'n' + o.no, userId: 'u-demo', ref: o.ref, type: 'shipped', ts: o.shippedAt, read: true}));
    return db;
  }

  function makeOrder(db, {items, deliv, pay, lang, userId, customer}, ts, status){
    const priceOf = id => (db.stock[id] && db.stock[id].price) || prod(id).price;
    const c = calc(items, deliv, priceOf);
    db.seq += 1;
    const o = {no: db.seq, ref: 'ILEX-' + db.seq, ts: ts || Date.now(), status: status || (pay === 'card' ? 'paid' : 'new'), pay, deliv, lang: lang || 'no', userId: userId || null,
      customer, lines: c.lines, sub: c.sub, kg: c.kg, ship: c.ship, total: c.total, tracking: '', shippedAt: null, paidAt: pay === 'card' ? (ts || Date.now()) : null};
    db.orders.push(o); return o;
  }

  function load(){
    if (mem) return mem;
    try { mem = JSON.parse(ls.get(KEY)); } catch(e) { mem = null; }
    if (!mem || mem.v !== 3) { mem = seed(); save(); }
    PRODUCTS.forEach(p => { if (!mem.stock[p.id]) mem.stock[p.id] = {available: true, qty: 10, price: p.price}; });
    return mem;
  }
  function save(){ ls.set(KEY, JSON.stringify(mem)); listeners.forEach(f => f()); }
  window.addEventListener('storage', e => { if (e.key === KEY) { mem = null; load(); listeners.forEach(f => f('remote')); } });

  const api = {
    onChange: f => listeners.push(f),
    reload(){ mem = null; return load(); },
    reset(){ ls.del(KEY); mem = null; load(); save(); },
    get db(){ return load(); },
    settings(){ return load().settings; },
    setHero(img){ load().settings.hero = img; save(); },
    stock(id){ return load().stock[id]; },
    setStock(id, patch){ Object.assign(load().stock[id], patch); save(); },
    priceOf(id){ const s = load().stock[id]; return s ? s.price : prod(id).price; },
    calc(items, deliv){ load(); return calc(items, deliv, id => api.priceOf(id)); },
    /* accounts */
    login(email, pass){ const u = load().users.find(x => x.email.toLowerCase() === String(email).trim().toLowerCase() && x.pass === pass); if (u) ls.set(sessKey(u), u.id); return u || null; },
    loginAs(role){ const u = load().users.find(x => x.id === (role === 'admin' ? 'u-admin' : 'u-demo')); ls.set(sessKey(u), u.id); return u; },
    logout(){ ls.del(SESSION); },
    me(){ const id = ls.get(SESSION); return id ? load().users.find(u => u.id === id) || null : null; },
    register(d){ const db = load(); if (db.users.some(u => u.email.toLowerCase() === d.email.toLowerCase())) return null; const u = {id: 'u' + Date.now().toString(36), role: 'user', ...d}; db.users.push(u); save(); ls.set(SESSION, u.id); return u; },
    updateMe(patch){ const u = api.me(); if (u) { Object.assign(u, patch); save(); } return u; },
    /* orders */
    placeOrder(data){
      const db = load(), o = makeOrder(db, data);
      o.lines.forEach(l => { const s = db.stock[l.id]; if (s && !s.unlimited) s.qty = Math.max(0, Math.round((s.qty - l.qty) * 10) / 10); });
      save(); return o;
    },
    orders(){ return load().orders.slice().sort((a, b) => b.ts - a.ts); },
    myOrders(){ const u = api.me(); if (!u) return []; return api.orders().filter(o => o.userId === u.id || (o.customer.email && o.customer.email.toLowerCase() === u.email.toLowerCase())); },
    order(ref){ return load().orders.find(o => o.ref === ref); },
    setStatus(ref, status, tracking){
      const db = load(), o = api.order(ref); if (!o) return;
      o.status = status;
      if (status === 'paid' && !o.paidAt) o.paidAt = Date.now();
      if (status === 'shipped') { o.shippedAt = Date.now(); o.tracking = tracking || ''; 
        const uid = o.userId || (db.users.find(u => u.email && o.customer.email && u.email.toLowerCase() === o.customer.email.toLowerCase()) || {}).id;
        if (uid) db.notifs.push({id: 'n' + Date.now(), userId: uid, ref: o.ref, type: o.deliv === 'post' ? 'shipped' : 'ready', ts: Date.now(), read: false}); }
      save();
    },
    /* production work list */
    setMade(ref, idx, qty){ const o = api.order(ref); if (!o || !o.lines[idx]) return; const l = o.lines[idx]; l.made = Math.max(0, Math.min(l.qty, Math.round(qty * 10) / 10)); save(); },
    setMadeMany(changes){ changes.forEach(([ref, idx, qty]) => { const o = api.order(ref); if (o && o.lines[idx]) o.lines[idx].made = Math.max(0, Math.min(o.lines[idx].qty, Math.round(qty * 10) / 10)); }); save(); },
    workSel(){ return load().settings.workSel || null; },
    setWorkSel(refs){ load().settings.workSel = refs; save(); },
    notifs(){ const u = api.me(); return u ? load().notifs.filter(n => n.userId === u.id).sort((a, b) => b.ts - a.ts) : []; },
    markRead(){ const u = api.me(); if (!u) return; load().notifs.forEach(n => { if (n.userId === u.id) n.read = true; }); save(); },
    /* invoice */
    invoiceHTML(o){
      const no = o.lang !== 'sr';
      const L = no ? {inv:'FAKTURA',paidInv:'KVITTERING',no:'Fakturanr.',date:'Fakturadato',due:'Forfallsdato',to:'Kunde',item:'Vare',qty:'Antall',price:'Pris',sum:'Sum',ship:'Frakt (Posten)',total:'Å betale',totalPaid:'Betalt',vat:'Herav mva',acc:'Kontonummer',ref:'Merk betalingen med',paid:'BETALT MED KORT',pickup:'Henting på Dal',thanks:'Takk for handelen!'} 
                   : {inv:'RAČUN',paidInv:'POTVRDA O PLAĆANJU',no:'Broj računa',date:'Datum',due:'Rok plaćanja',to:'Kupac',item:'Proizvod',qty:'Količina',price:'Cena',sum:'Iznos',ship:'Poštarina',total:'Za plaćanje',totalPaid:'Plaćeno',vat:'Od toga PDV (MVA)',acc:'Broj računa',ref:'U opisu uplate navedite',paid:'PLAĆENO KARTICOM',pickup:'Preuzimanje u Dalu',thanks:'Hvala na kupovini!'};
      const nf = n => n.toLocaleString('nb-NO', {minimumFractionDigits: 2, maximumFractionDigits: 2});
      const d = t => new Date(t).toLocaleDateString('nb-NO');
      const qty = l => l.unit === 'kg' ? String(l.qty).replace('.', ',') + ' kg' : l.qty + (no ? ' pk' : ' pak.');
      const vat = o.sub - o.sub / (1 + VAT_FOOD) + o.ship - o.ship / (1 + VAT_SHIP);
      const isPaid = o.pay === 'card' || o.status !== 'new';
      const esc = x => String(x == null ? '' : x).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
      const c = o.customer;
      return `<!DOCTYPE html><html lang="${no ? 'no' : 'sr'}"><head><meta charset="utf-8"><title>${o.ref}</title>
<style>body{font-family:Inter,Arial,sans-serif;color:#2A2420;margin:0;padding:36px;font-size:13px}h1{font-family:Georgia,serif;font-size:28px;margin:0;color:#A3201A;letter-spacing:2px}
.top{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;border-bottom:3px solid #A3201A;padding-bottom:18px;margin-bottom:22px}.logo{font-family:Georgia,serif;font-size:30px;font-weight:700;letter-spacing:4px}
.meta td{padding:2px 12px 2px 0}.cols{display:flex;gap:40px;flex-wrap:wrap;margin-bottom:22px}.cols b{display:block;font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:#7A6A5E;margin-bottom:4px}
table.l{width:100%;border-collapse:collapse;margin-bottom:16px}table.l th{text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#7A6A5E;border-bottom:1px solid #D9C9B6;padding:8px 6px}table.l td{padding:8px 6px;border-bottom:1px solid #EFE6DA}.r{text-align:right}
.tot{margin-left:auto;width:280px}.tot td{padding:4px 6px}.tot .g td{font-size:17px;font-weight:700;border-top:2px solid #2A2420;padding-top:8px}
.stamp{display:inline-block;border:3px solid #2E7D4F;color:#2E7D4F;font-weight:800;padding:6px 14px;transform:rotate(-6deg);letter-spacing:2px;margin-top:14px}.pay{background:#F6F0E8;padding:14px 16px;border-radius:8px;margin-top:18px}
.foot{margin-top:34px;color:#7A6A5E;font-size:11px;border-top:1px solid #D9C9B6;padding-top:10px}@media print{body{padding:0}}</style></head><body>
<div class="top"><div><div class="logo">ILEX</div><div>ILEX AS · Storeliene 26A, 2072 Dal</div><div>Org.nr. 925 287 237 MVA</div><div>(+47) 900 76 973 · ilij_cupic@hotmail.com</div></div>
<div><h1>${isPaid && o.pay === 'card' ? L.paidInv : L.inv}</h1><table class="meta"><tr><td>${L.no}</td><td><b>${o.no}</b></td></tr><tr><td>${L.date}</td><td>${d(o.ts)}</td></tr>${o.pay === 'invoice' ? `<tr><td>${L.due}</td><td>${d(o.ts + 7 * 864e5)}</td></tr>` : ''}</table></div></div>
<div class="cols"><div><b>${L.to}</b>${esc(c.name)}<br>${o.deliv === 'post' ? esc(c.address) + '<br>' + esc(c.zip) + ' ' + esc(c.city) : L.pickup}<br>${esc(c.phone)}${c.email ? '<br>' + esc(c.email) : ''}</div><div><b>Ref.</b>${o.ref}</div></div>
<table class="l"><thead><tr><th>${L.item}</th><th class="r">${L.qty}</th><th class="r">${L.price}</th><th class="r">${L.sum}</th></tr></thead><tbody>
${o.lines.map(l => `<tr><td>${esc(l.name[no ? 'no' : 'sr'])}</td><td class="r">${qty(l)}</td><td class="r">${nf(l.price)}</td><td class="r">${nf(l.total)}</td></tr>`).join('')}
${o.ship ? `<tr><td>${L.ship}</td><td class="r">1</td><td class="r">${nf(o.ship)}</td><td class="r">${nf(o.ship)}</td></tr>` : ''}</tbody></table>
<table class="tot"><tr class="g"><td>${o.pay === 'card' ? L.totalPaid : L.total}</td><td class="r">kr ${nf(o.total)}</td></tr><tr><td>${L.vat}</td><td class="r">kr ${nf(vat)}</td></tr></table>
${o.pay === 'card' ? `<div class="stamp">${L.paid}</div>` : `<div class="pay"><b>${L.acc}:</b> ${ACCOUNT_NO}<br><b>${L.ref}:</b> ${o.ref}</div>`}
<div class="foot">${L.thanks} · ILEX AS · Org.nr. 925 287 237</div></body></html>`;
    },
    showInvoice(o, lbl){
      lbl = lbl || {print: 'Skriv ut / Štampaj', close: '✕'};
      const wrap = document.createElement('div');
      wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true');
      wrap.style.cssText = 'position:fixed;inset:0;z-index:300;background:rgba(20,16,14,.6);display:flex;align-items:flex-start;justify-content:center;padding:10px;overflow:auto;opacity:0;transition:opacity .35s';
      wrap.innerHTML = `<div style="background:#fff;border-radius:16px;width:min(820px,100%);height:calc(100vh - 20px);max-height:1100px;display:flex;flex-direction:column;overflow:hidden;transform:translateY(20px);transition:transform .45s cubic-bezier(.22,.61,.36,1)">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid #EDE3D6">
          <b style="font-family:Zilla Slab,Georgia,serif;font-size:20px">${o.ref}</b>
          <div style="display:flex;gap:8px"><button type="button" data-a="print" style="min-height:44px;padding:0 18px;border:0;border-radius:999px;background:#A3201A;color:#fff;font-weight:600;cursor:pointer">${lbl.print}</button>
          <button type="button" data-a="close" aria-label="Close" style="width:44px;height:44px;border:0;border-radius:999px;background:#EDE3D6;cursor:pointer;font-size:16px">✕</button></div></div>
        <iframe title="${o.ref}" style="flex:1;border:0;width:100%"></iframe></div>`;
      document.body.appendChild(wrap);
      const fr = wrap.querySelector('iframe'); fr.srcdoc = api.invoiceHTML(o);
      fr.onload = () => { try { fr.contentWindow.scrollTo(0, 0); } catch(e) {} };
      requestAnimationFrame(() => { wrap.style.opacity = '1'; wrap.firstElementChild.style.transform = 'none'; });
      const close = () => { wrap.style.opacity = '0'; setTimeout(() => wrap.remove(), 350); document.removeEventListener('keydown', esc); };
      const esc = e => { if (e.key === 'Escape') close(); };
      document.addEventListener('keydown', esc);
      wrap.addEventListener('click', e => { if (e.target === wrap || e.target.closest('[data-a="close"]')) close(); if (e.target.closest('[data-a="print"]')) fr.contentWindow.print(); });
      wrap.querySelector('[data-a="close"]').focus();
    }
  };
  return api;
})();
