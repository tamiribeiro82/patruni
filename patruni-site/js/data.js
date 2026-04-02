/* ============================================================
   PATRUNI AÇOS — Data Layer
   Produtos e conteúdo gerenciados via localStorage
   ============================================================ */

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: 'Telha Ondulada ON 18',
    slug: 'telha-ondulada-on18',
    category: 'telhas',
    categoryLabel: 'Telhas',
    shortDesc: 'Especialmente recomendada para coberturas em forma de arco, com maior flexibilidade.',
    description: 'As telhas modelo ON 18, em virtude de sua maior flexibilidade, são especialmente recomendadas para aplicações em coberturas em forma de arco. Ideais para galpões, barracões e residências de design diferenciado. Disponíveis com ou sem isolamento térmico EPS, pré ou pós-pintadas.',
    specs: [
      { label: 'Largura útil', value: '1005 mm' },
      { label: 'Largura total', value: '1010 mm' },
      { label: 'Altura da onda', value: '18 mm' }
    ],
    features: [
      'Isolamento EPS disponível',
      'Pré ou pós-pintada',
      'Aço galvalume de alta qualidade',
      'Alta flexibilidade para coberturas curvas'
    ],
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    gallery: [],
    whatsappMsg: 'Olá! Gostaria de um orçamento para a Telha Ondulada ON 18.',
    featured: true
  },
  {
    id: 2,
    name: 'Telha Trapezoidal TP 25',
    slug: 'telha-trapezoidal-tp25',
    category: 'telhas',
    categoryLabel: 'Telhas',
    shortDesc: 'Para coberturas que exigem resistência a sobrecargas e fachadas com estética diferenciada.',
    description: 'As telhas modelo TP 25 são recomendadas para aplicação em coberturas que exigem resistência a sobrecargas. São muito utilizadas em fechamentos laterais e fachadas, em virtude de sua estética robusta e moderna. Excelente custo-benefício para galpões industriais e comerciais.',
    specs: [
      { label: 'Área útil', value: '1000 mm' },
      { label: 'Largura total', value: '1005 mm' },
      { label: 'Altura', value: '25 mm' },
      { label: 'Módulo da nervura', value: '172 mm' }
    ],
    features: [
      'Alta resistência a sobrecargas',
      'Ideal para fechamentos e fachadas',
      'Estética diferenciada',
      'Disponível em diversas cores'
    ],
    image: 'https://images.unsplash.com/photo-1590579491624-f98f36d4c763?auto=format&fit=crop&w=800&q=80',
    gallery: [],
    whatsappMsg: 'Olá! Gostaria de um orçamento para a Telha Trapezoidal TP 25.',
    featured: true
  },
  {
    id: 3,
    name: 'Telha Trapezoidal TP 40',
    slug: 'telha-trapezoidal-tp40',
    category: 'telhas',
    categoryLabel: 'Telhas',
    shortDesc: 'Máxima resistência e elegância para coberturas industriais e comerciais.',
    description: 'As telhas modelo TP 40 são recomendadas para coberturas que exigem alta resistência a sobrecargas. Amplamente utilizadas em fechamentos laterais e fachadas em virtude de sua estética robusta. Disponíveis com isolamento térmico e acústico em EPS.',
    specs: [
      { label: 'Largura útil', value: '0,98 m' },
      { label: 'Largura total', value: '1002 mm' },
      { label: 'Altura', value: '40 mm' },
      { label: 'Módulo da nervura', value: '195 mm' }
    ],
    features: [
      'Isolamento EPS disponível',
      'Alta resistência estrutural',
      'Ideal para galpões industriais',
      'Fechamentos laterais e fachadas'
    ],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
    gallery: [],
    whatsappMsg: 'Olá! Gostaria de um orçamento para a Telha Trapezoidal TP 40.',
    featured: false
  },
  {
    id: 4,
    name: 'Telha Bandeja TP40',
    slug: 'telha-bandeja-tp40',
    category: 'telhas',
    categoryLabel: 'Telhas',
    shortDesc: 'Elegância e isolamento sem necessidade de forro, ideal para ambientes especiais.',
    description: 'A Telha Bandeja TP40 com EPS é utilizada para embelezar o ambiente sem a necessidade de forro. Muito aplicada em estruturas metálicas laterais elegantes e câmaras frias. Combina estética refinada com excelente isolamento térmico e acústico.',
    specs: [
      { label: 'Largura útil', value: '098 mm' },
      { label: 'Largura total', value: '1000 mm' }
    ],
    features: [
      'Sem necessidade de forro',
      'Ideal para câmaras frias',
      'Estruturas metálicas elegantes',
      'Isolamento térmico e acústico superior'
    ],
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80',
    gallery: [],
    whatsappMsg: 'Olá! Gostaria de um orçamento para a Telha Bandeja TP40.',
    featured: false
  },
  {
    id: 5,
    name: 'Telha Colonial',
    slug: 'telha-colonial',
    category: 'telhas',
    categoryLabel: 'Telhas',
    shortDesc: 'O charme da telha portuguesa tradicional com toda a resistência do aço galvalume.',
    description: 'Como a Tradicional Telha de barro estilo Portuguesa, a Telha Colonial traz a segurança do aço alinhada à arquitetura europeia, dando um charme especial para sua cobertura residencial ou comercial. Beleza estética aliada à durabilidade do aço.',
    specs: [
      { label: 'Largura útil', value: '1050 mm' },
      { label: 'Largura total', value: '1140 mm' },
      { label: 'Altura', value: '24 mm' }
    ],
    features: [
      'Estilo arquitetônico europeu',
      'Resistência do aço galvalume',
      'Ideal para residências e comércio',
      'Disponível em diversas cores'
    ],
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
    gallery: [],
    whatsappMsg: 'Olá! Gostaria de um orçamento para a Telha Colonial.',
    featured: true
  },
  {
    id: 6,
    name: 'EPS — Isolamento Térmico e Acústico',
    slug: 'eps-isolamento',
    category: 'isolamento',
    categoryLabel: 'Isolamento',
    shortDesc: 'Núcleo em EPS para máximo isolamento térmico e acústico em coberturas.',
    description: 'Painel com núcleo em EPS (Poliéster Expandido) nas espessuras de 30 e 50mm, conforme necessidade do projeto. Revestimento em aço galvalume de 0,43, 0,50 e 0,65mm, em uma ou nas duas faces. Aumenta produtividade, economiza energia e reduz significativamente os ruídos externos.',
    specs: [
      { label: 'Espessura do EPS', value: '30 ou 50 mm' },
      { label: 'Revestimento', value: '0,43 / 0,50 / 0,65 mm' },
      { label: 'Material', value: 'Aço Galvalume' },
      { label: 'Aplicação', value: 'Simples, Sanduíche ou com forro' }
    ],
    features: [
      'Aumento de produtividade',
      'Economia de energia elétrica',
      'Redução de ruídos externos',
      'Excelente isolamento térmico',
      'Retardo da ação de chamas',
      'Não absorção de água'
    ],
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80',
    gallery: [],
    whatsappMsg: 'Olá! Gostaria de informações sobre EPS — Isolamento Térmico e Acústico.',
    featured: false
  },
  {
    id: 7,
    name: 'Bobinas e Chapas Galvalume',
    slug: 'bobinas-chapas',
    category: 'auxiliares',
    categoryLabel: 'Auxiliares',
    shortDesc: 'Bobinas e chapas em aço galvalume para toldos, calhas, fachadas e outdoors.',
    description: 'Bobinas, chapas e slitters para aplicações diversas: toldos, calhas, fachadas e outdoors. Permitem melhor aproveitamento do material ao reduzirem desperdícios e custos com matéria-prima. Disponíveis em aço galvanizado ou galvalume natural, pré ou pós-pintadas. Para dimensões especiais, consulte nosso departamento técnico.',
    specs: [
      { label: 'Espessura (bobinas)', value: '0,43 / 0,50 / 0,65 mm' },
      { label: 'Largura', value: '1200 mm' },
      { label: 'Comprimento (bobinas)', value: '20 / 30 / 50 m ou sob consulta' },
      { label: 'Comprimento (chapas)', value: '2000 / 3000 mm ou sob consulta' }
    ],
    features: [
      'Aço galvanizado ou galvalume',
      'Pré ou pós-pintada',
      'Diversas aplicações industriais',
      'Dimensões especiais sob consulta'
    ],
    image: 'https://images.unsplash.com/photo-1609429019995-8c40f49535a5?auto=format&fit=crop&w=800&q=80',
    gallery: [],
    whatsappMsg: 'Olá! Gostaria de um orçamento para Bobinas e Chapas Galvalume.',
    featured: false
  },
  {
    id: 8,
    name: 'Parafusos de Fixação',
    slug: 'parafusos-fixacao',
    category: 'auxiliares',
    categoryLabel: 'Auxiliares',
    shortDesc: 'Parafusos das melhores marcas para fixação perfeita de telhas metálicas.',
    description: 'Parafusos de fixação para garantir a perfeita instalação das telhas metálicas. Trabalhamos com as marcas Multi-Fix do Brasil e Parafor, líderes em qualidade e durabilidade para aplicações em coberturas metálicas. Compatíveis com todos os modelos de telhas do nosso catálogo.',
    specs: [
      { label: 'Marcas', value: 'Multi-Fix do Brasil / Parafor' },
      { label: 'Aplicação', value: 'Telhas metálicas em geral' }
    ],
    features: [
      'Marca Multi-Fix do Brasil',
      'Marca Parafor',
      'Alta resistência e durabilidade',
      'Compatível com todas as telhas Patruni'
    ],
    image: 'https://images.unsplash.com/photo-1503387837-b154d5074bd2?auto=format&fit=crop&w=800&q=80',
    gallery: [],
    whatsappMsg: 'Olá! Gostaria de informações sobre Parafusos de Fixação.',
    featured: false
  }
];

const DEFAULT_CONTENT = {
  hero: {
    badge: 'Distribuidora de Telhas e Calhas',
    title: 'Resistência e Precisão em Cada Cobertura',
    subtitle: 'Distribuidora especializada em telhas e calhas de aço para construtoras, empresas e residências em toda a Grande Curitiba.',
    cta1: 'Explorar Produtos',
    cta2: 'Falar com Especialista',
    searchPlaceholder: 'Buscar produto (ex: Telha Ondulada, Colonial...)',
    stat1Num: '15+', stat1Label: 'Anos no mercado',
    stat2Num: '500+', stat2Label: 'Clientes atendidos',
    stat3Num: '8', stat3Label: 'Linhas de produto',
    bgImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80'
  },
  connection: {
    tag: 'Por que nos escolher',
    title: 'A Patruni faz a diferença na sua obra',
    subtitle: 'Qualidade, pontualidade e suporte técnico especializado para cada projeto.',
    p1Icon: '🏆', p1Title: 'Qualidade Certificada',
    p1Desc: 'Trabalhamos com aço galvalume de última geração e materiais de alto padrão em todas as linhas.',
    p2Icon: '🚚', p2Title: 'Entrega Pontual',
    p2Desc: 'Comprometimento total com os prazos para que sua obra avance sem interrupções.',
    p3Icon: '🔧', p3Title: 'Suporte Técnico',
    p3Desc: 'Consultoria especializada para escolher o produto ideal para cada tipo de aplicação.',
    p4Icon: '🎨', p4Title: 'Personalização',
    p4Desc: 'Telhas disponíveis em diversas cores e acabamentos conforme as exigências do seu projeto.'
  },
  testimonials: {
    tag: 'O que dizem nossos clientes',
    title: 'A confiança de quem já escolheu a Patruni',
    t1Text: 'A Patruni Aços é nosso fornecedor de confiança há anos. Qualidade e entrega no prazo sempre. Produto excelente e atendimento diferenciado. Recomendo fortemente!',
    t1Name: 'João Carlos M.', t1Role: 'Construtora JCM, Colombo-PR',
    t2Text: 'Excelente atendimento desde o primeiro contato. Produtos de alta qualidade e preço muito justo. Super recomendo para qualquer tipo de obra!',
    t2Name: 'Ana Lima', t2Role: 'Arquiteta, Curitiba-PR',
    t3Text: 'Trabalho com a Patruni em todas as minhas obras há mais de 5 anos. Nunca me decepcionaram. Parceiros de verdade que fazem a diferença!',
    t3Name: 'Marcos Silva', t3Role: 'Empresário, São José dos Pinhais-PR'
  },
  newsletter: {
    title: 'Fique por dentro das novidades',
    subtitle: 'Receba promoções exclusivas e atualizações do catálogo no seu e-mail.',
    placeholder: 'Seu melhor e-mail',
    button: 'Quero Receber'
  },
  about: {
    tag: 'Nossa história',
    title: 'Sobre a Patruni Aços',
    subtitle: 'Distribuidora de Telhas e Calhas',
    history1: 'A Patruni Aços nasceu com o propósito de ser referência em distribuição de telhas e calhas de aço na região de Colombo e Grande Curitiba. Com anos de atuação no mercado, construímos nossa trajetória com base na confiança dos nossos clientes e no comprometimento inabalável com a qualidade dos nossos produtos.',
    history2: 'Hoje, atendemos construtoras, empresas e clientes em toda a Grande Curitiba, oferecendo um portfólio completo de soluções em cobertura metálica — com assessoria técnica especializada e entregas pontuais que fazem sua obra avançar.',
    missionQuote: 'Fornecer as melhores soluções em coberturas e calhas de aço, com qualidade, durabilidade e preço justo — garantindo a satisfação total de cada cliente.',
    aboutImg: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    p1Icon: '🏆', p1Title: 'Qualidade',
    p1Desc: 'Apenas materiais de alto padrão e aço galvalume de última geração em todo nosso portfólio.',
    p2Icon: '🤝', p2Title: 'Confiança',
    p2Desc: 'Relacionamentos duradouros baseados em transparência e compromisso com cada cliente.',
    p3Icon: '💬', p3Title: 'Atendimento',
    p3Desc: 'Cada cliente recebe atenção personalizada do orçamento à entrega, sem exceção.',
    p4Icon: '⚡', p4Title: 'Agilidade',
    p4Desc: 'Processos ágeis e entregas pontuais para que sua obra nunca pare por falta de material.'
  }
};

/* ---- Data API ---- */
function initData() {
  if (!localStorage.getItem('ptrn_products')) {
    localStorage.setItem('ptrn_products', JSON.stringify(DEFAULT_PRODUCTS));
  }
  if (!localStorage.getItem('ptrn_content')) {
    localStorage.setItem('ptrn_content', JSON.stringify(DEFAULT_CONTENT));
  }
  if (!localStorage.getItem('ptrn_admin')) {
    localStorage.setItem('ptrn_admin', JSON.stringify({ username: 'admin', password: 'patruni@2024' }));
  }
}

function getProducts() {
  initData();
  try { return JSON.parse(localStorage.getItem('ptrn_products')) || []; }
  catch(e) { return DEFAULT_PRODUCTS; }
}

function saveProducts(products) {
  localStorage.setItem('ptrn_products', JSON.stringify(products));
}

function getContent() {
  initData();
  try {
    const saved = JSON.parse(localStorage.getItem('ptrn_content')) || {};
    return deepMerge(DEFAULT_CONTENT, saved);
  } catch(e) { return DEFAULT_CONTENT; }
}

function saveContent(content) {
  localStorage.setItem('ptrn_content', JSON.stringify(content));
}

function getAdminCreds() {
  initData();
  try { return JSON.parse(localStorage.getItem('ptrn_admin')); }
  catch(e) { return { username:'admin', password:'patruni@2024' }; }
}

function saveAdminCreds(creds) {
  localStorage.setItem('ptrn_admin', JSON.stringify(creds));
}

function isLoggedIn() {
  return sessionStorage.getItem('ptrn_auth') === 'ok';
}

function deepMerge(target, source) {
  const result = { ...target };
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
}

function nextId(products) {
  return products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
}

initData();
