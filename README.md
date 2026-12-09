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
