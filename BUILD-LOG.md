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
