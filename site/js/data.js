/* ══════════════════════════════════════════
   PATRUNI AÇOS — data.js v5
   ══════════════════════════════════════════ */

const STORAGE_KEYS = {
  products: 'ptrn_products',
  content:  'ptrn_content',
  users:    'ptrn_users',
};

/* ── Default Products ─────────────────────── */
const DEFAULT_PRODUCTS = [
  { id:1, name:'Telha Ondulada ON 18', category:'telhas', badge:'Mais vendida', featured:true,
    image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75',
    images:['https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=75',''],
    description:'Telha metálica ondulada galvanizada, espessura 0,43 mm. Ideal para coberturas de galpões industriais e residências. Alta resistência à corrosão e intempéries.',
    specs:['Comprimento: 1,8m a 6m','Largura útil: 820 mm','Espessura: 0,43 / 0,50 mm','Garantia: 5 anos'],
    features:['Galvanização Z275 — máxima proteção contra ferrugem','Revestimento pré-pintado disponível em diversas cores','Compatível com estruturas de aço e madeira','Instalação rápida e fácil'] },
  { id:2, name:'Telha Trapezoidal TP 40', category:'telhas', badge:'Industrial', featured:true,
    image:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=75', images:['',''],
    description:'Perfil trapezoidal de alta resistência estrutural para coberturas de grandes vãos industriais, galpões e pavilhões.',
    specs:['Comprimento: 2m a 12m','Largura útil: 900 mm','Espessura: 0,50 / 0,65 mm','Norma: ASTM A653'],
    features:['Cobertura de vãos de até 5m sem apoio','Alta rigidez à torção','Disponível pré-pintado ou galvanizado','Certificado ABNT NBR 7008'] },
  { id:3, name:'Telha Sanduíche SW 50', category:'telhas', badge:'Destaque', featured:true,
    image:'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=75', images:['',''],
    description:'Painel sanduíche com faces em aço pré-pintado e núcleo em EPS para máximo isolamento térmico e acústico.',
    specs:['Espessura: 50 / 75 / 100 mm','Isolamento: até 30°C','Peso: aprox. 12 kg/m²','Norma: ABNT NBR 15220'],
    features:['Redução de ruídos em até 30 dB','Economia de até 40% em climatização','Faces em aço ASTM A653','Instalação 40% mais rápida'] },
  { id:4, name:'Calha Quadrada 200mm', category:'calhas', badge:'', featured:true,
    image:'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=75', images:['',''],
    description:'Calha galvanizada de seção quadrada com alta capacidade de escoamento para telhados residenciais e comerciais.',
    specs:['Largura: 200 mm','Profundidade: 120 mm','Espessura: 0,50 mm','Comprimento: 3m por barra'],
    features:['Galvanização por imersão a quente','Juntas de vedação incluídas','Compatível com rufos padrão','Resistente a UV'] },
  { id:5, name:'Calha Meia-Cana 150mm', category:'calhas', badge:'', featured:false,
    image:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=75', images:['',''],
    description:'Calha meia-cana galvanizada, estética e funcional para residências.',
    specs:['Diâmetro: 150 mm','Espessura: 0,43 mm','Comprimento: 3m','Acabamento: Galvanizado'],
    features:['Design elegante','Fácil instalação','Baixa manutenção','Outras dimensões disponíveis'] },
  { id:6, name:'Painel EPS 50mm', category:'isolamento', badge:'Novo', featured:false,
    image:'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=75', images:['',''],
    description:'Painel termoacústico com faces em aço pré-pintado e núcleo em EPS de alta densidade.',
    specs:['EPS: 16 kg/m³','Redução acústica: 40 dB','Conf. ABNT NBR 15220','Espessura total: 70mm'],
    features:['Certificação ABNT','Economia de energia','Montagem industrializada','Resistente a umidade'] },
  { id:7, name:'Cumeeira Universal Articulada', category:'auxiliares', badge:'', featured:false,
    image:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=75', images:['',''],
    description:'Cumeeira articulada galvanizada, compatível com todos os perfis de telha metálica.',
    specs:['Ângulo ajustável: 90° a 150°','Comprimento: 2m','Galvanização: Z275','Acabamento: Pré-pintado cinza'],
    features:['Universal para todos os tipos de telha','Sem corte na instalação','Vedação perfeita','Parafusos incluídos'] },
  { id:8, name:'Rufo Cavalete 30cm', category:'auxiliares', badge:'', featured:false,
    image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75', images:['',''],
    description:'Rufo cavalete para vedação de encontro entre telha e parede.',
    specs:['Largura: 30 cm','Comprimento: 2m','Espessura: 0,43 mm','Material: Aço galvanizado'],
    features:['Vedação eficiente','Dobra de 90° perfeita','Galvanizado por imersão','Corte sob medida disponível'] },
];

/* ── Default Content ──────────────────────── */
const DEFAULT_CONTENT = {
  home: {
    /* ─ Visibility toggles ─ */
    visibility: {
      categories:   true,
      featured:     true,
      why:          true,
      testimonials: true,
      ctaBand:      true,
      newsletter:   true,
    },
    /* ─ Hero ─ */
    hero: {
      badge:     'DISTRIBUIDORA OFICIAL — COLOMBO PR',
      title:     'Cobertura que protege de verdade',
      subtitle:  'Telhas metálicas, calhas, painéis e acessórios para obras residenciais, comerciais e industriais. Qualidade comprovada com entrega ágil em toda Curitiba e Região Metropolitana.',
      bgImage:   'img/telhaazul.jpg',
      cta1:      'Ver catálogo completo',
      cta2:      'Pedir orçamento',
      stat1: '10+',    stat1label: 'Anos de mercado',
      stat2: '5.000+', stat2label: 'Obras entregues',
      stat3: '100%',   stat3label: 'Satisfação garantida',
    },
    /* ─ Categories (Nosso Catálogo) ─ */
    categories: [
      { slug:'telhas',     label:'Telhas Metálicas',    count:12, color:'#1E84BB', icon:'🏗️', img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75' },
      { slug:'calhas',     label:'Calhas e Rufos',       count:8,  color:'#F28C28', icon:'🌊', img:'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=75' },
      { slug:'isolamento', label:'Isolamento Térmico',   count:5,  color:'#2D9E6B', icon:'🌡️', img:'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=75' },
      { slug:'auxiliares', label:'Acessórios e Fixação', count:14, color:'#7C3AED', icon:'🔩', img:'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=75' },
    ],
    /* ─ Why us ─ */
    why: {
      title:      'A Patruni Aços é sua parceira de confiança',
      text:       'Somos especialistas em soluções de cobertura para toda a região metropolitana de Curitiba. Atendemos construtores, arquitetos e proprietários com o mesmo cuidado e agilidade.',
      image:      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=900&q=80',
      statNum:    '5.000+',
      statLabel:  'obras entregues com excelência',
      badgeNum:   '10+',
      badgeLabel: 'anos de mercado',
    },
    /* ─ Testimonials ─ */
    testimonials: [
      { id:1, name:'Carlos Menezes', role:'Construtor civil — Colombo PR', stars:5,
        text:'Trabalho com a Patruni há 6 anos. O atendimento é rápido, os produtos são de primeira e o preço sempre competitivo. Recomendo sem hesitar.',
        avatar:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80' },
      { id:2, name:'Ana Ferreira', role:'Arquiteta — Curitiba PR', stars:5,
        text:'Especifiquei telhas sanduíche da Patruni em dois projetos industriais. A qualidade supera os concorrentes e a equipe técnica é muito competente.',
        avatar:'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=120&q=80' },
      { id:3, name:'Ricardo Luz', role:'Mestre de obras — Pinhais PR', stars:5,
        text:'Peço sempre pelo WhatsApp e em 24h já tenho confirmação. Facilidade de compra e produto chegando no prazo. Isso é parceiro de verdade.',
        avatar:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80' },
    ],
    /* ─ CTA Band ─ */
    cta: {
      title:   'Pronto para sua próxima obra?',
      subtitle:'Fale agora pelo WhatsApp e receba um orçamento sem compromisso em minutos.',
      btnText: 'Falar no WhatsApp agora',
    },
    /* ─ Newsletter ─ */
    newsletter: {
      title:   'Receba novidades e ofertas',
      subtitle:'Cadastre-se e fique por dentro das melhores condições para sua obra.',
      btnText: 'Quero receber',
    },
  },
  sobre: {
    hero: {
      title:    'Sobre a Patruni Aços',
      subtitle: 'Tradição, qualidade e compromisso com cada cliente há mais de 10 anos.',
    },
    history: {
      title:       'Nascemos para resolver o que outros não resolviam',
      text1:       'A Patruni Aços nasceu da necessidade de oferecer produtos de cobertura com qualidade real e atendimento próximo. Nossa base em Colombo-PR não foi por acaso — estamos no coração do eixo industrial e construtivo da região metropolitana de Curitiba.',
      text2:       'Ao longo dos anos, construímos relações sólidas com os maiores fabricantes do Brasil, o que nos permite oferecer preços competitivos sem abrir mão da qualidade. Cada produto que sai do nosso estoque passa por nossa verificação de qualidade.',
      quote:       'Nosso compromisso é simples: o produto certo, no prazo certo, com o preço justo. Sempre.',
      quoteAuthor: 'Equipe Patruni Aços',
      image:       'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=900&q=80',
      badgeNum:    '10+',
      badgeLabel:  'anos no mercado',
    },
    mission: {
      title: 'Nossa Missão',
      text:  '"Fornecer soluções completas em cobertura metálica com qualidade superior, atendimento especializado e entrega ágil — sendo o parceiro que construtores e proprietários precisam em cada etapa da obra."',
    },
    pillars: {
      p1title:'Qualidade', p1text:'Produtos certificados e galvanizados com garantia de fábrica em cada entrega realizada.',
      p2title:'Agilidade', p2text:'Estoque pronto e logística própria para entregar em Colombo e toda a região metropolitana.',
      p3title:'Parceria',  p3text:'Condições especiais para construtores, arquitetos e mestres de obras parceiros.',
      p4title:'Expertise', p4text:'Equipe técnica especializada que orienta desde a escolha do produto até a instalação correta.',
    },
  },
  contato: {
    hero: {
      title:    'Contato',
      subtitle: 'Tire suas dúvidas ou solicite um orçamento sem compromisso.',
    },
    info: {
      address:   'R. Rosália Kubis Weigert, 172 - Roça Grande, Colombo-PR 83402-730',
      phone:     '(41) 3367-6060',
      whatsapp:  '554133676060',
      hours:     'Seg–Sex: 8h às 18h | Sáb: 8h às 12h',
      instagram: '@patruniacos',
    },
    form: {
      title:   'Enviar mensagem',
      subtitle:'Preencha e sua mensagem vai direto para nosso WhatsApp.',
      btnText: 'Enviar pelo WhatsApp',
    },
  },
};

/* ── Default Users ────────────────────────── */
const DEFAULT_USERS = [
  { id:1, username:'admin', password:'patruni@2024', name:'Administrador', role:'admin' },
];

/* ── Init ─────────────────────────────────── */
function initData() {
  if (!localStorage.getItem(STORAGE_KEYS.products)) {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(DEFAULT_PRODUCTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.content)) {
    localStorage.setItem(STORAGE_KEYS.content, JSON.stringify(DEFAULT_CONTENT));
  }
  if (!localStorage.getItem(STORAGE_KEYS.users)) {
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(DEFAULT_USERS));
  }
  // Migrate old single-admin key
  const oldAdmin = localStorage.getItem('ptrn_admin');
  if (oldAdmin) {
    try {
      const a = JSON.parse(oldAdmin);
      const users = getUsers();
      if (!users.find(u => u.username === a.username)) {
        users[0].username = a.username;
        users[0].password = a.password;
        saveUsers(users);
      }
    } catch(e) {}
  }
}

/* ── Products ─────────────────────────────── */
function getProducts() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.products)) || DEFAULT_PRODUCTS; }
  catch { return DEFAULT_PRODUCTS; }
}
function saveProducts(arr) {
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(arr));
}
function nextId() {
  const ids = getProducts().map(p => p.id);
  return ids.length ? Math.max(...ids) + 1 : 1;
}

/* ── Content ──────────────────────────────── */
function getContent() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.content));
    return deepMerge(DEFAULT_CONTENT, saved || {});
  } catch { return DEFAULT_CONTENT; }
}
function saveContent(obj) {
  localStorage.setItem(STORAGE_KEYS.content, JSON.stringify(obj));
}
function getSection(page, section) {
  return (getContent()[page] || {})[section] || {};
}

/* ── Convenience getters for array sections ─ */
function getTestimonials() {
  const c = getContent();
  const arr = c.home && c.home.testimonials;
  return Array.isArray(arr) ? arr : DEFAULT_CONTENT.home.testimonials;
}
function saveTestimonials(arr) {
  const c = getContent();
  if (!c.home) c.home = {};
  c.home.testimonials = arr;
  saveContent(c);
}
function nextTestimonialId() {
  const ids = getTestimonials().map(t => t.id || 0);
  return ids.length ? Math.max(...ids) + 1 : 1;
}

function getCategories() {
  const c = getContent();
  const arr = c.home && c.home.categories;
  return Array.isArray(arr) ? arr : DEFAULT_CONTENT.home.categories;
}
function saveCategories(arr) {
  const c = getContent();
  if (!c.home) c.home = {};
  c.home.categories = arr;
  saveContent(c);
}

function getVisibility() {
  const c = getContent();
  return Object.assign({}, DEFAULT_CONTENT.home.visibility, (c.home && c.home.visibility) || {});
}
function saveVisibility(obj) {
  const c = getContent();
  if (!c.home) c.home = {};
  c.home.visibility = obj;
  saveContent(c);
}

/* ── Users ────────────────────────────────── */
function getUsers() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.users)) || DEFAULT_USERS; }
  catch { return DEFAULT_USERS; }
}
function saveUsers(arr) {
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(arr));
}
function nextUserId() {
  const ids = getUsers().map(u => u.id);
  return ids.length ? Math.max(...ids) + 1 : 1;
}

/* ── Auth ─────────────────────────────────── */
function isLoggedIn() {
  return sessionStorage.getItem('ptrn_auth') === 'ok';
}
function checkLogin(username, password) {
  return getUsers().find(u => u.username === username && u.password === password) || null;
}

/* ── Helpers ──────────────────────────────── */
function deepMerge(target, source) {
  const out = Object.assign({}, target);
  for (const key of Object.keys(source || {})) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      out[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      out[key] = source[key];
    }
  }
  return out;
}
