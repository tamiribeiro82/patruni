/* ============================================================
   PATRUNI AÇOS — Main JS
   Header, animações, utilitários gerais
   ============================================================ */

/* ---- Header scroll ---- */
(function() {
  const header = document.getElementById('site-header');
  if (!header) return;

  function onScroll() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
      header.classList.remove('transparent');
    } else {
      header.classList.remove('scrolled');
      header.classList.add('transparent');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ---- Mobile menu ---- */
(function() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  menu.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();

/* ---- Set active nav link ---- */
(function() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

/* ---- Hero background zoom ---- */
(function() {
  const bg = document.querySelector('.hero-bg');
  if (!bg) return;
  setTimeout(() => bg.classList.add('loaded'), 100);
})();

/* ---- Hero search → products page ---- */
(function() {
  const form = document.getElementById('hero-search-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const q = form.querySelector('input').value.trim();
    if (q) window.location.href = `produtos.html?q=${encodeURIComponent(q)}`;
    else    window.location.href = 'produtos.html';
  });
})();

/* ---- Scroll reveal ---- */
(function() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Stagger children if data-stagger present
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => observer.observe(el));
})();

/* ---- Stagger children ---- */
function staggerChildren(parent, cls, baseDelay) {
  parent.querySelectorAll(cls).forEach((el, i) => {
    el.dataset.delay = baseDelay + i * 100;
  });
}

/* ---- Toast notification ---- */
function showToast(msg, type = '') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = 'toast' + (type ? ' ' + type : '');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), 3200);
}

/* ---- Render product card ---- */
function renderProductCard(product, linkPrefix = '') {
  const link = `${linkPrefix}produto.html?id=${product.id}`;
  const waMsg = encodeURIComponent(product.whatsappMsg || `Olá! Gostaria de um orçamento para ${product.name}.`);
  const waLink = `https://wa.me/554133676060?text=${waMsg}`;

  return `
    <article class="product-card reveal" data-id="${product.id}">
      <a href="${link}" class="product-card-img">
        <img src="${product.image}" alt="${product.name}" loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=60'">
        ${product.featured ? '<span class="product-badge">Destaque</span>' : ''}
      </a>
      <div class="product-card-body">
        <span class="product-card-cat">${product.categoryLabel || product.category}</span>
        <h3 class="product-card-name">${product.name}</h3>
        <p class="product-card-desc">${product.shortDesc}</p>
        <div class="product-card-actions">
          <a href="${link}" class="btn btn-outline">Ver detalhes</a>
          <a href="${waLink}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            Orçamento
          </a>
        </div>
      </div>
    </article>`;
}

/* ---- Newsletter form ---- */
(function() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input');
    const email = input.value.trim();
    if (!email || !email.includes('@')) {
      showToast('Informe um e-mail válido.', 'error');
      return;
    }
    showToast('Obrigado! Você está na lista de novidades. 🎉', 'success');
    input.value = '';
  });
})();

/* ---- Contact form → WhatsApp ---- */
(function() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name    = form.querySelector('[name=name]')?.value.trim() || '';
    const phone   = form.querySelector('[name=phone]')?.value.trim() || '';
    const subject = form.querySelector('[name=subject]')?.value.trim() || '';
    const msg     = form.querySelector('[name=message]')?.value.trim() || '';

    if (!name || !msg) {
      showToast('Preencha o nome e a mensagem.', 'error');
      return;
    }

    const text = `Olá! Meu nome é ${name}${phone ? `, telefone: ${phone}` : ''}.${subject ? `\nAssunto: ${subject}` : ''}\n\n${msg}`;
    window.open(`https://wa.me/554133676060?text=${encodeURIComponent(text)}`, '_blank');
    showToast('Redirecionando para o WhatsApp! 👍', 'success');
    form.reset();
  });
})();

/* ---- WA float button ---- */
(function() {
  const wa = document.querySelector('.wa-float');
  if (!wa) return;
  wa.addEventListener('click', () => {
    window.open('https://wa.me/554133676060', '_blank');
  });
})();
