# BUILD-LOG — SatoTech Motion Lab (app) — 01/12/2026

Sem itens protegidos identificados nesta tarefa. Escopo restrito a `app/`. Nada publicado online.

## EXECUTADO
- `index.html` — catálogo: busca, filtros (categoria, tecnologia, licença comercial, mobile, favoritos), tema claro/escuro, modal de demo, meta robots noindex, links pros 6 templates, rodapé "SatoTech Motion Lab — Motion. Design. Experience."
- `catalog.js` — `window.MOTION_CATALOG` com 30 itens ML-001..ML-030 (5 por categoria: reveal, scroll, cursor, typo, component, webgl), cada um com prompt próprio SatoTech, licença MIT SatoTech, uso comercial permitido, performance estimada (leve/médio/pesado), mobile, fonte de inspiração quando houver.
- `motion-lab.js` — motor original: renderiza cards, demos SOB DEMANDA (só executa ao abrir o modal), controles de velocidade/intensidade (reabrem a demo com novos parâmetros), copiar prompt/código via clipboard, favoritos em localStorage, limpeza de listeners/rAF/intervals ao fechar ou trocar de demo (array `cleanups`), respeito a `prefers-reduced-motion`.
- `motion-lab.css` — variáveis de tema, grid responsivo (1 coluna ≤480px), sem largura fixa que force overflow.
- ML-001 = equivalente original ao ARQ Global: hero escuro, máscara circular (clip-path) que segue cursor, fallback touch (`touchmove`) e reduced-motion (máscara aberta estática). Implementação própria, nenhum código do site de referência.
- 30 demos funcionais em `DEMOS` (motion-lab.js): reveal (mask, clip-path scroll, liquid canvas, split panels, blur-to-sharp), scroll (parallax, sticky, horizontal, frame scrub, progress+marquee), cursor (trail, magnetic, spotlight, ripple, scale distortion), tipografia (split, scramble, marquee, gradient, contador), componentes (tilt 3D, menu fullscreen, loading, accordion, vitrine arrastável/scroll), WebGL/Canvas (partículas 3D projetadas, ondas senoidais, cubo CSS 3D, globo de pontos, aurora).
- `templates/` — 6 páginas autônomas (CSS/JS inline), empresas fictícias declaradas como demonstração, direção própria cada uma:
  - arquitetura.html — Studio Vetra: serifada, fundo escuro quente, dourado, grid editorial.
  - veiculos.html — Kuro Motors: sans pesada uppercase, azul-marinho/vermelho, trilho horizontal de carros.
  - estetica.html — Lume: fundo creme, serifada suave, cards arredondados com sombra leve.
  - restaurante.html — Casa Fogo: fundo marrom-escuro, menu pontilhado clássico, laranja brasa.
  - tecnologia.html — Nexo Labs: monospace, fundo navy/ciano, estética terminal.
  - imobiliaria.html — Prime: fundo claro, sans limpa, dourado discreto, layout em duas colunas.

## TESTADO (evidências)
- `node --check motion-lab.js` e `node --check catalog.js` → sintaxe OK.
- `grep -o 'ML-0..' catalog.js | sort -u | wc -l` → 30 ids únicos ML-001..ML-030.
- Node carregando catalog.js → total 30, distribuição {reveal:5, scroll:5, cursor:5, typo:5, component:5, webgl:5}, todos MIT + comercial.
- `grep "'ML-':" motion-lab.js` → 30 funções de demo.
- `python3 -m http.server 8765` local + curl → HTTP 200 para index, catalog.js, motion-lab.js, motion-lab.css e os 6 templates (tamanhos registrados no log do servidor). Servidor encerrado após o teste.
- noindex presente em index + 6 templates (7 arquivos).

## NÃO VERIFICADO
- Renderização visual/console num navegador real (sem browser nesta sessão de subagente): conferir no Chrome — abrir catálogo, abrir/fechar cada demo, testar 360px/390px sem overflow horizontal e console limpo.
- Lighthouse/performance real não medidos; indicadores do catálogo são estimativas por peso da técnica, não benchmarks.

---

## v2 — Templates reescritos como sites completos (01/12/2026, Desenvolvedor v2)

Motivo: v1 reprovada na auditoria (templates de ~1,6KB, esqueletos). Escopo exclusivo: `app/templates/` (6 arquivos). index.html, css, js e catalog.js intocados. Nada publicado online. Sem itens protegidos identificados nesta tarefa.

### EXECUTADO
Cada template é um site demonstrativo completo e distinto, HTML+CSS+JS inline, única dependência externa = Google Fonts. Estrutura comum verificada nos 6: header/nav fixa, hero com animação-assinatura, serviços/destaques (6 cards), vitrine/galeria (6 itens), números + depoimento fictício identificado como fictício, CTA/contato com formulário funcional em demonstração, footer com selo "Empresa fictícia, site demonstrativo SatoTech Motion Lab", `noindex`, `prefers-reduced-motion` respeitado, imagens só via gradientes/CSS (sem fotos externas), textos PT-BR concretos, zero travessão de muleta (grep "—" = 0 nos 6) e zero frases proibidas ("soluções completas"/"experiência única" = 0 ocorrências).

- `arquitetura.html` — Studio Vetra (10.645B): escuro mineral, Cormorant Garamond + Inter, dourado contido. Assinatura: reveal por máscara circular (clip-path) que segue o cursor no hero e revela o projeto Casa Serra; fallback reduced-motion com máscara aberta estática. Formulário de orçamento com confirmação em tela.
- `veiculos.html` — Kuro Motors (12.052B): escuro, vermelho #e10600, Archivo uppercase condensada. Assinatura: parallax de velocidade (3 camadas de texto gigante com data-speed movendo em ritmos diferentes no scroll) + trilho horizontal de 6 carros arrastável por pointer. Simulador de financiamento funcional (parcela estimada calculada em JS).
- `estetica.html` — Lume (11.579B): creme rosé, Fraunces, cards arredondados. Assinatura: reveals suaves por IntersectionObserver (classe .rv/.on, desligados em reduced-motion) + agendamento interativo: escolha de tratamento, slots de horário com aria-pressed e confirmação nominal na tela.
- `restaurante.html` — Casa Fogo (11.693B): escuro quente, Playfair Display. Assinatura: marquee contínuo de pratos (duplicado para loop, desligado em reduced-motion) + cardápio em 3 abas (Entradas/Principais/Sobremesas) com troca animada via JS, 13 pratos com preços fictícios declarados. Reserva com confirmação em tela.
- `tecnologia.html` — Nexo Labs (11.572B): escuro, ciano, IBM Plex Mono nos detalhes. Assinatura: canvas 2D de partículas discretas com linhas de proximidade no hero (pausa em aba oculta, desligado em reduced-motion) + terminal com typewriter curto e linha de resultado. Processo em 4 passos e formulário de diagnóstico.
- `imobiliaria.html` — Prime (13.226B): claro sofisticado, dourado discreto, Fraunces. Assinatura: vitrine arrastável de 6 imóveis com preço, metragem, suítes e vagas + tilt 3D nos cards apenas com pointer fino e sem reduced-motion. Busca de demonstração que rola até a vitrine e formulário de avaliação.

### TESTADO (evidências)
- `wc -c templates/*.html` → arquitetura 10645, veiculos 12052, estetica 11579, restaurante 11693, tecnologia 11572, imobiliaria 13226 (total 70767). Todos entre 9KB e 20KB, contra ~1,6KB da v1.
- `grep -c` por arquivo → header=1, nav=1, footer=1, form>=1, selo fictício=1, noindex=1 nos 6 arquivos; prefers-reduced-motion presente nos 6.
- Assinaturas confirmadas por grep: clip-path circle (arquitetura), data-speed (veiculos), IntersectionObserver (estetica), mtrack/marquee (restaurante), canvas particles (tecnologia), perspective tilt (imobiliaria).
- `python3 -m http.server 8766` em `app/` + curl → HTTP 200 nos 6 templates, com size_download idêntico ao tamanho em disco. Servidor encerrado após o teste.

### NÃO VERIFICADO
- Renderização visual, overflow em 360px/390px e console em navegador real: sem browser nesta sessão de subagente; estrutura usa grids que colapsam para 1 coluna, overflow-x hidden e trilhos com scroll interno, mas a conferência visual segue pendente para a sessão com browser.

## ML-001 v2 "Rasgo WebGL" + Identidade SatoTech — 01/12/2026 (Especialista em Motion v2)

Escopo respeitado: somente `app/motion-lab.js`, `app/motion-lab.css`, `app/index.html` e `app/catalog.js`. Templates não tocados. Nada publicado online.

### EXECUTADO — ML-001 v2
- Reimplementação ORIGINAL (shader e parâmetros próprios SatoTech, nenhum código do site de referência): canvas WebGL1 (`webgl`/`experimental-webgl`), quad fullscreen, vertex shader trivial e fragment shader GLSL próprio.
- Duas texturas procedurais geradas em Canvas 2D no próprio código: camada de cima = capa escura SatoTech (#0F1115, grade, tipografia Montserrat "SATOTECH / MOTION LAB"); camada de baixo = cena abstrata viva em gradiente verde SatoTech (#00A651 → #00C853 → #00796B, brilhos radiais, grade diagonal, selo "SATO").
- Fila de até 16 rasgos `{x, y, raio, nascimento, vida}` enviada como `uniform vec4 u_tears[16]` + `uniform int u_count` + `uniform float u_time` (tempo escalado pelo controle de velocidade; raio escalado pelo controle de intensidade).
- Borda do rasgo perturbada por ruído de valor no fragment shader (hash + noise com interpolação suave, duas oitavas em frequências 22 e 47, arrastadas pelo tempo), `smoothstep` na máscara e brilho verde discreto no anel da borda.
- Movimento do ponteiro cria rasgos (amostragem por distância/tempo); clique/toque cria rasgo maior (raio ~0,24 vs 0,13) e mais duradouro (vida 5,2s vs 2,8s); rasgos persistem e desvanecem (fade-in rápido + fade-out por potência). Toque suportado (`touchmove`/`touchstart`, listeners no stage).
- Fallbacks obrigatórios implementados: (1) sem WebGL → máscara circular CSS da v1 em verde SatoTech; (2) `prefers-reduced-motion` → camada de baixo estática (imagem da textura procedural), sem animação nem listeners.
- Cleanup total ao fechar/trocar de demo: além do mecanismo `cleanups` existente (listeners + cancelamento do rAF), a demo registra deleção de texturas, buffer e programa GL e `WEBGL_lose_context`.
- Ficha ML-001 no `catalog.js` atualizada: nome "Rasgo WebGL — Shader Reveal", tech "WebGL / GLSL", performance "medio", complexidade "media", descrição e prompt próprios descrevendo a técnica WebGL/shader, fila de rasgos, ruído e fallbacks.

### EXECUTADO — Identidade SatoTech no catálogo
- Acento dourado genérico (#c8a24a e marrons derivados) substituído pelo verde SatoTech **#00A651** (CSS, gradientes, cubo 3D e acentos das demos no JS).
- Fundos: escuro **#0F1115**, claro **#F5F7F9**; superfícies derivadas (#171a21 / #fff).
- Fontes: **Montserrat** (títulos, logo, hero) + **Inter** (texto), carregadas no `index.html`.
- Tema persistido na chave localStorage **`satotech-tema`**: script inline no `<head>` aplica antes da pintura e o botão de tema grava a escolha; chave de favoritos (`ml-favs`) inalterada.
- Header virou hero curto de marca: logo, slogan, descrição e contadores (30 animações · 6 categorias · 5 por categoria).
- Cards com hover discreto: `translateY(-3px)`, sombra suave e borda em verde, com transição de 0,18s (desligada por `prefers-reduced-motion` global já existente).
- Filtro de tecnologia ganhou a opção "WebGL" (ML-001 passa a ser encontrável por ele). Busca, filtros, favoritos, modal e controles de velocidade/intensidade preservados; as outras 29 demos intactas funcionalmente (só troca de cor de acento onde era dourado).

### TESTADO (evidências)
- `node --check motion-lab.js` e `node --check catalog.js` → sintaxe OK (após cada etapa).
- Node carregando `catalog.js` → 30 itens, distribuição {reveal:5, scroll:5, cursor:5, typo:5, component:5, webgl:5}; ficha ML-001 conferida campo a campo (nome/tech/descrição/prompt WebGL).
- `grep -o "'ML-':" motion-lab.js | sort -u | wc -l` → 30 funções de demo.
- Checagens estáticas do shader/limpeza: `u_tears[16]`, `u_time`, `noise(uv...)` ×2, `deleteTexture`, `WEBGL_lose_context`, `experimental-webgl`, `satotech-tema` presentes; `#00A651/#0F1115/#F5F7F9/Montserrat` presentes no CSS.
- `python3 -m http.server 8766` local + curl → HTTP 200 para index.html (3372B), catalog.js (22077B), motion-lab.js (28863B) e motion-lab.css (4014B). Servidor encerrado após o teste.

### NÃO VERIFICADO
- Compilação real do shader e renderização WebGL num navegador (sem browser nesta sessão de subagente): conferir no Chrome — abrir ML-001, mover/clicar, verificar rasgos com borda irregular, fade, console limpo; testar fallback removendo WebGL (flag) e `prefers-reduced-motion` emulado; conferir 360px/390px sem overflow e troca de tema persistindo após reload.
