/* ══════════════════════════════════════════
   PATRUNI AÇOS — main.js v3
   ══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  initData();
  initNav();
  initReveal();
  initHero();
  initWAFloat();
});

/* ── NAV ──────────────────────────────────── */
function initNav() {
  const nav  = document.getElementById('nav');
  const ham  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');

  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
    if (window.scrollY > 60) nav.classList.add('scrolled');
  }

  if (ham && menu) {
    ham.addEventListener('click', () => {
      menu.classList.toggle('open');
      document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
    });
    menu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        menu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }
}

/* ── HERO ZOOM ────────────────────────────── */
function initHero() {
  const bg = document.getElementById('heroBg');
  if (bg) setTimeout(() => bg.classList.add('zoomed'), 100);
}

/* ── REVEAL (IntersectionObserver) ─────────── */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

/* ── WA FLOAT ─────────────────────────────── */
function initWAFloat() {
  const btn = document.getElementById('waFloat');
  if (!btn) return;
  setTimeout(() => btn.classList.add('show'), 1800);
}

/* ── TOAST ────────────────────────────────── */
function showToast(msg, duration = 3000) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

/* ── RENDER PRODUCT CARD ─────────────────── */
function renderProductCard(p) {
  const badgeColor = p.badge === 'Novo' ? '#2D9E6B' : p.badge === 'Destaque' ? 'var(--orange)' : 'var(--blue)';
  const img = p.image || 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75';
  const specs = (p.specs || []).slice(0, 2).map(s =>
    `<span class="spec-tag">${s}</span>`
  ).join('');
  const waMsg = encodeURIComponent(`Olá! Tenho interesse no produto: ${p.name}. Poderia me informar o preço?`);

  return `
    <div class="product-card" onclick="location.href='produto.html?id=${p.id}'">
      <div class="product-card__thumb">
        <img src="${img}" alt="${p.name}" class="product-card__img" loading="lazy"/>
        <div class="product-card__grad"></div>
        ${p.badge ? `<div class="product-card__badge" style="background:${badgeColor}">${p.badge}</div>` : ''}
        <div class="product-card__cat">${p.category || ''}</div>
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name">${p.name}</h3>
        <p class="product-card__desc">${(p.description || '').slice(0, 90)}${(p.description||'').length > 90 ? '…' : ''}</p>
        <div class="product-card__specs">${specs}</div>
        <button class="btn-wa" onclick="event.stopPropagation(); window.open('https://wa.me/554133676060?text=${waMsg}','_blank')">
          <i class="fab fa-whatsapp"></i> Pedir orçamento
        </button>
      </div>
    </div>`;
}
