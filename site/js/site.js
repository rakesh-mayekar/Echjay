/* Echjay prototype interactions. Progressive enhancement: every page renders and
   links work without this file. No dependencies. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- sticky header state ---------- */
  const header = $('[data-header]');
  if (header) {
    let ticking = false;
    const update = () => { header.classList.toggle('is-stuck', scrollY > 36); ticking = false; };
    addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    update();
  }

  /* ---------- dropdown menus ---------- */
  const subs = $$('.has-sub');
  const closeAll = (except) => subs.forEach((li) => {
    if (li === except) return;
    li.classList.remove('is-open');
    $('button', li).setAttribute('aria-expanded', 'false');
  });
  subs.forEach((li) => {
    const btn = $('button', li);
    btn.addEventListener('click', () => {
      const open = !li.classList.contains('is-open');
      closeAll(li);
      li.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    li.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) btn.setAttribute('aria-expanded', 'true'); });
    li.addEventListener('mouseleave', () => { if (!li.classList.contains('is-open')) btn.setAttribute('aria-expanded', 'false'); });
    li.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && li.classList.contains('is-open')) { closeAll(); btn.focus(); }
    });
    li.addEventListener('focusout', (e) => { if (!li.contains(e.relatedTarget)) { li.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); } });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.has-sub')) closeAll(); });

  /* ---------- mobile navigation ---------- */
  const toggle = $('.menu-toggle');
  const mnav = $('#mobile-nav');
  if (toggle && mnav) {
    const set = (open) => { mnav.hidden = !open; toggle.setAttribute('aria-expanded', String(open)); toggle.textContent = open ? 'Close' : 'Menu'; };
    toggle.addEventListener('click', () => set(mnav.hidden));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mnav.hidden) { set(false); toggle.focus(); } });
    matchMedia('(min-width: 72.01rem)').addEventListener('change', (m) => { if (m.matches) set(false); });
  }

  /* ---------- dialogs ---------- */
  const enquiry = $('#enquiry');
  $$('dialog').forEach((d) => {
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    $$('[data-close]', d).forEach((b) => b.addEventListener('click', () => d.close()));
  });
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-enquire]');
    if (!trigger || !enquiry?.showModal) return;
    e.preventDefault();
    const refField = $('[data-ref-field]', enquiry);
    const product = trigger.dataset.product;
    refField.hidden = !product;
    $('#enq-product').value = product || '';
    $('#enq-ref').value = trigger.dataset.ref || '';
    resetStatus($('form', enquiry));
    enquiry.showModal();
    $('#enq-name').focus();
  });

  /* ---------- prototype forms: validate, never fake success ---------- */
  function resetStatus(form) { const s = $('.form-status', form); if (s) { s.hidden = true; s.innerHTML = ''; } }
  $$('[data-proto-form]').forEach((form) => {
    form.addEventListener('input', (e) => {
      const f = e.target;
      if (f.getAttribute('aria-invalid') === 'true' && f.checkValidity()) { f.removeAttribute('aria-invalid'); msg(f, ''); }
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let first = null;
      $$('input, textarea', form).forEach((f) => {
        if (f.type === 'hidden' || f.readOnly) return;
        if (!f.checkValidity()) {
          f.setAttribute('aria-invalid', 'true');
          msg(f, f.validity.valueMissing ? 'Required.' : f.type === 'email' ? 'Enter an email address like name@company.com.' : 'Check this field.');
          first ||= f;
        } else { f.removeAttribute('aria-invalid'); msg(f, ''); }
      });
      if (first) { first.focus(); return; }
      const status = $('.form-status', form);
      const data = new FormData(form);
      const isCv = form.dataset.protoForm === 'cv';
      const to = isCv ? 'hrd@echjayindustries.com' : 'info@echjayindustries.com';
      const subject = isCv ? `Application: ${data.get('role') || 'General'}` : `Enquiry${data.get('product') ? ': ' + data.get('product') : ''}`;
      const body = isCv
        ? `Name: ${data.get('name')}\nPhone: ${data.get('phone')}\n\n(Please attach your CV.)`
        : `Name: ${data.get('name')}\nCompany: ${data.get('company')}\nPhone: ${data.get('phone') || ''}\nProduct ref: ${data.get('product_ref') || ''}\n\n${data.get('message')}`;
      status.innerHTML = `<strong>Not sent.</strong> This prototype is not connected to a server yet. <a href="mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}">Open this ${isCv ? 'application' : 'enquiry'} in your email app</a> instead.`;
      status.hidden = false;
    });
  });
  function msg(f, text) { const m = f.closest('.field')?.querySelector('.field__msg'); if (m) m.textContent = text; }

  /* ---------- catalogue filtering ---------- */
  const catalog = $('[data-catalog]');
  if (catalog) {
    const form = $('[data-filters]', catalog);
    const cards = $$('.pcard', catalog);
    const count = $('[data-count]', catalog);
    const empty = $('[data-empty]', catalog);
    const grid = $('[data-grid]', catalog);
    form.hidden = false;
    const params = new URLSearchParams(location.search);
    const sector = params.get('sector') || '';
    const cats = params.getAll('category');
    const radio = $(`input[name="sector"][value="${CSS.escape(sector)}"]`, form);
    if (radio) radio.checked = true;
    cats.forEach((c) => { const cb = $(`input[name="category"][value="${CSS.escape(c)}"]`, form); if (cb) cb.checked = true; });
    if (params.get('q')) form.q.value = params.get('q');

    const apply = () => {
      const q = form.q.value.trim().toLowerCase();
      const s = $('input[name="sector"]:checked', form)?.value || '';
      const cs = $$('input[name="category"]:checked', form).map((c) => c.value);
      let n = 0;
      cards.forEach((card) => {
        const ok = (!q || card.dataset.name.includes(q))
          && (!s || card.dataset.sector.split(' ').includes(s))
          && (!cs.length || cs.includes(card.dataset.category));
        card.classList.toggle('is-hidden', !ok);
        if (ok) n++;
      });
      count.textContent = `${n} product ${n === 1 ? 'family' : 'families'}${s || cs.length || q ? ' match' : ''}`;
      empty.hidden = n > 0;
      grid.hidden = n === 0;
      const next = new URLSearchParams();
      if (s) next.set('sector', s);
      cs.forEach((c) => next.append('category', c));
      if (q) next.set('q', q);
      history.replaceState(null, '', next.toString() ? `?${next}` : location.pathname);
    };
    form.addEventListener('input', apply);
    form.addEventListener('submit', (e) => e.preventDefault());
    form.addEventListener('reset', () => setTimeout(apply));
    $('[data-reset]', catalog)?.addEventListener('click', () => { form.reset(); form.q.focus(); });
    apply();
  }

  /* ---------- product gallery ---------- */
  const gallery = $('[data-gallery]');
  if (gallery) {
    const imgs = $$('[data-stage] img', gallery);
    const view = $('[data-view]', gallery);
    $$('[data-thumb]', gallery).forEach((btn) => btn.addEventListener('click', () => {
      const i = Number(btn.dataset.thumb);
      imgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
      $$('[data-thumb]', gallery).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      if (view) view.textContent = `${i + 1} of ${imgs.length}`;
    }));
  }

  /* ---------- awards lightbox ---------- */
  const lb = $('#lightbox');
  const lbData = $('#awards-data');
  if (lb && lbData && lb.showModal) {
    const items = JSON.parse(lbData.textContent);
    const im = $('[data-lb-img]', lb);
    const cap = $('[data-lb-cap]', lb);
    let cur = 0;
    const show = (i) => {
      cur = (i + items.length) % items.length;
      im.src = items[cur].src; im.alt = items[cur].title;
      cap.textContent = `${items[cur].title}. ${items[cur].meta}`;
    };
    $$('[data-lightbox]').forEach((b) => b.addEventListener('click', () => { show(Number(b.dataset.lightbox)); lb.showModal(); }));
    $('[data-lb-prev]', lb).addEventListener('click', () => show(cur - 1));
    $('[data-lb-next]', lb).addEventListener('click', () => show(cur + 1));
    lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
  }

  /* ---------- in-page subnav highlight ---------- */
  const subLinks = $$('.subnav a[href^="#"]');
  if (subLinks.length && 'IntersectionObserver' in window) {
    const map = new Map(subLinks.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { subLinks.forEach((a) => a.classList.remove('is-active')); map.get(en.target.id)?.classList.add('is-active'); }
    }), { rootMargin: '-40% 0px -55% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- one reveal pattern ---------- */
  if (!reduced && 'IntersectionObserver' in window) {
    const groups = ['.pgrid', '.panels', '.apps', '.labs', '.awards', '.award-row', '.gallery'];
    const els = [];
    groups.forEach((g) => $$(g).forEach((grid) => [...grid.children].forEach((el, i) => { el.classList.add('reveal'); el.style.setProperty('--i', i % 4); els.push(el); })));
    $$('.intro__media, .fq__media, .facility__media').forEach((el) => { el.classList.add('reveal'); els.push(el); });
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
  }
})();
