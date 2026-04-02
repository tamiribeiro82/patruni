/* ============================================================
   PATRUNI AÇOS — Admin Panel JS
   ============================================================ */

/* ---- Auth guard ---- */
if (!isLoggedIn() && !window.location.pathname.includes('admin-login')) {
  window.location.href = 'admin-login.html';
}

/* ---- State ---- */
let currentSection = 'dashboard';
let editingProductId = null;

/* ---- Navigation ---- */
function showSection(id) {
  currentSection = id;
  document.querySelectorAll('.admin-section').forEach(s => s.classList.add('hidden'));
  const sec = document.getElementById('section-' + id);
  if (sec) sec.classList.remove('hidden');

  document.querySelectorAll('.admin-nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.section === id);
  });

  if (id === 'dashboard')  loadDashboard();
  if (id === 'products')   loadProductsTable();
  if (id === 'content')    loadContentEditor();
  if (id === 'settings')   loadSettings();
}

document.querySelectorAll('.admin-nav-item[data-section]').forEach(item => {
  item.addEventListener('click', () => showSection(item.dataset.section));
});

/* ---- Dashboard ---- */
function loadDashboard() {
  const products = getProducts();
  const cats = {};
  products.forEach(p => { cats[p.category] = (cats[p.category]||0)+1; });

  const el = id => document.getElementById(id);
  if (el('dash-total'))   el('dash-total').textContent   = products.length;
  if (el('dash-telhas'))  el('dash-telhas').textContent  = cats['telhas']     || 0;
  if (el('dash-calhas'))  el('dash-calhas').textContent  = cats['calhas']     || 0;
  if (el('dash-iso'))     el('dash-iso').textContent     = cats['isolamento'] || 0;
  if (el('dash-aux'))     el('dash-aux').textContent     = cats['auxiliares'] || 0;
  if (el('dash-feat'))    el('dash-feat').textContent    = products.filter(p=>p.featured).length;

  // Recent products list
  const recentEl = el('dash-recent-list');
  if (recentEl) {
    const recent = [...products].slice(-5).reverse();
    recentEl.innerHTML = recent.map(p => `
      <tr>
        <td><img src="${p.image}" alt="${p.name}" class="thumb" onerror="this.src='https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=80&q=60'"></td>
        <td><strong>${p.name}</strong></td>
        <td><span class="badge-cat ${p.category}">${p.categoryLabel||p.category}</span></td>
        <td>${p.featured ? '⭐ Sim' : 'Não'}</td>
        <td><button class="btn-edit" onclick="openEditProduct(${p.id})">Editar</button></td>
      </tr>`).join('');
  }
}

/* ---- Products Table ---- */
function loadProductsTable() {
  const products = getProducts();
  const countEl  = document.getElementById('product-count');
  if (countEl) countEl.textContent = `${products.length} produto${products.length!==1?'s':''}`;
  const tbody = document.getElementById('products-tbody');
  if (!tbody) return;

  tbody.innerHTML = products.map(p => `
    <tr>
      <td>${p.id}</td>
      <td><img src="${p.image}" alt="${p.name}" class="thumb" onerror="this.src='https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=80&q=60'"></td>
      <td><strong>${p.name}</strong></td>
      <td><span class="badge-cat ${p.category}">${p.categoryLabel||p.category}</span></td>
      <td>${p.featured ? '⭐' : '—'}</td>
      <td>
        <div class="tbl-actions">
          <button class="btn-edit" onclick="openEditProduct(${p.id})">Editar</button>
          <button class="btn-del"  onclick="deleteProduct(${p.id})">Excluir</button>
        </div>
      </td>
    </tr>`).join('');
}

/* ---- Open modal ---- */
function openAddProduct() {
  editingProductId = null;
  document.getElementById('product-modal-title').textContent = 'Novo Produto';
  document.getElementById('product-form').reset();
  document.getElementById('product-id').value = '';
  document.getElementById('product-specs').value = '';
  document.getElementById('product-features').value = '';
  openModal('product-modal');
}

function openEditProduct(id) {
  const products = getProducts();
  const product = products.find(p => p.id === id);
  if (!product) return;

  editingProductId = id;
  document.getElementById('product-modal-title').textContent = 'Editar Produto';
  document.getElementById('product-id').value       = product.id;
  document.getElementById('product-name').value     = product.name;
  document.getElementById('product-slug').value     = product.slug;
  document.getElementById('product-category').value = product.category;
  document.getElementById('product-short').value    = product.shortDesc;
  document.getElementById('product-desc').value     = product.description;
  document.getElementById('product-image').value    = product.image;
  document.getElementById('product-featured').checked = product.featured;
  document.getElementById('product-waMsg').value    = product.whatsappMsg;
  document.getElementById('product-specs').value    = (product.specs||[]).map(s=>`${s.label}:${s.value}`).join('\n');
  document.getElementById('product-features').value = (product.features||[]).join('\n');
  openModal('product-modal');
}

function saveProduct() {
  const form = document.getElementById('product-form');
  const name = document.getElementById('product-name').value.trim();
  if (!name) { showToast('Nome do produto é obrigatório.','error'); return; }

  const products = getProducts();

  const specsRaw = document.getElementById('product-specs').value.trim();
  const specs = specsRaw ? specsRaw.split('\n').filter(Boolean).map(line => {
    const [label,...rest] = line.split(':');
    return { label: label.trim(), value: rest.join(':').trim() };
  }) : [];

  const featuresRaw = document.getElementById('product-features').value.trim();
  const features = featuresRaw ? featuresRaw.split('\n').filter(Boolean) : [];

  const catVal = document.getElementById('product-category').value;
  const catLabels = { telhas:'Telhas', calhas:'Calhas', isolamento:'Isolamento', auxiliares:'Auxiliares' };

  const data = {
    name,
    slug:          document.getElementById('product-slug').value.trim() || name.toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,''),
    category:      catVal,
    categoryLabel: catLabels[catVal] || catVal,
    shortDesc:     document.getElementById('product-short').value.trim(),
    description:   document.getElementById('product-desc').value.trim(),
    image:         document.getElementById('product-image').value.trim(),
    featured:      document.getElementById('product-featured').checked,
    whatsappMsg:   document.getElementById('product-waMsg').value.trim() || `Olá! Gostaria de um orçamento para ${name}.`,
    specs, features, gallery: []
  };

  if (editingProductId) {
    const idx = products.findIndex(p => p.id === editingProductId);
    if (idx !== -1) products[idx] = { ...products[idx], ...data };
    showToast('Produto atualizado com sucesso! ✅', 'success');
  } else {
    data.id = nextId(products);
    products.push(data);
    showToast('Produto adicionado com sucesso! ✅', 'success');
  }

  saveProducts(products);
  closeModal('product-modal');
  loadProductsTable();
  loadDashboard();
}

function deleteProduct(id) {
  if (!confirm('Tem certeza que deseja excluir este produto? Esta ação não pode ser desfeita.')) return;
  let products = getProducts();
  products = products.filter(p => p.id !== id);
  saveProducts(products);
  loadProductsTable();
  loadDashboard();
  showToast('Produto excluído.', '');
}

/* ---- Content Editor ---- */
const CONTENT_SECTIONS = {
  hero: {
    label: 'Hero — Página Inicial',
    fields: [
      { key:'badge',          label:'Selo do hero',        type:'text' },
      { key:'title',          label:'Título principal',     type:'text' },
      { key:'subtitle',       label:'Subtítulo',            type:'textarea' },
      { key:'cta1',           label:'Botão 1',              type:'text' },
      { key:'cta2',           label:'Botão 2',              type:'text' },
      { key:'bgImage',        label:'URL da imagem de fundo',type:'text' },
      { key:'stat1Num',       label:'Estatística 1 — Número',type:'text' },
      { key:'stat1Label',     label:'Estatística 1 — Rótulo',type:'text' },
      { key:'stat2Num',       label:'Estatística 2 — Número',type:'text' },
      { key:'stat2Label',     label:'Estatística 2 — Rótulo',type:'text' },
      { key:'stat3Num',       label:'Estatística 3 — Número',type:'text' },
      { key:'stat3Label',     label:'Estatística 3 — Rótulo',type:'text' },
    ]
  },
  connection: {
    label: 'Diferenciais — Por que a Patruni',
    fields: [
      { key:'tag',     label:'Tag',          type:'text' },
      { key:'title',   label:'Título',       type:'text' },
      { key:'subtitle',label:'Subtítulo',    type:'textarea' },
      { key:'p1Icon',  label:'Pilar 1 Emoji',type:'text' },
      { key:'p1Title', label:'Pilar 1 Título',type:'text' },
      { key:'p1Desc',  label:'Pilar 1 Descrição',type:'textarea' },
      { key:'p2Icon',  label:'Pilar 2 Emoji',type:'text' },
      { key:'p2Title', label:'Pilar 2 Título',type:'text' },
      { key:'p2Desc',  label:'Pilar 2 Descrição',type:'textarea' },
      { key:'p3Icon',  label:'Pilar 3 Emoji',type:'text' },
      { key:'p3Title', label:'Pilar 3 Título',type:'text' },
      { key:'p3Desc',  label:'Pilar 3 Descrição',type:'textarea' },
      { key:'p4Icon',  label:'Pilar 4 Emoji',type:'text' },
      { key:'p4Title', label:'Pilar 4 Título',type:'text' },
      { key:'p4Desc',  label:'Pilar 4 Descrição',type:'textarea' },
    ]
  },
  testimonials: {
    label: 'Depoimentos',
    fields: [
      { key:'tag',    label:'Tag',    type:'text' },
      { key:'title',  label:'Título', type:'text' },
      { key:'t1Text', label:'Depoimento 1 — Texto',type:'textarea' },
      { key:'t1Name', label:'Depoimento 1 — Nome', type:'text' },
      { key:'t1Role', label:'Depoimento 1 — Cargo/Local',type:'text' },
      { key:'t2Text', label:'Depoimento 2 — Texto',type:'textarea' },
      { key:'t2Name', label:'Depoimento 2 — Nome', type:'text' },
      { key:'t2Role', label:'Depoimento 2 — Cargo/Local',type:'text' },
      { key:'t3Text', label:'Depoimento 3 — Texto',type:'textarea' },
      { key:'t3Name', label:'Depoimento 3 — Nome', type:'text' },
      { key:'t3Role', label:'Depoimento 3 — Cargo/Local',type:'text' },
    ]
  },
  newsletter: {
    label: 'Newsletter',
    fields: [
      { key:'title',       label:'Título',      type:'text' },
      { key:'subtitle',    label:'Subtítulo',   type:'textarea' },
      { key:'placeholder', label:'Placeholder', type:'text' },
      { key:'button',      label:'Texto do botão',type:'text' },
    ]
  },
  about: {
    label: 'Página Sobre',
    fields: [
      { key:'tag',          label:'Tag',          type:'text' },
      { key:'title',        label:'Título',       type:'text' },
      { key:'history1',     label:'História — Parágrafo 1', type:'textarea' },
      { key:'history2',     label:'História — Parágrafo 2', type:'textarea' },
      { key:'missionQuote', label:'Frase de Missão', type:'textarea' },
      { key:'aboutImg',     label:'URL da imagem sobre', type:'text' },
      { key:'p1Icon',  label:'Pilar 1 Emoji', type:'text' },
      { key:'p1Title', label:'Pilar 1 Título',type:'text' },
      { key:'p1Desc',  label:'Pilar 1 Descrição',type:'textarea' },
      { key:'p2Icon',  label:'Pilar 2 Emoji', type:'text' },
      { key:'p2Title', label:'Pilar 2 Título',type:'text' },
      { key:'p2Desc',  label:'Pilar 2 Descrição',type:'textarea' },
      { key:'p3Icon',  label:'Pilar 3 Emoji', type:'text' },
      { key:'p3Title', label:'Pilar 3 Título',type:'text' },
      { key:'p3Desc',  label:'Pilar 3 Descrição',type:'textarea' },
      { key:'p4Icon',  label:'Pilar 4 Emoji', type:'text' },
      { key:'p4Title', label:'Pilar 4 Título',type:'text' },
      { key:'p4Desc',  label:'Pilar 4 Descrição',type:'textarea' },
    ]
  }
};

function loadContentEditor() {
  const content = getContent();
  const container = document.getElementById('content-sections');
  if (!container) return;

  container.innerHTML = Object.entries(CONTENT_SECTIONS).map(([sectionKey, sectionDef]) => {
    const sectionContent = content[sectionKey] || {};
    const fields = sectionDef.fields.map(f => {
      const val = sectionContent[f.key] || '';
      const inputEl = f.type === 'textarea'
        ? `<textarea class="form-control" id="cf-${sectionKey}-${f.key}" rows="3">${val}</textarea>`
        : `<input type="text" class="form-control" id="cf-${sectionKey}-${f.key}" value="${val.replace(/"/g,'&quot;')}">`;
      return `<div class="content-field"><label>${f.label}</label>${inputEl}</div>`;
    }).join('');

    return `
      <div class="content-section-card">
        <div class="content-section-header" onclick="toggleContentSection('${sectionKey}')">
          <h4>📝 ${sectionDef.label}</h4>
          <span id="caret-${sectionKey}">▼</span>
        </div>
        <div class="content-section-body" id="content-body-${sectionKey}">
          ${fields}
          <div style="text-align:right;margin-top:0.5rem">
            <button class="btn btn-primary btn-sm" onclick="saveSection('${sectionKey}')">Salvar seção</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function toggleContentSection(key) {
  const body  = document.getElementById(`content-body-${key}`);
  const caret = document.getElementById(`caret-${key}`);
  if (!body) return;
  const isOpen = body.classList.toggle('open');
  if (caret) caret.textContent = isOpen ? '▲' : '▼';
}

function saveSection(sectionKey) {
  const content = getContent();
  const sectionDef = CONTENT_SECTIONS[sectionKey];
  if (!sectionDef) return;

  if (!content[sectionKey]) content[sectionKey] = {};
  sectionDef.fields.forEach(f => {
    const el = document.getElementById(`cf-${sectionKey}-${f.key}`);
    if (el) content[sectionKey][f.key] = el.value;
  });
  saveContent(content);
  showToast('Conteúdo salvo com sucesso! ✅', 'success');
}

/* ---- Settings ---- */
function loadSettings() {
  const creds = getAdminCreds();
  const el = id => document.getElementById(id);
  if (el('settings-username')) el('settings-username').value = creds.username || 'admin';
}

function saveSettings() {
  const username = document.getElementById('settings-username')?.value.trim();
  const newPass  = document.getElementById('settings-newpass')?.value.trim();
  const confirm  = document.getElementById('settings-confirm')?.value.trim();

  if (!username) { showToast('Usuário não pode estar vazio.', 'error'); return; }
  if (newPass && newPass !== confirm) { showToast('As senhas não coincidem.', 'error'); return; }

  const creds = getAdminCreds();
  creds.username = username;
  if (newPass) creds.password = newPass;
  saveAdminCreds(creds);
  showToast('Configurações salvas! ✅', 'success');

  if (document.getElementById('settings-newpass')) document.getElementById('settings-newpass').value = '';
  if (document.getElementById('settings-confirm'))  document.getElementById('settings-confirm').value  = '';
}

/* ---- Modal helpers ---- */
function openModal(id) {
  document.getElementById(id)?.classList.add('open');
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove('open');
}

/* ---- Logout ---- */
function logout() {
  sessionStorage.removeItem('ptrn_auth');
  window.location.href = 'admin-login.html';
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', () => {
  showSection('dashboard');
});
