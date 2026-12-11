# Landing v2 — prévia (Ubá Creative Digital)

Prévia da nova landing de vendas de sites profissionais. NÃO é a versão oficial.
Oficial: https://www.sitesprofissionais.ubacreative.com.br/ (repo `Sites-Profissionais-Uba-Creative` — não tocar sem aprovação do Marlon).

## O que mudou vs. a landing atual (v1)

- **Identidade oficial aplicada:** marinho #0F2032 / #15222E, verde #0E7A3C, branco; fontes Sora (títulos) e Plus Jakarta Sans (texto). A v1 usava um tema verde-limão que não é o da marca.
- **Logo oficial 2026** (marca transparente + nome em texto) no cabeçalho e rodapé.
- **Nova seção de mecanismo:** "O site pré-vende. O WhatsApp fecha." — 3 passos explícitos.
- **Nova seção "O que você recebe"** — o que vem em todo site da Ubá.
- **Cases com prints reais** das telas dos 3 sites de clientes (AFISCONT, Encenar, Isaías Leão), com links. A v1 tinha só cartões tipográficos.
- **Área de depoimentos reservada** e claramente marcada (a preencher com depoimentos reais).
- **WhatsApp direto:** todo botão com rótulo "WhatsApp" abre a conversa de verdade (wa.me com mensagem pré-preenchida + UTMs). O formulário continua como segundo caminho.
- **Pixel pronto:** `META_PIXEL_ID = ''` + carregamento condicional + `PageView` e `Contact` (formulário e botões diretos). Nenhum pixel criado.
- **FAQ mensalidade reescrita:** direta — hospedagem R$ 47/mês após os meses inclusos (2/3/5 conforme o pacote).
- **Termos de Uso publicados** (`termos.html`) — na v1 o link estava morto. Privacidade atualizada (menciona o pixel futuro).
- **SEO/OG:** title com "Manaus" e "a partir de R$ 497", meta description, Open Graph (title, description, imagem 1200×630) para a prévia do link no WhatsApp. Mantido `noindex, nofollow` (landing de tráfego pago).
- **Performance:** HTML + CSS + JS pequeno, imagens webp, lazy loading abaixo da dobra, sem vídeo.

## Fatos preservados (sem invenção)

- Pacotes: Posicionamento Digital R$ 497 · Empresa Destaque R$ 697 · Site Premium R$ 997.
- Hospedagem R$ 47/mês após os meses inclusos (2/3/5). Renovação de domínio R$ 197/ano.
- 3 clientes reais com links para os sites. FAQ com as 9 perguntas atuais.
- Linguagem honesta mantida: site não garante vendas; Google não garante exibição.
- Número do WhatsApp: (92) 99318-4362 (o atual). A troca pelo número reserva acontece no lançamento.
- Nenhum CNPJ publicado (está em transferência).

## [COLCHETES] — dependem do Marlon

- [ ] Depoimentos reais com nome e resultado (ex.: caso da Luana) para a área reservada.
- [ ] Número reserva do WhatsApp para trocar antes do lançamento.
- [ ] Autorização para criar o pixel "Ubá — Sites Profissionais" e ligar o ID no `app.js`.
- [ ] Forma de pagamento na conta de anúncios da Ubá.
- [ ] Conferência final no celular dele (390px) antes de substituir a versão oficial.

## Publicação

Publicado via `~/workspace/uba-creative/prospeccao/publish-previa.py` (GitHub + Vercel, projeto novo `previa-landing-sites-v2`).

## Atualização 11/12/2026 (pedido do Marlon: anunciar na semana seguinte)

- **Copy Brasil inteiro / qualquer negócio / questionário online:** hero, faixa de pilares, "Para quem é" (estética/advocacia/contabilidade como especialidades, não limite), "Como funciona" reescrito com o questionário online (briefing https://forms.gle/6g7Lo8YWXJPNkaQC6) como passo 02 + CTA direto, FAQ com "Atendem outras cidades?" reescrita e nova pergunta "Como começo?", title/meta/OG sem "Manaus" como limite, JSON-LD ProfessionalService com areaServed Brasil.
- **Movimento:** entrada animada do hero (fade-up escalonado), scroll reveal (IntersectionObserver) nas seções/cards, hover com elevação nos cards e zoom suave nas imagens de segmentos/cases, cabeçalho fixo com sombra ao rolar, pulso discreto no botão flutuante de WhatsApp, plano Premium levemente destacado no desktop. Tudo respeita `prefers-reduced-motion`.
- **Logo oficial 2026:** marca transparente recortada e otimizada em `logo-oficial.webp` (cabeçalho/rodapé), `logo-oficial-grande.webp` (seção "Quem é a Ubá", sobre fundo marinho) e `favicon-oficial.webp`, geradas de `Logo_2026_-_Ub__Creative_Digital.png`.
- Preservados: pacotes R$ 497/697/997, WhatsApp direto (número atual), formulário, Termos/Privacidade, OG, noindex, `META_PIXEL_ID` vazio, sem blog, sem depoimento inventado.
