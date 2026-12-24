{
const h = React.createElement, { useState, useRef, useEffect, useLayoutEffect } = React, C = window.Coach;

/* The seven options. "hover" is what the shopper sees on desktop, "tap" on mobile. */
const OPTIONS = [
  { id: 'a', name: 'Pill under price', at: '.tp-e', hover: 'the pill fills black from the left and the rings close together.' },
  { id: 'b', name: 'Pill on image', at: '.tp-f', titled: true, hover: 'Quick View appears in the middle of the image. Over the pill, Quick View goes away and the pill fills black.' },
  { id: 'c', name: 'Link under image', at: '.tp-g', hover: 'the underline redraws from the left and the rings close together.' },
  { id: 'd', name: 'Circle on image', nameM: 'Pill beside swatches', at: '.on-dot', atM: '.beside', hover: 'the circle opens into a labelled pill the same size as Quick View, then fills black.' },
  { id: 'e', desktopOnly: true, name: 'Bar on image', at: '.on-bar', hover: 'Quick View rises above the bar, then the bar fills black from below.' },
  { id: 'f', name: 'Side tab on image', at: '.on-tab', hover: 'the tab widens as you enter the card, then fills black from the edge.' },
  { id: 'g', desktopOnly: true, name: 'Split bar on image', at: '.hov .vs', hover: 'Quick View and View Similar rise side by side, then the one under the pointer fills black.' }
];

/* Names, prices, colours and badges as listed on coach.ae, 22 December 2026. */
const N = 'New arrival ⭐', B = 'Bestseller';
const BAGS = [
  [1, 'Brooklyn Shoulder Bag 26 In Haircalf With Cheetah Print', 1650, 'Multi Colour', N, 'Brooklyn'],
  [2, 'Brooklyn Shoulder Bag 28 In Haircalf With Cheetah Print', 2750, 'Multi Colour', N, 'Brooklyn'],
  [3, 'Plaza Bag In Haircalf With Cheetah Print', 1400, 'Multi Colour', N, 'Plaza'],
  [4, 'Chelsea Shoulder Bag 26 In Haircalf With Chain And Cheetah Print', 2650, 'Multi Colour', N, 'Chelsea'],
  [5, 'Chelsea Shoulder Bag 30 With Chain', 2050, 'Black', B, 'Chelsea'],
  [6, 'Chelsea Shoulder Bag 26 With Chain', 1550, 'Black', B, 'Chelsea'],
  [7, 'Pocket Juliet Bag 30 With Quilting And Charms', 3900, 'Black', N, 'Juliet'],
  [8, 'Juliet Shoulder Bag 25 With Quilting And Charms', 2950, 'Black', N, 'Juliet'],
  [9, 'Brook Flap Chain Bag', 1550, 'Dark Red', N, 'Brook'],
  [10, 'Belted Ergo Shoulder Bag 26', 1650, 'Dark Red', N, 'Ergo'],
  [11, 'New York Elora Top Handle Crossbody Bag', 1100, 'Dark Red', N, 'Elora'],
  [12, 'Chelsea Shoulder Bag 36', 2400, 'Dark Brown', B, 'Chelsea'],
  [13, 'Chelsea Shoulder Bag 26', 1400, 'Dark Brown', B, 'Chelsea'],
  [15, 'Brooklyn Shoulder Bag 26', 1100, 'Dark Brown', B, 'Brooklyn'],
  [16, 'Turnlock Haversack Bag 27', 2100, 'Open Pink', N, 'Haversack'],
  [17, 'Kisslock Frame Bag 30', 1950, 'Open Pink', N, 'Kisslock'],
  [18, 'Kisslock Barrel Bag 19', 1400, 'Open Pink', N, 'Kisslock'],
  [19, 'Kisslock Heart Bag In Shearling With Cheetah Print', 2750, 'Multi Colour', N, 'Kisslock'],
  [21, 'Chelsea Shoulder Bag 36', 2400, 'Black', B, 'Chelsea'],
  [22, 'Lana Shoulder Bag', 2750, 'Black', '', 'Lana'],
  [23, 'Lana Shoulder Bag 23', 2200, 'Black', '', 'Lana'],
  [24, 'Kisslock Frame Bag 30', 1950, 'Dark Red', '', 'Kisslock']
].map(([id, name, price, colour, badge, line]) => ({ id, name, price, colour, badge, line,
  img: 'img/p' + String(id).padStart(2, '0') + '.jpg', text: 'AED ' + price.toLocaleString('en-US'), shoulder: /Shoulder/.test(name) }));
const INK = { Black: '#1a1a1a', 'Dark Red': '#5a1a2c', 'Dark Brown': '#43261f', 'Open Pink': '#e6c6d0' };
/* Stand-in ranking: same line and colour first, then shape and price. A live feed would replace this. */
const similarTo = (a) => BAGS.filter((b) => b.id !== a.id).map((b) => ({ b, s: (b.colour === a.colour ? 3 : 0) + (b.line === a.line ? 3 : 0) + (b.shoulder === a.shoulder ? 1 : 0) - Math.min(1, Math.abs(b.price - a.price) / 1500) }))
  .sort((x, y) => y.s - x.s).slice(0, 8).map((x) => x.b);

const Rings = ({ size, w }) => h('svg', { className: 'rings', width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: w, 'aria-hidden': true },
  h('circle', { cx: 9, cy: 12, r: 5.6 }), h('circle', { cx: 15, cy: 12, r: 5.6 }));
const Icon = (name, size) => h(C.Icon, { name, size });

function Trigger({ opt, bag, open }) {
  const p = { type: 'button', 'aria-label': 'View bags similar to ' + bag.name, onClick: open };
  const label = (cls) => h('span', { className: cls }, 'View Similar');
  if (opt === 'a') return h('button', { ...p, className: 'coach-pill-btn tp-e' }, h(Rings, { size: 18, w: 1.3 }), label('text-cta2-xs'));
  if (opt === 'b') return h('button', { ...p, className: 'coach-pill-btn tp-f' }, h(Rings, { size: 16, w: 1.4 }), label('text-cta2-xxs'));
  if (opt === 'c') return h('button', { ...p, className: 'raw tp-g' }, h(Rings, { size: 18, w: 1.3 }), label('text-cta2-xs'));
  if (opt === 'd') return h('button', { ...p, className: 'raw on-dot' }, label('text-cta2-xxs'), h(Rings, { size: 20, w: 1.2 }));
  if (opt === 'e') return h('button', { ...p, className: 'raw on-bar' }, h(Rings, { size: 16, w: 1.4 }), label('text-cta2-xs'));
  return h('button', { ...p, className: 'raw on-tab' }, h(Rings, { size: 16, w: 1.4 }), label('text-cta2-xxs'));
}

function Heart({ on, flip }) {
  return h('button', { type: 'button', className: 'hit fav', 'aria-pressed': on, 'aria-label': 'Save to Wishlist', onClick: flip }, Icon(on ? 'favorite-filled' : 'favorite', 24));
}

function Card({ bag, opt, m, open, saved, save, say, go }) {
  const [at, setAt] = useState(0), split = opt === 'g', onPhoto = 'bdef'.includes(opt), pill = opt === 'd';
  const quick = () => say('This opens Quick View, as it does today.', 'info');
  const show = (e) => open(bag, e.currentTarget), label = 'View bags similar to ' + bag.name;
  const row = m && opt === 'd';
  const trigger = split || row ? null : h(Trigger, { opt, bag, open: (e) => open(bag, e.currentTarget) });
  const link = { href: '#product', onClick: go, tabIndex: -1, 'aria-hidden': true };
  const colours = bag.id === 5 ? ['Dark Brown', 'Black'] : [bag.colour];
  return h('article', { className: 'card' },
    h('div', { className: 'pic' },
      bag.badge && h('span', { className: 'badge text-eyebrow1-m' }, bag.badge),
      m ? h('div', { className: 'slides', onScroll: (e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth)) },
            h('a', link, h('img', { src: bag.img, alt: '' })), h('div', { className: 'zoom1' }, h('img', { src: bag.img, alt: '' })), h('div', { className: 'zoom2' }, h('img', { src: bag.img, alt: '' })))
        : h('a', { ...link, className: 'shot' }, h('img', { src: bag.img, alt: '' })),
      m && h('div', { className: 'dots' }, [0, 1, 2].map((n) => h('i', { key: n, className: n === at ? 'on' : '' }))),
      h(Heart, { on: saved, flip: save }),
      onPhoto && trigger,
      !m && pill && h('button', { type: 'button', className: 'coach-pill-btn tp-f tp-f--quick', onClick: quick }, h('span', { className: 'text-cta2-xxs' }, 'Quick View')),
      !m && !pill && h('div', { className: 'hov' }, h('button', { type: 'button', className: 'text-cta1-xs', onClick: quick }, 'Quick view'),
        split && h('button', { type: 'button', className: 'text-cta1-xs vs', 'aria-label': label, onClick: show }, 'View similar'))),
    h('div', { className: 'info' },
      h('h3', { className: 'nm text-body2-m' }, h('a', { href: '#product', onClick: go }, bag.name)),
      h('div', { className: 'pr' }, h(C.Price, { price: bag.text })),
      h('div', { className: 'meta' }, h('div', { className: 'sws' }, colours.map((c) => h(C.ColorSwatch, { key: c, size: 'sm', name: c, color: INK[c], image: INK[c] ? undefined : 'img/swatch-cheetah.jpg' }))),
        row && h('button', { type: 'button', className: 'coach-pill-btn beside', 'aria-label': label, onClick: show }, h(Rings, { size: 16, w: 1.4 }), h('span', { className: 'text-cta2-xxs' }, 'View Similar'))),
      !onPhoto && trigger));
}

function Panel({ bag, titled, out, close, saved, save, add, go }) {
  const keys = (e) => {
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return;
    const all = [...e.currentTarget.querySelectorAll('.dlg button, .dlg a[href]')].filter((n) => n.tabIndex >= 0), last = all[all.length - 1];
    if (e.shiftKey && document.activeElement === all[0]) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); all[0].focus(); }
  };
  return h('div', { className: 'scrim' + (out ? ' is-out' : ''), onKeyDown: keys },
    h('button', { type: 'button', className: 'raw away', tabIndex: -1, 'aria-label': 'Close similar bags', onClick: close }),
    h('div', { className: 'dlg dlg--pick dlg--grid', role: 'dialog', 'aria-modal': true, 'aria-label': 'Similar bags' },
      h('button', { type: 'button', className: 'x', 'data-close': true, 'aria-label': 'Close', onClick: close }, Icon('close', 24)),
      h('div', { className: 'anc' }, h('img', { src: bag.img, alt: '' }),
        h('div', { className: 't' }, h('span', { className: 'text-eyebrow1-m quiet' }, 'Your pick'), h('h2', { className: 'text-body2-m', style: { margin: 0 } }, bag.name), h(C.Price, { price: bag.text }))),
      h('div', { className: 'list' }, titled && h('h2', { className: 'lt' }, 'Similar products'), h('ul', null, similarTo(bag).map((b, i) => h('li', { key: b.id, className: 'it', style: { '--i': i } },
        h('a', { className: 'ph', href: '#product', onClick: go(b), tabIndex: -1, 'aria-hidden': true }, h('img', { src: b.img, alt: '' })),
        h(Heart, { on: !!saved[b.id], flip: () => save(b.id) }),
        h('div', { className: 'tx' }, h('h3', { className: 'text-body2-m' }, h('a', { href: '#product', onClick: go(b), style: { color: 'inherit', textDecoration: 'none' } }, b.name)), h(C.Price, { price: b.text }),
          h('div', { className: 'add' }, h(C.PillButton, { onClick: add }, 'Add to Bag')))))))));
}

/* The product page a shopper lands on, kept to what the listing already knows about the bag. The live product page replaces this. */
function Product({ bag, m, header, saved, save, add, back }) {
  return h('div', { className: 'page pdp', role: 'region', 'aria-label': 'Product page: ' + bag.name }, header,
    h('div', { className: 'wrap' },
      h('button', { type: 'button', className: 'raw back text-body1-s', 'data-back': true, onClick: back }, Icon('chevron-left', 16), 'Back to Women’s Bags'),
      h('div', { className: 'pdp-in' },
        h('div', { className: 'pdp-pic' }, h('img', { src: bag.img, alt: bag.name }), h(Heart, { on: saved, flip: save })),
        h('div', { className: 'pdp-tx' },
          bag.badge && h('span', { className: 'text-eyebrow1-m quiet' }, bag.badge),
          h('h1', { className: 'text-body2-l' }, bag.name),
          h(C.Price, { price: bag.text }),
          h('p', { className: 'text-body1-m quiet' }, 'Colour: ' + bag.colour),
          h('div', { className: 'pdp-add' }, h(C.Button, { size: 'lg', onClick: add }, 'Add to bag'))))));
}

const fromHash = () => { const k = /^#option-([a-g])$/.exec(location.hash); return k ? k[1] : 'a'; };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* One device: its own page, panel, message and demo pointer. Desktop and mobile can run next to each other. */
function Screen({ O, m, small, held, run, lead, done, style, saved, save, bag, addToBag }) {
  const opt = O.id;
  const [panel, setPanel] = useState(null), [out, setOut] = useState(false), [toast, setToast] = useState(null), [pdp, setPdp] = useState(null);
  const [box, setBox] = useState({ w: 1280, h: 800 }), [ptr, setPtr] = useState(null);
  const pane = useRef(), root = useRef(), page = useRef(), back = useRef(), timer = useRef(), token = useRef(0), scale = useRef(1);

  useLayoutEffect(() => {
    const fit = () => setBox({ w: pane.current.clientWidth, h: pane.current.clientHeight });
    const ro = new ResizeObserver(fit); ro.observe(pane.current); fit(); return () => ro.disconnect();
  }, []);

  /* Desktop is drawn at 1280px or wider and the phone at 390px, then scaled to fit, so layout and hover stay true in a narrow window. */
  const phone = m && !small, kw = phone ? Math.min(1, box.w / 390) : 1;
  const W = m ? (small ? box.w : 390) : Math.max(1280, box.w), H0 = phone ? Math.min(844, Math.max(560, box.h / kw)) : 0;
  const k = phone ? Math.min(kw, box.h / H0) : m ? 1 : Math.min(1, box.w / 1280);
  scale.current = k;
  const frame = { width: W, height: H0 || box.h / k, transform: 'scale(' + k + ')', left: phone ? (box.w - W * k) / 2 : 0, top: phone ? (box.h - H0 * k) / 2 : 0 };

  const toGrid = () => { const g = page.current && page.current.querySelector('.grid'); if (g) page.current.scrollTop += (g.getBoundingClientRect().top - page.current.getBoundingClientRect().top) / scale.current - (m ? 98 : 72); };
  useEffect(() => { const t = setTimeout(toGrid, 60); return () => clearTimeout(t); }, [small]);

  const say = (text, type) => { clearTimeout(timer.current); setToast({ text, type: type || 'success' }); timer.current = setTimeout(() => setToast(null), 2400); };
  /* Every product image and name goes to that bag's own product page. */
  const go = (b) => (e) => { e.preventDefault(); setToast(null); setPanel(null); setOut(false); setPdp(b); setTimeout(() => { const x = root.current && root.current.querySelector('[data-back]'); x && x.focus({ preventScroll: true }); }, 30); };
  const leave = () => { setPdp(null); setTimeout(() => back.current && back.current.isConnected && back.current.focus({ preventScroll: true }), 40); };
  const add = () => { addToBag(); say('Added to your bag.'); };
  const open = (b, el) => { back.current = el; setOut(false); setToast(null); setPanel(b); setTimeout(() => { const x = root.current.querySelector('[data-close]'); x && x.focus({ preventScroll: true }); }, 30); };
  const close = () => { setOut(true); setTimeout(() => { setPanel(null); setOut(false); setTimeout(() => back.current && back.current.isConnected && back.current.focus({ preventScroll: true }), 40); }, 240); };
  useEffect(() => { if (page.current) page.current.inert = !!(panel || pdp); }, [panel, pdp]);

  /* Held hover state: the first two cards show what the pointer over the card, and over the button, look like. */
  const sim = (el, on) => el && el.classList.toggle('sim', on);
  const clearSim = () => root.current && root.current.querySelectorAll('.sim').forEach((n) => n.classList.remove('sim'));
  useEffect(() => {
    clearSim(); if (!held || m) return; setPdp(null);
    const c = root.current.querySelectorAll('.card'); sim(c[0], true); sim(c[1], true); sim(c[1].querySelector(O.at), true);
    return clearSim;
  }, [held, opt, m]);

  const stop = () => { token.current++; setPtr(null); clearSim(); };
  const play = async () => {
    const id = ++token.current, live = () => token.current === id;
    setPanel(null); setPdp(null); toGrid(); await wait(120); if (!live()) return;
    const card = root.current.querySelectorAll('.card')[m ? 0 : 1], btn = card.querySelector((m && O.atM) || O.at);
    const spot = (el, fx, fy) => { const r = el.getBoundingClientRect(), o = root.current.getBoundingClientRect(); return { x: (r.left + r.width * fx - o.left) / scale.current, y: (r.top + r.height * fy - o.top) / scale.current }; };
    /* keep the trigger on screen */
    const low = spot(btn, .5, 1).y - (root.current.clientHeight - 24); if (low > 0) page.current.scrollTop += low;
    await wait(lead); if (!live()) return;
    setPtr({ ...spot(card, m ? .5 : -.12, .9), finger: m }); await wait(80); if (!live()) return;
    if (!m) { setPtr(spot(card.querySelector('.pic'), .42, .42)); await wait(620); if (!live()) return; sim(card, true); await wait(1100); if (!live()) return; }
    setPtr({ ...spot(btn, opt === 'd' && !m ? .8 : .5, .55), finger: m }); await wait(m ? 850 : 650); if (!live()) return; sim(btn, true); await wait(m ? 60 : 1300); if (!live()) return;
    setPtr((q) => ({ ...q, press: true })); await wait(260); if (!live()) return;
    btn.click(); setPtr(null); clearSim(); await wait(2800); if (!live()) return;
    close(); await wait(300); if (live()) done();
  };
  useEffect(() => { if (!run) return; play(); return () => { stop(); setPanel(null); }; }, [run]);
  useEffect(() => stop, []);

  const cards = BAGS.slice(0, 12).map((b) => h(Card, { key: b.id + opt + (m ? 'm' : 'd'), bag: b, opt, m, open, saved: !!saved[b.id], save: () => save(b.id), say, go: go(b) }));
  cards.splice(8, 0, h('a', { key: 'gift', className: 'gift', href: '#gifts', onClick: (e) => e.preventDefault() }, h('img', { src: 'img/gift.jpg', alt: 'Gift our greatest. Shop gifts.' })));
  const cats = [['crossbody', 'Crossbody Bags'], ['shoulder', 'Shoulder Bags'], ['tote', 'Tote Bags'], ['satchel', 'Satchels & Carryall']];

  const header = h(React.Fragment, null,
    h('p', { className: 'strip text-eyebrow1-m' }, 'Buy now, pay later with Tabby & Tamara'),
    h('div', { className: 'bar' }, h(C.Header, { nav: ['New', 'Women', 'Men', 'Bags', 'Shoes', 'Gifts', 'Sale', 'Outlet'], size: m ? 'mobile' : 'desktop', country: 'UAE', flag: 'ds/coach/assets/Flags/uae.svg', bagCount: bag })));

  return h('div', { className: 'pane' + (phone ? ' phone' : ''), ref: pane, style, 'data-device': m ? 'mobile' : 'desktop' },
      h('div', { className: 'fit', style: frame },
        h('div', { className: 'plp' + (m ? ' m' : ''), ref: root },
          h('div', { className: 'page' + (panel ? ' is-locked' : ''), ref: page },
            header,
            h('div', { className: 'wrap' },
              h('section', { className: 'cats' }, h('h2', { className: 'text-display1-m' }, 'Women’s Bags'), h('ul', null, cats.map(([f, t]) => h('li', { key: f }, h('img', { src: 'img/cat-' + f + '.jpg', alt: '' }), h('span', { className: 'text-body1-s' }, t))))),
              h('h2', { className: 'title text-display1-m' }, 'Women’s Bags'),
              h('div', { className: 'body' },
                h('aside', { className: 'side' }, h('h2', { className: 'text-eyebrow1-m' }, 'Filter by'), h('ul', null, ['Color', 'Material', 'Category', 'Price', 'Bag size', 'Collection'].map((f) => h('li', { key: f }, h('button', { type: 'button', className: 'raw text-cta1-m' }, f, Icon('chevron-down', 16)))))),
                h('main', null,
                  h('div', { className: 'tools text-body1-s' }, h('span', null, '365 Products'), m ? h('button', { type: 'button', className: 'filt text-eyebrow1-m' }, 'Filter / Sort') : h('button', { type: 'button', className: 'raw sort' }, 'Sort By: Best Matches', Icon('caret-down', 24))),
                  h('div', { className: 'grid' }, cards),
                  h('div', { className: 'more' }, h(C.LoadMore, { shown: 12, total: 365 })))))),
          h('div', { className: 'fab' }, h(C.RoundButton, { icon: 'chat', label: 'Open shopping assistant' })),
          pdp && h(Product, { key: 'p' + pdp.id, bag: pdp, m, header, saved: !!saved[pdp.id], save: () => save(pdp.id), add, back: leave }),
          panel && h(Panel, { key: panel.id, bag: panel, titled: O.titled, out, close, saved, save, go, add }),
          toast && h('div', { className: 'say', role: 'status' }, h(C.Toast, { type: toast.type }, toast.text)),
          ptr && h('div', { className: 'ptr' + (ptr.press ? ' press' : '') + (ptr.finger ? ' finger' : ''), 'aria-hidden': true, style: { transform: 'translate(' + ptr.x + 'px,' + ptr.y + 'px)' } }, h('i'), h('svg', { width: 22, height: 28, viewBox: '0 0 22 28' }, h('path', { d: 'M2 1.5v20l5.2-4.7 3.4 8.2 3.6-1.5-3.4-8h7z', fill: '#000', stroke: '#fff', strokeWidth: 1.6, strokeLinejoin: 'round' }))))));
}

function App() {
  const [picked, setPicked] = useState(fromHash), [view, setView] = useState('both'), [box, setBox] = useState({ w: 1280, h: 800 });
  const [saved, setSaved] = useState({}), [bag, setBag] = useState(0), [held, setHeld] = useState(false), [run, setRun] = useState(0);
  const stage = useRef(), left = useRef(0), runs = useRef(0);
  useLayoutEffect(() => {
    const fit = () => setBox({ w: stage.current.clientWidth, h: stage.current.clientHeight });
    const ro = new ResizeObserver(fit); ro.observe(stage.current); fit(); return () => ro.disconnect();
  }, []);
  useEffect(() => { const f = () => { setRun(0); setPicked(fromHash()); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);

  const small = box.w < 600, now = small ? 'mobile' : view, both = now === 'both', desk = now !== 'mobile';
  /* Desktop-only options are not offered in the mobile view; the first option stands in until desktop is showing again. */
  const options = OPTIONS.filter((o) => desk || !o.desktopOnly), O = options.find((o) => o.id === picked) || options[0];
  const phone = now === 'mobile' || (both && !O.desktopOnly);
  /* Both devices stand on black with even padding and a wider gap between them. The phone takes the width it needs at full height, up to 30% of the window. */
  const pad = small ? 0 : box.w < 1000 ? 16 : 32, gap = pad * 2;
  const phoneW = Math.round(Math.min(box.w * .3, 390 * Math.min(1, (box.h - pad * 2) / 844)));

  const save = (id) => setSaved((s) => ({ ...s, [id]: !s[id] }));
  const play = () => { if (run) return setRun(0); setHeld(false); left.current = (desk ? 1 : 0) + (phone ? 1 : 0); setRun(++runs.current); };
  const done = () => { if (--left.current <= 0) setRun(0); };
  const choose = (id) => { setRun(0); setPicked(id); try { history.replaceState(null, '', '#option-' + id); } catch (e) { /* the hash is a convenience */ } };
  const common = { O, run, done, saved, save, bag, addToBag: () => setBag((n) => n + 1) };
  const strong = (t) => h('strong', { key: t }, t + ': ');

  return h(React.Fragment, null,
    h('header', { className: 'ctl' },
      h('h1', null, 'View similar prototype', h('span', null, 'Design concept for the women’s bags PLP')),
      h('div', { className: 'acts2' },
        h('div', { className: 'seg', role: 'group', 'aria-label': 'View' }, [['both', 'Side by side'], ['desktop', 'Desktop'], ['mobile', 'Mobile']].map(([d, t]) => h('button', { key: d, type: 'button', id: 'device-' + d, 'aria-pressed': now === d, onClick: () => { setRun(0); setView(d); } }, t))),
        desk && h('button', { type: 'button', id: 'hold', 'aria-pressed': held, onClick: () => { setRun(0); setHeld(!held); } }, 'Hold hover state'),
        h('button', { type: 'button', id: 'play', className: 'go', onClick: play }, run ? 'Stop demo' : 'Play demo')),
      h('div', { className: 'opts', role: 'group', 'aria-label': 'Design option' }, options.map((o) => h('button', { key: o.id, id: 'opt-' + o.id, type: 'button', 'aria-pressed': o.id === O.id, onClick: () => choose(o.id) }, h('b', null, o.id.toUpperCase()), (!desk && o.nameM) || o.name))),
      h('p', { className: 'note', 'aria-live': 'polite' }, held && desk ? [strong('First desktop card'), 'pointer over the card. ', strong('Second desktop card'), 'pointer over View Similar.']
        : !desk ? [strong('On tap'), 'the modal slides up from the bottom. Tap any View Similar button to try it.']
        : [strong(both ? 'Desktop' : 'On hover'), both ? 'on hover, ' : '', O.hover, both ? ' A click opens the side sheet. ' : ' ', both ? strong('Mobile') : strong('On click'), !both ? 'the side sheet slides in from the right.' : O.desktopOnly ? 'not offered for this option.' : 'a tap opens the modal.'])),
    h('div', { className: 'stage', ref: stage, style: { padding: pad, gap } },
      desk && h(Screen, { key: 'd' + O.id, ...common, m: false, held, lead: 0, style: { flex: '1 1 0' } }),
      phone && h(Screen, { key: 'm' + O.id, ...common, m: true, small, lead: both ? 2760 : 0, style: { flex: both ? '0 0 ' + phoneW + 'px' : '1 1 0' } }),
      both && !phone && h('div', { className: 'none', style: { flex: '0 0 ' + phoneW + 'px' } }, h('p', null, h('b', null, 'Option ' + O.id.toUpperCase() + ' is desktop only'), 'Options A, B, C, D and F have a mobile version.'))));
}
ReactDOM.createRoot(document.getElementById('app')).render(h(App));
}
