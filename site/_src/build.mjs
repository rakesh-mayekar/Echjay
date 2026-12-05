// Static build for the Echjay prototype. No dependencies: `node _src/build.mjs`.
// Partials mirror WordPress template parts: header.php, footer.php, breadcrumbs,
// content-product.php (card) and single-product.php (detail template).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as D from './data.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const IMG = join(ROOT, 'assets/img');

// ---------- helpers ----------
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const catLabel = (k) => D.categories.find((c) => c.key === k)?.label ?? k;
const sectorLabel = (k) => D.sectors.find((s) => s.key === k)?.label ?? k;

function dims(file) {
  const b = readFileSync(file);
  if (b[0] === 0x89) return [b.readUInt32BE(16), b.readUInt32BE(20)]; // PNG
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    const len = b.readUInt16BE(i + 2);
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + len;
  }
  throw new Error('no size: ' + file);
}

/** Responsive <img>. `src` is relative to assets/img. Large files get an -800 (or product -600) variant. */
function img(r, src, { alt = '', sizes = '100vw', cls = '', eager = false, vt = '', small = false } = {}) {
  const abs = join(IMG, src);
  const [w, h] = dims(abs);
  const ext = src.slice(src.lastIndexOf('.'));
  const base = src.slice(0, -ext.length);
  const variant = src.startsWith('products/') ? '-600' : '-800';
  const vSrc = base + variant + ext;
  const hasV = existsSync(join(IMG, vSrc));
  const vw = hasV ? dims(join(IMG, vSrc))[0] : 0;
  const srcset = hasV ? ` srcset="${r}assets/img/${vSrc} ${vw}w, ${r}assets/img/${src} ${w}w" sizes="${sizes}"` : '';
  const main = small && hasV ? vSrc : src;
  return `<img src="${r}assets/img/${main}"${srcset} width="${w}" height="${h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${vt ? ` style="view-transition-name:${vt}"` : ''}>`;
}

const chevron = '<svg class="chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
const arrow = '<svg class="arr" width="16" height="10" viewBox="0 0 16 10" aria-hidden="true"><path d="M0 5h14M10 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';

// ---------- partials ----------
function header(r, active) {
  const isActive = (item) => item.key === active || item.children?.some((c) => c.key === active);
  const items = D.nav.map((item) => {
    if (!item.children) {
      return `<li><a class="nav-link" href="${r}${item.href}"${item.key === active ? ' aria-current="page"' : ''}>${esc(item.label)}</a></li>`;
    }
    const id = 'sub-' + item.key;
    return `<li class="has-sub${isActive(item) ? ' is-current' : ''}">
          <button type="button" class="nav-link" aria-expanded="false" aria-controls="${id}">${esc(item.label)} ${chevron}</button>
          <ul class="sub" id="${id}">${item.children.map((c) => `<li><a href="${r}${c.href}"${c.key === active ? ' aria-current="page"' : ''}>${esc(c.label)}</a></li>`).join('')}</ul>
        </li>`;
  }).join('\n        ');
  const mobile = D.nav.map((item) => item.children
    ? `<li><p class="m-group">${esc(item.label)}</p><ul>${item.children.map((c) => `<li><a href="${r}${c.href}"${c.key === active ? ' aria-current="page"' : ''}>${esc(c.label)}</a></li>`).join('')}</ul></li>`
    : `<li><a href="${r}${item.href}"${item.key === active ? ' aria-current="page"' : ''}>${esc(item.label)}</a></li>`).join('');
  const tel = D.site.offices[0].phones[0];
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <div class="utility">
    <div class="container utility__in">
      <p class="utility__legal">${esc(D.site.legalName)}</p>
      <ul class="utility__links">
        ${D.utilityNav.map((u) => `<li><a href="${r}${u.href}"${u.key === active ? ' aria-current="page"' : ''}>${esc(u.label)}</a></li>`).join('')}
        <li><a href="tel:${tel.replace(/\s/g, '')}">${esc(tel)}</a></li>
        <li><a href="mailto:${D.site.email}">${D.site.email}</a></li>
      </ul>
    </div>
  </div>
  <div class="masthead">
    <div class="container masthead__in">
      <a class="brand" href="${r}index.html" aria-label="Echjay home">
        <img src="${r}assets/img/site/logo-new.png" width="285" height="320" alt="">
        <span class="brand__name">Echjay</span>
      </a>
      <nav class="primary" aria-label="Main">
        <ul class="primary__list">
        ${items}
        </ul>
      </nav>
      <a class="btn btn--primary masthead__cta" href="mailto:${D.site.email}" data-enquire>Enquire</a>
      <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="mobile-nav">Menu</button>
    </div>
    <div class="mobile-nav" id="mobile-nav" hidden>
      <div class="container">
        <ul class="mobile-nav__list">${mobile}
          ${D.utilityNav.map((u) => `<li><a href="${r}${u.href}">${esc(u.label)}</a></li>`).join('')}
        </ul>
      </div>
    </div>
  </div>
</header>`;
}

function footer(r) {
  const col = (title, links) => `<div class="foot-col"><h2 class="foot-col__title">${title}</h2><ul>${links.map(([l, h]) => `<li><a href="${r}${h}">${esc(l)}</a></li>`).join('')}</ul></div>`;
  return `<footer class="site-footer" id="site-footer">
  <div class="container footer__grid">
    <div class="footer__brand">
      <img src="${r}assets/img/site/logo-new.png" width="285" height="320" alt="Echjay Industries" class="footer__logo" loading="lazy">
      <p>${esc(D.site.legalName)}<br>Steel forgings and machined components.</p>
    </div>
    <nav class="footer__nav" aria-label="Footer">
      ${col('Company', [['About Echjay', 'about.html'], ['Facilities', 'facilities.html'], ['Quality', 'quality.html'], ['Awards & Recognition', 'awards.html']])}
      ${col('Sectors & products', [['Sectors overview', 'sectors.html'], ['Automotive', 'automotive.html'], ['Non-Automotive', 'non-automotive.html'], ['Product catalogue', 'products.html']])}
      ${col('Careers', [['Life at Echjay', 'life-at-echjay.html'], ['Join Echjay', 'join-echjay.html']])}
    </nav>
    <div class="footer__contact">
      ${D.site.offices.map((o) => `<div><h2 class="foot-col__title">${o.label}</h2><address>${o.lines.join('<br>')}<br>${o.phones.map((p) => `<a href="tel:${p.replace(/\s/g, '')}">${p}</a>`).join('<br>')}</address></div>`).join('')}
      <p><a href="mailto:${D.site.email}">${D.site.email}</a></p>
    </div>
  </div>
  <div class="container footer__base">
    <p>© ${new Date().getFullYear()} ${esc(D.site.legalName)}. All rights reserved.</p>
    ${D.site.legal.length ? `<ul>${D.site.legal.map((l) => `<li><a href="${r}${l.href}">${esc(l.label)}</a></li>`).join('')}</ul>` : '<!-- Legal links hidden: none supplied -->'}
    <p class="footer__proto">Prototype build. Content subject to client approval.</p>
  </div>
</footer>
${enquiryDialog()}`;
}

function enquiryDialog() {
  return `<dialog class="drawer" id="enquiry" aria-labelledby="enquiry-title">
  <form class="form" data-proto-form="enquiry" novalidate>
    <div class="drawer__head">
      <h2 id="enquiry-title">Enquire</h2>
      <button type="button" class="icon-btn" data-close aria-label="Close enquiry">
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2 2 14" stroke="currentColor" stroke-width="1.5"/></svg>
      </button>
    </div>
    <p class="drawer__intro">Tell us about the part, drawing or volume you need. Or write to <a href="mailto:${D.site.email}">${D.site.email}</a>.</p>
    <div class="field field--ref" data-ref-field hidden>
      <label for="enq-product">Product</label>
      <input id="enq-product" name="product" type="text" readonly>
      <input type="hidden" name="product_ref" id="enq-ref">
    </div>
    <div class="field"><label for="enq-name">Name</label><input id="enq-name" name="name" type="text" autocomplete="name" required><p class="field__msg" aria-live="polite"></p></div>
    <div class="field"><label for="enq-company">Company</label><input id="enq-company" name="company" type="text" autocomplete="organization" required><p class="field__msg" aria-live="polite"></p></div>
    <div class="field"><label for="enq-email">Email</label><input id="enq-email" name="email" type="email" autocomplete="email" required><p class="field__msg" aria-live="polite"></p></div>
    <div class="field"><label for="enq-phone">Phone <span class="opt">(optional)</span></label><input id="enq-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel"><p class="field__msg"></p></div>
    <div class="field"><label for="enq-msg">Requirement</label><textarea id="enq-msg" name="message" rows="4" required></textarea><p class="field__msg" aria-live="polite"></p></div>
    <p class="proto-note">Prototype: this form is not connected to a server, so nothing is sent.</p>
    <button type="submit" class="btn btn--primary btn--block">Send enquiry</button>
    <div class="form-status" role="status" aria-live="polite" hidden></div>
  </form>
</dialog>`;
}

function crumbs(r, trail) {
  return `<nav class="crumbs container" aria-label="Breadcrumb"><ol><li><a href="${r}index.html">Home</a></li>${trail.map(([l, h], i) => i === trail.length - 1 ? `<li><span aria-current="page">${esc(l)}</span></li>` : `<li><a href="${r}${h}">${esc(l)}</a></li>`).join('')}</ol></nav>`;
}

function page({ file, title, desc, active, body, r = '', bodyClass = '' }) {
  const html = `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" href="${r}assets/img/site/favicon.ico">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..100,400;75..100,700&display=swap">
<link rel="stylesheet" href="${r}css/site.css">
<script>document.documentElement.classList.add('js')</script>
<script src="${r}js/site.js" defer></script>
</head>
<body class="${bodyClass}">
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

// ---------- components ----------
function productCard(r, p, { sizes = '(min-width: 64rem) 25vw, (min-width: 40rem) 45vw, 90vw', h = 'h3' } = {}) {
  return `<article class="pcard${p.photo ? ' pcard--photo' : ''}" data-sector="${p.sectors.join(' ')}" data-category="${p.category}" data-name="${esc(p.name.toLowerCase())}">
  <div class="pcard__frame">${img(r, `products/${p.images[0]}.jpg`, { sizes, small: true, vt: 'p-' + p.slug })}</div>
  <${h} class="pcard__name"><a href="${r}products/${p.slug}.html">${esc(p.name)}</a></${h}>
  <p class="pcard__cat">${esc(catLabel(p.category))}</p>
  <span class="pcard__cta" aria-hidden="true">View product ${arrow}</span>
</article>`;
}

function pageHero({ r, title, lead, image, alt, variant = 'photo', caption = '' }) {
  if (variant === 'plain') {
    return `<section class="phero phero--plain"><div class="container phero__in"><h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div></section>`;
  }
  if (variant === 'split') {
    return `<section class="phero phero--split"><div class="container phero__in">
      <div class="phero__text"><h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div>
      <figure class="phero__media">${img(r, image, { alt, eager: true, sizes: '(min-width: 64rem) 50vw, 100vw' })}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>
    </div></section>`;
  }
  return `<section class="phero phero--photo">
    <div class="phero__media">${img(r, image, { alt, eager: true })}</div>
    <div class="container phero__in"><h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div>
  </section>`;
}

const capIcons = {
  forging: '<path d="M8 10h32v8H8zM14 18v6h20v-6M10 38h28v-8H10zM24 24v6" />',
  'heat-treatment': '<path d="M10 38V14h28v24zM16 20h16M16 26h16M16 32h16" /><path d="M20 10c0-3 4-3 4-6M28 10c0-3 4-3 4-6" />',
  machining: '<circle cx="24" cy="24" r="9" /><circle cx="24" cy="24" r="3" /><path d="M24 9v-4M24 43v-4M9 24H5M43 24h-4M13.4 13.4l-2.8-2.8M37.4 37.4l-2.8-2.8M13.4 34.6l-2.8 2.8M37.4 10.6l-2.8 2.8" />',
  engineering: '<path d="M8 40h32M8 40V8M8 30h22M30 30V12M26 12h8M8 22h4M8 14h4" />',
};
function capStrip(r, { linked = true, cls = '' } = {}) {
  return `<ul class="caps ${cls}">${D.capabilities.map((c) => `<li class="cap">
    <svg class="cap__icon" width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">${capIcons[c.key]}</svg>
    <h3 class="cap__name">${linked ? `<a href="${r}facilities.html#${c.key}">${c.name}</a>` : c.name}</h3>
    <p>${c.line}</p></li>`).join('')}</ul>`;
}

function sectorPanels(r, { large = false } = {}) {
  const auto = D.vehicleClasses.map((v) => v.code).join(', ');
  return `<div class="panels${large ? ' panels--large' : ''}">
    <article class="panel">
      <div class="panel__media">${img(r, 'site/machine-shop-new2.jpg', { alt: 'Robotic cell loading forged shafts in the Echjay machine shop', sizes: '(min-width: 64rem) 50vw, 100vw' })}</div>
      <div class="panel__body">
        <h3><a href="${r}automotive.html">Automotive</a></h3>
        <p>Forged and machined components for ${auto.replace(/, (?=[^,]*$)/, ' and ')}.</p>
        <span class="link" aria-hidden="true">Explore automotive ${arrow}</span>
      </div>
    </article>
    <article class="panel">
      <div class="panel__media">${img(r, 'sectors/petrochemical-industries2.jpg', { alt: 'Petrochemical refinery at dusk', sizes: '(min-width: 64rem) 50vw, 100vw' })}</div>
      <div class="panel__body">
        <h3><a href="${r}non-automotive.html">Non-Automotive</a></h3>
        <p>Rings, flanges and forgings for oil and gas, petrochemicals, railways, defence and heavy engineering.</p>
        <span class="link" aria-hidden="true">Explore non-automotive ${arrow}</span>
      </div>
    </article>
  </div>`;
}

function enquireBand(r, { heading = 'Have a drawing or part to discuss?', text = 'Share the part, material and volumes.', actions = '' } = {}) {
  const o = D.site.offices;
  return `<section class="band-enquire">
  <div class="container band-enquire__in">
    <div><h2>${heading}</h2><p>${text}</p></div>
    <div class="band-enquire__act">
      ${actions || `<a class="btn btn--primary" href="mailto:${D.site.email}" data-enquire>Send an enquiry</a>`}
      <p><a href="mailto:${D.site.email}">${D.site.email}</a><br><a href="tel:${o[0].phones[0].replace(/\s/g, '')}">${o[0].phones[0]}</a></p>
    </div>
  </div>
</section>`;
}

// ---------- pages ----------
const featured = D.products.filter((p) => p.featured);

// HOME
page({
  file: 'index.html', active: 'home',
  title: 'Echjay | Steel forgings and precision-machined components',
  desc: 'Echjay Industries Pvt. Ltd. manufactures steel forgings and precision-machined components for automotive and non-automotive industries.',
  bodyClass: 'is-home',
  body: `
<section class="hero">
  <div class="hero__media">${img('', 'site/ring_rolling.jpg', { alt: 'A glowing steel ring on the Echjay ring rolling line', eager: true })}</div>
  <div class="container hero__in">
    <h1>Forgings the World Trusts</h1>
    <p class="hero__sub">Steel forgings and precision-machined components for automotive and industrial applications.</p>
    <div class="actions">
      <a class="btn btn--primary" href="products.html">Explore Products</a>
      <a class="btn btn--ghost-light" href="sectors.html">Discover Our Capabilities</a>
    </div>
  </div>
  <p class="hero__caption container">Ring rolling line</p>
</section>

<section class="section intro">
  <div class="container intro__grid">
    <figure class="intro__media reveal">${img('', 'site/Hammer-shop-new.jpg', { alt: 'Two operators at a forging press', sizes: '(min-width: 64rem) 42vw, 100vw' })}</figure>
    <div class="intro__text">
      <h2>Forging in Rajkot since 1970</h2>
      <p class="lead">Echjay Industries Pvt. Ltd. is a third-generation, family-run manufacturer. Hot, warm, cold and ring rolling forging, precision machining and engineering sit under one roof, turning customer specifications into finished components.</p>
      <!-- CONFIRM proof points with client before launch -->
      <dl class="facts">
        <div><dt>1970</dt><dd>Founded in Rajkot</dd></div>
        <div><dt>2,000+</dt><dd>People across Echjay</dd></div>
        <div><dt>1976</dt><dd>India’s first ring rolling line</dd></div>
      </dl>
      <a class="link" href="about.html">About Echjay ${arrow}</a>
    </div>
  </div>
</section>

<section class="section section--tint">
  <div class="container">
    <h2 class="section__title">Automotive and industrial, from one forge</h2>
    ${sectorPanels('')}
    ${capStrip('')}
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section__head">
      <h2 class="section__title">Forged, machined, finished</h2>
      <a class="link" href="products.html">View all products ${arrow}</a>
    </div>
    <div class="pgrid pgrid--3">${featured.map((p) => productCard('', p)).join('')}</div>
  </div>
</section>

<section class="section section--dark fq">
  <div class="container fq__grid">
    <figure class="fq__media">${img('', 'site/6.jpg', { alt: 'Operator at a Schuler cold forging press', sizes: '(min-width: 64rem) 58vw, 100vw' })}<figcaption>Cold forging press, Rajkot</figcaption></figure>
    <div class="fq__text">
      <div class="fq__block">
        <h2>From billet to finished part, under one roof</h2>
        <p>Forging, heat treatment, machining and engineering across Echjay’s plants in Gujarat and Maharashtra.</p>
        <a class="link link--light" href="facilities.html">Facilities ${arrow}</a>
      </div>
      <div class="fq__block">
        <h3>Tested before it ships</h3>
        <p>Mechanical, metallurgical, chemical and non-destructive testing, run by qualified QC engineers.</p>
        <ul class="tags tags--dark"><li>IATF 16949:2016</li><li>ISO 9001:2015</li><li>ISO 14001</li><li>ISO 45001</li><li>TISAX, assessment level 2</li></ul>
        <a class="link link--light" href="quality.html">Quality ${arrow}</a>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container rp__grid">
    <div class="rp__awards">
      <div class="section__head">
        <h2 class="section__title">Recognised by our customers</h2>
        <a class="link" href="awards.html">Awards & Recognition ${arrow}</a>
      </div>
      <ul class="award-row">${D.awards.slice(0, 3).map((a) => `<li class="award-mini"><div class="award-mini__frame">${img('', a.img, { alt: '', sizes: '(min-width: 64rem) 18vw, 45vw', small: true })}</div><p class="award-mini__title">${esc(a.title)}</p><p class="award-mini__meta">${esc(a.org)}${a.year ? `, ${a.year}` : ''}</p></li>`).join('')}</ul>
    </div>
    <article class="rp__people">
      <div class="rp__media">${img('', 'site/human_resource.jpg', { alt: 'Echjay engineers reviewing work on the shop floor', sizes: '(min-width: 64rem) 34vw, 100vw' })}</div>
      <h2><a href="life-at-echjay.html">Life at Echjay</a></h2>
      <p>More than 2,000 people on the shop floor and in the lab.</p>
      <span class="link" aria-hidden="true">Careers ${arrow}</span>
    </article>
  </div>
</section>

${enquireBand('')}`,
});

// ABOUT
page({
  file: 'about.html', active: 'about',
  title: 'About Echjay | Echjay Industries Pvt. Ltd.',
  desc: 'Echjay Industries: a third-generation, family-run manufacturer of steel forgings and machined components since 1970.',
  body: `
${crumbs('', [['About Echjay', 'about.html']])}
${pageHero({ r: '', variant: 'split', title: 'A global leader in steel forgings & machined components', lead: 'Founded in Rajkot in 1970. Today a third-generation, family-run business.', image: 'site/about-us-new-01.jpg', alt: 'Hot ring forging in progress' })}
<nav class="subnav" aria-label="On this page"><div class="container"><ul>
  <li><a href="#glance">At a glance</a></li><li><a href="#journey">Journey</a></li><li><a href="#vision">Vision & mission</a></li><li><a href="#leadership">Leadership</a></li><li><a href="#strengths">Strengths</a></li>
</ul></div></nav>

<section class="section" id="glance">
  <div class="container glance">
    <div class="glance__text">
      <h2 class="section__title">At a glance</h2>
      <p>Echjay has been delivering high-quality steel forgings and machined components for critical automotive and non-automotive sectors worldwide.</p>
      <p>Leveraging advanced technology, state-of-the-art equipment, and a highly skilled engineering team, we transform customer specifications into cost-efficient, high-performance solutions. Today, we offer a complete range of hot, warm, cold, and ring rolling forging technologies, combined with precision machining and a fully integrated engineering infrastructure, all under one roof.</p>
      <a class="video-link" href="https://www.youtube.com/watch?v=c3aAyJI2574" rel="noopener" target="_blank">
        ${img('', 'site/cold_forging_new.jpg', { alt: '', sizes: '(min-width: 64rem) 40vw, 100vw', small: true })}
        <span class="video-link__label"><svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true"><path d="M0 0l14 8-14 8z" fill="currentColor"/></svg> Watch Echjay at work <span class="visually-hidden">(opens YouTube in a new tab)</span></span>
      </a>
    </div>
    <div class="glance__side">
      <h3>We pioneered advanced forging in India, by introducing</h3>
      <ol class="firsts">
        <li><span class="firsts__n">1st</span> ring rolling line</li>
        <li><span class="firsts__n">1st</span> axial closed-die rolling line</li>
        <li><span class="firsts__n">1st</span> cold forging press for pinions and shafts</li>
      </ol>
      <!-- CONFIRM: "9000 MT" stat on current site has no label; omitted. -->
      <dl class="facts facts--stack">
        <div><dt>50+</dt><dd>Years of expertise</dd></div>
        <div><dt>2,000+</dt><dd>Workforce</dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section section--tint" id="journey">
  <div class="container">
    <h2 class="section__title">Our journey</h2>
  </div>
  <div class="timeline-wrap">
    <ol class="timeline container" tabindex="0" aria-label="Journey timeline, scrolls sideways">
      ${D.journey.map(([y, t]) => `<li><span class="timeline__year">${y}</span><p>${esc(t)}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section section--dark" id="vision">
  <div class="container vm">
    <div class="vm__vision">
      <h2>Vision 2030</h2>
      <p class="vm__statement">To be a trusted global partner delivering world-class forged and machined components, powered by technology, innovation, operational excellence, and environmental sustainability, creating value for our customers and our employees.</p>
    </div>
    <div class="vm__mission">
      <h2>Our mission</h2>
      <p>To deliver reliable, high-quality forged and machined components through disciplined operations and continuous process innovation, while empowering our people, reducing our environmental footprint, building customer trust, and enabling sustainable, profitable growth.</p>
    </div>
    <div class="vm__deliver">
      <h3>How we deliver</h3>
      <dl class="deliver">
        <div><dt>Customer trust & partnership</dt><dd>Building long-term customer relationships through reliability, responsiveness, and consistent quality.</dd></div>
        <div><dt>Operational excellence</dt><dd>Driving safety, efficiency, cost competitiveness, and delivery reliability through disciplined execution and robust processes.</dd></div>
        <div><dt>Technology & process innovation</dt><dd>Advancing forging and machining capabilities through automation, digitalisation, tooling innovation, and process optimisation.</dd></div>
        <div><dt>World-class quality</dt><dd>Embedding strong quality systems and a zero-defect mindset across the value chain.</dd></div>
        <div><dt>People & culture</dt><dd>Empowering our people through ownership, capability development, collaboration, and a culture of excellence.</dd></div>
        <div><dt>Environmental sustainability</dt><dd>Reducing our environmental footprint through decarbonisation, energy efficiency, and responsible resource use. 85% of our total power requirement will be met through green energy by 2026.</dd></div>
      </dl>
    </div>
    <div class="vm__values">
      <h3>Core values</h3>
      <ul class="values">
        <li>Customer first</li><li>Ethical and transparent business practices</li><li>Quality as a way of life</li><li>Addressing energy conservation & concerns in environment & social welfare</li><li>Encourage empowered team working</li>
      </ul>
    </div>
  </div>
</section>

<section class="section" id="leadership">
  <div class="container">
    <h2 class="section__title">Leadership with vision and direction</h2>
    <ul class="leaders">${D.leaders.map((l) => `<li><div class="leaders__img">${img('', l.img, { alt: '', sizes: '(min-width: 64rem) 22vw, 45vw', small: true })}</div><h3>${l.name}</h3><p>${l.role}</p></li>`).join('')}</ul>
    <blockquote class="ideology">
      <p>Our success stems from a clear vision of leveraging core competencies, driving growth since inception. We prioritize operational excellence through proactive technological advancements, enhancing customer satisfaction. Our unwavering commitment to quality standards ensures excellence across all market segments.</p>
      <p>With focused management, we foster a positive, team-oriented work environment for our employees. Inspired by our founder’s philanthropic vision, we proudly contribute to social welfare, ensuring our growth benefits both our stakeholders and the community.</p>
      <footer>Our ideology</footer>
    </blockquote>
  </div>
</section>

<section class="section section--tint" id="strengths">
  <div class="container">
    <h2 class="section__title">Driven by precision</h2>
    <dl class="strengths">
      <div><dt>One-stop solution</dt><dd>A complete range of hot, warm, cold and ring rolling forging technologies, integrated with precision machining and full-scale engineering infrastructure.</dd></div>
      <div><dt>Family-owned business</dt><dd>With over 50 years of expertise, driven by strong values, and a legacy of trust.</dd></div>
      <div><dt>Collaborative & customisable solutions</dt><dd>Tailor-made forging solutions to meet unique customer needs and designs.</dd></div>
      <div><dt>Pioneer in the industry</dt><dd>Setting benchmarks and firsts in India’s forging industry.</dd></div>
      <div><dt>Advanced technology</dt><dd>State-of-the-art forging, machining, and inspection equipment, ensuring precision, efficiency, and superior quality.</dd></div>
      <div><dt>Highly trained engineers</dt><dd>With deep expertise and meticulous attention to detail, our engineers ensure every project meets the highest standards of quality and innovation.</dd></div>
    </dl>
  </div>
</section>`,
});

// SECTORS OVERVIEW
page({
  file: 'sectors.html', active: 'sectors',
  title: 'Sectors & Capabilities | Echjay',
  desc: 'Echjay serves automotive and non-automotive sectors with forging, heat treatment, machining and engineering capability.',
  body: `
${crumbs('', [['Sectors & Capabilities', 'sectors.html']])}
${pageHero({ r: '', title: 'Sectors & Capabilities', lead: 'Forged and machined components for automotive and non-automotive customers in India and overseas, made with integrated forging, heat treatment, machining and engineering.', image: 'site/7.jpg', alt: 'Echjay forging shop floor' })}
<section class="section">
  <div class="container">
    <h2 class="section__title">Sectors we serve</h2>
    ${sectorPanels('', { large: true })}
  </div>
</section>
<section class="section section--tint">
  <div class="container">
    <div class="section__head"><h2 class="section__title">What we can make it with</h2><a class="link" href="facilities.html">Facilities ${arrow}</a></div>
    ${capStrip('', { cls: 'caps--big' })}
  </div>
</section>
<section class="section">
  <div class="container catalogue-cta">
    <div class="catalogue-cta__frames">${featured.slice(0, 3).map((p) => `<div class="pframe">${img('', `products/${p.images[0]}.jpg`, { alt: '', sizes: '20vw', small: true })}</div>`).join('')}</div>
    <div><h2 class="section__title">${D.products.length} product families</h2><p class="lead">Gears, shafts, axle parts, rings and flanges, forged and finished.</p><a class="btn btn--primary" href="products.html">Browse the catalogue</a></div>
  </div>
</section>`,
});

// AUTOMOTIVE
const autoProducts = D.products.filter((p) => p.sectors.includes('automotive'));
page({
  file: 'automotive.html', active: 'automotive',
  title: 'Automotive | Echjay',
  desc: 'Forged and machined components for commercial, passenger and off-road vehicles: crown wheels, pinions, transmission gears and shafts.',
  body: `
${crumbs('', [['Sectors & Capabilities', 'sectors.html'], ['Automotive', 'automotive.html']])}
${pageHero({ r: '', title: 'Automotive', lead: 'Forged and machined components for commercial, passenger and off-road vehicles. Our customers include leading OEMs and tractor manufacturers in India and worldwide.', image: 'site/crown_wheel_pinning_gear.jpg', alt: 'An inspector holding a machined transmission gear' })}
<!-- IMAGE NEEDED: commercial-vehicle application photograph for this hero. -->
<section class="section section--tight">
  <div class="container">
    <ul class="classes">${D.vehicleClasses.map((v) => `<li><span class="classes__code">${v.code}</span><span>${v.label}</span></li>`).join('')}</ul>
  </div>
</section>
<section class="section section--tint">
  <div class="container">
    <div class="section__head"><h2 class="section__title">Automotive product families</h2><a class="link" href="products.html?sector=automotive">Open in catalogue ${arrow}</a></div>
    <div class="pgrid pgrid--4">${autoProducts.map((p) => productCard('', p)).join('')}</div>
  </div>
</section>
<section class="section section--dark">
  <div class="container split-cta">
    <div>
      <h2>Cold forged, gear cut, heat treated in-house</h2>
      <p>India’s first cold forging press for pinions and shafts, a CNC and gear shop, and a dedicated Crown Wheel & Pinion Division in Pune.</p>
    </div>
    <div class="actions">
      <a class="btn btn--primary" href="mailto:${D.site.email}" data-enquire data-product="Automotive components" data-ref="sector-automotive">Enquire about automotive</a>
      <a class="link link--light" href="facilities.html">Facilities ${arrow}</a>
    </div>
  </div>
</section>`,
});

// NON-AUTOMOTIVE
const nonAuto = D.products.filter((p) => p.sectors.includes('non-automotive'));
page({
  file: 'non-automotive.html', active: 'non-automotive',
  title: 'Non-Automotive | Echjay',
  desc: 'Rings, flanges and forgings for oil and gas, petrochemicals, construction, railways, defence and heavy engineering.',
  body: `
${crumbs('', [['Sectors & Capabilities', 'sectors.html'], ['Non-Automotive', 'non-automotive.html']])}
${pageHero({ r: '', title: 'Non-Automotive', lead: 'Echjay has expanded its horizons into high-value non-automotive sectors, with rolled rings up to 2.5 metres and flanges up to 80 inches.', image: 'sectors/railway-and-defence_new2.jpeg', alt: 'Railway bogie wheels on track' })}
<section class="section">
  <div class="container">
    <h2 class="section__title">Where our forgings go</h2>
    <ul class="apps">${D.nonAutoSectors.map((s) => `<li class="app"><div class="app__media">${img('', s.img, { alt: '', sizes: '(min-width: 64rem) 31vw, (min-width: 40rem) 45vw, 90vw', small: true })}</div><p class="app__label">${esc(s.label)}</p></li>`).join('')}</ul>
  </div>
</section>
<section class="section section--tint">
  <div class="container">
    <div class="section__head"><h2 class="section__title">Non-automotive product families</h2></div>
    <div class="pgrid pgrid--3">${nonAuto.map((p) => productCard('', p)).join('')}</div>
  </div>
</section>
${enquireBand('', { heading: 'Rings, flanges or custom forgings?', text: 'Send drawings or specifications and the Echjay team will review them.', actions: `<div class="actions"><a class="btn btn--primary" href="products.html?sector=non-automotive">View non-automotive products</a><a class="btn btn--outline" href="mailto:${D.site.email}" data-enquire data-product="Non-automotive components" data-ref="sector-non-automotive">Enquire</a></div>` })}`,
});

// PRODUCT LISTING
page({
  file: 'products.html', active: 'products',
  title: 'Products | Echjay',
  desc: 'Echjay product catalogue: crown wheels, pinions, transmission gears and shafts, spindles, rings, flanges and industrial forgings.',
  body: `
${crumbs('', [['Products', 'products.html']])}
${pageHero({ r: '', variant: 'plain', title: 'Products', lead: 'Forged and machined component families for automotive and non-automotive applications.' })}
<section class="section section--flush-top">
  <div class="container catalog" data-catalog>
    <form class="filters" data-filters hidden role="search" aria-label="Filter products">
      <div class="filters__group">
        <label for="f-q" class="filters__label">Search</label>
        <input id="f-q" name="q" type="search" placeholder="Name, e.g. pinion" autocomplete="off">
      </div>
      <fieldset class="filters__group">
        <legend class="filters__label">Sector</legend>
        <label class="choice"><input type="radio" name="sector" value="" checked> All sectors</label>
        ${D.sectors.map((s) => `<label class="choice"><input type="radio" name="sector" value="${s.key}"> ${s.label}</label>`).join('')}
      </fieldset>
      <fieldset class="filters__group">
        <legend class="filters__label">Category</legend>
        ${D.categories.map((c) => `<label class="choice"><input type="checkbox" name="category" value="${c.key}"> ${c.label}</label>`).join('')}
      </fieldset>
      <!-- Process and plant filters omitted: no reliable product metadata yet. -->
      <button type="reset" class="btn btn--outline btn--small">Reset filters</button>
    </form>
    <div class="catalog__results">
      <p class="catalog__count" role="status" data-count>${D.products.length} product families</p>
      <div class="pgrid pgrid--3" data-grid>${D.products.map((p) => productCard('', p, { h: 'h2' })).join('')}</div>
      <div class="empty" data-empty hidden>
        <h2>No product families match these filters</h2>
        <p>Try another name or clear the filters. If your part isn’t listed, send us the drawing.</p>
        <div class="actions"><button type="button" class="btn btn--outline" data-reset>Clear filters</button><a class="link" href="mailto:${D.site.email}" data-enquire>Send a drawing ${arrow}</a></div>
      </div>
    </div>
  </div>
</section>`,
});

// PRODUCT DETAIL TEMPLATE
function related(p) {
  const same = D.products.filter((q) => q.slug !== p.slug && q.category === p.category);
  const sector = D.products.filter((q) => q.slug !== p.slug && q.category !== p.category && q.sectors.some((s) => p.sectors.includes(s)));
  return [...same, ...sector].slice(0, 3);
}
for (const p of D.products) {
  const r = '../';
  const n = p.images.length;
  page({
    file: `products/${p.slug}.html`, r, active: 'products',
    title: `${p.name} | Echjay products`,
    desc: p.desc,
    body: `
${crumbs(r, [['Products', 'products.html'], [p.name, '']])}
<section class="section section--flush-top pdp">
  <div class="container pdp__grid">
    <div class="sheet${p.photo ? ' sheet--photo' : ''}" data-gallery>
      <div class="sheet__frame">
        <span class="sheet__tick sheet__tick--tl" aria-hidden="true"></span><span class="sheet__tick sheet__tick--tr" aria-hidden="true"></span>
        <span class="sheet__tick sheet__tick--bl" aria-hidden="true"></span><span class="sheet__tick sheet__tick--br" aria-hidden="true"></span>
        <div class="sheet__stage" data-stage>${p.images.map((im, i) => img(r, `products/${im}.jpg`, { alt: `${p.name}, view ${i + 1} of ${n}`, sizes: '(min-width: 64rem) 55vw, 100vw', eager: i === 0, vt: i === 0 ? 'p-' + p.slug : '', cls: i === 0 ? 'is-on' : '' })).join('')}</div>
        <dl class="sheet__block" aria-label="Title block">
          <div><dt>Part family</dt><dd>${esc(p.name)}</dd></div>
          <div><dt>Sector</dt><dd>${p.sectors.map(sectorLabel).join(', ')}</dd></div>
          <div><dt>View</dt><dd data-view>1 of ${n}</dd></div>
        </dl>
      </div>
      ${n > 1 ? `<div class="thumbs" role="group" aria-label="Product views">${p.images.map((im, i) => `<button type="button" class="thumb" aria-pressed="${i === 0}" data-thumb="${i}">${img(r, `products/${im}.jpg`, { alt: `View ${i + 1}`, sizes: '96px', small: true })}</button>`).join('')}</div>` : ''}
    </div>
    <div class="pdp__info">
      <p class="pdp__cat"><a href="${r}products.html?category=${p.category}">${esc(catLabel(p.category))}</a></p>
      <h1>${esc(p.name)}</h1>
      <p class="lead">${esc(p.desc)}</p>
      ${p.applications?.length ? `<h2 class="pdp__h">Applications</h2><ul class="tags">${p.applications.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>` : '<!-- Applications: none supplied, module hidden -->'}
      <div class="actions">
        <a class="btn btn--primary" href="mailto:${D.site.email}?subject=${encodeURIComponent('Enquiry: ' + p.name)}" data-enquire data-product="${esc(p.name)}" data-ref="${p.slug}">Enquire About This Product</a>
        ${p.datasheet ? `<a class="btn btn--outline" href="${p.datasheet}">Download datasheet</a>` : '<!-- Datasheet: none supplied, hidden -->'}
      </div>
    </div>
  </div>
</section>
${p.tech ? `<section class="section section--tight pdp-tech">
  <div class="container pdp-tech__in">
    <h2 class="section__title">Technical information</h2>
    <table class="spec"><caption>${esc(p.tech.caption)}</caption><thead><tr><th scope="col">Stage</th><th scope="col">Equipment or capability</th></tr></thead><tbody>${p.tech.rows.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table>
  </div>
</section>` : '<!-- Technical information: no data supplied, section hidden -->'}
<section class="section section--tint">
  <div class="container">
    <div class="section__head"><h2 class="section__title">Related products</h2><a class="link" href="${r}products.html">All products ${arrow}</a></div>
    <div class="pgrid pgrid--3">${related(p).map((q) => productCard(r, q)).join('')}</div>
  </div>
</section>`,
  });
}

// FACILITIES
page({
  file: 'facilities.html', active: 'facilities',
  title: 'Facilities | Echjay',
  desc: 'Echjay forging, heat treatment, machining and engineering facilities in Gujarat and Maharashtra.',
  body: `
${crumbs('', [['Facilities', 'facilities.html']])}
${pageHero({ r: '', title: 'Facilities', lead: 'Forging, heat treatment, machining and engineering, integrated across Echjay’s manufacturing sites in Gujarat and Maharashtra.', image: 'site/7.jpg', alt: 'Echjay forging shop floor' })}
<section class="section section--tight">
  <div class="container">
    <!-- CONFIRM: plant list, ownership and photos. Capacity figures held back pending confirmation. -->
    <ul class="plants">${D.plants.map((p) => `<li class="plant"><h2>${esc(p.name)}</h2><p class="plant__place">${esc(p.place)}</p><p>${esc(p.line)}</p></li>`).join('')}</ul>
  </div>
</section>
<nav class="subnav" aria-label="Capabilities"><div class="container"><ul>${D.capabilities.map((c) => `<li><a href="#${c.key}">${c.name}</a></li>`).join('')}</ul></div></nav>

<section class="section" id="forging">
  <div class="container facility">
    <figure class="facility__media">${img('', 'site/cold_forging_new.jpg', { alt: 'Schuler cold forging press with an operator', sizes: '(min-width: 64rem) 55vw, 100vw' })}<figcaption>Cold forging, Schuler press line</figcaption></figure>
    <div class="facility__text">
      <h2>Forging</h2>
      <p>Hot, warm, cold and ring rolling forging under one roof.</p>
      <dl class="kv">
        <div><dt>Cold forging</dt><dd>Schuler 900 T and 2500 T fully automatic hydraulic presses, 4 stations; parts up to 17 kg</dd></div>
        <div><dt>Closed-die hot forging</dt><dd>Pneumatic drop hammers, 1 to 5 t; upsetters, 2″ (400 T) to 6″ (1200 T); mechanical and screw presses, 800 T to 2500 T</dd></div>
        <div><dt>Ring rolling</dt><dd>Axial and radial, 63/80 t; rings up to 2.5 m diameter, flanges up to 80″</dd></div>
        <div><dt>Warm forging</dt><dd>Introduced in 2024</dd></div>
      </dl>
    </div>
  </div>
</section>
<section class="section section--tint" id="heat-treatment">
  <div class="container facility facility--text">
    <h2>Heat treatment</h2>
    <ul class="tags tags--big"><li>Isothermal annealing</li><li>Normalising</li><li>Hardening & tempering</li><li>Gas carburising</li><li>Gas nitriding</li><li>Induction hardening</li></ul>
    <p class="muted">Quench media: water, polymer and oil.</p>
    <!-- IMAGE NEEDED: heat treatment furnace photograph. -->
  </div>
</section>
<section class="section" id="machining">
  <div class="container facility facility--flip">
    <figure class="facility__media">${img('', 'site/spline.jpg', { alt: 'Spline rolling of a shaft on a CNC machine', sizes: '(min-width: 64rem) 55vw, 100vw' })}<figcaption>CNC and gear shop</figcaption></figure>
    <div class="facility__text">
      <h2>Machining</h2>
      <p>CNC and gear shop for crown wheels, gears, shafts, flanges, spindles and hubs.</p>
      <ul class="cols-list"><li>CNC turning</li><li>Vertical machining centres</li><li>Hobbing and shaping</li><li>Shaving</li><li>Spline rolling</li><li>Broaching and honing</li><li>Cylindrical and internal grinding</li><li>Gear tooth rounding and chamfering</li><li>Carburising furnaces for gears</li></ul>
    </div>
  </div>
</section>
<section class="section section--dark" id="engineering">
  <div class="container facility facility--text">
    <h2>Engineering & development</h2>
    <p class="lead">Our team works closely with customers through a rigorous Production Part Approval Process.</p>
    <ul class="tags tags--dark tags--big"><li>CAD/CAM/CAE/DE product development capability</li><li>Value engineering</li><li>First time right</li></ul>
  </div>
</section>
<section class="section">
  <div class="container">
    <h2 class="section__title">Inside the plants</h2>
    <ul class="gallery">
      <li class="gallery__wide">${img('', 'site/6.jpg', { alt: 'Schuler press hall', sizes: '(min-width: 64rem) 66vw, 100vw' })}</li>
      <li>${img('', 'site/Hammer-shop-new.jpg', { alt: 'Operators at a forging press', sizes: '(min-width: 64rem) 33vw, 100vw' })}</li>
      <li>${img('', 'site/machine-shop-new2.jpg', { alt: 'Robotic shaft handling cell', sizes: '(min-width: 64rem) 33vw, 100vw' })}</li>
      <li class="gallery__wide">${img('', 'site/ring_rolling.jpg', { alt: 'Hot ring on the ring rolling line', sizes: '(min-width: 64rem) 66vw, 100vw' })}</li>
    </ul>
  </div>
</section>`,
});

// QUALITY
const labs = [
  { h: 'Mechanical & metallurgical labs', img: 'site/material_testing_std_room1.jpg', alt: 'Hardness testing equipment', list: ['Universal testing: tensile, elongation, yield point, reduction of area', 'Charpy and Izod impact testing at elevated, room and sub-zero temperatures', 'Hardness testing: Rockwell, Brinell and Vickers', 'Metallography and image analysis', 'Dimensional measurements', 'Hardenability testing (end quench)'] },
  { h: 'Standard room & in-house metrology', img: 'site/material_testing_std_room2.jpg', alt: 'Precision measuring instruments in the standard room', text: 'In-house calibration of all dimensional instruments, gauges, jigs and fixtures, traceable to the Government National Physical Laboratory. Includes gear lead and profile testing, gear pitch testing, profile projector, 2D digital height gauge and portable CMM.' },
  { h: 'Computer-aided SQC', img: 'site/cwpgc-2.jpg', alt: 'Klingelnberg P65 gear measuring centre', text: 'Fully automatic CNC gear measuring with Wenzel WGT 350 and Klingelnberg P40, for workpieces up to 400 mm diameter and 700 mm between centres. Online electronic measuring on CNC turning centres with automatic tool wear compensation.' },
  { h: 'Chemical & spectrometry lab', img: 'site/qualities-we-llok-for-new.jpg', alt: 'Engineer operating a spectrometer', text: 'Wet analysis, emission spectrography and X-ray metal grade testing.' },
  { h: 'Non-destructive testing', text: 'Ultrasonic flaw detection, dye penetrant, magnetic particle and eddy current testing. QC engineers are qualified to ASNT standards.' },
  { h: 'Qualified QC engineers', img: 'site/human_resource2.jpg', alt: 'QC engineer at a coordinate measuring machine', text: 'Trained and qualified Quality Control Engineers ensure accurate, compliant and reliable product acceptance before shipment.' },
];
page({
  file: 'quality.html', active: 'quality',
  title: 'Quality | Echjay',
  desc: 'Echjay quality policy, certifications (IATF 16949, ISO 9001, ISO 14001, ISO 45001, TISAX) and testing facilities.',
  body: `
${crumbs('', [['Quality', 'quality.html']])}
${pageHero({ r: '', variant: 'split', title: 'Quality', lead: 'Certified management systems and in-house laboratories for mechanical, metallurgical, chemical and non-destructive testing.', image: 'site/material_testing_lab_new.jpg', alt: 'Metallographer examining a sample under a microscope' })}
<section class="section">
  <div class="container policy">
    <h2 class="policy__title">Quality policy</h2>
    <div class="policy__body">
      <h3>Our quality commitment</h3>
      <p>We are committed to manufacture and supply products which meet the agreed upon quality requirements of our customers by identifying and addressing risks that may impact product conformity and customer satisfaction.</p>
      <p>We drive continual improvement in our processes and operations through proactive management initiatives.</p>
      <h3>Quality objectives</h3>
      <ol class="objectives">
        <li>Enhance customer satisfaction and responsiveness.</li>
        <li>Maintain and continually improve recognized quality management systems.</li>
        <li>Identify and address risks and opportunities that can affect product conformity.</li>
        <li>Prevent defects through robust processes and controls.</li>
        <li>Reduce variation and eliminate waste.</li>
        <li>Drive continual improvement in technology, processes, and productivity to strengthen technical and operational competence.</li>
      </ol>
      <h3>Quality assurance and management systems</h3>
      <p>We comply and follow Quality Management Systems aligned with certified to ISO 9001:2015 and IATF 16949:2016, accredited by TUV Sud Germany.</p>
      <p>Our Environmental Management System certified as per ISO 14001 and Occupational Health and Safety Management System complies with ISO 45001 are followed.</p>
      <p>We are TISAX AL2 assessed and registered on the ENX Portal, reinforcing our commitment to information security across our organization.</p>
    </div>
  </div>
</section>
<section class="section section--tint" id="certifications">
  <div class="container">
    <div class="section__head"><h2 class="section__title">Certifications & approvals</h2></div>
    <!-- IMAGE NEEDED: certificate thumbnails. Files currently link to the existing site. -->
    <ul class="docs">${D.certificates.map((c) => `<li class="doc"><svg class="doc__icon" width="32" height="40" viewBox="0 0 32 40" aria-hidden="true"><path d="M1 1h21l9 9v29H1z M22 1v9h9" fill="none" stroke="currentColor"/></svg><h3>${esc(c.name)}</h3><a class="link" href="${c.file}" target="_blank" rel="noopener">Certificate, PDF <span class="visually-hidden">(${esc(c.name)}, opens in a new tab)</span></a></li>`).join('')}</ul>
  </div>
</section>
<section class="section">
  <div class="container">
    <h2 class="section__title">Testing & inspection</h2>
    <ul class="labs">${labs.map((l) => `<li class="lab${l.img ? '' : ' lab--text'}">${l.img ? `<div class="lab__media">${img('', l.img, { alt: l.alt, sizes: '(min-width: 64rem) 31vw, (min-width: 40rem) 45vw, 90vw', small: true })}</div>` : ''}<h3>${l.h}</h3>${l.list ? `<ul class="lab__list">${l.list.map((x) => `<li>${x}</li>`).join('')}</ul>` : `<p>${l.text}</p>`}</li>`).join('')}</ul>
  </div>
</section>`,
});

// LIFE AT ECHJAY
page({
  file: 'life-at-echjay.html', active: 'life',
  title: 'Life at Echjay | Careers',
  desc: 'Life at Echjay: a workforce of more than 2,000 people. We educate, train, empower and reward our team.',
  body: `
${crumbs('', [['Careers', 'life-at-echjay.html'], ['Life at Echjay', '']])}
<section class="life-hero">
  <div class="container life-hero__grid">
    <div class="life-hero__text">
      <h1>Life at Echjay</h1>
      <p class="lead">We educate, train, empower and reward our team. A workforce of more than 2,000 people works in a positive, friendly environment that fosters teamwork.</p>
      <a class="btn btn--primary" href="join-echjay.html">Join Echjay</a>
    </div>
    <figure class="life-hero__a">${img('', 'site/human_resource.jpg', { alt: 'Echjay engineers in hard hats talking on the shop floor', eager: true, sizes: '(min-width: 64rem) 40vw, 100vw' })}</figure>
    <figure class="life-hero__b">${img('', 'site/material_testing_lab_new.jpg', { alt: 'Engineers at work in the metallurgy lab', sizes: '(min-width: 64rem) 26vw, 100vw' })}</figure>
  </div>
</section>
<section class="section">
  <div class="container">
    <h2 class="section__title">What we commit to</h2>
    <ol class="themes">
      <li><h3>Fair labour practices</h3></li>
      <li><h3>Employee wellbeing</h3></li>
      <li><h3>Safe working conditions</h3></li>
    </ol>
    <!-- CONTENT NEEDED: one approved line per theme, plus training and workplace photography. -->
  </div>
</section>
<section class="section section--tint">
  <div class="container">
    <ul class="gallery gallery--people">
      <li>${img('', 'site/human_resource2.jpg', { alt: 'QC engineer measuring a part on a CMM', sizes: '(min-width: 64rem) 33vw, 100vw' })}</li>
      <li class="gallery__wide">${img('', 'site/Hammer-shop-new.jpg', { alt: 'Two operators at a forging press', sizes: '(min-width: 64rem) 66vw, 100vw' })}</li>
      <li>${img('', 'site/qualities-we-llok-for-new.jpg', { alt: 'Engineer running a spectrometer', sizes: '(min-width: 64rem) 33vw, 100vw' })}</li>
    </ul>
  </div>
</section>
<section class="section section--dark">
  <div class="container split-cta">
    <div><h2>Positive, motivated, honest</h2><p>The qualities we look for in everyone who joins Echjay.</p></div>
    <div class="actions"><a class="btn btn--primary" href="join-echjay.html">Join Echjay</a></div>
  </div>
</section>`,
});

// JOIN ECHJAY
const vacancyList = D.vacancies.length
  ? `<ul class="roles">${D.vacancies.map((v, i) => `<li class="role"><details><summary><span class="role__title">${esc(v.title)}</span><span class="role__meta">${esc(v.department)}</span><span class="role__meta">${esc(v.location)}</span></summary><div class="role__body"><p>${esc(v.summary)}</p>${v.points?.length ? `<ul>${v.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}<a class="btn btn--outline btn--small" href="#apply" data-role="${esc(v.title)}">Apply for this role</a></div></details></li>`).join('')}</ul>`
  : `<div class="empty empty--inline"><h3>No open positions are listed right now</h3><p>You can still send us your CV for future roles using the form below, or email <a href="mailto:${D.site.hrEmail}">${D.site.hrEmail}</a>.</p></div>`;
page({
  file: 'join-echjay.html', active: 'join',
  title: 'Join Echjay | Careers',
  desc: 'Current openings at Echjay Industries and how to send your CV.',
  body: `
${crumbs('', [['Careers', 'life-at-echjay.html'], ['Join Echjay', '']])}
${pageHero({ r: '', variant: 'plain', title: 'Join Echjay', lead: 'We look for people who are positive, intelligent, motivated, focused, hard working and honest.' })}
<section class="section section--flush-top">
  <div class="container join">
    <div class="join__openings">
      <h2 class="section__title">Openings</h2>
      ${vacancyList}
    </div>
    <form class="form join__form" id="apply" data-proto-form="cv" novalidate>
      <h2>Send your CV</h2>
      <div class="field"><label for="cv-name">Full name</label><input id="cv-name" name="name" type="text" autocomplete="name" required><p class="field__msg" aria-live="polite"></p></div>
      <div class="field"><label for="cv-email">Email</label><input id="cv-email" name="email" type="email" autocomplete="email" required><p class="field__msg" aria-live="polite"></p></div>
      <div class="field"><label for="cv-phone">Phone</label><input id="cv-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required><p class="field__msg" aria-live="polite"></p></div>
      <div class="field"><label for="cv-role">Role or area of interest</label><input id="cv-role" name="role" type="text"><p class="field__msg"></p></div>
      <div class="field"><label for="cv-file">CV <span class="opt">(PDF or Word)</span></label><input id="cv-file" name="cv" type="file" accept=".pdf,.doc,.docx" required><p class="field__msg" aria-live="polite"></p></div>
      <p class="proto-note">Prototype: this form is not connected to a server, so nothing is sent. Until it is, email <a href="mailto:${D.site.hrEmail}">${D.site.hrEmail}</a>.</p>
      <button type="submit" class="btn btn--primary">Submit application</button>
      <div class="form-status" role="status" aria-live="polite" hidden></div>
    </form>
  </div>
</section>`,
});

// AWARDS
page({
  file: 'awards.html', active: 'awards',
  title: 'Awards & Recognition | Echjay',
  desc: 'Supplier awards and recognition received by Echjay Industries from customers including M&M, Automotive Axles, Caterpillar and ISRO.',
  body: `
${crumbs('', [['Awards & Recognition', 'awards.html']])}
${pageHero({ r: '', variant: 'plain', title: 'Awards & Recognition', lead: 'Supplier awards from the customers and organisations Echjay works with. Certifications are listed under <a href="quality.html#certifications">Quality</a>.' })}
<section class="section section--flush-top">
  <div class="container">
    <ul class="awards">${D.awards.map((a, i) => `<li class="award">
      <button type="button" class="award__open" data-lightbox="${i}" aria-label="Enlarge: ${esc(a.title)}">
        <span class="award__frame">${img('', a.img, { alt: '', sizes: '(min-width: 64rem) 22vw, (min-width: 40rem) 30vw, 45vw', small: true })}</span>
      </button>
      <h2 class="award__title">${esc(a.title)}</h2>
      <p class="award__meta"><span>${esc(a.org)}</span>${a.year ? `<time>${a.year}</time>` : ''}</p>
    </li>`).join('')}</ul>
  </div>
</section>
<dialog class="lightbox" id="lightbox" aria-label="Award image">
  <figure><img src="assets/img/${D.awards[0].img}" alt="${esc(D.awards[0].title)}" width="1200" height="900" data-lb-img><figcaption data-lb-cap></figcaption></figure>
  <div class="lightbox__nav">
    <button type="button" class="btn btn--ghost-light btn--small" data-lb-prev>Previous</button>
    <button type="button" class="btn btn--ghost-light btn--small" data-lb-next>Next</button>
    <button type="button" class="btn btn--ghost-light btn--small" data-close>Close</button>
  </div>
</dialog>
<script type="application/json" id="awards-data">${JSON.stringify(D.awards.map((a) => ({ src: 'assets/img/' + a.img, title: a.title, meta: a.org + (a.year ? ', ' + a.year : '') })))}</script>`,
});

console.log('built', 11 + D.products.length, 'pages');
