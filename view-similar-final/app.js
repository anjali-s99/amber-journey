{
const h = React.createElement, { useState, useRef, useEffect, useLayoutEffect } = React, C = window.Coach;

/* Names, prices, badges and colours come from the Figma screens. "low" is the number the bag total uses for a price range. */
const BAGS = {
  brooklyn: { name: 'Brooklyn Shoulder Bag 39', price: 'AED 2350', low: 2350, colour: 'Green', badge: 'New Arrival', sw: [['Charcoal', '#383838'], ['Dark Brown', '#5b463d'], ['Green', '#85894f'], ['Sand', '#cdb99a']], similar: true },
  softtabby: { name: 'Soft Tabby Shoulder Bag With Rivets And Tooling', price: 'AED 2365', low: 2365, colour: 'Tan', badge: 'New Arrival', sw: [['Tan', '#c69c6d']] },
  cary: { name: 'Cary Shoulder Bag In Signature Canvas', price: 'AED 1125', was: 'AED 1875', off: '40%', low: 1125, colour: 'Signature Canvas', badge: 'Online Exclusive', sw: [['Signature Canvas', '', 'img/swatch-signature.jpg']] },
  idol: { name: 'Idol Bag', price: 'AED 1643 - AED 3291', off: 'Up to 50%', low: 1643, colour: 'Ivory', sw: [['Black', '#1c1c1c'], ['Dark Red', '#742d2b'], ['Ivory', '#cfc1a3'], ['Dark Brown', '#483b3a'], ['Taupe', '#6d5c4f'], ['Moss', '#84845f']] }
};
const MORE = [['Brown', '#9b7462'], ['Pink', '#d77277'], ['Blue', '#7aaee0'], ['Black', '#000']];
const make = (id, key, more) => ({ id, img: 'img/' + key + '.jpg', ...BAGS[key], ...more });
const A = { similar: true };
/* The product listing, tile by tile, as laid out in Figma. Only tiles marked "similar" carry the View Similar button. */
const LIST = {
  desktop: [make('d1', 'brooklyn'), make('d2', 'softtabby'), make('d3', 'cary', A), 'tryon', make('d4', 'softtabby'), make('d5', 'brooklyn'), make('d6', 'cary'), make('d7', 'cary'), 'inspire', make('d8', 'idol', A), make('d9', 'idol', { sw: MORE })],
  mobile: [make('m1', 'brooklyn', { badge: '' }), 'tryon', make('m2', 'idol'), make('m3', 'idol', { sw: MORE, similar: true }), 'inspire', make('m4', 'idol', A), make('m5', 'idol', { sw: MORE }), make('m6', 'cary', { badge: '', similar: true }), make('m7', 'softtabby', { badge: '' })]
};
const luna = { name: 'Luna Tote', price: 'AED 1890 - AED 3780', low: 1890 }, mini = { name: 'Sculpted Mini Bag', price: 'AED 1250 - AED 2500', low: 1250 }, B2 = { sw: MORE };
/* The six recommendations from the Figma side sheet. A live feed would replace these for each bag. */
const SIMILAR = [make('s1', 'idol'), make('s2', 'idol', B2), make('s3', 'idol', luna), make('s4', 'idol', { ...luna, ...B2 }), make('s5', 'idol', mini), make('s6', 'idol', { ...mini, ...B2 })];
const CATS = [['clutch', 'Clutch Bags'], ['crossbody', 'Crossbody Bags'], ['backpack', 'Backpacks'], ['tote', 'Totes'], ['shoulder', 'Shoulder Bags'], ['belt', 'Belt Bags']];

const Icon = (name, size) => h(C.Icon, { name, size });
const Rings = () => h('svg', { width: 25, height: 16, viewBox: '0 0 25 16', fill: 'none', stroke: 'currentColor', 'aria-hidden': true }, h('circle', { cx: 8, cy: 8, r: 7.25 }), h('circle', { cx: 17, cy: 8, r: 7.25 }));

/* A price range may only break after the dash, so a narrow card reads "AED 1643 -" then "AED 3291". */
const Price = ({ bag, lg }) => h(C.Price, { size: lg ? 'lg' : undefined, sale: !!bag.off, was: bag.was, off: bag.off, price: bag.price.replace(/AED /g, 'AED\u00a0').replace(' -', '\u00a0-') });

function Heart({ on, flip }) {
  return h('button', { type: 'button', className: 'hit fav', 'aria-pressed': on, 'aria-label': 'Save to Wishlist', onClick: flip }, Icon(on ? 'favorite-filled' : 'favorite', 24));
}

/* Three colours at a time; the arrow shows the rest and the way back. */
function Swatches({ bag }) {
  const [p, setP] = useState(0), [on, setOn] = useState(''), many = bag.sw.length > 3;
  return h('div', { className: 'sws' + (p ? ' is-back' : '') },
    p > 0 && h('button', { type: 'button', className: 'raw arw', 'aria-label': 'Previous colours', onClick: () => setP(0) }, Icon('chevron-left', 16)),
    bag.sw.slice(p * 3, p * 3 + 3).map(([n, c, img]) => h('button', { key: n, type: 'button', className: 'raw sw', 'aria-label': n, 'aria-pressed': on === n, onClick: () => setOn(n), style: img ? { backgroundImage: 'url(' + img + ')' } : { background: c } })),
    many && !p && h('button', { type: 'button', className: 'raw arw nx', 'aria-label': 'More colours', onClick: () => setP(1) }, Icon('chevron-right', 16)));
}

/* Product image with swipe and dots, used on mobile tiles and in the sheet. */
function Slides({ bag, go }) {
  const [at, setAt] = useState(0);
  return h(React.Fragment, null,
    h('div', { className: 'slides', onScroll: (e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth)) },
      [0, 1, 2, 3, 4].map((n) => h('a', { key: n, className: 'z' + n, href: '#product', onClick: go, tabIndex: -1, 'aria-hidden': true }, h('img', { src: bag.img, alt: '' })))),
    h('div', { className: 'dots' }, [0, 1, 2, 3, 4].map((n) => h('i', { key: n, className: n === at ? 'on' : '' }))));
}

function Card({ bag, m, open, saved, save, say, go }) {
  return h('article', { className: 'card' },
    h('div', { className: 'pic' },
      bag.badge && h('span', { className: 'badge text-eyebrow1-m' }, bag.badge),
      m ? h(Slides, { bag, go }) : h('a', { href: '#product', onClick: go, tabIndex: -1, 'aria-hidden': true, className: 'shot' }, h('img', { src: bag.img, alt: '' })),
      h(Heart, { on: saved, flip: save }),
      !m && h('div', { className: 'hov' }, h('button', { type: 'button', className: 'text-cta1-xs', onClick: () => say('This opens Quick View, as it does today.', 'info') }, 'Quick view'))),
    h('div', { className: 'info' },
      h('h3', { className: 'nm text-body2-m' }, h('a', { href: '#product', onClick: go }, bag.name)),
      h(Price, { bag }), h(Swatches, { bag }),
      bag.similar && h('button', { type: 'button', className: 'vsp text-body1-m', 'aria-label': 'View bags similar to ' + bag.name, onClick: (e) => open(bag, e.currentTarget) }, h(Rings), 'View Similar')));
}

const TryOn = () => h('aside', { className: 'intr' }, h('img', { src: 'img/tryon.jpg', alt: 'Three Coach shoulder bags in white, brown and black' }),
  h('div', null, h('h3', null, 'Try it for size (online).'), h('p', { className: 'serif' }, 'Choose a bag, then see what fits inside—and how it\'ll fit on you—by clicking "SEE BAG SIZE" next to its name.')));
const Inspire = ({ say }) => h('aside', { className: 'insp' }, h('h3', null, 'Looking for Inspiration?'), h('p', { className: 'serif' }, 'See what our store associates are choosing this month.'),
  h('button', { type: 'button', onClick: () => say('This opens the livestreams.', 'info') }, 'Watch Livestreams'));

/* Category banner. On mobile it swipes, and the line under it shows how far along you are. */
function Cats({ m }) {
  const [at, setAt] = useState(0);
  return h('section', { className: 'cats' }, h('h2', { className: 'text-display1-m' }, 'Women’s Bags'),
    h('ul', { tabIndex: m ? 0 : undefined, 'aria-label': 'Bag categories', onScroll: (e) => { const u = e.currentTarget; setAt(u.scrollLeft / Math.max(1, u.scrollWidth - u.clientWidth)); } },
      CATS.map(([f, t]) => h('li', { key: f }, h('img', { src: 'img/cat-' + f + (m ? '' : '-d') + '.jpg', alt: '' }), h('span', { className: 'text-body1-s' }, t)))),
    m && h('div', { className: 'track', 'aria-hidden': true }, h('i', { style: { marginInlineStart: at * 64.5 + '%' } })));
}

/* The side sheet, on desktop and on mobile. */
function Panel({ bag, out, close, saved, save, add, go }) {
  const keys = (e) => {
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return;
    const all = [...e.currentTarget.querySelectorAll('.dlg button, .dlg a[href]')].filter((n) => n.tabIndex >= 0), last = all[all.length - 1];
    if (e.shiftKey && document.activeElement === all[0]) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); all[0].focus(); }
  };
  return h('div', { className: 'scrim' + (out ? ' is-out' : ''), onKeyDown: keys },
    h('button', { type: 'button', className: 'raw away', tabIndex: -1, 'aria-label': 'Close similar bags', onClick: close }),
    h('div', { className: 'dlg', role: 'dialog', 'aria-modal': true, 'aria-label': 'Similar products' },
      h('button', { type: 'button', className: 'x', 'data-close': true, 'aria-label': 'Close', onClick: close }, Icon('close', 30)),
      h('div', { className: 'list' },
        h('div', { className: 'anc' }, h('img', { src: bag.img, alt: '' }),
          h('div', { className: 't' }, h('h2', { className: 'text-body2-l' }, bag.name), h('span', { className: 'text-eyebrow1-m quiet' }, 'Your pick'), h(Price, { bag, lg: true }))),
        h('h2', { className: 'lt text-display1-s' }, 'Similar Products'),
        h('ul', null, SIMILAR.map((b, i) => h('li', { key: b.id, className: 'it', style: { '--i': i } },
          h('div', { className: 'pic' }, h(Slides, { bag: b, go: go(b) }), h(Heart, { on: !!saved[b.id], flip: () => save(b.id) })),
          h('div', { className: 'info' }, h('h3', { className: 'nm text-body2-m' }, h('a', { href: '#product', onClick: go(b) }, b.name)), h(Price, { bag: b }), h(Swatches, { bag: b }),
            h(C.PlainButton, { size: 'lg', className: 'add', 'aria-label': 'Add ' + b.name + ' to bag', onClick: () => add(b) }, 'Add to Bag'))))))));
}

/* The product page a shopper lands on, kept to what the listing already knows about the bag. The live product page replaces this. */
function Product({ bag, m, header, saved, save, add, back }) {
  return h('div', { className: 'page pdp', role: 'region', 'aria-label': 'Product page: ' + bag.name }, header,
    h('div', { className: 'wrap' },
      h('button', { type: 'button', className: 'raw back text-body1-s', 'data-back': true, onClick: back }, Icon('chevron-left', 16), 'Back to Women’s Bags'),
      h('div', { className: 'pdp-in' },
        h('div', { className: 'pdp-pic' }, h('img', { src: bag.img, alt: bag.name }), h(Heart, { on: saved, flip: save })),
        h('div', { className: 'pdp-tx' },
          bag.badge && h('span', { className: 'text-eyebrow1-m quiet up' }, bag.badge),
          h('h1', { className: 'text-body2-l' }, bag.name), h(Price, { bag, lg: true }), h(Swatches, { bag }),
          h('div', { className: 'pdp-add' }, h(C.Button, { size: 'lg', onClick: add }, 'Add to bag'))))));
}

/* Desktop: what every Add to Bag shows once the bag is updated, as on the live site. It hangs from the bag icon in the header. */
function MiniBag({ cart, root, scale, soft, close, viewBag }) {
  const el = useRef(), [at, setAt] = useState({});
  const count = cart.reduce((n, x) => n + x.qty, 0), aed = (n) => 'AED ' + n.toLocaleString('en-US');
  useLayoutEffect(() => {
    const o = root.current.getBoundingClientRect(), k = scale.current, all = root.current.querySelectorAll('.coach-header [aria-label^="Bag"]'), i = all[all.length - 1].getBoundingClientRect();
    const mid = (o.right - (i.left + i.right) / 2) / k, end = Math.max(12, mid - 32);
    setAt({ top: ((i.top + i.bottom) / 2 - o.top) / k + 26, insetInlineEnd: end, '--tip': mid - end + 'px' });
    el.current.focus({ preventScroll: true });
  }, []);
  const keys = (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); return close(); }
    if (e.key !== 'Tab') return;
    const all = el.current.querySelectorAll('button'), last = all[all.length - 1], on = document.activeElement;
    if (e.shiftKey && (on === all[0] || on === el.current)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && on === last) { e.preventDefault(); all[0].focus(); }
  };
  return h('div', { className: 'scrim scrim--bag' + (soft ? ' is-soft' : ''), onKeyDown: keys },
    h('button', { type: 'button', className: 'raw away', tabIndex: -1, 'aria-label': 'Close bag', onClick: close }),
    h('div', { className: 'mini', role: 'dialog', 'aria-modal': true, 'aria-label': 'My Bag, ' + count + ' items', tabIndex: -1, ref: el, style: at },
      h('button', { type: 'button', className: 'x', 'aria-label': 'Close', onClick: close }, Icon('close', 24)),
      h('div', { className: 'mini-top text-display1-s' }, h('h2', null, 'My Bag (' + count + ')'), h('p', null, aed(cart.reduce((n, x) => n + x.qty * x.b.low, 0)))),
      h('ul', { className: 'mini-list' }, cart.map(({ b, qty }) => h('li', { key: b.id, className: 'coach-bag' }, h('img', { src: b.img, alt: '' }),
        h('div', { className: 'coach-bag__info' }, h('div', null, h('h3', { className: 'text-body2-l' }, b.name),
          ['Color: ' + b.colour, 'Size: One size', 'Qty: ' + qty].map((t) => h('p', { key: t, className: 'coach-bag__d text-eyebrow1-m' }, t))),
          h('p', { className: 'text-display1-xs' }, aed(b.low * qty)))))),
      h('div', { className: 'mini-end' }, h(C.Button, { size: 'lg', onClick: viewBag }, 'View shopping bag'), h(C.Button, { variant: 'secondary', size: 'lg', onClick: close }, 'Continue shopping'))));
}

/* Mobile: what every Add to Bag shows once the bag is updated, as on the live product page. */
function Added({ close, viewBag }) {
  const el = useRef();
  useEffect(() => { el.current.focus({ preventScroll: true }); }, []);
  return h('div', { className: 'added', role: 'dialog', 'aria-label': 'Added to your bag', tabIndex: -1, ref: el, onKeyDown: (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } } },
    h('button', { type: 'button', className: 'x', 'aria-label': 'Close', onClick: close }, Icon('close', 24)),
    h('p', { className: 'text-body1-m', role: 'status' }, '1 item(s) successfully added to your bag.'),
    h(C.Button, { size: 'lg', onClick: viewBag }, 'View shopping bag'),
    h(C.Button, { variant: 'secondary', size: 'md', onClick: close }, 'Continue shopping'));
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* One device: its own page, panel, message and demo pointer. Desktop and mobile can run next to each other. */
function Screen({ m, small, held, run, lead, done, style, saved, save, cart, addToBag }) {
  const [panel, setPanel] = useState(null), [out, setOut] = useState(false), [toast, setToast] = useState(null), [pdp, setPdp] = useState(null), [added, setAdded] = useState(0);
  const [box, setBox] = useState({ w: 1440, h: 800 }), [ptr, setPtr] = useState(null);
  const pane = useRef(), root = useRef(), page = useRef(), back = useRef(), timer = useRef(), from = useRef(), token = useRef(0), scale = useRef(1);

  useLayoutEffect(() => {
    const fit = () => setBox({ w: pane.current.clientWidth, h: pane.current.clientHeight });
    const ro = new ResizeObserver(fit); ro.observe(pane.current); fit(); return () => ro.disconnect();
  }, []);

  /* Desktop is drawn at 1440px or wider and the phone at 375px, as in Figma, then scaled to fit, so layout and hover stay true in a narrow window. */
  const phone = m && !small, kw = phone ? Math.min(1, box.w / 375) : 1;
  const W = m ? (small ? box.w : 375) : Math.max(1440, box.w), H0 = phone ? Math.min(812, Math.max(560, box.h / kw)) : 0;
  const k = phone ? Math.min(kw, box.h / H0) : m ? 1 : Math.min(1, box.w / 1440);
  scale.current = k;
  const frame = { width: W, height: H0 || box.h / k, transform: 'scale(' + k + ')', left: phone ? (box.w - W * k) / 2 : 0, top: phone ? (box.h - H0 * k) / 2 : 0 };

  const toGrid = () => { const g = page.current && page.current.querySelector('.grid'); if (g) page.current.scrollTop += (g.getBoundingClientRect().top - page.current.getBoundingClientRect().top) / scale.current - (m ? 98 : 24); };

  const say = (text, type) => { clearTimeout(timer.current); setToast({ text, type: type || 'success' }); timer.current = setTimeout(() => setToast(null), 2400); };
  /* Every product image and name goes to that bag's own product page. */
  const go = (b) => (e) => { e.preventDefault(); setToast(null); setAdded(0); setPanel(null); setOut(false); setPdp(b); setTimeout(() => { const x = root.current && root.current.querySelector('[data-back]'); x && x.focus({ preventScroll: true }); }, 30); };
  const leave = () => { setPdp(null); setAdded(0); setTimeout(() => back.current && back.current.isConnected && back.current.focus({ preventScroll: true }), 40); };
  const add = (b) => {
    addToBag(b);
    from.current = document.activeElement; setToast(null); setAdded((n) => n + 1);
  };
  /* Close and Continue shopping both go back to where the shopper was: the recommendations or the product page. */
  const carryOn = () => { setAdded(0); setTimeout(() => from.current && from.current.isConnected && from.current.focus({ preventScroll: true }), 30); };
  const open = (b, el) => { back.current = el; setOut(false); setToast(null); setPanel(b); setTimeout(() => { const x = root.current.querySelector('[data-close]'); x && x.focus({ preventScroll: true }); }, 30); };
  const close = () => { setAdded(0); setOut(true); setTimeout(() => { setPanel(null); setOut(false); setTimeout(() => back.current && back.current.isConnected && back.current.focus({ preventScroll: true }), 40); }, 240); };
  useEffect(() => { if (page.current) page.current.inert = !!(panel || pdp); }, [panel, pdp]);

  /* Held hover state: the first two cards show what the pointer over the card, and over the button, look like. */
  const sim = (el, on) => el && el.classList.toggle('sim', on);
  const clearSim = () => root.current && root.current.querySelectorAll('.sim').forEach((n) => n.classList.remove('sim'));
  useEffect(() => {
    clearSim(); if (!held || m) return; setPdp(null);
    const c = [...root.current.querySelectorAll('.card')].filter((n) => n.querySelector('.vsp')); toGrid(); sim(c[0], true); sim(c[1], true); sim(c[1].querySelector('.vsp'), true);
    return clearSim;
  }, [held, m]);

  const stop = () => { token.current++; setPtr(null); clearSim(); };
  const play = async () => {
    const id = ++token.current, live = () => token.current === id;
    setPanel(null); setPdp(null); setAdded(0); toGrid(); await wait(120); if (!live()) return;
    const btn = root.current.querySelector('.vsp'), card = btn.closest('.card');
    const spot = (el, fx, fy) => { const r = el.getBoundingClientRect(), o = root.current.getBoundingClientRect(); return { x: (r.left + r.width * fx - o.left) / scale.current, y: (r.top + r.height * fy - o.top) / scale.current }; };
    /* keep the trigger on screen */
    const low = spot(btn, .5, 1).y - (root.current.clientHeight - 24); if (low > 0) page.current.scrollTop += low;
    await wait(lead); if (!live()) return;
    setPtr({ ...spot(card, m ? .5 : -.12, .9), finger: m }); await wait(80); if (!live()) return;
    if (!m) { setPtr(spot(card.querySelector('.pic'), .42, .42)); await wait(620); if (!live()) return; sim(card, true); await wait(1100); if (!live()) return; }
    setPtr({ ...spot(btn, .5, .55), finger: m }); await wait(m ? 850 : 650); if (!live()) return; sim(btn, true); await wait(m ? 60 : 1300); if (!live()) return;
    setPtr((q) => ({ ...q, press: true })); await wait(260); if (!live()) return;
    btn.click(); setPtr(null); clearSim(); await wait(2800); if (!live()) return;
    close(); await wait(300); if (live()) done();
  };
  useEffect(() => { if (!run) return; play(); return () => { stop(); setPanel(null); }; }, [run]);
  useEffect(() => stop, []);

  const cards = LIST[m ? 'mobile' : 'desktop'].map((b) => b === 'tryon' ? h(TryOn, { key: b }) : b === 'inspire' ? h(Inspire, { key: b, say })
    : h(Card, { key: b.id, bag: b, m, open, saved: !!saved[b.id], save: () => save(b.id), say, go: go(b) }));

  const header = h(React.Fragment, null,
    h(C.PromoBar, { messages: ['Last chance sale: 50% off selected styles', 'Buy now, pay later with Tabby & Tamara'] }),
    h('div', { className: 'bar' }, h(C.Header, { nav: ['Sale', 'New', 'Get Inspired', 'Women', 'Men', 'Bags', 'Shoes'], active: 3, size: m ? 'mobile' : 'desktop', country: 'UAE', flag: 'ds/coach/assets/Flags/uae.svg', bagCount: cart.reduce((n, x) => n + x.qty, 0) })));

  return h('div', { className: 'pane' + (phone ? ' phone' : ''), ref: pane, style, 'data-device': m ? 'mobile' : 'desktop' },
      h('div', { className: 'fit', style: frame },
        h('div', { className: 'plp' + (m ? ' m' : '') + (added && !m ? ' is-bag' : ''), ref: root },
          h('div', { className: 'page' + (panel ? ' is-locked' : ''), ref: page },
            header,
            h('div', { className: 'wrap' },
              h(Cats, { m }),
              h('h2', { className: 'title text-display1-m' }, 'Women’s Bags'),
              h('div', { className: 'body' },
                h('aside', { className: 'side' },
                  h('div', { className: 'fby' }, h('h2', { className: 'text-eyebrow1-m' }, 'Filter by'), h('button', { type: 'button', className: 'text-eyebrow1-m', disabled: true }, 'Clear all')),
                  ['Sale', 'Online Exclusive'].map((t) => h(C.Toggle, { key: t, label: t, onLabel: t, offLabel: t })),
                  h('ul', null, ['Color', 'Material', 'Price', 'Category', 'Size', 'Size'].map((f, i) => h('li', { key: i }, h('button', { type: 'button', className: 'raw text-cta1-m' }, f, Icon('chevron-down', 24)))))),
                h('main', null,
                  h('div', { className: 'tools text-body1-s' }, h('span', null, m ? '240 Products' : '999 Products'), m ? h('button', { type: 'button', className: 'filt text-eyebrow1-m' }, 'Filter / Sort') : h('button', { type: 'button', className: 'raw sort' }, 'Sort by: Best Matches', Icon('caret-down', 24))),
                  h('div', { className: 'grid' }, cards),
                  h('div', { className: 'more' }, h(C.LoadMore, { shown: m ? 7 : 9, total: m ? 240 : 999 })))))),
          pdp && h(Product, { key: 'p' + pdp.id, bag: pdp, m, header, saved: !!saved[pdp.id], save: () => save(pdp.id), add: () => add(pdp), back: leave }),
          panel && h(Panel, { key: panel.id, bag: panel, out, close, saved, save, go, add }),
          added > 0 && h(m ? Added : MiniBag, { key: 'b' + added, cart, root, scale, soft: !panel, close: carryOn, viewBag: () => { carryOn(); say('This opens the shopping bag.', 'info'); } }),
          toast && h('div', { className: 'say', role: 'status' }, h(C.Toast, { type: toast.type }, toast.text)),
          ptr && h('div', { className: 'ptr' + (ptr.press ? ' press' : '') + (ptr.finger ? ' finger' : ''), 'aria-hidden': true, style: { transform: 'translate(' + ptr.x + 'px,' + ptr.y + 'px)' } }, h('i'), h('svg', { width: 22, height: 28, viewBox: '0 0 22 28' }, h('path', { d: 'M2 1.5v20l5.2-4.7 3.4 8.2 3.6-1.5-3.4-8h7z', fill: '#000', stroke: '#fff', strokeWidth: 1.6, strokeLinejoin: 'round' }))))));
}

function App() {
  const [view, setView] = useState('both'), [box, setBox] = useState({ w: 1280, h: 800 });
  const [saved, setSaved] = useState({}), [cart, setCart] = useState([]), [held, setHeld] = useState(false), [run, setRun] = useState(0);
  const stage = useRef(), left = useRef(0), runs = useRef(0);
  useLayoutEffect(() => {
    const fit = () => setBox({ w: stage.current.clientWidth, h: stage.current.clientHeight });
    const ro = new ResizeObserver(fit); ro.observe(stage.current); fit(); return () => ro.disconnect();
  }, []);

  const small = box.w < 600, now = small ? 'mobile' : view, both = now === 'both', desk = now !== 'mobile';
  const phone = now !== 'desktop';
  /* Both devices stand on black with even padding and a wider gap between them. The phone takes the width it needs at full height, up to 30% of the window. */
  const pad = small ? 0 : box.w < 1000 ? 16 : 32, gap = pad * 2;
  const phoneW = Math.round(Math.min(box.w * .3, 375 * Math.min(1, (box.h - pad * 2) / 812)));

  const save = (id) => setSaved((s) => ({ ...s, [id]: !s[id] }));
  const play = () => { if (run) return setRun(0); setHeld(false); left.current = (desk ? 1 : 0) + (phone ? 1 : 0); setRun(++runs.current); };
  const done = () => { if (--left.current <= 0) setRun(0); };
  const common = { run, done, saved, save, cart, addToBag: (b) => setCart((c) => [{ b, qty: ((c.find((x) => x.b.id === b.id) || {}).qty || 0) + 1 }, ...c.filter((x) => x.b.id !== b.id)]) };
  const strong = (t) => h('strong', { key: t }, t + ': ');

  return h(React.Fragment, null,
    h('header', { className: 'ctl' },
      h('h1', null, 'View Similar', h('span', null, 'Women’s Bags PLP')),
      h('div', { className: 'acts2' },
        h('div', { className: 'seg', role: 'group', 'aria-label': 'View' }, [['both', 'Side by side'], ['desktop', 'Desktop'], ['mobile', 'Mobile']].map(([d, t]) => h('button', { key: d, type: 'button', id: 'device-' + d, 'aria-pressed': now === d, onClick: () => { setRun(0); setView(d); } }, t))),
        desk && h('button', { type: 'button', id: 'hold', 'aria-pressed': held, onClick: () => { setRun(0); setHeld(!held); } }, 'Hold hover state'),
        h('button', { type: 'button', id: 'play', className: 'go', onClick: play }, run ? 'Stop demo' : 'Play demo')),
      h('p', { className: 'note', 'aria-live': 'polite' }, held && desk ? [strong('First View Similar card'), 'pointer over the card. ', strong('Second'), 'pointer over the button.']
        : !desk ? 'Tap a View Similar button to open the side sheet.' : 'Click a View Similar button to open the side sheet.')),
    h('div', { className: 'stage', ref: stage, style: { padding: pad, gap } },
      desk && h(Screen, { key: 'd', ...common, m: false, held, lead: 0, style: { flex: '1 1 0' } }),
      phone && h(Screen, { key: 'm', ...common, m: true, small, lead: both ? 2760 : 0, style: { flex: both ? '0 0 ' + phoneW + 'px' : '1 1 0' } })));
}
ReactDOM.createRoot(document.getElementById('app')).render(h(App));
}
