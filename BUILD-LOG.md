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

---

## Templates — Rodada de Correção (auditoria independente, itens 13 a 16)

Escopo respeitado: somente `app/templates/*.html` (tecnologia, veiculos, imobiliaria, arquitetura). Identidades e funcionalidades existentes preservadas. Nada publicado.

### EXECUTADO
- **Item 13, tecnologia.html (partículas e visibilitychange):** o loop era anônimo e o `visibilitychange` só cancelava o rAF ao esconder, sem nunca retomar (congelava) e sem proteção contra loops duplicados. Reestruturado: `start()`/`stop()` com flag `running` (start repetido é no-op, sem duplicar loop), relógio interno `lastTs` zerado na retomada (sem salto de tempo) e movimento escalado por `dt` real (passo proporcional a dt/16, com teto de 50ms). Ao voltar à aba, retoma limpo de onde parou.
- **Item 14, veiculos.html (validação do simulador):** formulário com `novalidate` e validação JS própria. Valor do carro: obrigatório e maior que zero. Entrada: obrigatória (0 permitido), não negativa e menor que o valor do carro. Prazo: inteiro entre 1 e 84 meses. Erro em PT-BR junto ao campo (`role="alert"`, `aria-invalid`, `aria-describedby`), cálculo só roda com tudo válido e resultado formatado em BRL (parcela e valor financiado). Erros limpam ao corrigir o campo.
- **Item 15, imobiliaria.html (filtro real):** os 6 cards ganharam `data-tipo`, `data-suites` e `data-bairro` coerentes com o texto visível. A busca do hero agora tem opção "todos" em tipo e suítes, e o submit filtra de verdade (tipo exato, suítes mínimas, bairro por texto parcial normalizado sem acento e sem caixa). Contador de resultados (`#contagem` e `#busca-ok`), estado vazio amigável com botão "Limpar filtros" que restaura a vitrine completa.
- **Item 16, arquitetura.html (hero WebGL):** canvas `#heroGL` sobre o hero com implementação original no próprio arquivo, técnica equivalente à ML-001: duas texturas procedurais do template (base mineral escura com colunas; camada dourada "Casa Serra"), fragment shader com fila de 12 rasgos, borda irregular por ruído de valor, brilho dourado no anel, rasgos por movimento (amostragem por distância/tempo) e clique (maior e mais duradouro), rasgo inicial equivalente ao círculo do fallback. Compilação de cada shader (`COMPILE_STATUS`) e link do programa (`LINK_STATUS`) validados antes de usar; pausa fora da viewport (IntersectionObserver) e com aba oculta. Falha em qualquer etapa (sem contexto, shader ou link) remove o canvas e ativa o fallback CSS idêntico ao anterior (máscara circular via `--mx`/`--my`). `prefers-reduced-motion`: WebGL nem inicializa e o CSS estático atual é mantido.

### TESTADO (Playwright, Chromium headless de /tmp/mltest, servidor local)
- Sintaxe: scripts inline dos 4 templates extraídos e validados com `new Function` no Node, sem erro.
- Abertura dos 4 templates: **0 pageerrors** em cada um.
- Imobiliária: vitrine 6 → filtro Tipo=Casa → **3** (contador "3 imóveis encontrados na vitrine"); bairro "SÉRRA" (acento e caixa diferentes) → **1** (Casa Jardim, Alto da Serra); Suítes=5+ → **1** (Casa Lago); bairro inexistente → **0** com estado vazio visível; botão Limpar → **6** de volta.
- Veículos: dados padrão válidos → "Parcela estimada: R$ 3.789,68 em 36x, financiando R$ 105.000,00 (demonstração)"; entrada vazia → erro "Informe o valor da entrada (pode ser 0)." e cálculo bloqueado; entrada R$ 200.000 (> valor) → erro "A entrada precisa ser menor que o valor do carro."; valor 0 → erro "O valor do carro precisa ser maior que zero."
- Arquitetura WebGL: canvas presente (1280×828), classe `gl-on` ativa (prova de que shader compilou e linkou; senão teria caído no fallback), `.hero-reveal` oculto, 0 pageerrors; captura visual com rasgo dourado de borda irregular em `reports/amostras/shot-arquitetura-webgl.png`.
- Arquitetura fallback (Chromium com `--disable-webgl`): canvas removido do DOM, `gl-on` ausente, reveal CSS visível com `clip-path: circle(150px at 70% 40%)`, mover o cursor atualizou `--mx/--my` (54.69%/40.75%), 0 pageerrors.
- Tecnologia: leitura de pixels do canvas de partículas antes e depois de simular `visibilitychange` (hidden→visible): **6.124 px antes, 5.748 px depois**, partículas vivas após o retorno, sem congelar e sem disparar.

### NÃO VERIFICADO
- Firefox e WebKit (rodada executada só em Chromium, conforme o escopo desta tarefa).
- `prefers-reduced-motion` emulado nos 4 templates nesta rodada (o código de reduced-motion existente foi preservado e o WebGL da arquitetura é desligado nessa condição, mas a emulação visual fica para a rodada completa do pai).


---

## Rodada de Correção (auditoria externa) — motor e catálogo

Escopo: `motion-lab.js`, `motion-lab.css`, `index.html`, `catalog.js` (templates fora do escopo). Testes em Playwright (Chromium headless shell, /tmp/mltest) servindo o app por `python3 -m http.server 8792`. Scripts: `correcao.js`, `reteste.js`, `fallback.js`.

### Correções aplicadas (item → solução)
1. **ML-022 (DOM)**: demo reescrita. O painel do menu é criado e anexado diretamente ao palco (`stage.appendChild` na criação, sem mover nós entre contêineres), abre/fecha por classe `open`, links com stagger por `transition-delay`, foco vai ao Fechar e volta ao Abrir.
2. **Copiar código**: novo gerador `buildStandalone()` monta um HTML completo e autônomo por demo: runtime serializado (`saRuntime` via toString) + helpers WebGL serializados (`compileProgram`, `setupQuad`, `glCleanup`, `glFallback`, `startShaderDemo`, `GL_VS`) + CSS standalone + o código-fonte real da demo (`DEMOS[id].toString()`), com sliders funcionais no arquivo gerado.
3. **ML-025 (arraste)**: arraste real por Pointer Events com `setPointerCapture`, posição por `transform: translateX`, clamp nas bordas, velocidade por dx/dt e inércia por rAF próprio (decaimento 0.94, multiplicada pela intensidade), `touch-action: pan-y`, cleanup cancela a inércia.
4. **WebGL validação**: `compileProgram()` confere `COMPILE_STATUS` por shader e `LINK_STATUS` do programa; em falha, registra `console.warn` com o info log, apaga shader/programa e a demo cai para o fallback (CSS na ML-001, visual estático nas demais via `glFallback`). Usado por ML-001 e ML-031 a ML-035.
5. **Smoothstep invertido**: ML-001 corrigida para `1.0 - smoothstep(edge-0.035, edge, d)` e anel para `1.0 - smoothstep(0.0, 0.028, ...)`; grep confirma nenhum smoothstep invertido restante; shaders novos escritos só com limites crescentes.
6. **Sliders reais**: cada ficha declara `controls` (`speed+intensity`, `speed`, `intensity`, `none`). Slider não aplicável é desabilitado com nota visível (`#sliderNote`). Demos CSS (ML-010, ML-018, ML-019, ML-028) recebem `animation-duration` recalculada (base/velocidade) sem reiniciar; demais demos leem `opts()` ao vivo ou reiniciam com debounce de 140ms.
7. **ML-013 (spotlight)**: camadas reestruturadas: conteúdo base claro z-index 1; véu absoluto inset 0, z-index 2, `pointer-events: none`, gradiente radial transparente até 70% do raio (texto 100% legível dentro do facho) e rgba(5,5,8,.93) em 110%; rótulo z-index 3. Sem texto duplicado; véu contido pelo `overflow: hidden` do palco.
8. **Temporizadores únicos**: ML-017, ML-020 e ML-023 ganharam guarda de instância (novo acionamento cancela o anterior e reinicia do zero) e o cleanup ao fechar limpa todos os intervalos.
9. **Reset de palco**: `resetStage()` remove o atributo `style` inteiro, restaura `className = 'stage'` e limpa o conteúdo a cada abertura/troca de demo; nada vaza entre demos (ML-013 → ML-002 verificado).
10. **Clipboard honesto**: `copyText()` só anuncia sucesso após a Promise do `clipboard.writeText` resolver; em falha, mostra textarea com o conteúdo selecionado para cópia manual (com tentativa de `execCommand` anunciada como método alternativo). Sem sucesso falso.
11. **Modal acessível**: Escape fecha; ao abrir, foco vai para o botão Fechar; ao fechar, foco retorna ao botão "Abrir demo" de origem; armadilha de foco no Tab (circula entre os focáveis do modal); `aria-labelledby`, `aria-label` em fechar/sliders/palco e `role="status"` na mensagem de cópia.
12. **prefers-reduced-motion**: `loop()` central não agenda rAF com a preferência ativa (desenha um único quadro); ML-001 mantém camada estática; ML-011 desenha trilha estática pré-gerada; ML-016 renderiza letras visíveis sem animação; ML-017 exibe o texto final direto; demos WebGL novas desenham um quadro único em t fixo; CSS para marquee/cubo/gradiente com `animation: none`.
13. **Loop sem silenciar erro**: o `catch` do loop registra o primeiro erro com `console.error` (uma vez) e continua; cleanups registram falhas com `console.error`/`console.warn` em vez de engolir.
17. **Prompts**: os 35 prompts do `catalog.js` foram reescritos, um por demo, com tecnologia, parâmetros numéricos, gatilhos, fallback e critério de aceite específicos (verificado: 35 prompts únicos, nenhum texto repetido).
18. **Cinco WebGL reais novas (ML-031 a ML-035)**: ripple de distorção em textura procedural (ML-031), flow field FBM em fragment puro (ML-032), plasma por soma de senos (ML-033), esfera Fresnel analítica com luz animada e por cursor (ML-034) e túnel polar em profundidade com parallax de mouse (ML-035). Todas via `startShaderDemo` com validação de shader, fallback sem WebGL e quadro estático em reduced-motion. Catálogo e contadores atualizados: **35 animações** (WebGL: 10).

### Evidências de teste (Playwright/Chromium)
- `correcao.js` (rodada inicial): **27/35 PASS**. Falhas: standalone ML-001/ML-031 (`compileProgram`/`startShaderDemo is not defined` — helpers fora do runtime serializado) e leitura de pixels WebGL zerada (artefato do teste: `readPixels` sem `preserveDrawingBuffer` após composição).
- Correção do gerador (serializar também os helpers WebGL) + teste de desenho por screenshot: `reteste.js` **10/10 PASS** — standalone ML-001, ML-031, ML-032 e ML-035 executam com canvas e sem pageerror; ML-001 e ML-031 a ML-035 desenham de fato (cores distintas na região central do palco: 804 a 6.530; pixels claros: 9.804 a 20.900).
- `fallback.js` **6/6 PASS**: com `--disable-webgl`, ML-001 cai para o fallback CSS e ML-032 mostra o fallback estático, sem pageerror; standalone ML-032 com shader corrompido de propósito aciona o fallback "SHADER NÃO COMPILOU" e registra `console.warn` com o info log do GLSL, sem pageerror; Tab no último elemento focável do modal retorna o foco ao botão Fechar.
- Demais verificações da rodada inicial (todas PASS): 35 cards e contador "35 de 35"; sweep das 35 demos abrindo sem pageerror e com conteúdo; ML-022 abre dentro do palco, foca o Fechar e fecha; ML-025 move −348px no arraste, mantém inércia e para na borda; palco limpo após ML-013; ML-002 com os dois sliders desabilitados e nota; ML-018 com velocidade ativa e marquee mudando de 12s para 4.8s ao slider 2.5; ML-023 com duplo clique a 20% após restart (sem temporizadores simultâneos) e término em 100%; ML-017 resolve para SATOTECH após 3 cliques; Escape fecha o modal e o foco volta ao botão de origem; clipboard gera HTML autônomo de 5.471 a 13.237 caracteres começando com `<!doctype html>`; reduced-motion: ML-017 direto no texto final, ML-011 estático com 2.893 pixels verdes idênticos em duas leituras, ML-032 com quadro único sem pageerror.
- `node --check` aprovado em `motion-lab.js` e `catalog.js`.

### NÃO VERIFICADO nesta rodada
- Firefox e WebKit (escopo do pai).
- Lighthouse e resoluções completas (escopo do pai).
- Nada foi publicado nesta rodada.

---

## 2ª Rodada de Correção (auditoria externa nº 2, nota 8,1)

Escopo: `motion-lab.js`, `catalog.js`, `motion-lab.css`, `index.html` (templates fora do escopo; ML-001, ML-013, ML-017, ML-022, modal, clipboard, reset de palco e validação de shaders preservados). Critério desta rodada: comportamento REAL medido (pixels, posições, transform, fases), não só ausência de erro. Testes em Playwright (Chromium headless, /tmp/mltest) com `python3 -m http.server 8792`. Scripts: `rodada2.js` (16/19 na 1ª passada), `reteste2.js` (correções de medição e 2 ajustes reais), `sweep2.js` (regressão 35/35).

### Correções aplicadas (item → solução)
1. **ML-002 (scroll real)**: o range deixou de ser o controle principal. Nova área rolável interna de 250px com conteúdo de 660px; a cena fica sticky no topo e o `clip-path: inset` acompanha o progresso real do scroll (`scrollTop/(scrollHeight-clientHeight)`). O range virou espelho secundário (acompanha o scroll e pode dirigi-lo). Prompt e instrução na demo reescritos.
2. **ML-003 (distorção de imagem)**: cena procedural completa desenhada num canvas offscreen 960×600 (céu em gradiente, sol, montanhas, faixa verde com grade, tipografia SATOTECH) e copiada por quadro em faixas horizontais de 5px via `drawImage` com deslocamento senoidal por linha. Não são mais ondas coloridas abstratas.
3. **ML-004 (painéis revelam cena)**: atrás dos 4 painéis existe agora uma cena completa (gradiente, ícone, título "CENA REVELADA"). O painel sobe com `translateY(-min(96, 88*intensidade)%)` revelando a fatia da cena; toque alterna abrir/fechar.
4. **ML-007 (capítulos dinâmicos)**: área rolável interna com 4 blocos de 170px; no scroll, o capítulo ativo é o que ocupa o centro da área visível (`floor((scrollTop + clientHeight/2)/170)`), atualizando título, texto, pontos de progresso e destaque do bloco. A regra do centro substituiu a do topo porque, com a do topo, o último capítulo nunca ativava (rolagem máxima insuficiente) — falha real encontrada pela medição.
5. **ML-008 (scroll vertical → horizontal real)**: área rolável de 250px com miolo de 1000px e viewport sticky; o trilho de 5 cenas recebe `translateX(-progresso * percurso)` em pixels, sem transition e sem animação automática.
6. **ML-010 (sincronia)**: removidos range e transition de width. Barra (`.sync-prog`, `@keyframes prog` 0%→100%) e marquee dividem o mesmo ciclo CSS de 12s linear infinite, nascendo juntos; `applyCssSpeed` ajusta a duração dos dois (12/velocidade).
7. **ML-011 (velocidade)**: o slider agora escala o passo de movimento de cada partícula (`pos += v * velocidade`), a emissão no cursor (`3 * intensidade * velocidade`) e a emissão do emissor orbital (`2 * velocidade`). Antes a velocidade não afetava o movimento.
8. **ML-015 (toque)**: handlers unificados em Pointer Events (`pointerenter`/`pointerdown`/`pointerleave`); no toque, o `pointerleave` imediato pós-tap é ignorado e o efeito fica visível por 500ms (timeout) antes de limpar — sem isso, o tap real piscava e sumia (falha real encontrada pela medição).
9. **ML-020 e ML-023 (reduced-motion)**: com a preferência ativa, clicar em Contar/Reproduzir põe os valores finais na hora (120/98/35 e 100%), sem criar intervalo.
10. **ML-021 (brilho dinâmico + velocidade)**: camada de brilho interna com radial-gradient cujo centro segue o cursor em % (fx/fy) junto com o tilt; a velocidade entra de verdade como duração da transição recalculada a cada movimento (`0.25/velocidade` s).
11. **ML-025 (inércia desligada com reduced-motion)**: ao soltar, `vel = 0` quando `prefers-reduced-motion` está ativo; a demo avisa no próprio texto e a ficha (descrição e prompt) declara o comportamento.
12. **ML-031 (flip Y)**: a textura procedural estava de cabeça para baixo (upload de canvas sem flip, com `v_uv` vindo do quad). Corrigido com `gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)` antes do `texImage2D`.
13. **Gerador standalone**: o runtime serializado ganhou `__saRunCleanups()` e `__saApplyCssSpeed()` (inclui `.sync-prog`); o arquivo gerado agora tem a mesma fiação do catálogo: `applyControls()` (desabilita sliders não aplicáveis e mostra a nota), `runDemo()` com cleanup + reset de palco + classe light, sliders com debounce de restart (demos CSS só ajustam a duração), e `beforeunload` chamando a limpeza de recursos.
15. **Contador WebGL (taxonomia)**: o cabeçalho não soma mais "10 WebGL". A categoria virou "10 3D e WebGL" e uma nova faixa `#techStats` é CALCULADA do `catalog.js` a cada carregamento: **6 WebGL real (GLSL) · 7 Canvas 2D · 1 CSS 3D**. Para a conta fechar, o `tech` da ML-030 foi normalizado de "CSS / Canvas" para "Canvas 2D" (a demo é canvas puro). Cache dos assets atualizado para `?v=7`.

Prompts e descrições das fichas ML-002, 003, 004, 007, 008, 010, 011, 015, 020, 021, 023 e 025 foram reescritos para descrever exatamente o comportamento implementado (incluindo as cláusulas de reduced-motion).

### Evidências comportamentais medidas (Playwright/Chromium)
- **ML-002**: scroll interno máximo 412px; clip-path medido: 0% → `inset(0 100% 0 0)`, 50% → `inset(0 50% 0 0)`, 100% → `inset(0 0% 0 0)`, range espelho em 100, e de volta a 100% ao retornar ao topo.
- **ML-003**: cena presente no canvas (amostras: sol amarelo 1.829, texto branco 2.189, céu 44.588) e 65 amostras de pixel diferentes entre dois quadros (a imagem se move/distorce).
- **ML-004**: painel 2 com `translateY = -194px` após hover; pixel no corpo do painel antes = rgb(43,43,48) (painel fechado), depois = rgb(44,144,71) (cena verde revelada).
- **ML-007**: sequência medida de capítulos: scroll 0 → Capítulo 1; scroll 300 → Capítulo 3; fim da rolagem → Capítulo 4 (com destaque `rgba(0,166,81,0.18)` no bloco); volta ao topo → Capítulo 1.
- **ML-008**: percurso horizontal 376px; `translateX` medido: 0% = 0, 50% = -188px, 100% = -376px (erro < 3px).
- **ML-010**: durações idênticas (12s/12s); fase da barra 0,055 vs fase do marquee 0,054 (diferença de 0,001 do ciclo); com velocidade 2,5, os dois vão para 4,8s juntos.
- **ML-011**: dispersão das partículas (bounding box dos pixels verdes): velocidade 0,2 → 13.800px² (13 amostras); velocidade 2,5 → 101.500px² (98 amostras). Razão de área ≈ 7,4×.
- **ML-015 (mobile 390px, toque)**: tap real na letra → `transform: scale(1.6) rotate(-8deg)` visível, limpo após o timeout de 500ms; `pointerdown` com pointerType touch → mesmo transform.
- **ML-020/ML-023 (reduced-motion emulado)**: valores finais imediatos no clique, sem espera: contadores 120/98/35; loading 100% com barra em 100%.
- **ML-021**: brilho medido em dois pontos: cursor a 25%/75% → gradiente `at 25% 75%` e `rotateY(-6deg)`; cursor a 75%/25% → `at 74% 26%` e `rotateY(+5,85deg)` (desvio de ~1% porque o handler normaliza pelo retângulo já inclinado do card); com velocidade 2,5, a transição vira `transform 0.1s` (= 0,25/2,5).
- **ML-025**: contexto normal — soltou em -194px e a inércia levou a -348px; contexto reduced-motion — soltou em -180px e ficou em -180px após 600ms, com o aviso de inércia desligada visível na demo.
- **ML-031**: captura do palco com o texto SATOTECH/RIPPLE WEBGL EM PÉ e legível (centroide dos pixels brancos em Y = 0,386 da altura; 10.606 pixels brancos na metade superior contra 1.645 na inferior). Captura conferida visualmente.
- **Standalone (item 13)**: 5 arquivos gerados pelo botão do catálogo e executados via `file://` (ML-002, ML-010, ML-011, ML-021, ML-031; 10.337 a 12.627 caracteres): todos abrem sem pageerror, com conteúdo no palco e runtime de cleanup presente; ML-002 (controls: none) com os dois sliders desabilitados e a nota exibida; ML-010 com velocidade ativa, intensidade desabilitada e durações sincronizadas 12s/12s no arquivo gerado.
- **Taxonomia (item 15)**: faixa exibida "Tecnologia real: 6 WebGL (GLSL) · 7 Canvas 2D · 1 CSS 3D", conferida contra a contagem programática do `catalog.js` (6/7/1 em 35 fichas).
- **Regressão**: sweep das 35 demos, 35/35 com conteúdo no palco e **zero pageerror**; zero pageerror também nos contextos reduced-motion e mobile. `node --check` aprovado em `motion-lab.js` e `catalog.js`.

### NÃO VERIFICADO nesta rodada
- Firefox e WebKit e benchmarks Lighthouse (itens 17 e 18 da auditoria, escopo do pai).
- Teste individual dos 35 arquivos standalone (item 14 da auditoria, escopo do pai; aqui foram executados 5 representativos cobrindo controls none/speed/CSS/canvas/WebGL).
- Nada foi publicado nesta rodada.

---

## 3ª Rodada de Correção (auditoria externa nº 3, nota 9,2) — engenharia

Escopo: somente os 5 ajustes de engenharia + registro na skill. Nenhum template tocado, nada publicado, nenhum commit. Cache dos assets do catálogo em `?v=9`.

### Item 1 — Vazamento de listeners de resize no runtime standalone
- **O que mudou** (`app/motion-lab.js`): em `saRuntime()`, `window.canvas()` registrava o resize com `window.addEventListener('resize', r)` direto, fora do registro de cleanups — vazava a cada restart da demo exportada. Passou a usar `window.on(window, 'resize', r)`, que empurra o `removeEventListener` para `window.cleanups`, executado por `__saRunCleanups()` na troca/reinício e no `beforeunload` (fiação). Auditoria do runtime do catálogo: o `canvas()` do catálogo já usava `on(window, 'resize', r)` e a ML-001 também; nenhum outro listener global sem cleanup foi encontrado (listeners em elementos do palco morrem com o reset do palco).
- **Prova** (instrumentação por monkey-patch de `addEventListener`/`removeEventListener` em window, saldo por tipo): catálogo, baseline `{}` → ML-031 aberta `{resize: 1}` → após fechar `{resize: 0}`. Standalone ML-031 gerado pelo botão (12.922 caracteres) aberto via `file://`: ao abrir `{beforeunload: 1, resize: 1}` → após `__saRunCleanups()`, `{beforeunload: 1, resize: 0}`. Saldo de resize zero nos dois ambientes (o `beforeunload` remanescente é o listener da própria fiação que dispara a limpeza, da página, não da demo). Zero pageerror.

### Item 2 — Corte de conteúdo em telas pequenas
- **O que mudou**: `txt()` (catálogo e `saRuntime`) ganhou rede de segurança `max-height: 100%; overflow-y: auto; min-height: 0`. Em `app/motion-lab.css` (media `max-width: 480px`) e no `STANDALONE_CSS`: `#scrolly` 124px, `#capscroll` 210px, `#tilt` com `max-width: 100%`, `.grad-text` 38px, `.cnt` 34px. ML-009 e ML-023: larguras fixas de 260px viraram `min(260px, 100%)`. ML-020: fileira de contadores com `flex-wrap: wrap`. ML-004: rótulos dos painéis (`.sp`) com fonte 9px e tracking menor em tela pequena, e cena (`.sp-scene`) com 168px, via bloco de estilo embutido na própria demo (viaja para o standalone). ML-013: título (`.spot-h`) 26px e parágrafo (`.spot-p`) 14px em tela pequena, idem embutido.
- **Prova**: varredura das 35 demos em 360px e em 320px (Playwright/Chromium): **0 demos com problema** nas duas larguras; `scrollWidth` do palco ≤ `clientWidth` em todas; nenhum elemento-filho essencial fora dos limites do palco; em 360px nenhuma demo precisa mais de rolagem do bloco de texto (antes ML-002, ML-004 e ML-013 precisavam). Capturas de 360px conferidas visualmente: ML-002 com a nota completa visível até "principal é rolar a área."; ML-004 com "PAINEL 1 a 4" legíveis sem sobreposição e instrução completa; ML-013 com o parágrafo inteiro visível e a dica sem sobrepor o texto. Regressão desktop: ML-002 com scroll real, clip `inset(0 100% 0 0)` no topo, `inset(0 50% 0 0)` no meio e `inset(0 0% 0 0)` no fim (idêntico à rodada 2); ML-004 com hover no painel 2 em `translateY(-88%)` (idêntico).

### Item 3 — Normalização por deltaTime
- **O que mudou** (`app/motion-lab.js`): o helper `loop()` já entregava `dt = clamp(t - last, 0, 50ms)`; as demos que avançavam valor fixo por quadro passaram a multiplicar por `dt / 16.667`: ML-003 (`t += 0.03 * velocidade * f`), ML-026 (`a += 0.008`), ML-027 (`t += 0.04`), ML-029 (`a += 0.01`), ML-030 (`t += 0.01`). ML-011: fator `F` aplicado ao movimento (`pos += v * velocidade * F`) e ao decaimento (`vida -= 0.016 * F`); o emissor orbital trocou contador de quadros por tempo acumulado com próximo disparo (`nextEmit += 14`), compondo com o controle de velocidade sem mudar o comportamento a 60 Hz (F ≈ 1). ML-025: inércia com `dt` próprio (`pos += vel * f; vel *= 0.94^f`), equivalente a 60 Hz.
- **Classificação registrada (já baseados em tempo, sem fator)**: ML-001 e ML-031 a ML-035 (shaders com `u_time` de relógio; ML-001 calcula idades por relógio), ML-014 (rAF único que dispara transição CSS), animações CSS (ML-010, ML-016, ML-018, ML-019, ML-028) e intervalos de UI (ML-017 50ms, ML-020 40ms, ML-023 30ms, todos divididos pela velocidade).
- **Prova** (ML-011, velocidade 2,5, 1s de relógio de emissor orbital, 3 repetições por modo): dispersão por desvio-padrão dos pixels verdes, área = 4·σx·σy. rAF normal: 12.858 / 10.966 / 17.378 px² (média 13.734; amostras de pixel 707/765/799, média 757). rAF estrangulado a ~30 fps (wrapper que segura callbacks até acumular 30ms): 15.414 / 13.678 / 16.523 px² (média 15.205; amostras 696/727/724, média 716). **Diferença de 10,7% (meta < 25%)**; sem deltaTime o modo estrangulado avançaria cerca da metade. A métrica de bounding box foi descartada para esta prova: variou de 45.050 a 102.564 px² entre repetições do mesmo modo (dominada por outliers). Equivalência a 60 Hz com a rodada 2: o bounding box do modo normal (97.394 e 102.564 px²) reproduz os 101.500 px² medidos na rodada 2.

### Item 4 — Temporizadores pendentes dos sliders
- **O que mudou**: `runCleanups()` (catálogo) agora cancela `sliderTimer` antes de executar os cleanups; como `closeDemo()` e `runDemo()` passam por ela, fechar ou trocar de demo mata qualquer restart pendente. No standalone, a fiação ganhou `var saTimer` declarado antes de `runDemo()`, que faz `clearTimeout(saTimer)` no início, e o `beforeunload` faz `clearTimeout(saTimer)` antes de `__saRunCleanups()`.
- **Prova**: catálogo, ML-011 aberta, 5 eventos `input` no slider de velocidade e fechamento imediato do modal: 5 timers de 140ms agendados no total, **5 marcados como limpos via clearTimeout e 0 dispararam após o fechamento** (instrumentação de `setTimeout`/`clearTimeout` com carimbo de disparo). Standalone ML-011: 3 `input`, chamada de `runDemo()` (caminho de reinício): o restart aconteceu uma vez (canvas substituído) e **nenhum segundo restart** ocorreu nos 500ms seguintes (canvas estável), provando que o timer pendente não disparou.

### Item 5 — localStorage robusto
- **O que mudou** (`app/motion-lab.js` e `app/index.html`): helpers `lsGet`/`lsSet` com try/catch para todas as chaves (`ml-favs`, `satotech-tema`). `loadFavs()`: JSON protegido, exige array, mantém só strings com ids existentes no catálogo (antes, um `ml-favs` corrompido lançava no `JSON.parse` da linha de abertura e derrubava o script inteiro). `loadTheme()`: aceita só `light`/`dark`. O script inline do `index.html` passou a validar o tema do mesmo jeito. `saveFavs()` e a escrita do tema usam `lsSet`.
- **Prova** (injetar, recarregar, conferir): `ml-favs = 'lixo{{{nao-json'` → 35 cards, zero pageerror; `ml-favs = '{"tipo":"errado"}'` → 35 cards, zero pageerror; `ml-favs = '["ML-001","ML-999","ML-002",42,null]'` → página normal e o filtro de favoritos mostra exatamente **2 de 35** (ML-999, 42 e null descartados); `satotech-tema = 'banana'` → tema permanece `light` (valor ignorado), zero pageerror; `satotech-tema = 'dark'` (sanidade) → tema `dark` aplicado.

### Item 7 — Aprendizados registrados na skill
- Novo `references/engenharia-e-qa.md` na skill `satotech-premium-web-design`, ligado a partir do `SKILL.md`, com os padrões (a) cleanup obrigatório com saldo zero provado, (b) deltaTime normalizado com o teste de rAF estrangulado, (c) localStorage defensivo com validação de formato, (d) palco verificado em 360px com captura olhada, (e) standalone como produto testado arquivo a arquivo, (f) timers de UI cancelados no cleanup, (g) aprovação por comportamento medido, e a seção de discernimento de aplicação (contexto, identidade, acessibilidade, desempenho e conversão; nunca animar só porque a técnica existe). Cópia sincronizada em `skills/satotech-premium-web-design/` do Lab (diff conferido).

### Preservado
- Todas as correções das rodadas 1 e 2: comportamentos medidos de ML-001 a ML-035, gerador standalone com cleanup/`applyControls`, modal acessível, clipboard honesto, `resetStage`, validação de shaders, taxonomia "6 WebGL (GLSL) · 7 Canvas 2D · 1 CSS 3D", ML-031 sem legenda sobreposta e com `UNPACK_FLIP_Y_WEBGL`, prompts específicos. Templates intocados (diff do git: só `app/index.html`, `app/motion-lab.css`, `app/motion-lab.js` e a skill).
- Regressão final: sweep das 35 demos, **35/35 com conteúdo e zero pageerror**; `node --check` aprovado em `motion-lab.js` e `catalog.js`.

### NÃO VERIFICADO nesta rodada
- Teste individual dos 35 arquivos standalone em Firefox/WebKit e benchmarks Lighthouse (item 6 da auditoria, escopo do pai). Nesta rodada os standalones exercitados foram ML-031 e ML-011 (itens 1 e 4).
- Nada foi publicado; nenhum commit ou push foi feito.

---

## 4ª Rodada de Correção (auditoria externa nº 4, nota 9,5) — engenharia + fichas comerciais

Escopo: somente os 4 ajustes de engenharia + enriquecimento comercial das 35 fichas + registro na skill. Nenhum template tocado, nada publicado, nenhum commit. Cache dos assets do catálogo em `?v=10`. Todas as medições "antes" foram tiradas no código v9 e as "depois" no código corrigido, com Playwright/Chromium.

### Item 1 — ML-002: altura da cena acompanha a área visível no mobile
- **O que mudou** (`app/motion-lab.js`, demo ML-002): a cena sticky (`#cp`) tinha altura fixa de 190px, mas no mobile a área de scroll (`#scrolly`) encolhe para 124px (122px úteis), então a cena ficava mais alta que a área visível e era cortada. A demo ganhou `fit()`: `cena.style.height = min(190, scrolly.clientHeight) + 'px'`, executado na abertura e a cada resize pelo listener já registrado no cleanup (`on(window, 'resize', fit)`). Como o código da demo é o mesmo no catálogo e no standalone gerado, a regra vale nos dois sem duplicar CSS.
- **Prova**: em 360px, antes: palco 320px, área de scroll 122px, cena 190px (cortada). Depois: palco 320px, área de scroll 122px, **cena 122px**, preenchendo a área visível. O reveal segue por scroll real no mobile e no desktop: clip-path `inset(0 100% 0 0)` no topo, `inset(0 50% 0 0)` no meio e `inset(0 0% 0 0)` no fim, nas duas larguras. Desktop preservado: área de scroll 248px e cena 190px, idênticos ao v9.

### Item 2 — ML-019 e ML-020: CSS responsivo vence o inline
- **O que mudou**: o tamanho de fonte saiu do estilo inline das demos e virou regra de classe. ML-019: removido `font-size:52px` do inline do `.grad-text`; a base `font-size:52px` entrou na regra `.grad-text` de `app/motion-lab.css` e do `STANDALONE_CSS`. ML-020: removido `font-size:44px` dos três spans `.cnt`; criada a regra `.cnt{font-size:44px}` nos dois CSS e adicionada `.stage .cnt{font-size:34px}` ao media `max-width:480px` do `STANDALONE_CSS` (no CSS do catálogo ela já existia). As regras responsivas (`.stage .grad-text` 38px e `.stage .cnt` 34px em ≤480px) agora têm especificidade maior que a base e não há mais inline para vencê-las.
- **Prova** (font-size computado): ML-019: 1440px = 52px e 360px = **38px** (antes: 52px nas duas). ML-020: 1440px = 44px e 360px = **34px** (antes: 44px nas duas). Regressão da ML-020: clique em Contar termina em **120/98/35**; com reduced-motion, os três valores aparecem instantâneos (ver item 4).

### Item 3 — Canvas estáticos redesenhados após resize e orientação
- **O que mudou** (`app/motion-lab.js`): redimensionar um canvas apaga o backing store, e três caminhos desenhavam uma única vez. (a) `loop()` no caminho de quadro estático (reduced-motion), no catálogo e no `saRuntime` do standalone: além do quadro inicial, registra `on(window, 'resize', still)` no cleanup, redesenhando o mesmo quadro após cada resize. (b) `startShaderDemo()` em reduced-motion: `draw(1.2)` inicial mais `on(window, 'resize', () => draw(1.2))`. (c) ML-009 (canvas 2D sem loop, desenho por slider): guarda o frame atual e registra `on(window, 'resize', () => draw(cur))`. (d) ML-011 no ramo reduced (trilha estática): `on(window, 'resize', drawPs)`. Nenhum listener novo fora do registro de cleanups. Demos com loop contínuo já redesenham no quadro seguinte e não mudaram.
- **Prova** (amostragem de pixels do canvas, antes → depois da correção): ML-009 com frame 30 selecionado: antes do resize 509 amostras com desenho; no v9, após o resize, **0** (o desenho sumia). Corrigido: 4.434 antes, **4.426 após resize** de largura e **4.426 após mudança de orientação** (viewport 700x1100). ML-003 sob reduced-motion: v9 ia de 82.884 para **0** após o resize; corrigido, 82.884 antes e **77.936 depois** (desenho presente; a contagem muda porque a amostragem percorre um canvas de outra largura). ML-033 (shader estático, pixels verdes amostrados de captura do palco): 55.263 antes e **50.255 depois** do resize, desenho presente.

### Item 4 — prefers-reduced-motion unificado entre catálogo e standalone
- **O que mudou**: a auditoria comparou os dois ambientes. O JS já era fonte única (as demos e o `startShaderDemo` são serializados para o standalone e leem o mesmo `reduced`; o `loop` dos dois runtimes desenha um quadro estático). A divergência real estava no CSS: o catálogo tem, em `motion-lab.css`, a regra global `@media (prefers-reduced-motion: reduce){ *{animation-duration:.01ms!important; transition-duration:.01ms!important} }`, e o `STANDALONE_CSS` só desligava as animações nomeadas (marquee, cubo, gradiente, progresso), deixando transições de componentes (painéis, tilt, accordion, ripple) rodando em duração cheia no arquivo exportado. A regra global foi adicionada ao `STANDALONE_CSS`, com o mesmo texto do catálogo: uma fonte de verdade para o comportamento, sem lógica duplicada.
- **Prova**: sonda CSS (elemento com `transition:all 2s; animation:zz 2s`, reduced-motion emulado): catálogo = `1e-05s`/`1e-05s`; standalone v9 = `2s`/`2s` (divergente); standalone corrigido = **`1e-05s`/`1e-05s`**, igual ao catálogo. Paridade comportamental com reduced-motion emulado, mesma demo nos dois ambientes: ML-020, clique em Contar e leitura após 120ms = **120/98/35 no catálogo e 120/98/35 no standalone** (valor final instantâneo). ML-025, arraste com velocidade e leitura da posição ao soltar e 700ms depois: catálogo `translateX(-180px)` → `translateX(-180px)` e standalone `translateX(-33px)` → `translateX(-33px)`, **sem deslize de inércia nos dois** (as posições diferem porque o palco do standalone é mais estreito; o comportamento é o mesmo). Controle sem reduced-motion no catálogo: `translateX(-204px)` → `translateX(-348px)`, a inércia desliza, provando que o teste detecta o deslize quando ele existe.

### Evolução — Fichas comerciais das 35 animações
- **O que mudou** (`app/catalog.js`): cada um dos 35 itens ganhou cinco campos, escritos um a um para aquela animação: `aplicacao` (posição na página + segmento), `contraindicacoes` (quando não usar), `combinacoes` (2 a 4 ids compatíveis do próprio catálogo), `conversao` (impacto honesto, incluindo quando é neutro ou atrapalha) e `alternativa` (opção de menor custo computacional, nomeando o custo relativo). Validação automática: os 35 itens têm os 5 campos, todos os ids de `combinacoes` existem, nenhum item combina consigo mesmo, nenhum campo usa travessão e nenhum texto de `aplicacao` ou `conversao` se repete entre itens.
- **Exibição**: o modal ganhou a seção "Aplicação comercial" (`#mComercial`, preenchida em `openDemo()`), com os cinco campos rotulados. Varredura em 360px: **0 demos com overflow horizontal** no modal ou na seção.
- **Fonte única de verdade**: `app/catalog.js`. `animations/FICHAS-LOTE-1.md` foi regenerado por script a partir do `catalog.js` (agora cobre ML-001 a ML-035 com os campos comerciais) e declara isso no cabeçalho.

### Skill — aplicação comercial registrada
- Novo `references/aplicacao-comercial.md` na skill `satotech-premium-web-design`: matriz compacta das 35 (uso principal, evitar quando, custo), 9 heurísticas de seleção (uma animação forte por página; hero com fallback leve; perto do CTA, sutil ou nada; prova antes de enfeite; segmento e identidade mandam; desempenho e acessibilidade como critério de corte; decisão mobile primeiro; nunca animar porque a técnica existe) e combinações que funcionam. Ligado a partir do `SKILL.md` e sincronizado na cópia do Lab (`diff -r` conferido, sem diferenças).

### Preservado
- Todas as correções das rodadas 1 a 3: comportamentos medidos das 35 demos, gerador standalone com cleanup/`applyControls`/timers cancelados, deltaTime, localStorage defensivo, taxonomia de tecnologias, ML-031 sem legenda sobreposta, correções de tela pequena da rodada 3. Templates intocados.
- Regressão final: sweep das 35 demos, **35/35 com conteúdo no palco, 35/35 com a seção comercial preenchida e zero pageerror**; `node --check` aprovado em `motion-lab.js` e `catalog.js`.

### NÃO VERIFICADO nesta rodada
- Testes individuais dos 35 arquivos standalone em Chromium/Firefox/WebKit e benchmarks Lighthouse (item 5 da auditoria, escopo do pai). Nesta rodada os standalones exercitados foram ML-020 e ML-025 (item 4), gerados antes e depois da correção.
- Nada foi publicado; nenhum commit ou push foi feito.
