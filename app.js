// Ubá Creative Digital — landing v2
// Pixel da Meta: manter vazio até o Marlon autorizar a criação do pixel
// "Ubá — Sites Profissionais" e informar o ID aqui.
const META_PIXEL_ID = ''; // ex.: '1234567890123456'
const WA_NUMBER = '5592993184362';

function loadPixel(id) {
  if (!id) return;
  (function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
    n.queue = []; t = b.createElement(e); t.async = !0;
    t.src = v; s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', id);
  window.fbq('track', 'PageView');
}
loadPixel(META_PIXEL_ID);

function trackContact(contentName) {
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', { content_name: contentName || 'WhatsApp' });
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'whatsapp_click', { package_name: contentName || '' });
  }
}

// UTMs da URL (Meta Ads) — vão para a mensagem do WhatsApp.
const params = new URLSearchParams(location.search);
const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
  .map(function (k) { return params.get(k) ? k + ': ' + params.get(k).slice(0, 150) : ''; })
  .filter(Boolean).join('\n');
function waLink(message) {
  return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message);
}

// Botões diretos de WhatsApp: abrem a conversa de verdade, com UTMs.
document.querySelectorAll('.wa-direct').forEach(function (a) {
  var base = a.getAttribute('data-wa-message') || 'Olá! Vi a página da Ubá e quero um site profissional para o meu negócio.';
  a.href = waLink(base + (utm ? '\nOrigem:\n' + utm : ''));
  a.addEventListener('click', function () { trackContact('WhatsApp direto'); });
});

// Pacotes (mesmos dados e valores da landing atual).
const plans = [
  { name: 'Posicionamento Digital', price: 497, kicker: 'Para começar',
    desc: 'Seu primeiro site profissional, com o essencial para apresentar seu negócio.',
    items: ['Site com 5 seções', 'Apresentação principal e sobre o negócio', 'Até 3 produtos ou 1 serviço', 'Contato comercial pelo WhatsApp', 'FAQ', 'Design responsivo', 'Briefing simplificado', 'Endereço .vercel.app', '2 meses de hospedagem inclusos'],
    terms: 'Hospedagem: R$ 47/mês a partir do 3º mês. Não inclui domínio personalizado.',
    cta: 'Quero começar' },
  { name: 'Empresa Destaque', price: 697, kicker: 'Para se destacar',
    desc: 'Por R$ 200 a mais, tenha domínio próprio e uma apresentação mais completa.',
    items: ['Site com 7 seções', 'Apresentação principal e sobre o negócio', 'Até 5 produtos ou 4 serviços', 'Integração comercial com WhatsApp', 'Google Maps, quando aplicável', 'Instagram, Facebook e Threads', 'FAQ e design responsivo', 'SEO técnico essencial', 'Domínio .com por 1 ano', '3 meses de hospedagem inclusos'],
    terms: 'Hospedagem: R$ 47/mês a partir do 4º mês. Renovação do domínio: R$ 197/ano após o primeiro ano.',
    cta: 'Quero destacar meu negócio' },
  { name: 'Site Premium', price: 997, kicker: 'Oferta especial',
    desc: 'Por R$ 300 a mais que o Destaque, uma presença digital completa e personalizada.',
    items: ['Site completo com múltiplas páginas', 'Apresentação do negócio e diferenciais', 'Até 7 serviços e/ou 12 produtos', 'Apresentação do proprietário ou profissional', 'Galeria de fotos e informações importantes', 'Google Maps e mídias sociais', 'Direcionamento para WhatsApp', 'Rodapé profissional', 'Design responsivo', 'Cores e fontes da identidade visual', 'SEO técnico essencial', 'Configuração do Google Search Console', 'Domínio .com por 1 ano', '5 meses de hospedagem inclusos'],
    terms: 'Hospedagem: R$ 47/mês a partir do 6º mês. Renovação do domínio: R$ 197/ano após o primeiro ano.',
    cta: 'Quero meu Site Premium' }
];
const target = document.querySelector('#plans');
if (target) target.innerHTML = plans.map(function (p, i) {
  return '<article class="plan reveal reveal-d' + i + (i === 2 ? ' premium' : '') + '"><div class="kicker">' + p.kicker + '</div><h3>' + p.name + '</h3><p class="desc">' + p.desc + '</p><small>Investimento de criação</small><div class="price">R$ ' + p.price + '<small>,00</small></div><ul>' + p.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="terms">' + p.terms + '</p><a class="btn contact" data-plan="' + p.name + ' — R$ ' + p.price + '" href="#qualificacao">' + p.cta + ' ↗</a></article>';
}).join('');

// Tabela comparativa (mesmos dados da landing atual).
const rows = [['Recurso', 'Posicionamento', 'Destaque', 'Premium'],
  ['Criação', 'R$ 497', 'R$ 697', 'R$ 997'],
  ['Estrutura', '5 seções', '7 seções', 'Múltiplas páginas'],
  ['Produtos', 'Até 3', 'Até 5', 'Até 12'],
  ['Serviços', '1', 'Até 4', 'Até 7'],
  ['WhatsApp', 'Sim', 'Sim', 'Sim'],
  ['Maps e redes sociais', '—', 'Sim', 'Sim'],
  ['SEO técnico', '—', 'Sim', 'Sim'],
  ['Search Console', '—', '—', 'Sim'],
  ['Domínio .com por 1 ano', '—', 'Sim', 'Sim'],
  ['Hospedagem inclusa', '2 meses', '3 meses', '5 meses'],
  ['Hospedagem posterior', 'R$ 47/mês', 'R$ 47/mês', 'R$ 47/mês'],
  ['Renovação do domínio', '—', 'R$ 197/ano', 'R$ 197/ano']];
const table = document.querySelector('#comparison');
if (table) table.innerHTML = '<thead><tr>' + rows[0].map(function (x) { return '<th scope="col">' + x + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.slice(1).map(function (r) { return '<tr>' + r.map(function (x, i) { return i === 0 ? '<th scope="row">' + x + '</th>' : '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>';

// FAQ — mesmas 9 perguntas da landing atual; resposta de mensalidade reescrita de forma direta.
const faq = [
  ['Preciso entender de tecnologia?', 'Não. A Ubá cuida do desenvolvimento e da publicação. Você fornece as informações e materiais necessários.'],
  ['Já tenho Instagram. Por que ter um site?', 'O site complementa suas redes sociais e organiza suas informações para facilitar a decisão do cliente.'],
  ['Funciona no celular?', 'Sim, todos os pacotes contemplam design responsivo.'],
  ['Preciso pagar mensalidade?', 'Sim. A hospedagem custa R$ 47 por mês e começa só depois dos meses inclusos no seu pacote: 2 meses no Posicionamento Digital, 3 meses no Empresa Destaque e 5 meses no Site Premium. Não há outra mensalidade obrigatória.'],
  ['O domínio está incluso?', 'Nos pacotes Empresa Destaque e Site Premium, o domínio .com está incluso por um ano, sujeito à disponibilidade. A renovação custa R$ 197 por ano. O Posicionamento Digital utiliza .vercel.app.'],
  ['Meu site aparecerá no Google?', 'Destaque e Premium incluem SEO técnico. Premium inclui configuração inicial do Search Console. O Google decide sobre indexação e posicionamento; não há garantia de exibição.'],
  ['Qual o prazo e como funciona o pagamento?', 'Prazo, pagamento, revisões e escopo final são alinhados na proposta antes da contratação.'],
  ['Atendem outras cidades?', 'Sim — atendemos todo o Brasil. A criação do site é 100% online: você responde um questionário sobre o seu negócio, aprova a prévia e o site entra no ar, sem precisar sair de onde você está.'],
  ['Como começo? Preciso de reunião presencial?', 'Não. O processo começa pelo questionário online de briefing, que enviamos para você após o primeiro contato e que você responde pelo celular ou computador em poucos minutos. A partir das suas respostas, a Ubá cria o site e você aprova a prévia antes da publicação.'],
  ['O site garante vendas?', 'Não. Ele facilita a apresentação e o contato; vendas dependem também da oferta, divulgação e atendimento.']
];
const f = document.querySelector('#faq');
if (f) f.innerHTML = faq.map(function (qa) {
  return '<details><summary>' + qa[0] + '</summary><p>' + qa[1] + '</p></details>';
}).join('');

// Botões de pacote levam ao formulário e já selecionam o pacote.
const select = document.querySelector('#lead-plan');
document.querySelectorAll('.contact').forEach(function (a) {
  a.addEventListener('click', function () {
    if (select) select.value = a.dataset.plan || 'Preciso de ajuda para escolher';
  });
});

// Formulário: monta a mensagem e abre o WhatsApp.
const form = document.querySelector('#lead-form');
if (form) form.addEventListener('submit', function (e) {
  e.preventDefault();
  const d = new FormData(form);
  const plan = d.get('pacote');
  const msg = 'Olá! Tenho interesse em criar um site com a Ubá Creative Digital.\nNome: ' + d.get('nome') + '\nNegócio: ' + d.get('negocio') + '\nSegmento: ' + d.get('segmento') + '\nPacote: ' + plan + '\nObjetivo: ' + d.get('objetivo') + (utm ? '\nOrigem:\n' + utm : '');
  trackContact(plan);
  location.href = waLink(msg);
});

// Ano do rodapé + voltar ao topo.
const yearEl = document.querySelector('#copyright-year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
const backToTop = document.querySelector('#back-to-top');
if (backToTop) {
  const toggleTop = function () { backToTop.classList.toggle('is-visible', window.scrollY > 360); };
  window.addEventListener('scroll', toggleTop, { passive: true });
  toggleTop();
  backToTop.addEventListener('click', function () {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
}

// Movimento: scroll reveal + sombra do cabeçalho ao rolar.
(function () {
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  var groups = '.section .eyebrow, .section h2, .section .lead, .panel, .mech-step, .benefit, .benefit-points li, ' +
    '.receive article, .segments figure, .case, .steps article, .trust-list li, ' +
    '.faq details, .about-media, .about-content, .steps-cta';
  var els = document.querySelectorAll(groups);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('reveal', 'in'); });
    document.querySelectorAll('.plan.reveal').forEach(function (el) { el.classList.add('in'); });
    return;
  }
  els.forEach(function (el, i) {
    el.classList.add('reveal');
    if (el.parentElement && el.parentElement.children.length > 1) {
      var idx = Array.prototype.indexOf.call(el.parentElement.children, el);
      if (idx > 0 && idx < 4) el.classList.add('reveal-d' + idx);
    }
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
})();
