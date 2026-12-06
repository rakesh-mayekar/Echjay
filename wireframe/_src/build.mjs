// Echjay wireframe build. No dependencies: `node _src/build.mjs` from /wireframe.
// Components: ph (media placeholder), header, footer, crumbs, card, section helpers.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as D from './data.mjs';
const { P, L } = D;

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sectorLabel = (k) => D.sectorList.find((s) => s.key === k).label;
const bySlug = (s) => D.products.find((p) => p.slug === s);
const paras = (arr) => arr.map((t) => `<p>${t}</p>`).join('');

// ---------- components ----------
/** Flat grey media placeholder with a thin diagonal cross and a label. */
const ph = (label, ratio = '16/9', cls = '') => `<div class="ph ${cls}" style="aspect-ratio:${ratio}" role="img" aria-label="${esc(label)} placeholder"><svg class="ph__icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2"/><circle cx="8.5" cy="10" r="1.6"/><path d="m4 17.5 4.5-4.5 3.5 3.5 3-3 5 4.5"/></svg><span class="ph__label">${esc(label)}</span></div>`;
const chev = '<svg class="chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
const arrow = '<span class="arr" aria-hidden="true">→</span>';
const link = (r, href, text) => `<a class="tlink" href="${r}${href}">${text} ${arrow}</a>`;
const btn = (r, href, text, kind = 'primary') => `<a class="btn btn--${kind}" href="${r}${href}">${text}${kind === 'primary' ? ' <span class="btn__arr" aria-hidden="true">→</span>' : ''}</a>`;

function header(r, active) {
  const cur = (k) => (k === active ? ' aria-current="page"' : '');
  const items = D.nav.map((n) => n.children
    ? `<li class="dd${n.children.some((c) => c.key === active) ? ' is-current' : ''}"><button type="button" class="nav-a" aria-expanded="false" aria-controls="dd-${n.key}">${n.label} ${chev}</button>
        <ul class="dd__menu" id="dd-${n.key}">${n.children.map((c) => `<li><a href="${r}${c.href}"${cur(c.key)}>${c.label}</a></li>`).join('')}</ul></li>`
    : `<li><a class="nav-a" href="${r}${n.href}"${cur(n.key)}>${n.label}</a></li>`).join('');
  const mobile = D.nav.map((n) => n.children
    ? `<li><details${n.children.some((c) => c.key === active) ? ' open' : ''}><summary>${n.label} ${chev}</summary><ul>${n.children.map((c) => `<li><a href="${r}${c.href}"${cur(c.key)}>${c.label}</a></li>`).join('')}</ul></details></li>`
    : `<li><a href="${r}${n.href}"${cur(n.key)}>${n.label}</a></li>`).join('');
  return `<a class="skip" href="#main">Skip to content</a>
<div class="wf-bar"><span class="wf-bar__long">Wireframe for structure approval. Not final design.</span><span class="wf-bar__short">Wireframe. Not final design.</span> <a href="${r}sitemap.html">Page index</a></div>
<header class="hdr" data-hdr>
  <div class="wrap hdr__in">
    <a class="wordmark" href="${r}index.html" aria-label="Echjay home">ECHJAY</a>
    <nav class="nav" aria-label="Main"><ul>${items}</ul></nav>
    <a class="btn btn--primary hdr__cta" href="${r}enquire.html">Enquire <span class="btn__arr" aria-hidden="true">→</span></a>
    <button type="button" class="menu-btn" aria-expanded="false" aria-controls="drawer">Menu</button>
  </div>
  <div class="drawer" id="drawer" hidden>
    <nav aria-label="Mobile"><ul class="drawer__list"><li><a href="${r}index.html"${cur('home')}>Home</a></li>${mobile}</ul></nav>
    <a class="btn btn--primary btn--block" href="${r}enquire.html">Enquire</a>
  </div>
</header>`;
}

function footer(r) {
  const col = (t, ls) => `<div><h2 class="ftr__h">${t}</h2><ul>${ls.map(([a, h]) => `<li><a href="${r}${h}">${a}</a></li>`).join('')}</ul></div>`;
  return `<footer class="ftr">
  <div class="wrap ftr__grid">
    <div class="ftr__brand"><a class="wordmark" href="${r}index.html" aria-label="Echjay home">ECHJAY</a><p class="ftr__tag">${D.glance.headline}</p><p>Echjay Industries Pvt. Ltd.</p></div>
    ${col('Company', [['About Echjay', 'about.html'], ['Facilities', 'facilities.html'], ['Quality', 'quality.html'], ['Sustainability', 'sustainability.html'], ['Awards & Recognition', 'awards.html']])}
    ${col('Sectors & Products', [['Sectors Overview', 'sectors.html'], ['Automotive', 'automotive.html'], ['Non-Automotive', 'non-automotive.html'], ['Products', 'products.html']])}
    ${col('Careers', [['Life at Echjay', 'life-at-echjay.html'], ['Join Echjay', 'join-echjay.html'], ['Enquire', 'enquire.html']])}
    <div><h2 class="ftr__h">Contact</h2><address>${P('Head office address pending')}<br>${P('Plant address pending')}<br>${P('Phone pending')}<br>${P('Email pending')}</address></div>
  </div>
  <div class="wrap ftr__base"><p>© ${P('Year')} Echjay Industries Pvt. Ltd.</p><p>${P('Legal links pending')}</p><p><a href="${r}sitemap.html">Page index</a></p></div>
</footer>`;
}

const crumbs = (r, trail) => `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol><li><a href="${r}index.html">Home</a></li>${trail.map(([t, h], i) => i === trail.length - 1 ? `<li><span aria-current="page">${t}</span></li>` : `<li><a href="${r}${h}">${t}</a></li>`).join('')}</ol></nav>`;

const card = (r, p, h = 'h3') => `<article class="pcard" data-sectors="${p.sectors.join(' ')}" data-name="${esc(p.name.toLowerCase())}">
  ${ph('Product Image', '4/3')}
  <${h} class="pcard__name"><a href="${r}products/${p.slug}.html">${esc(p.name)}</a></${h}>
  <p class="pcard__meta">${p.sectors.map(sectorLabel).join(', ')}</p>
  <span class="pcard__cta" aria-hidden="true">View Product ${arrow}</span>
</article>`;

/** Master banner: full-screen slider. slides: [{ h, p, actions }]. First slide carries the page h1. */
const masterBanner = (slides, card = '') => `<section class="mb" aria-roledescription="carousel" aria-label="Master banner" data-mb>
  <div class="mb__slides" aria-live="off">
    ${slides.map((sl, i) => `<div class="mb__slide${i === 0 ? ' is-on' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${slides.length}" id="mb-${i + 1}"${i ? ' aria-hidden="true"' : ''}>
      ${ph(`Hero Media: Slide ${i + 1} (full-screen image)`, 'auto', 'mb__ph')}
      <div class="wrap mb__content">
        <p class="eyebrow">${sl.eyebrow || `${String(i + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`}</p>
        ${i === 0 ? `<h1>${sl.h}</h1>` : `<h2 class="mb__h">${sl.h}</h2>`}
        <p class="lead">${sl.p}</p>
        <div class="actions">${sl.actions}</div>
      </div>
    </div>`).join('')}
  </div>
  ${card}
  <div class="wrap mb__ctrl">
    <div class="mb__dots">${slides.map((_, i) => `<button type="button" class="mb__dot" aria-label="Go to slide ${i + 1}" aria-controls="mb-${i + 1}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('')}</div>
    <div class="mb__btns">
      <button type="button" class="mb__btn" data-mb-pause aria-label="Pause slideshow">Pause</button>
      <button type="button" class="mb__btn mb__btn--icon" data-mb-prev aria-label="Previous slide">←</button>
      <button type="button" class="mb__btn mb__btn--icon" data-mb-next aria-label="Next slide">→</button>
    </div>
  </div>
</section>`;

const intro = (title, body, { h = 'h2', cls = '' } = {}) => `<div class="intro ${cls}"><${h}>${title}</${h}><div class="intro__body">${body}</div></div>`;
const figures = (arr, cls = '') => `<dl class="figs ${cls}">${arr.map(([n, l]) => `<div><dt>${n ?? P('pending')}</dt><dd>${l}</dd></div>`).join('')}</dl>`;
const asteriskNote = `<p class="note">* ${P('Footnote for asterisked figures pending')}</p>`;
/** Inner page header. With media: full-width banner with a title card. Without: compact grey band. */
const pageHead = (title, lead = '', media = '') => media
  ? `<section class="pb"><div class="pb__media">${media}</div><div class="wrap pb__in"><div class="pb__card"><h1>${title}</h1>${lead ? `<div class="lead">${lead}</div>` : ''}</div></div></section>`
  : `<section class="phead phead--band"><div class="wrap"><h1>${title}</h1>${lead ? `<div class="lead">${lead}</div>` : ''}</div></section>`;
const heroBand = (label) => `<div class="wrap">${ph(label, '21/8', 'ph--hero')}</div>`;
const enquiryCta = (r, heading = 'Have a requirement to discuss?', href = 'enquire.html') => `<section class="sec ctaw"><div class="wrap cta cta--panel"><div><h2>${heading}</h2><p>${L('Lorem ipsum dolor sit amet, consectetur adipiscing elit.')}</p></div><div class="cta__act">${btn(r, href, 'Enquire')}${btn(r, 'products.html', 'View Products', 'secondary')}</div></div></section>`;

function page({ file, title, active, body, r = '', full = false }) {
  body = body.replace(/<nav class="crumbs wrap"([\s\S]*?<\/nav>)\s*<section class="pb"><div class="pb__media">([\s\S]*?<\/div>)<\/div><div class="wrap pb__in">/,
    (_, nav, media) => `<section class="pb"><div class="pb__media">${media}</div><div class="wrap pb__in"><nav class="crumbs"${nav}`);
  const hero = /^\s*<section class="(mb|pb)"/.test(body);
  const cls = [full && 'page--full', hero && 'has-hero'].filter(Boolean).join(' ');
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Echjay wireframe</title>
<meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Open+Sans:wght@400;600&family=Inconsolata:wght@500&display=swap">
<link rel="stylesheet" href="${r}css/wf.css">
<script src="${r}js/wf.js" defer></script>
</head>
<body${cls ? ` class="${cls}"` : ''}>
${header(r, active)}
<main id="main">
${body}
</main>
${footer(r)}
</body>
</html>
`;
  const out = join(ROOT, file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

/** Stats row without boxes: [[figure, label]] */
const stats = (arr, cls = '') => `<dl class="stats ${cls}">${arr.map(([n, l]) => `<div><dt>${n ?? P('pending')}</dt><dd>${l}</dd></div>`).join('')}</dl>`;
/** Capability cards with image, used where capabilities need presence (Sectors Overview). */
const capCards = (r) => `<ul class="capcards">${D.capabilities.map((c) => `<li><a href="${r}facilities.html#${c.key}">${ph('Capability Image', '4/3')}<span class="capcards__l">${c.letter}</span><h3>${c.name}</h3><p>${first(c.intro)}</p><span class="tlink" aria-hidden="true">View ${arrow}</span></a></li>`).join('')}</ul>`;
/** Numbered list rows with hairlines: [[title, html]] */
const nlist = (items, cls = '') => `<ol class="nlist ${cls}">${items.map(([t, d], i) => `<li><span class="nlist__n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><div class="nlist__d">${d}</div></li>`).join('')}</ol>`;
const first = (t) => (t.match(/^.*?\.(?=\s|$)/) || [t])[0];

/** Impact slider: full-screen crossfade slides. slides: [{ fig, title, cap, text, href, cta, img }] */
const impactSlider = (id, label, slides) => `<section class="imp" id="${id}" aria-roledescription="carousel" aria-label="${esc(label)}" data-imp>
  ${slides.map((sl, i) => `<div class="imp__slide${i === 0 ? ' is-on' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${slides.length}"${i ? ' aria-hidden="true"' : ''}>
    ${ph(sl.img, 'auto', 'imp__ph')}
    <div class="wrap imp__in">
      <div class="imp__top"><span class="imp__fig">${sl.fig}</span><div class="imp__meta"><h3>${sl.title}</h3><p>${sl.cap}</p></div></div>
      <div class="imp__bottom"><p class="imp__text">${sl.text}</p>${link('', sl.href, sl.cta)}</div>
    </div>
  </div>`).join('')}
  <div class="wrap imp__ctrl"><span class="imp__count" aria-live="polite">01 / ${String(slides.length).padStart(2, '0')}</span><div class="imp__btns"><button type="button" data-imp-prev aria-label="Previous slide">←</button><button type="button" data-imp-next aria-label="Next slide">→</button></div></div>
</section>`;

// ================= PAGES =================
const auto = D.products.filter((p) => p.sectors.includes('automotive'));
const non = D.products.filter((p) => p.sectors.includes('non-automotive'));
const emer = D.products.filter((p) => p.sectors.includes('emerging'));
const capNav = (r) => `<ul class="caprow">${D.capabilities.map((c) => `<li><a href="${r}facilities.html#${c.key}"><span class="caprow__l">${c.letter}</span>${c.name}</a></li>`).join('')}</ul>`;

// HOME (v6: section patterns from the client's reference board, content from the sheet)
const eyebrow = (t, cls = '') => `<span class="eyebrow ${cls}">${t}</span>`;
const pin = '<svg class="pin-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
const dot = '<span class="fx__ic" aria-hidden="true"></span>';
/** Feature card: image with tags over it, then icon + title + text (reference: "Data-Driven" cards) */
const fx = (href, img, tags, title, text) => `<a class="fx" href="${href}">
  <div class="fx__media">${ph(img, '16/10')}<ul class="fx__tags">${tags.map((t) => `<li>${t}</li>`).join('')}</ul></div>
  <div class="fx__body"><h3>${dot}${title}</h3><p>${text}</p><span class="tlink" aria-hidden="true">Explore ${arrow}</span></div>
</a>`;
const homeStats = [['50+', 'Expertise', D.numbers[0][1]], ['3', 'Leadership', D.numbers[1][1]], ['2,000+', 'Workforce', D.numbers[2][1]], ['9,000 MT', 'Capacity', D.numbers[4][1]]];
const lifeValues = [D.values[4], D.values[3], D.values[5]];

page({ file: 'index.html', active: 'home', title: 'Home', body: `
${masterBanner([
  { eyebrow: 'Steel forgings &amp; precision-machined components', h: D.glance.headline, p: D.glance.paras[0], actions: btn('', 'products.html', 'Explore Products') + btn('', 'sectors.html', 'Sectors & Capabilities', 'secondary') },
  { eyebrow: 'Automotive', h: D.automotive.title, p: D.automotive.short, actions: btn('', 'automotive.html', 'Explore Automotive') + btn('', 'products.html?sector=automotive', 'Automotive Products', 'secondary') },
  { eyebrow: 'Non-Automotive', h: D.nonAutomotive.title, p: D.nonAutomotive.short, actions: btn('', 'non-automotive.html', 'Explore Non-Automotive') + btn('', 'products.html?sector=non-automotive', 'Non-Automotive Products', 'secondary') },
], `<a class="mb__card" href="about.html">${ph('Plant Image', '4/3', 'mb__card-ph')}<span class="mb__card-t"><strong>${D.numbers[0][0]}</strong><span>${D.numbers[0][1]}</span></span></a>`)}

<section class="sec hi">
  <div class="wrap hi__grid">
    <div class="hi__l">
      <h2>Over five decades of manufacturing</h2>
      <div class="hi__foot"><p>${D.glance.paras[1]}</p>${btn('', 'about.html', 'About Echjay')}</div>
    </div>
    <dl class="hi__stats">${homeStats.map(([n, chip, l]) => `<div><dt>${n}</dt><dd><span class="chip">${chip}</span><span class="hi__l2">${l}</span></dd></div>`).join('')}</dl>
  </div>
  <div class="wrap"><p class="note">* ${P('Footnote for asterisked figures pending')}</p></div>
</section>

<section class="sec reach" aria-labelledby="reach-h">
  <div class="wrap">
    <div class="reach__head">${eyebrow('Plant Locations')}<h2 id="reach-h">${D.facilities.plantsTitle}</h2><p>${D.facilities.plantsIntro}</p></div>
    <div class="dmap" role="img" aria-label="Dotted world map placeholder: plant locations and export markets"><span class="dmap__label">Dotted world map · export markets ${P('pending')}</span></div>
    <ul class="reach__list">${D.facilities.plants.map((p) => { const [n, place] = p.name.split(' – '); return `<li><a href="facilities.html#plants">${pin}<span><strong>${place}</strong><span>${n}${p.tag ? ` · ${p.tag}` : ''}</span></span></a></li>`; }).join('')}</ul>
  </div>
</section>

<section class="sec sec--surface sec--full" aria-labelledby="sectors-h">
  <div class="wrap">
    <div class="sec__head"><div>${eyebrow('Sectors &amp; Capabilities')}<h2 id="sectors-h">Sectors we serve</h2></div>${link('', 'sectors.html', 'Sectors Overview')}</div>
    <div class="fx2">
      ${fx('automotive.html', 'Automotive Image', ['HCV', 'MCV', 'LCV'], 'Automotive', D.automotive.short)}
      ${fx('non-automotive.html', 'Non-Automotive Image', [...D.nonAutomotive.industries.slice(0, 2).map((i) => i[0]), `+${D.nonAutomotive.industries.length - 2} industries`], 'Non-Automotive', D.nonAutomotive.short)}
    </div>
  </div>
</section>

<section class="sec sec--tight" aria-labelledby="products-h">
  <div class="wrap">
    <div class="sec__head"><h2 id="products-h">Products</h2>${btn('', 'products.html', 'View All Products', 'secondary')}</div>
    <ul class="pstrip">${D.featured.map((sl) => { const p = bySlug(sl); return `<li><a href="products/${p.slug}.html">${ph('Product Image', '4/3')}<h3>${esc(p.name)}</h3><span class="pill">View <span class="pill__dot" aria-hidden="true"></span></span></a></li>`; }).join('')}</ul>
  </div>
</section>

<section class="capgrid" aria-labelledby="cap-h">
  ${ph('Capabilities Image: full-bleed', 'auto', 'capgrid__ph')}
  <ul class="capgrid__cells">
    <li class="capgrid__intro">${eyebrow('Capabilities')}<h2 id="cap-h">${D.facilities.capTitle}</h2>${link('', 'facilities.html#capabilities', 'All capabilities')}</li>
    ${D.capabilities.map((c) => `<li><a href="facilities.html#${c.key}"><span class="capgrid__l">${c.letter}</span><h3>${c.name}</h3><p>${first(c.intro)}</p><span class="capgrid__arr" aria-hidden="true">↗</span></a></li>`).join('')}
  </ul>
</section>

<section class="sec" aria-labelledby="fq-h">
  <div class="wrap">
    <div class="sec__head"><div>${eyebrow('Infrastructure')}<h2 id="fq-h">Facilities &amp; Quality</h2></div></div>
    <div class="fx2">
      ${fx('facilities.html', 'Facility Image', [`${D.facilities.figures[1][0]} workforce`, `${D.facilities.figures[3][0]} forging technologies`], 'Facilities', D.facilities.paras[0])}
      ${fx('quality.html', 'Inspection Image', ['Metallurgical testing', 'NDT', 'Metrology'], 'Quality', first(D.capabilities[4].intro))}
    </div>
  </div>
</section>

${impactSlider('sustainability-slider', 'Sustainability', [
  { fig: D.sustainability.figures[0][0], title: D.sustainability.initiatives[0][0], cap: D.sustainability.figures[0][1], text: D.sustainability.initiatives[0][1][0], href: 'sustainability.html', cta: 'Explore Sustainability', img: 'Sustainability Image: renewable energy' },
  { fig: D.sustainability.figures[1][0], title: D.sustainability.timeline[0][1], cap: D.sustainability.figures[1][1], text: D.sustainability.timeline[0][2], href: 'sustainability.html#journey', cta: 'Our Sustainability Journey', img: 'Sustainability Image: wind energy' },
  { fig: D.sustainability.figures[2][0], title: D.sustainability.timeline[3][1], cap: D.sustainability.figures[2][1], text: D.sustainability.timeline[3][2], href: 'sustainability.html#journey', cta: 'Our Sustainability Journey', img: 'Sustainability Image: rooftop solar' },
  { fig: D.sustainability.figures[3][0], title: D.sustainability.initiatives[1][0], cap: D.sustainability.figures[3][1], text: D.sustainability.initiatives[1][1][0], href: 'sustainability.html#initiatives', cta: 'Our Sustainability Initiatives', img: 'Sustainability Image: rainwater harvesting' },
])}

<section class="sec life" aria-labelledby="life-h">
  <div class="wrap">
    <div class="collage" role="img" aria-label="Photo collage placeholder: teams, shop floor and workplace">${Array.from({ length: 12 }, (_, i) => `<span class="collage__t collage__t--${i + 1}"><svg class="ph__icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2"/><circle cx="8.5" cy="10" r="1.6"/><path d="m4 17.5 4.5-4.5 3.5 3.5 3-3 5 4.5"/></svg></span>`).join('')}</div>
    <div class="life__head">${eyebrow('Life at Echjay', 'eyebrow--chip')}<h2 id="life-h">A dedicated workforce of ${D.numbers[2][0]}<span>guided by ${D.numbers[1][0].replace('3', 'three')} generations of family leadership</span></h2></div>
    <ul class="life__vals">${lifeValues.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul>
    <div class="actions actions--center">${btn('', 'life-at-echjay.html', 'Life at Echjay')}${btn('', 'join-echjay.html', 'Join Echjay', 'secondary')}</div>
  </div>
</section>

<section class="sec sec--surface" aria-labelledby="aw-h">
  <div class="wrap">
    <div class="sec__head"><div>${eyebrow('Recognition')}<h2 id="aw-h">Awards &amp; Recognition</h2></div>${link('', 'awards.html', 'View Awards')}</div>
    <ul class="stag">${[1, 2, 3, 4].map((n) => `<li><a href="awards.html">${ph('Award Image', n % 2 ? '4/5' : '1/1')}<h3>${P('Award title')}</h3><p class="stag__y">${P('Year')}</p></a></li>`).join('')}</ul>
  </div>
</section>
${enquiryCta('')}` });

// ABOUT (sheet sections 01–06 in their approved order)
const aboutNav = [['glance', 'At a Glance'], ['vision', 'Vision, Mission & Values'], ['leadership', 'Leadership'], ['journey', 'Journey'], ['sustainability', 'Sustainability'], ['csr', 'CSR']];
page({ file: 'about.html', active: 'about', title: 'About Echjay', body: `
${crumbs('', [['About Echjay', '']])}
${pageHead('About Echjay', `<p>${D.glance.headline}</p>`, ph('Page Banner Image', 'auto'))}
<nav class="subnav subnav--center" aria-label="On this page"><div class="wrap"><ul>${aboutNav.map(([id, t], i) => `<li><a href="#${id}">0${i + 1} ${t}</a></li>`).join('')}</ul></div></nav>

<section class="sec" id="glance">
  <div class="wrap">
    <p class="kicker">01 At a Glance &amp; Our Story</p>
    <div class="split split--text">
      <h2>${D.glance.headline}</h2>
      <div class="prose">${paras(D.glance.paras)}</div>
    </div>
    <h3 class="small-h">Echjay in Numbers</h3>
    ${stats(D.numbers, 'stats--6')}
    ${asteriskNote}
    <h3 class="small-h">What Sets Us Apart</h3>
    <ul class="grid3 tiles">${D.apart.map(([t, d]) => `<li><span class="icon-ph" aria-hidden="true"></span><h4>${t}</h4><p>${d}</p></li>`).join('')}</ul>
    <div class="split mt-xl">
      ${ph('Manufacturing Image', '4/3')}
      <div><h3>${D.legacy.title}</h3><div class="prose">${paras(D.legacy.paras)}</div></div>
    </div>
  </div>
</section>

<section class="sec sec--alt" id="vision">
  <div class="wrap">
    <p class="kicker">02 Vision, Mission &amp; Core Values</p>
    <div class="callout">
      ${ph('Vision Image', 'auto', 'callout__ph')}
      <div class="callout__panel">
        <div><h2>Our Vision</h2><p class="lead">${D.vision}</p></div>
        <div><h2>Our Mission</h2><p>${D.mission}</p></div>
      </div>
    </div>
    <h3 class="small-h">Our Core Values</h3>
    <p>${D.valuesIntro}</p>
    <ol class="grid3 numbered">${D.values.map(([t, d]) => `<li><h4>${t}</h4><p>${d}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="sec" id="leadership">
  <div class="wrap">
    <p class="kicker">03 Leadership</p>
    <div class="split split--text"><h2>${D.leadership.title}</h2><div class="prose">${paras(D.leadership.paras)}</div></div>
    <h3 class="small-h">Meet Our Leadership</h3>
    <ul class="people">${D.leadership.people.map(([n, role]) => `<li>${ph('Portrait', '4/5')}<h4>${n}</h4><p>${role ?? P('Designation to be shared')}</p></li>`).join('')}</ul>
    <div class="split split--text mt-xl"><h3>Our Leadership Philosophy</h3><div class="prose">${paras(D.leadership.philosophy)}</div></div>
  </div>
</section>

<section class="sec sec--alt" id="journey">
  <div class="wrap">
    <p class="kicker">04 Our Journey &amp; Timeline</p>
    <div class="split split--text"><h2>${D.journeyIntro.title}</h2><div class="prose">${paras(D.journeyIntro.paras)}</div></div>
    <div class="htl__head"><h3 class="small-h">Our Milestones</h3><div class="htl__nav" data-htl-nav><button type="button" data-prev aria-label="Earlier milestones">←</button><button type="button" data-next aria-label="Later milestones">→</button></div></div>
    <ol class="htl" data-htl tabindex="0" aria-label="Our milestones, scrolls sideways">${D.milestones.map(([y, t, d, flag]) => `<li><span class="htl__y">${y}</span><span class="htl__dot" aria-hidden="true"></span><h4>${t}</h4><p>${d}</p>${flag ? `<p class="note">${P(flag)}</p>` : ''}</li>`).join('')}</ol>
  </div>
</section>

<section class="sec" id="sustainability">
  <div class="wrap">
    <p class="kicker">05 Sustainability</p>
    <div class="split split--text"><h2>${D.sustainability.title}</h2><div class="prose"><p>${D.sustainability.paras[0]}</p><p>${D.sustainability.paras[1]}</p>${link('', 'sustainability.html', 'View Sustainability')}</div></div>
    ${stats(D.sustainability.figures, 'stats--4')}
    ${asteriskNote}
  </div>
</section>

<section class="sec sec--alt" id="csr">
  <div class="wrap">
    <p class="kicker">06 Corporate Social Responsibility</p>
    <div class="split split--text"><h2>${D.csr.title}</h2><div class="prose">${paras(D.csr.paras)}</div></div>
    <div class="split mt-xl">
      ${ph('Hospital Image', '4/3')}
      <div><p class="small-h">${D.csr.trust}</p><h3>${D.csr.trustTitle}</h3><div class="prose">${paras(D.csr.trustParas)}</div></div>
    </div>
    ${stats(D.csr.figures, 'stats--4')}
  </div>
</section>
${enquiryCta('')}` });

// SECTORS OVERVIEW
page({ file: 'sectors.html', full: true, active: 'sectors', title: 'Sectors Overview', body: `
${crumbs('', [['Sectors & Capabilities', 'sectors.html'], ['Sectors Overview', '']])}
${pageHead('Sectors Overview', paras(D.sectorOverview), ph('Page Banner Image', 'auto'))}
<section class="sec sec--flush">
  <div class="wrap duo">
    <a class="block block--big" href="automotive.html">${ph('Manufacturing Image', '4/3')}<h2>Automotive</h2><p>HCV / MCV / LCV</p><p>${D.automotive.short}</p><span class="tlink" aria-hidden="true">Explore Automotive ${arrow}</span></a>
    <a class="block block--big" href="non-automotive.html">${ph('Manufacturing Image', '4/3')}<h2>Non-Automotive</h2><p>${D.nonAutomotive.industries.length} industries</p><p>${D.nonAutomotive.short}</p><span class="tlink" aria-hidden="true">Explore Non-Automotive ${arrow}</span></a>
  </div>
</section>
<section class="sec sec--alt">
  <div class="wrap">
    <div class="sec__head"><h2>Capabilities</h2>${link('', 'facilities.html', 'View Facilities')}</div>
    <p class="lead">${D.facilities.capTitle}</p>
    ${capCards('')}
  </div>
</section>
<section class="sec" id="emerging">
  <div class="wrap">
    <div class="split split--text"><h2>${D.emerging.title}</h2><div class="prose">${paras(D.emerging.paras)}</div></div>
    <h3 class="small-h">Areas of Focus</h3>
    <ul class="grid4 tiles">${D.emerging.areas.map(([t, d]) => `<li><h4>${t}</h4><p>${d}</p></li>`).join('')}</ul>
    <h3 class="small-h">Emerging Product Capabilities</h3>
    <ul class="chips">${emer.map((p) => `<li><a href="products/${p.slug}.html">${p.name}</a></li>`).join('')}</ul>
  </div>
</section>
<section class="sec sec--alt sec--tight"><div class="wrap cta"><div><h2>Browse the product catalogue</h2><p>${D.products.length} product families across all sectors.</p></div><div class="cta__act">${btn('', 'products.html', 'View All Products')}</div></div></section>` });

// AUTOMOTIVE
page({ file: 'automotive.html', full: true, active: 'automotive', title: 'Automotive', body: `
${crumbs('', [['Sectors & Capabilities', 'sectors.html'], ['Automotive', '']])}
${pageHead(D.automotive.title, `<p>${D.automotive.intro}</p>`, ph('Page Banner Image', 'auto'))}
<section class="sec">
  <div class="wrap">
    <div class="split apps-split">
      ${ph('Application Image: commercial vehicles', '4/3')}
      <div><h2>Applications</h2>${nlist(D.automotive.classes.map(([t, d]) => [t, `<p>${d}</p>`]), 'nlist--compact')}</div>
    </div>
  </div>
</section>
<section class="sec sec--alt">
  <div class="wrap">
    <div class="sec__head"><h2>Product Portfolio</h2>${btn('', 'products.html?sector=automotive', 'Explore Automotive Products', 'secondary')}</div>
    <div class="grid4">${auto.map((p) => card('', p)).join('')}</div>
  </div>
</section>
${enquiryCta('', 'Enquire about automotive components', 'enquire.html?sector=automotive')}` });

// NON-AUTOMOTIVE
page({ file: 'non-automotive.html', full: true, active: 'non-automotive', title: 'Non-Automotive', body: `
${crumbs('', [['Sectors & Capabilities', 'sectors.html'], ['Non-Automotive', '']])}
${pageHead(D.nonAutomotive.title, `<p>${D.nonAutomotive.intro}</p>`, ph('Page Banner Image', 'auto'))}
<section class="sec">
  <div class="wrap">
    <h2>Industries We Serve</h2>
    <ul class="grid4 apps">${D.nonAutomotive.industries.map(([t, d]) => `<li>${ph('Application Image', '4/3')}<h3>${t}</h3><p>${d}</p></li>`).join('')}</ul>
  </div>
</section>
<section class="sec sec--alt">
  <div class="wrap">
    <div class="sec__head"><h2>Product Portfolio</h2>${btn('', 'products.html?sector=non-automotive', 'Explore Non-Automotive Products', 'secondary')}</div>
    <div class="grid4">${non.map((p) => card('', p)).join('')}</div>
  </div>
</section>
${enquiryCta('', 'Enquire about non-automotive components', 'enquire.html?sector=non-automotive')}` });

// PRODUCT LISTING
page({ file: 'products.html', active: 'products', title: 'Products', body: `
${crumbs('', [['Products', '']])}
${pageHead('Products', `<p>${L('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.')}</p>`)}
<section class="sec sec--flush">
  <div class="wrap catalog" data-catalog>
    <button type="button" class="btn btn--secondary filter-btn" aria-expanded="false" aria-controls="filters">Filters</button>
    <form class="filters" id="filters" role="search" aria-label="Filter products">
      <div class="field"><label for="q">Search</label><input id="q" name="q" type="search" placeholder="Product name"></div>
      <fieldset class="field"><legend>Sector</legend>
        <label class="opt"><input type="radio" name="sector" value="" checked> All sectors</label>
        ${D.sectorList.map((s) => `<label class="opt"><input type="radio" name="sector" value="${s.key}"> ${s.label}</label>`).join('')}
      </fieldset>
      <fieldset class="field"><legend>Category</legend><p class="note">${P('Category filter pending: product categories not yet supplied')}</p></fieldset>
      <button type="reset" class="btn btn--secondary btn--block">Reset filters</button>
    </form>
    <div class="catalog__res">
      <p class="count" role="status" data-count>${D.products.length} products</p>
      <div class="grid3" data-grid>${D.products.map((p) => card('', p, 'h2')).join('')}</div>
      <div class="empty" data-empty hidden><h2>No products match your filters</h2><p>Try a different name or reset the filters.</p><button type="button" class="btn btn--secondary" data-reset>Reset filters</button></div>
    </div>
  </div>
</section>` });

// PRODUCT DETAIL (one template)
for (const p of D.products) {
  const r = '../';
  const related = D.products.filter((q) => q.slug !== p.slug && q.sectors.some((s) => p.sectors.includes(s))).slice(0, 3);
  page({ file: `products/${p.slug}.html`, r, active: 'products', title: p.name, body: `
${crumbs(r, [['Products', 'products.html'], [p.name, '']])}
<section class="sec sec--flush">
  <div class="wrap pdp">
    <div class="pdp__media" data-gallery>
      ${ph('Product Image', '4/3', 'pdp__main')}
      <div class="thumbs" role="group" aria-label="Product views">${[1, 2, 3, 4].map((i) => `<button type="button" class="thumb" aria-pressed="${i === 1}" aria-label="View ${i}">${ph('View ' + i, '1/1')}</button>`).join('')}</div>
    </div>
    <div class="pdp__info">
      <p class="pdp__sector">${p.sectors.map((s) => `<a href="${r}products.html?sector=${s}">${sectorLabel(s)}</a>`).join(' / ')}</p>
      <h1>${esc(p.name)}</h1>
      <p class="lead">${P('Product description to be supplied (max. two sentences)')}</p>
      <div class="actions">${btn(r, `enquire.html?product=${p.slug}`, 'Enquire About This Product')}</div>
      <h2 class="small-h">Applications</h2>
      <p>${P('Applications pending')}</p>
      <h2 class="small-h">Specifications</h2>
      <table class="spec"><caption class="visually-hidden">Specifications for ${esc(p.name)}</caption><tbody>
        ${['Material', 'Weight range', 'Size range', 'Process', 'Finish'].map((k) => `<tr><th scope="row">${k}</th><td>${P('Specification pending')}</td></tr>`).join('')}
      </tbody></table>
      <p class="note">Field list to be confirmed. Rows without supplied data will be hidden on the live site. Datasheet download appears here only if a file is supplied.</p>
    </div>
  </div>
</section>
<section class="sec sec--alt">
  <div class="wrap">
    <div class="sec__head"><h2>Related Products</h2>${link(r, 'products.html', 'View All Products')}</div>
    <div class="grid3">${related.map((q) => card(r, q)).join('')}</div>
  </div>
</section>` });
}

// FACILITIES
page({ file: 'facilities.html', active: 'facilities', title: 'Facilities', body: `
${crumbs('', [['Facilities', '']])}
${pageHead('Facilities Overview', `<p>${D.facilities.title}</p>`, ph('Page Banner Image: facility', 'auto'))}
<nav class="subnav" aria-label="On this page"><div class="wrap"><ul><li><a href="#overview">Overview</a></li><li><a href="#plants">Plant Locations</a></li><li><a href="#capabilities">Capabilities</a></li><li><a href="#gallery">Gallery</a></li></ul></div></nav>
<section class="sec" id="overview"><div class="wrap"><div class="split split--text"><h2>${D.facilities.title}</h2><div class="prose">${paras(D.facilities.paras)}</div></div>${stats(D.facilities.figures, 'stats--4')}</div></section>
<section class="sec sec--alt" id="plants">
  <div class="wrap">
    <p class="kicker">Plant Locations</p>
    <div class="split split--text"><h2>${D.facilities.plantsTitle}</h2><div class="prose"><p>${D.facilities.plantsIntro}</p></div></div>
    <ul class="plants">${D.facilities.plants.map((pl) => `<li class="plant">${ph('Facility Image', '16/10')}<div><h3>${pl.name}</h3>${pl.tag ? `<p class="tag">${pl.tag}</p>` : ''}<p>${pl.text}</p><h4 class="small-h">Key highlights</h4><ul class="bullets">${pl.points.map((x) => `<li>${x}</li>`).join('')}</ul></div></li>`).join('')}</ul>
  </div>
</section>
<section class="sec" id="capabilities">
  <div class="wrap">
    <p class="kicker">Manufacturing Capabilities</p>
    <div class="split split--text"><h2>${D.facilities.capTitle}</h2><div class="prose"><p>${D.facilities.capIntro}</p></div></div>
  </div>
</section>
${D.capabilities.map((c, i) => `<section class="sec${i % 2 === 0 ? ' sec--alt' : ''}" id="${c.key}">
  <div class="wrap split${i % 2 ? ' split--flip' : ''}">
    ${ph('Facility Image', '4/3')}
    <div>
      <h2>${c.letter}. ${c.name}</h2>
      <p>${c.intro}</p>
      ${c.table ? `<table class="spec spec--wide"><thead><tr><th scope="col">Technology</th><th scope="col">Capabilities</th></tr></thead><tbody>${c.table.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table>` : ''}
      <h3 class="small-h">${c.listTitle}</h3>
      <ul class="bullets bullets--2">${c.list.map((x) => `<li>${x}</li>`).join('')}</ul>
      ${c.note ? `<p class="mt">${c.note}</p>` : ''}
    </div>
  </div>
</section>`).join('')}
<section class="sec" id="gallery">
  <div class="wrap">
    <h2>Gallery</h2>
    <div class="gallery">${ph('Facility Image', '16/9', 'g-wide')}${ph('Facility Image', '4/3')}${ph('Facility Image', '4/3')}${ph('Facility Image', '16/9', 'g-wide')}</div>
  </div>
</section>
${enquiryCta('')}` });

// QUALITY (approved structure: policy, certifications, testing facilities)
page({ file: 'quality.html', active: 'quality', title: 'Quality', body: `
${crumbs('', [['Quality', '']])}
${pageHead('Quality', `<p>${D.capabilities[4].intro}</p>`, ph('Page Banner Image: inspection', 'auto'))}
<nav class="subnav" aria-label="On this page"><div class="wrap"><ul><li><a href="#policy">Quality Policy</a></li><li><a href="#certifications">Certifications</a></li><li><a href="#testing">Testing Facilities</a></li></ul></div></nav>
<section class="sec" id="policy">
  <div class="wrap">
    <h2>Quality Policy</h2>
    <ol class="grid3 numbered">
      <li><h3>Our Quality Commitment</h3><p>${P('Approved policy wording to be supplied')}</p></li>
      <li><h3>Quality Objectives</h3><p>${P('Approved objectives list to be supplied')}</p></li>
      <li><h3>Quality Assurance &amp; Management Systems</h3><p>${P('Approved wording to be supplied')}</p></li>
    </ol>
  </div>
</section>
<section class="sec sec--alt" id="certifications">
  <div class="wrap">
    <h2>Certifications</h2>
    <p class="note">Template slots. One card per supplied certificate; names and count pending.</p>
    <ul class="grid4 certs">${[1, 2, 3, 4].map(() => `<li>${ph('Certificate', '3/4')}<h3>${P('Certificate name pending')}</h3><span class="tlink tlink--off">Download PDF ${P('file pending')}</span></li>`).join('')}</ul>
  </div>
</section>
<section class="sec" id="testing">
  <div class="wrap split">
    ${ph('Inspection Image', '4/3')}
    <div>
      <h2>Testing Facilities</h2>
      <p>${D.capabilities[4].intro}</p>
      <ul class="bullets bullets--2">${D.capabilities[4].list.map((x) => `<li>${x}</li>`).join('')}</ul>
    </div>
  </div>
  <div class="wrap gallery mt-xl">${ph('Inspection Image', '4/3')}${ph('Inspection Image', '4/3')}${ph('Inspection Image', '4/3')}</div>
</section>
${enquiryCta('')}` });

// SUSTAINABILITY (dedicated page; content from sheet section 05)
page({ file: 'sustainability.html', active: 'sustainability', title: 'Sustainability', body: `
${crumbs('', [['Sustainability', '']])}
${pageHead('Sustainability', `<p>${D.sustainability.title}</p>`, ph('Page Banner Image: renewable energy', 'auto'))}
<nav class="subnav subnav--center" aria-label="On this page"><div class="wrap"><ul><li><a href="#approach">Our Approach</a></li><li><a href="#initiatives">Initiatives</a></li><li><a href="#journey">Our Journey</a></li></ul></div></nav>
<section class="sec" id="approach">
  <div class="wrap">
    <div class="split split--text"><h2>${D.sustainability.title}</h2><div class="prose">${paras(D.sustainability.paras)}</div></div>
    ${stats(D.sustainability.figures, 'stats--4')}
    ${asteriskNote}
  </div>
</section>
<section class="sec" id="initiatives">
  <div class="wrap pin">
    <div class="pin__aside">
      <p class="kicker">Initiatives</p>
      <h2>Our Sustainability Initiatives</h2>
      <p>${D.sustainability.paras[1]}</p>
      <div class="pin__fig"><span class="pin__num">${D.sustainability.figures[0][0]}</span><span class="pin__lbl">${D.sustainability.figures[0][1]}</span></div>
    </div>
    <ol class="pin__list">${D.sustainability.initiatives.map(([t, ps], i) => `<li class="pin__item">${ph(t + ' Image', '16/9')}<span class="pin__n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3>${paras(ps)}</li>`).join('')}</ol>
  </div>
</section>
<section class="sec" id="journey">
  <div class="wrap">
    <h2>Our Sustainability Journey</h2>
    <table class="mtable mt"><caption class="visually-hidden">Sustainability milestones by year</caption><thead><tr><th scope="col">Year</th><th scope="col">Initiative</th><th scope="col">Detail</th></tr></thead><tbody>${D.sustainability.timeline.map(([y, t, d]) => `<tr><td class="mtable__y">${y}</td><th scope="row">${t}</th><td>${d}</td></tr>`).join('')}</tbody></table>
  </div>
</section>
<section class="sec">
  <div class="wrap split">
    ${ph('Hospital Image', '4/3')}
    <div><p class="kicker">Beyond Manufacturing</p><h2>${D.csr.trust}</h2><p>${D.csr.paras[1]}</p>${link('', 'about.html#csr', 'Corporate Social Responsibility')}</div>
  </div>
</section>
${enquiryCta('')}` });

// LIFE AT ECHJAY (company content from the sheet; culture themes pending)
page({ file: 'life-at-echjay.html', active: 'life', title: 'Life at Echjay', body: `
${crumbs('', [['Careers', 'life-at-echjay.html'], ['Life at Echjay', '']])}
${pageHead('Life at Echjay', `<p>${L('Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.')}</p><div class="actions">${btn('', 'join-echjay.html', 'View Openings')}</div>`, ph('Page Banner Image: team', 'auto'))}
<section class="sec">
  <div class="wrap">
    <div class="split split--text"><h2>Our People</h2><div class="prose"><p>${D.values[4][1]}</p></div></div>
    ${stats([D.numbers[2], D.numbers[1], D.numbers[0]], 'stats--3')}
    <div class="mosaic mt-xl">${ph('Team Image', '4/3', 'm-a')}${ph('Workplace Image', '1/1', 'm-b')}${ph('Training Image', '1/1', 'm-c')}</div>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <div class="split split--text"><h2>What Guides Us</h2><div class="prose"><p>${D.valuesIntro}</p></div></div>
    <ul class="vlist">${D.values.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <h2>Working at Echjay</h2>
    <p class="note">Up to three themes, once supplied by the client.</p>
    <ul class="grid3 tiles">${[1, 2, 3].map(() => `<li><h3>${P('Theme title pending')}</h3><p>${L('Lorem ipsum dolor sit amet, consectetur adipiscing elit.')}</p></li>`).join('')}</ul>
  </div>
</section>
<section class="sec">
  <div class="wrap split">
    ${ph('Hospital Image', '4/3')}
    <div><h2>${D.csr.title}</h2><p>${D.csr.paras[1]}</p><p>${D.csr.trustParas[0]}</p>${link('', 'about.html#csr', 'Corporate Social Responsibility')}</div>
  </div>
</section>
<section class="sec sec--surface sec--tight"><div class="wrap cta"><div><h2>Join Echjay</h2><p>${L('Lorem ipsum dolor sit amet, consectetur adipiscing elit.')}</p></div><div class="cta__act">${btn('', 'join-echjay.html', 'View Openings')}</div></div></section>` });

// JOIN ECHJAY (sample listings for layout review; real vacancies to be supplied)
const sampleRoles = [1, 2, 3].map((n) => ({ id: `role-${n}`, title: `Sample role 0${n}` }));
page({ file: 'join-echjay.html', active: 'join', title: 'Join Echjay', body: `
${crumbs('', [['Careers', 'life-at-echjay.html'], ['Join Echjay', '']])}
${pageHead('Join Echjay', `<p>${L('Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.')}</p>`)}
<section class="sec sec--flush">
  <div class="wrap">
    <div class="sec__head"><h2>Current Openings</h2><p class="count">${sampleRoles.length} openings</p></div>
    <p class="note">Sample listings for layout review only. Real vacancies (title, department, location, details) to be supplied by Echjay.</p>
    <ul class="roles">${sampleRoles.map((r) => `<li><details class="role"><summary><span class="role__title">${r.title} ${P('Role title')}</span><span>${P('Department')}</span><span>${P('Location')}</span><span class="role__more">Details ${chev}</span></summary>
      <div class="role__body"><p>${L('Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.')}</p><ul class="bullets"><li>${L('Responsibility lorem ipsum dolor sit amet')}</li><li>${L('Requirement lorem ipsum dolor sit amet')}</li></ul></div></details>
      <button type="button" class="btn btn--primary role__apply" data-apply="${r.title}">Apply Now</button></li>`).join('')}</ul>
  </div>
</section>
<section class="sec sec--surface">
  <div class="wrap cta">
    <div><h2>Don't see a suitable role?</h2><p>Send your CV and we will consider you for future openings.</p></div>
    <div class="cta__act"><button type="button" class="btn btn--primary" data-apply="General application (future openings)">Submit Your CV</button></div>
  </div>
</section>
<dialog class="modal" id="apply-dialog" aria-labelledby="apply-title">
  <form class="form" data-demo-form novalidate>
    <div class="modal__head"><h2 id="apply-title">Apply</h2><button type="button" class="modal__x" data-close aria-label="Close">×</button></div>
    <div class="field"><label for="a-role">Role</label><input id="a-role" name="role" readonly></div>
    <div class="field"><label for="a-name">Full name</label><input id="a-name" name="name" required autocomplete="name"><p class="err" aria-live="polite"></p></div>
    <div class="field"><label for="a-email">Email</label><input id="a-email" name="email" type="email" required autocomplete="email"><p class="err" aria-live="polite"></p></div>
    <div class="field"><label for="a-phone">Phone</label><input id="a-phone" name="phone" type="tel" autocomplete="tel"><p class="err"></p></div>
    <div class="field"><span class="label">CV</span><div class="upload">Upload CV (placeholder, no file is uploaded)</div></div>
    <button type="submit" class="btn btn--primary btn--block">Submit Application</button>
    <p class="demo" role="status" aria-live="polite" hidden></p>
  </form>
</dialog>` });

// AWARDS (template slots; awards not supplied yet)
const awardSlots = [['trophy', 'Trophy Image', '4/5'], ['trophy', 'Trophy Image', '4/5'], ['trophy', 'Trophy Image', '4/5'], ['trophy', 'Trophy Image', '4/5'],
  ['certificate', 'Certificate of Appreciation', '4/3'], ['certificate', 'Certificate of Appreciation', '4/3'], ['certificate', 'Certificate of Appreciation', '4/3']];
page({ file: 'awards.html', active: 'awards', title: 'Awards & Recognition', body: `
${crumbs('', [['Awards & Recognition', '']])}
${pageHead('Awards &amp; Recognition', `<p>${L('Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.')}</p>`)}
<section class="sec sec--flush">
  <div class="wrap split">
    ${ph('Award Image: featured', '4/3')}
    <div><p class="kicker">Featured</p><h2>${P('Award title')}</h2><p class="meta">${P('Awarding organisation')}, ${P('Year')}</p><p>${L('Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.')}</p></div>
  </div>
</section>
<section class="sec">
  <div class="wrap" data-awards>
    <div class="sec__head"><h2>All Recognition</h2>
      <div class="chips chips--filter" role="group" aria-label="Filter by type"><button type="button" aria-pressed="true" data-type="">All</button><button type="button" aria-pressed="false" data-type="trophy">Trophies &amp; Awards</button><button type="button" aria-pressed="false" data-type="certificate">Certificates of Appreciation</button></div>
    </div>
    <p class="note">Template slots. One card per supplied item; titles, organisations, years and count pending.</p>
    <ul class="grid4 awards">${awardSlots.map(([t, label, ratio]) => `<li data-type="${t}">${ph(label, ratio)}<h3 class="award__t">${P('Title')}</h3><p class="award__meta">${t === 'trophy' ? 'Trophy' : 'Certificate'}</p><p>${P('Organisation')}, ${P('Year')}</p></li>`).join('')}</ul>
  </div>
</section>
<section class="sec">
  <div class="wrap cta cta--plain"><div><h2>Certifications</h2><p>ISO, IATF and other quality certifications are listed on the Quality page.</p></div><div class="cta__act">${btn('', 'quality.html#certifications', 'View Certifications', 'secondary')}</div></div>
</section>
${enquiryCta('')}` });

// ENQUIRE
page({ file: 'enquire.html', active: 'enquire', title: 'Enquire', body: `
${crumbs('', [['Enquire', '']])}
${pageHead('Enquire', `<p>${L('Lorem ipsum dolor sit amet, consectetur adipiscing elit.')}</p>`)}
<section class="sec sec--flush">
  <div class="wrap join">
    <form class="form" data-demo-form novalidate>
      <div class="field field--ref" data-ref hidden><label for="e-ref">Product reference</label><input id="e-ref" name="product" readonly><a class="tlink" data-ref-link href="products.html">View product ${arrow}</a></div>
      <div class="field"><label for="e-name">Name</label><input id="e-name" name="name" required autocomplete="name"><p class="err" aria-live="polite"></p></div>
      <div class="field"><label for="e-co">Company</label><input id="e-co" name="company" required autocomplete="organization"><p class="err" aria-live="polite"></p></div>
      <div class="field"><label for="e-email">Email</label><input id="e-email" name="email" type="email" required autocomplete="email"><p class="err" aria-live="polite"></p></div>
      <div class="field"><label for="e-phone">Phone</label><input id="e-phone" name="phone" type="tel" autocomplete="tel"><p class="err"></p></div>
      <div class="field"><label for="e-sector">Sector</label><select id="e-sector" name="sector"><option value="">Select</option>${D.sectorList.map((s) => `<option value="${s.key}">${s.label}</option>`).join('')}</select></div>
      <div class="field"><label for="e-msg">Requirement</label><textarea id="e-msg" name="message" rows="5" required></textarea><p class="err" aria-live="polite"></p></div>
      <button type="submit" class="btn btn--primary">Send Enquiry</button>
      <p class="demo" role="status" aria-live="polite" hidden></p>
    </form>
    <aside class="contact-box">
      <h2>Contact Details</h2>
      <dl class="cdl">
        <div><dt>Sales &amp; product enquiries</dt><dd>${P('Email pending')}<br>${P('Phone pending')}</dd></div>
        <div><dt>Careers</dt><dd>${P('Email pending')}</dd></div>
        <div><dt>General</dt><dd>${P('Email pending')}<br>${P('Phone pending')}</dd></div>
        <div><dt>Business hours</dt><dd>${P('Hours pending')}</dd></div>
      </dl>
    </aside>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <div class="sec__head"><h2>Our Locations</h2></div>
    ${ph('Map', '21/7', 'map-ph')}
    <ul class="locs">${[['Head Office', P('City pending')], ['Plant 1', 'Rajkot, Gujarat'], ['Plant 2', 'Jiyana, Gujarat'], ['Crown Wheel &amp; Pinion Division', 'Pune, Maharashtra']].map(([n, c]) => `<li><h3>${n}</h3><p class="meta">${c}</p><address>${P('Address pending')}<br>${P('Phone pending')}</address><span class="tlink tlink--off">Get directions ${P('map link pending')}</span></li>`).join('')}</ul>
  </div>
</section>
<script type="application/json" id="products-data">${JSON.stringify(Object.fromEntries(D.products.map((p) => [p.slug, { name: p.name, sector: p.sectors[0] }])))}</script>` });

// SITEMAP (walkthrough index)
const smap = [['Home', 'index.html'], ['About Echjay', 'about.html'], ['Sectors Overview', 'sectors.html'], ['Automotive', 'automotive.html'], ['Non-Automotive', 'non-automotive.html'], ['Products', 'products.html'], ['Product Detail (example)', `products/${D.products[0].slug}.html`], ['Facilities', 'facilities.html'], ['Quality', 'quality.html'], ['Sustainability', 'sustainability.html'], ['Life at Echjay', 'life-at-echjay.html'], ['Join Echjay', 'join-echjay.html'], ['Awards & Recognition', 'awards.html'], ['Enquire', 'enquire.html']];
page({ file: 'sitemap.html', active: 'sitemap', title: 'Page index', body: `
${pageHead('Page index', '<p>All pages in this wireframe, in sitemap order.</p>')}
<section class="sec sec--flush"><div class="wrap"><ol class="smap">${smap.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ol>
<h2 class="small-h">All product detail pages</h2><ul class="chips">${D.products.map((p) => `<li><a href="products/${p.slug}.html">${p.name}</a></li>`).join('')}</ul></div></section>` });

console.log('built', 14 + D.products.length, 'pages');
