/* Echjay wireframe interactions: menus, drawer, filters, thumbnails, demo forms. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* dropdowns: click / Enter / Space to open, Escape or outside click to close */
  const dds = $$('.dd');
  const close = (except) => dds.forEach((d) => { if (d !== except) { d.classList.remove('is-open'); $('button', d).setAttribute('aria-expanded', 'false'); } });
  dds.forEach((d) => {
    const b = $('button', d);
    b.addEventListener('click', () => { const o = !d.classList.contains('is-open'); close(d); d.classList.toggle('is-open', o); b.setAttribute('aria-expanded', String(o)); });
    d.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); b.focus(); } });
    d.addEventListener('focusout', (e) => { if (!d.contains(e.relatedTarget)) close(); });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.dd')) close(); });

  /* header: glass over the banner, solid white once the page scrolls */
  const hdr = $('[data-hdr]');
  if (hdr) {
    const upd = () => hdr.classList.toggle('is-scrolled', scrollY > 40);
    addEventListener('scroll', upd, { passive: true }); upd();
  }

  /* master banner slider: arrows, dots, keys, swipe; autoplay 6s pauses on hover/focus, has a pause button, off for reduced motion */
  const banner = $('[data-mb]');
  if (banner) {
    document.documentElement.classList.add('mb-ready');
    const slides = $$('.mb__slide', banner), dots = $$('.mb__dot', banner), pauseBtn = $('[data-mb-pause]', banner);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cur = 0, timer = null, paused = reduce, hold = false;
    const go = (i) => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((sl, k) => { const on = k === cur; sl.classList.toggle('is-on', on); sl.setAttribute('aria-hidden', String(!on)); $$('a, button', sl).forEach((el) => { el.tabIndex = on ? 0 : -1; }); });
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === cur)));
    };
    const tick = () => { clearInterval(timer); if (!paused && !hold) timer = setInterval(() => go(cur + 1), 6000); };
    const setPaused = (v) => { paused = v; pauseBtn.textContent = v ? 'Play' : 'Pause'; pauseBtn.setAttribute('aria-label', v ? 'Play slideshow' : 'Pause slideshow'); tick(); };
    $('[data-mb-next]', banner).addEventListener('click', () => { go(cur + 1); tick(); });
    $('[data-mb-prev]', banner).addEventListener('click', () => { go(cur - 1); tick(); });
    dots.forEach((d, k) => d.addEventListener('click', () => { go(k); tick(); }));
    pauseBtn.addEventListener('click', () => setPaused(!paused));
    banner.addEventListener('mouseenter', () => { hold = true; tick(); });
    banner.addEventListener('mouseleave', () => { hold = false; tick(); });
    banner.addEventListener('focusin', () => { hold = true; tick(); });
    banner.addEventListener('focusout', (e) => { if (!banner.contains(e.relatedTarget)) { hold = false; tick(); } });
    banner.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { go(cur + 1); tick(); } if (e.key === 'ArrowLeft') { go(cur - 1); tick(); } });
    let x0 = null;
    banner.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    banner.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) { go(cur + (dx < 0 ? 1 : -1)); tick(); } x0 = null; });
    document.addEventListener('visibilitychange', () => { hold = document.hidden; tick(); });
    go(0); setPaused(reduce);
  }

  /* about: horizontal timeline arrows */
  $$('[data-htl]').forEach((track) => {
    const nav = $('[data-htl-nav]', track.parentElement);
    if (!nav) return;
    const prev = $('[data-prev]', nav), next = $('[data-next]', nav);
    const upd = () => { prev.disabled = track.scrollLeft < 4; next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4; };
    const go = (d) => track.scrollBy({ left: d * track.clientWidth * 0.75, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    prev.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1));
    track.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); addEventListener('resize', upd); upd();
  });

  /* join: Apply Now opens the application form with the role filled in */
  const applyDlg = $('#apply-dialog');
  if (applyDlg) {
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-apply]'); if (!b) return;
      $('#a-role', applyDlg).value = b.dataset.apply;
      const st = $('.demo', applyDlg); if (st) st.hidden = true;
      applyDlg.showModal(); $('#a-name', applyDlg).focus();
    });
    $$('[data-close]', applyDlg).forEach((x) => x.addEventListener('click', () => applyDlg.close()));
    applyDlg.addEventListener('click', (e) => { if (e.target === applyDlg) applyDlg.close(); });
  }

  /* awards: filter by type */
  const aw = $('[data-awards]');
  if (aw) {
    const btns = $$('.chips--filter button', aw), items = $$('.awards > li', aw);
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      items.forEach((li) => { li.hidden = !!b.dataset.type && li.dataset.type !== b.dataset.type; });
    }));
  }

  /* impact slider: crossfade, arrows, keys, swipe, infinite loop, no autoplay (as the reference) */
  $$('[data-imp]').forEach((imp) => {
    document.documentElement.classList.add('imp-ready');
    const slides = $$('.imp__slide', imp), count = $('.imp__count', imp), n = slides.length;
    let cur = 0;
    const go = (i) => {
      cur = (i + n) % n;
      slides.forEach((sl, k) => { const on = k === cur; sl.classList.toggle('is-on', on); sl.setAttribute('aria-hidden', String(!on)); $$('a, button', sl).forEach((el) => { el.tabIndex = on ? 0 : -1; }); });
      count.textContent = `${String(cur + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
    };
    $('[data-imp-prev]', imp).addEventListener('click', () => go(cur - 1));
    $('[data-imp-next]', imp).addEventListener('click', () => go(cur + 1));
    imp.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); });
    let x0 = null;
    imp.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    imp.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); x0 = null; });
    go(0);
  });

  /* mobile drawer */
  const mb = $('.menu-btn'), dr = $('#drawer');
  if (mb && dr) {
    const set = (o) => { dr.hidden = !o; mb.setAttribute('aria-expanded', String(o)); mb.textContent = o ? 'Close' : 'Menu'; document.body.style.overflow = o ? 'hidden' : ''; };
    mb.addEventListener('click', () => set(dr.hidden));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !dr.hidden) { set(false); mb.focus(); } });
    addEventListener('pageshow', () => set(false)); // closed again after Back navigation
  }

  /* catalogue: search + sector, synced to the URL */
  const cat = $('[data-catalog]');
  if (cat) {
    const f = $('#filters', cat), cards = $$('.pcard', cat), count = $('[data-count]', cat), empty = $('[data-empty]', cat), grid = $('[data-grid]', cat);
    const fb = $('.filter-btn', cat);
    fb.addEventListener('click', () => { const o = !f.classList.contains('is-open'); f.classList.toggle('is-open', o); fb.setAttribute('aria-expanded', String(o)); fb.textContent = o ? 'Hide filters' : 'Filters'; });
    const params = new URLSearchParams(location.search);
    const s0 = params.get('sector') || '';
    const r0 = $(`input[name=sector][value="${CSS.escape(s0)}"]`, f); if (r0) r0.checked = true;
    if (params.get('q')) f.q.value = params.get('q');
    const apply = () => {
      const q = f.q.value.trim().toLowerCase(), s = $('input[name=sector]:checked', f).value;
      let n = 0;
      cards.forEach((c) => { const ok = (!q || c.dataset.name.includes(q)) && (!s || c.dataset.sectors.split(' ').includes(s)); c.classList.toggle('is-hidden', !ok); if (ok) n++; });
      const label = s ? $(`input[name=sector][value="${s}"]`, f).parentElement.textContent.trim() : '';
      count.textContent = `${n} product${n === 1 ? '' : 's'}${label ? ` in ${label}` : ''}${q ? ` matching “${q}”` : ''}`;
      empty.hidden = n > 0; grid.hidden = n === 0;
      const p = new URLSearchParams(); if (s) p.set('sector', s); if (q) p.set('q', q);
      history.replaceState(null, '', p.toString() ? `?${p}` : location.pathname);
      fb.textContent = f.classList.contains('is-open') ? 'Hide filters' : `Filters${s || q ? ' (active)' : ''}`;
    };
    f.addEventListener('input', apply);
    f.addEventListener('submit', (e) => e.preventDefault());
    f.addEventListener('reset', () => setTimeout(apply));
    $('[data-reset]', cat).addEventListener('click', () => f.reset());
    apply();
  }

  /* product view thumbnails (selection state only; no images in the wireframe) */
  $$('[data-gallery]').forEach((g) => {
    const main = $('.pdp__main .ph__label', g);
    $$('.thumb', g).forEach((t, i) => t.addEventListener('click', () => {
      $$('.thumb', g).forEach((x) => x.setAttribute('aria-pressed', String(x === t)));
      if (main) main.textContent = `Product Image (view ${i + 1})`;
    }));
  });

  /* enquiry: carry product reference / sector from the URL */
  const ref = $('[data-ref]');
  if (ref) {
    const p = new URLSearchParams(location.search);
    const data = JSON.parse($('#products-data')?.textContent || '{}');
    const slug = p.get('product');
    if (slug && data[slug]) {
      ref.hidden = false;
      $('#e-ref').value = data[slug].name;
      $('[data-ref-link]').href = `products/${slug}.html`;
      const sel = $('#e-sector'); if (sel && data[slug].sector) sel.value = data[slug].sector;
    }
    const sec = p.get('sector'); if (sec && $('#e-sector')) $('#e-sector').value = sec;
  }

  /* demo forms: validate, never transmit, never imply sending */
  $$('[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let first = null;
      $$('input, textarea', form).forEach((el) => {
        if (el.readOnly) return;
        const m = el.closest('.field')?.querySelector('.err');
        if (!el.checkValidity()) { el.setAttribute('aria-invalid', 'true'); if (m) m.textContent = el.validity.valueMissing ? 'Required' : 'Check this field'; first ||= el; }
        else { el.removeAttribute('aria-invalid'); if (m) m.textContent = ''; }
      });
      if (first) { first.focus(); return; }
      const d = $('.demo', form);
      d.textContent = 'Wireframe demo: nothing was sent. On the live site this form will submit to Echjay.';
      d.hidden = false;
    });
  });
})();
