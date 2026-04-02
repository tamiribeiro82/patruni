/* ══════════════════════════════════════════
   PATRUNI AÇOS — data.js v3
   ══════════════════════════════════════════ */

const STORAGE_KEYS = { products:'ptrn_products', content:'ptrn_content', admin:'ptrn_admin' };

const DEFAULT_PRODUCTS = [
  { id:1, name:'Telha Ondulada ON 18', category:'telhas', badge:'Mais vendida', featured:true,
    image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75',
    images:['https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=75'],
    description:'Telha metálica ondulada galvanizada, espessura 0,43 mm. Ideal para coberturas de galpões industriais e residências. Alta resistência à corrosão e intempéries.',
    specs:['Comprimento: 1,8m a 6m','Largura útil: 820 mm','Espessura: 0,43 / 0,50 mm','Garantia: 5 anos'],
    features:['Galvanização Z275 — máxima proteção contra ferrugem','Revestimento pré-pintado disponível em diversas cores','Compatível com estruturas de aço e madeira','Instalação rápida e fácil'] },
  { id:2, name:'Telha Trapezoidal TP 40', category:'telhas', badge:'Industrial', featured:true,
    image:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=75',
    images:[],
    description:'Perfil trapezoidal de alta resistência estrutural para coberturas de grandes vãos industriais, galpões e pavilhões. Excelente relação custo-benefício.',
    specs:['Comprimento: 2m a 12m','Largura útil: 900 mm','Espessura: 0,50 / 0,65 mm','Norma: ASTM A653'],
    features:['Cobertura de vãos de até 5m sem apoio intermediário','Alta rigidez à torção','Disponível pré-pintado ou galvanizado','Certificado pela ABNT NBR 7008'] },
  { id:3, name:'Telha Sanduíche SW 50', category:'telhas', badge:'Destaque', featured:true,
    image:'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=75',
    images:[],
    description:'Painel sanduíche com faces em aço pré-pintado e núcleo em EPS (poliestireno expandido) para máximo isolamento térmico e acústico em qualquer obra.',
    specs:['Espessura: 50 / 75 / 100 mm','Isolamento: até 30°C de diferença','Peso: aprox. 12 kg/m²','Norma: ABNT NBR 15220'],
    features:['Redução de ruídos em até 30 dB','Economia de até 40% em climatização','Faces externas em aço ASTM A653','Instalação 40% mais rápida que telha simples'] },
  { id:4, name:'Calha Quadrada 200mm', category:'calhas', badge:'', featured:false,
    image:'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=75',
    images:[],
    description:'Calha galvanizada de seção quadrada com alta capacidade de escoamento para telhados residenciais e comerciais de médio porte.',
    specs:['Largura: 200 mm','Profundidade: 120 mm','Espessura: 0,50 mm','Comprimento: 3m por barra'],
    features:['Galvanização por imersão a quente','Juntas de vedação incluídas','Compatível com rufos e condutores padrão','Resistente a UV e intempéries'] },
  { id:5, name:'Calha Meia-Cana 150mm', category:'calhas', badge:'', featured:false,
    image:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=75',
    images:[],
    description:'Calha meia-cana galvanizada, estética e funcional para residências. Design arredondado que facilita a limpeza e evita acúmulo de detritos.',
    specs:['Diâmetro: 150 mm','Espessura: 0,43 mm','Comprimento: 3m','Acabamento: Galvanizado'],
    features:['Design elegante para residências','Fácil instalação com suportes incluídos','Baixa manutenção','Disponível em outras dimensões'] },
  { id:6, name:'Painel EPS 50mm', category:'isolamento', badge:'Novo', featured:false,
    image:'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=75',
    images:[],
    description:'Painel termoacústico com faces em aço pré-pintado e núcleo em EPS expandido de alta densidade. Alta eficiência energética para edificações industriais e comerciais.',
    specs:['EPS: 16 kg/m³','Redução acústica: 40 dB','Conf. ABNT NBR 15220','Espessura total: 70mm'],
    features:['Certificação ABNT','Economia na conta de energia','Montagem industrializada','Resistente a umidade e fungos'] },
  { id:7, name:'Cumeeira Universal Articulada', category:'auxiliares', badge:'', featured:false,
    image:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=75',
    images:[],
    description:'Cumeeira articulada galvanizada, compatível com todos os perfis de telha metálica. Articulação permite ajuste de ângulo sem ferramentas adicionais.',
    specs:['Ângulo ajustável: 90° a 150°','Comprimento: 2m por peça','Galvanização: Z275','Acabamento: Pré-pintado cinza'],
    features:['Universal para todos os tipos de telha','Sem necessidade de corte na instalação','Vedação perfeita contra chuva','Inclui parafusos de fixação'] },
  { id:8, name:'Rufo Cavalete 30cm', category:'auxiliares', badge:'', featured:false,
    image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75',
    images:[],
    description:'Rufo cavalete para vedação de encontro entre telha e parede. Essencial para evitar infiltrações em beirais e encaixes laterais de cobertura.',
    specs:['Largura: 30 cm','Comprimento: 2m','Espessura: 0,43 mm','Material: Aço galvanizado'],
    features:['Vedação eficiente contra infiltração','Dobra de 90° para encaixe perfeito','Galvanizado por imersão','Corte e dobra sob medida disponível'] },
];

const DEFAULT_ADMIN = { username:'admin', password:'patruni@2024' };

function initData() {
  if (!localStorage.getItem(STORAGE_KEYS.products)) {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(DEFAULT_PRODUCTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.admin)) {
    localStorage.setItem(STORAGE_KEYS.admin, JSON.stringify(DEFAULT_ADMIN));
  }
}

function getProducts() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.products)) || DEFAULT_PRODUCTS; }
  catch { return DEFAULT_PRODUCTS; }
}
function saveProducts(arr) {
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(arr));
}
function getContent() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.content)) || {}; }
  catch { return {}; }
}
function saveContent(obj) {
  localStorage.setItem(STORAGE_KEYS.content, JSON.stringify(obj));
}
function isLoggedIn() {
  return sessionStorage.getItem('ptrn_auth') === 'ok';
}
function nextId() {
  const ids = getProducts().map(p => p.id);
  return ids.length ? Math.max(...ids) + 1 : 1;
}
