/* SatoTech Motion Lab — Motor do catálogo — MIT SatoTech — código original */
(function(){
"use strict";
const grid=document.getElementById('grid'),countEl=document.getElementById('count');
const modal=document.getElementById('modal'),stage=document.getElementById('stage');
/* localStorage sempre defensivo: leitura/escrita com try/catch (modo privado, cota),
   JSON protegido, validacao de formato e fallback para o padrao sem quebrar a pagina. */
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function loadFavs(){
 try{
  const raw=lsGet('ml-favs');if(!raw)return new Set();
  const arr=JSON.parse(raw);if(!Array.isArray(arr))return new Set();
  const valid=new Set((window.MOTION_CATALOG||[]).map(it=>it.id));
  return new Set(arr.filter(x=>typeof x==='string'&&valid.has(x)));
 }catch(e){return new Set();}
}
function loadTheme(){const t=lsGet('satotech-tema');return(t==='light'||t==='dark')?t:null;}
let favs=loadFavs();
let current=null,cleanups=[],lastTrigger=null,loopErrLogged=false;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function saveFavs(){lsSet('ml-favs',JSON.stringify([...favs]));}
function filters(){return{q:document.getElementById('q').value.toLowerCase(),cat:document.getElementById('fCat').value,tech:document.getElementById('fTech').value,lic:document.getElementById('fLic').value,mob:document.getElementById('fMob').value,fav:document.getElementById('fFav').checked};}
function render(){
 const f=filters();
 const list=window.MOTION_CATALOG.filter(it=>(!f.q||(it.name+it.description+it.id).toLowerCase().includes(f.q))&&(!f.cat||it.category===f.cat)&&(!f.tech||it.tech.includes(f.tech))&&(!f.lic||it.commercial)&&(!f.mob||it.mobile)&&(!f.fav||favs.has(it.id)));
 countEl.textContent=list.length+' de '+window.MOTION_CATALOG.length+' animações';
 grid.innerHTML='';
 list.forEach(it=>{
  const el=document.createElement('article');el.className='card';
  el.innerHTML=`<span class="badge">${it.id} · ${it.category}</span><h3>${it.name}</h3><p>${it.description}</p><p><span class="perf-${it.performance}">● ${it.performance}</span> · ${it.tech}<br>Licença: ${it.license} · Mobile: ${it.mobile?'sim':'limitado'}</p>`;
  const b=document.createElement('button');b.className='primary';b.textContent='Abrir demo';b.setAttribute('aria-label','Abrir demo '+it.id+' '+it.name);b.onclick=()=>openDemo(it,b);
  const fv=document.createElement('button');fv.textContent=favs.has(it.id)?'★ Favorito':'☆ Favoritar';fv.onclick=()=>{favs.has(it.id)?favs.delete(it.id):favs.add(it.id);saveFavs();render();};
  el.append(b,fv);grid.appendChild(el);
 });
}
['q','fCat','fTech','fLic','fMob','fFav'].forEach(id=>{document.getElementById(id).addEventListener('input',render);document.getElementById(id).addEventListener('change',render);});
(function(){const t=loadTheme();if(t)document.documentElement.dataset.theme=t;})();
document.getElementById('themeBtn').onclick=()=>{const h=document.documentElement;h.dataset.theme=h.dataset.theme==='dark'?'light':'dark';lsSet('satotech-tema',h.dataset.theme);};
document.getElementById('closeBtn').onclick=()=>closeDemo();
modal.addEventListener('click',e=>{if(e.target===modal)closeDemo();});
document.addEventListener('keydown',e=>{
 if(!modal.classList.contains('open'))return;
 if(e.key==='Escape'){e.preventDefault();closeDemo();return;}
 if(e.key==='Tab'){
  const f=[...modal.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(el=>!el.disabled&&el.getClientRects().length>0);
  if(!f.length)return;
  const first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
 }
});
function on(el,ev,fn){el.addEventListener(ev,fn);cleanups.push(()=>el.removeEventListener(ev,fn));}
function loop(fn){
 if(reduced){ // prefers-reduced-motion: um unico quadro estatico, sem agendar rAF;
  // redesenha apos resize/orientacao: redimensionar o canvas apaga o backing store
  const still=()=>{try{fn(0,16);}catch(e){console.error('Motion Lab: erro ao desenhar quadro estático da demo',e);}};
  still();
  on(window,'resize',still);
  return;
 }
 let id,last=performance.now();
 const step=t=>{try{fn(t,Math.min(50,t-last));}catch(e){if(!loopErrLogged){loopErrLogged=true;console.error('Motion Lab: erro em quadro de animação (loop continua)',e);}}last=t;id=requestAnimationFrame(step);};
 id=requestAnimationFrame(step);
 cleanups.push(()=>cancelAnimationFrame(id));
}
function canvas(){const c=document.createElement('canvas');c.className='demo-canvas';stage.appendChild(c);const r=()=>{c.width=stage.clientWidth;c.height=stage.clientHeight;};r();on(window,'resize',r);return c;}
function txt(html,cls){const d=document.createElement('div');d.innerHTML=html;if(cls)d.className=cls;d.style.cssText='position:relative;z-index:2;padding:20px;max-width:90%;max-height:100%;overflow-y:auto;min-height:0';stage.appendChild(d);return d;}
function opts(){return{speed:parseFloat(document.getElementById('speed').value),intensity:parseFloat(document.getElementById('intensity').value)};}
function resetStage(){stage.removeAttribute('style');stage.className='stage';stage.innerHTML='';}
function runCleanups(){ // cancela tambem o debounce pendente dos sliders: nenhum restart depois de fechar/trocar
 if(sliderTimer){clearTimeout(sliderTimer);sliderTimer=null;}
 cleanups.forEach(f=>{try{f();}catch(e){console.error('Motion Lab: erro em cleanup de demo',e);}});cleanups=[];}
const CSS_ANIM=['ML-010','ML-018','ML-019','ML-028'];
function applyCssSpeed(){
 const s=opts().speed;
 stage.querySelectorAll('.marquee-track').forEach(el=>el.style.animationDuration=(12/s)+'s');
 stage.querySelectorAll('.sync-prog').forEach(el=>el.style.animationDuration=(12/s)+'s');
 stage.querySelectorAll('.cube').forEach(el=>el.style.animationDuration=(8/s)+'s');
 stage.querySelectorAll('.grad-text').forEach(el=>el.style.animationDuration=(4/s)+'s');
}
function applyControls(it){
 const c=it.controls||'none';
 const s=document.getElementById('speed'),i=document.getElementById('intensity');
 const hasS=c.indexOf('speed')>=0,hasI=c.indexOf('intensity')>=0;
 s.disabled=!hasS;i.disabled=!hasI;
 s.closest('label').classList.toggle('off',!hasS);
 i.closest('label').classList.toggle('off',!hasI);
 document.getElementById('sliderNote').textContent=(!hasS&&!hasI)?'Velocidade e intensidade não se aplicam a esta demo.':(!hasS?'A velocidade não se aplica a esta demo.':(!hasI?'A intensidade não se aplica a esta demo.':''));
}
let sliderTimer=null;
function onSlider(){
 if(!current)return;
 applyCssSpeed();
 if(CSS_ANIM.indexOf(current.id)>=0)return; // demos CSS: basta ajustar a duração via CSS
 clearTimeout(sliderTimer);
 sliderTimer=setTimeout(()=>{if(current)runDemo(current);},140);
}
document.getElementById('speed').addEventListener('input',onSlider);
document.getElementById('intensity').addEventListener('input',onSlider);
async function copyText(text,okMsg){
 const msg=document.getElementById('copyMsg');
 const wrap=document.getElementById('manualCopy'),ta=document.getElementById('manualText');
 wrap.hidden=true;
 if(navigator.clipboard&&window.isSecureContext){
  try{await navigator.clipboard.writeText(text);msg.textContent=okMsg;return;}
  catch(e){console.warn('Motion Lab: clipboard.writeText falhou, usando seleção manual.',e);}
 }
 wrap.hidden=false;ta.value=text;ta.focus();ta.select();
 let ok=false;
 try{ok=document.execCommand('copy');}catch(e){ok=false;}
 msg.textContent=ok?'Copiado (método alternativo).':'Não foi possível copiar automaticamente: o conteúdo está selecionado abaixo, copie manualmente com Ctrl+C.';
}
function saRuntime(){
 window.stage=document.getElementById('stage');
 window.cleanups=[];
 window.reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 var errLogged=false;
 window.on=function(el,ev,fn){el.addEventListener(ev,fn);window.cleanups.push(function(){el.removeEventListener(ev,fn);});};
 window.loop=function(fn){
  if(window.reduced){var still=function(){try{fn(0,16);}catch(e){console.error(e);}};still();window.on(window,'resize',still);return;}
  var id,last=performance.now();
  var step=function(t){try{fn(t,Math.min(50,t-last));}catch(e){if(!errLogged){errLogged=true;console.error('Motion Lab demo error',e);}}last=t;id=requestAnimationFrame(step);};
  id=requestAnimationFrame(step);
  window.cleanups.push(function(){cancelAnimationFrame(id);});
 };
 window.canvas=function(){var c=document.createElement('canvas');c.className='demo-canvas';window.stage.appendChild(c);var r=function(){c.width=window.stage.clientWidth;c.height=window.stage.clientHeight;};r();window.on(window,'resize',r);return c;};
 window.txt=function(html,cls){var d=document.createElement('div');d.innerHTML=html;if(cls)d.className=cls;d.style.cssText='position:relative;z-index:2;padding:20px;max-width:90%;max-height:100%;overflow-y:auto;min-height:0';window.stage.appendChild(d);return d;};
 window.opts=function(){return{speed:parseFloat(document.getElementById('speed').value),intensity:parseFloat(document.getElementById('intensity').value)};};
 window.__saRunCleanups=function(){window.cleanups.forEach(function(f){try{f();}catch(e){console.error('Motion Lab standalone: erro em cleanup',e);}});window.cleanups=[];};
 window.__saApplyCssSpeed=function(){var s=window.opts().speed;document.querySelectorAll('.marquee-track').forEach(function(el){el.style.animationDuration=(12/s)+'s';});document.querySelectorAll('.cube').forEach(function(el){el.style.animationDuration=(8/s)+'s';});document.querySelectorAll('.grad-text').forEach(function(el){el.style.animationDuration=(4/s)+'s';});document.querySelectorAll('.sync-prog').forEach(function(el){el.style.animationDuration=(12/s)+'s';});};
}
const STANDALONE_CSS=[
'*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#0F1115;color:#F5F7F9;padding:24px}',
'h1{font-family:Montserrat,Inter,sans-serif;font-size:22px}.stage{position:relative;height:380px;border-radius:14px;overflow:hidden;background:#0F1115;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;border:1px solid #262b33}',
'.stage.light{background:#eef1f3;color:#111}.demo-canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}',
'button{cursor:pointer;border:1px solid #3a4150;background:#171a21;color:#F5F7F9;padding:9px 14px;border-radius:10px}',
'.sliders{display:flex;gap:16px;flex-wrap:wrap;margin:12px 0}',
'.marquee{overflow:hidden;white-space:nowrap}.marquee-track{display:inline-block;animation:mq 12s linear infinite}@keyframes mq{to{transform:translateX(-50%)}}',
'.sync-prog{animation:prog 12s linear infinite}@keyframes prog{from{width:0%}to{width:100%}}',
'.sliders label.off{opacity:.5}.sliders input:disabled{cursor:not-allowed}#sliderNote{font-size:12px;opacity:.7}',
'.grad-text{background:linear-gradient(90deg,#00A651,#00c2a8,#2196f3,#00A651);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:gr 4s linear infinite;font-size:52px}@keyframes gr{to{background-position:300% 0}}',
'.cnt{font-size:44px}',
'.cube-scene{perspective:600px}.cube{width:120px;height:120px;position:relative;transform-style:preserve-3d;animation:spin 8s linear infinite}.cube div{position:absolute;inset:0;background:rgba(0,166,81,.35);border:2px solid #00A651;display:flex;align-items:center;justify-content:center;font-weight:800}@keyframes spin{to{transform:rotateX(360deg) rotateY(360deg)}}',
'.demo-menu{position:absolute;inset:0;background:#0F1115;z-index:6;display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px}.demo-menu.open{display:flex}.demo-menu a{color:#F5F7F9;font-size:30px;font-weight:800;text-decoration:none;opacity:0;transform:translateY(14px);transition:opacity .45s ease,transform .45s ease}.demo-menu.open a{opacity:1;transform:none}.demo-menu a:nth-child(2){transition-delay:.08s}.demo-menu a:nth-child(3){transition-delay:.16s}',
'@media(max-width:480px){.stage{height:320px}.stage #scrolly{height:124px!important}.stage #capscroll{height:210px!important}.stage .grad-text{font-size:38px}.stage .cnt{font-size:34px}.stage #tilt{max-width:100%}}',
'@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}.marquee-track,.cube,.grad-text,.sync-prog{animation:none!important}}'
].join('\n');
function buildStandalone(it){
 const fnSrc=DEMOS[it.id].toString();
 const runtimeSrc='('+saRuntime.toString()+')();\n'
  +'var GL_VS='+JSON.stringify(GL_VS)+';\n'
  +compileProgram.toString()+'\n'
  +setupQuad.toString()+'\n'
  +glCleanup.toString()+'\n'
  +glFallback.toString()+'\n'
  +startShaderDemo.toString()+'\n';
 const wiring=[
'var DEMO_ID='+JSON.stringify(it.id)+';',
'var CONTROLS='+JSON.stringify(it.controls||'none')+';',
"var CSS_ANIM=['ML-010','ML-018','ML-019','ML-028'];",
'function applyControls(){var c=CONTROLS;var s=document.getElementById("speed"),i=document.getElementById("intensity");var hasS=c.indexOf("speed")>=0,hasI=c.indexOf("intensity")>=0;s.disabled=!hasS;i.disabled=!hasI;s.closest("label").classList.toggle("off",!hasS);i.closest("label").classList.toggle("off",!hasI);document.getElementById("sliderNote").textContent=(!hasS&&!hasI)?"Velocidade e intensidade não se aplicam a esta demo.":(!hasS?"A velocidade não se aplica a esta demo.":(!hasI?"A intensidade não se aplica a esta demo.":""));}',
'var saTimer=null;',
'function runDemo(){clearTimeout(saTimer);window.__saRunCleanups();var st=document.getElementById("stage");st.removeAttribute("style");st.innerHTML="";st.className="stage"+((["ML-005","ML-019","ML-024"].indexOf(DEMO_ID)>=0)?" light":"");demoFn();window.__saApplyCssSpeed();}',
'function onSlider(){window.__saApplyCssSpeed();if(CSS_ANIM.indexOf(DEMO_ID)>=0)return;clearTimeout(saTimer);saTimer=setTimeout(runDemo,140);}',
'document.getElementById("speed").addEventListener("input",onSlider);',
'document.getElementById("intensity").addEventListener("input",onSlider);',
'window.addEventListener("beforeunload",function(){clearTimeout(saTimer);window.__saRunCleanups();});',
'applyControls();',
'runDemo();'
 ].join('\n');
 return '<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+it.id+' — '+it.name+' | SatoTech Motion Lab</title>\n<style>\n'+STANDALONE_CSS+'\n</style>\n</head>\n<body>\n<h1>'+it.id+' — '+it.name+'</h1>\n<p>'+it.description+'</p>\n<div class="sliders"><label>Velocidade <input id="speed" type="range" min="0.2" max="2.5" step="0.1" value="1"></label><label>Intensidade <input id="intensity" type="range" min="0.3" max="2" step="0.1" value="1"></label><span id="sliderNote" role="note"></span></div>\n<div id="stage" class="stage"></div>\n<p style="opacity:.65;font-size:13px">Demo autônoma gerada pelo SatoTech Motion Lab — MIT SatoTech. Salve este arquivo e abra no navegador.</p>\n<script>\n"use strict";\n'+runtimeSrc+'\nvar demoFn = '+fnSrc+';\n'+wiring+'\n</'+'script>\n</body>\n</html>';
}
function closeDemo(){
 runCleanups();
 resetStage();
 modal.classList.remove('open');
 current=null;
 if(lastTrigger&&document.contains(lastTrigger)){lastTrigger.focus();}
}
function runDemo(it){
 runCleanups();
 resetStage();
 const fn=DEMOS[it.id];
 if(fn)fn();
 stage.classList.toggle('light',['ML-005','ML-019','ML-024'].indexOf(it.id)>=0);
 applyCssSpeed();
}
function openDemo(it,trigger){
 if(trigger)lastTrigger=trigger;
 document.getElementById('speed').value=1;
 document.getElementById('intensity').value=1;
 document.getElementById('manualCopy').hidden=true;
 document.getElementById('copyMsg').textContent='';
 current=it;
 document.getElementById('mTitle').textContent=it.id+' — '+it.name;
 document.getElementById('mMeta').textContent=`${it.category} · ${it.tech} · Performance: ${it.performance} · ${it.license} (uso comercial ${it.commercial?'permitido':'não'}) · Mobile: ${it.mobile?'sim':'limitado'}`;
 document.getElementById('mDesc').textContent=it.description+(reduced?' [prefers-reduced-motion ativo: animação reduzida]':'');
 const mc=document.getElementById('mComercial');
 if(mc){
  if(it.aplicacao){
   mc.innerHTML='<h3>Aplicação comercial</h3>'
   +'<p><b>Onde usar:</b> '+it.aplicacao+'</p>'
   +'<p><b>Evitar quando:</b> '+it.contraindicacoes+'</p>'
   +'<p><b>Combina com:</b> '+((it.combinacoes||[]).join(', ')||'nenhuma')+'</p>'
   +'<p><b>Conversão:</b> '+it.conversao+'</p>'
   +'<p><b>Alternativa mais leve:</b> '+it.alternativa+'</p>';
   mc.hidden=false;
  }else{mc.innerHTML='';mc.hidden=true;}
 }
 document.getElementById('mInsp').innerHTML=it.inspiration?`Fonte de inspiração: <a href="${it.inspiration}" target="_blank" rel="noopener">${it.inspiration}</a> — implementação SatoTech original, sem código copiado.`:'Implementação SatoTech original.';
 document.getElementById('copyPrompt').onclick=()=>copyText(it.prompt,'Prompt copiado.');
 document.getElementById('copyCode').onclick=()=>copyText(buildStandalone(it),'Código completo copiado (HTML autônomo, MIT).');
 applyControls(it);
 modal.classList.add('open');
 runDemo(it);
 document.getElementById('closeBtn').focus();
}
/* ============ HELPERS WEBGL (validação obrigatória de shader) ============ */
const GL_VS='attribute vec2 a_pos;varying vec2 v_uv;void main(){v_uv=a_pos*0.5+0.5;gl_Position=vec4(a_pos,0.0,1.0);}';
function compileProgram(gl,vsrc,fsrc,label){
 function sh(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.warn(label+': shader não compilou: '+gl.getShaderInfoLog(s));gl.deleteShader(s);return null;}return s;}
 const vs=sh(gl.VERTEX_SHADER,vsrc),fs=sh(gl.FRAGMENT_SHADER,fsrc);
 if(!vs||!fs){if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);return null;}
 const p=gl.createProgram();gl.attachShader(p,vs);gl.attachShader(p,fs);gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS)){console.warn(label+': programa WebGL não vinculou: '+gl.getProgramInfoLog(p));gl.deleteProgram(p);gl.deleteShader(vs);gl.deleteShader(fs);return null;}
 gl.deleteShader(vs);gl.deleteShader(fs);
 return p;
}
function setupQuad(gl,prog){const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(prog,'a_pos');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);return buf;}
function glCleanup(gl,buf,prog){cleanups.push(()=>{try{if(buf)gl.deleteBuffer(buf);if(prog)gl.deleteProgram(prog);const ext=gl.getExtension('WEBGL_lose_context');if(ext)ext.loseContext();}catch(e){console.warn('Motion Lab: cleanup WebGL falhou',e);}});}
function glFallback(msg){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;background:radial-gradient(circle at 30% 30%,#00A651,#0F1115 72%);display:flex;align-items:center;justify-content:center;padding:24px;text-align:center';d.innerHTML='<p style="letter-spacing:.18em;font-weight:700">'+msg+'</p>';stage.appendChild(d);}
/* Motor genérico de shader fullscreen para as demos WebGL novas.
   Retorna null (com fallback visual aplicado) se WebGL/shader falharem. */
function startShaderDemo(id,fsrc,extra){
 const cv=canvas();
 const gl=cv.getContext('webgl')||cv.getContext('experimental-webgl');
 if(!gl){cv.remove();glFallback('WEBGL INDISPONÍVEL — VERSÃO ESTÁTICA');return null;}
 const prog=compileProgram(gl,GL_VS,fsrc,id);
 if(!prog){cv.remove();glFallback('SHADER NÃO COMPILOU — VERSÃO ESTÁTICA');return null;}
 const buf=setupQuad(gl,prog);gl.useProgram(prog);
 const locs={time:gl.getUniformLocation(prog,'u_time'),res:gl.getUniformLocation(prog,'u_res'),mouse:gl.getUniformLocation(prog,'u_mouse'),inten:gl.getUniformLocation(prog,'u_intensity')};
 let mx=0.5,my=0.5;
 on(stage,'pointermove',e=>{const r=cv.getBoundingClientRect();mx=(e.clientX-r.left)/Math.max(1,r.width);my=1-(e.clientY-r.top)/Math.max(1,r.height);});
 if(extra&&extra.setup)extra.setup(gl,prog);
 const draw=t=>{
  const dpr=Math.min(1.5,window.devicePixelRatio||1);
  const w=Math.max(2,Math.floor(stage.clientWidth*dpr)),h=Math.max(2,Math.floor(stage.clientHeight*dpr));
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
  gl.viewport(0,0,cv.width,cv.height);
  if(locs.time)gl.uniform1f(locs.time,t*opts().speed);
  if(locs.res)gl.uniform2f(locs.res,cv.width,cv.height);
  if(locs.mouse)gl.uniform2f(locs.mouse,mx,my);
  if(locs.inten)gl.uniform1f(locs.inten,opts().intensity);
  if(extra&&extra.frame)extra.frame(gl,prog,t);
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 };
 glCleanup(gl,buf,prog);
 if(reduced){draw(1.2);on(window,'resize',()=>draw(1.2));return{gl:gl,prog:prog,cv:cv};}
 loop(t=>draw(t/1000));
 return{gl:gl,prog:prog,cv:cv};
}
/* ============ 35 DEMOS ORIGINAIS ============ */
const DEMOS={
'ML-001':()=>{ // ML-001 v2 "Rasgo WebGL" — shader original SatoTech
 const GREEN='#00A651',DARK='#0F1115';
 function makeTopTex(){const cv=document.createElement('canvas');cv.width=1024;cv.height=640;const g=cv.getContext('2d');g.fillStyle=DARK;g.fillRect(0,0,1024,640);g.strokeStyle='rgba(255,255,255,0.06)';g.lineWidth=1;for(let x=0;x<=1024;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,640);g.stroke();}for(let y=0;y<=640;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(1024,y);g.stroke();}g.fillStyle=GREEN;g.fillRect(72,86,72,8);g.fillStyle='#F5F7F9';g.font='900 92px Montserrat, Inter, sans-serif';g.fillText('SATOTECH',68,210);g.font='800 54px Montserrat, Inter, sans-serif';g.fillStyle='rgba(245,247,249,0.88)';g.fillText('MOTION LAB',72,282);g.font='600 26px Inter, sans-serif';g.fillStyle='rgba(245,247,249,0.55)';g.fillText('Mova o cursor. Rasgue a capa.',72,348);g.fillText('Clique para um rasgo maior.',72,388);g.strokeStyle=GREEN;g.lineWidth=3;g.strokeRect(48,48,928,544);g.font='700 20px Inter, sans-serif';g.fillStyle=GREEN;g.fillText('ML-001 · RASGO WEBGL',72,556);return cv;}
 function makeBottomTex(){const cv=document.createElement('canvas');cv.width=1024;cv.height=640;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,1024,640);gr.addColorStop(0,'#00A651');gr.addColorStop(0.55,'#00C853');gr.addColorStop(1,'#00796B');g.fillStyle=gr;g.fillRect(0,0,1024,640);for(let i=0;i<26;i++){const x=(i*167)%1024,y=(i*211)%640,r=40+(i*53)%150;const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(255,255,255,0.28)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,7);g.fill();}g.strokeStyle='rgba(15,17,21,0.20)';g.lineWidth=2;for(let i=-6;i<14;i++){g.beginPath();g.moveTo(i*110,640);g.lineTo(i*110+320,0);g.stroke();}g.fillStyle='#0F1115';g.font='900 108px Montserrat, Inter, sans-serif';g.fillText('VIVA',68,250);g.font='800 52px Montserrat, Inter, sans-serif';g.fillText('por baixo da capa',72,322);g.font='600 26px Inter, sans-serif';g.fillStyle='rgba(15,17,21,0.72)';g.fillText('Cena abstrata SatoTech — verde, luz e grade.',72,382);g.fillStyle='#0F1115';g.beginPath();g.arc(850,470,86,0,7);g.fill();g.fillStyle='#F5F7F9';g.font='900 34px Montserrat, sans-serif';g.textAlign='center';g.fillText('SATO',850,482);g.textAlign='left';return cv;}
 const topCv=makeTopTex(),botCv=makeBottomTex();
 function fallbackCSS(){ // fallback unico: sem WebGL ou shader/programa invalido
   stage.style.background='linear-gradient(135deg,#0F1115,#12241A)';
   const reveal=document.createElement('div');reveal.style.cssText='position:absolute;inset:0;background:radial-gradient(circle at center,#00A651,#00796B 45%,#0F1115);display:flex;align-items:center;justify-content:center';
   reveal.innerHTML='<h2 style="font-size:42px;letter-spacing:.18em">SATO<br>VIVA</h2>';
   const R=()=>110*opts().intensity;reveal.style.clipPath='circle('+R()+'px at 50% 50%)';stage.appendChild(reveal);
   txt('<p style="letter-spacing:.3em">SEM WEBGL — FALLBACK CSS · MOVA O CURSOR / TOQUE</p><h2 style="font-size:32px">Arquitetura<br>revelada</h2>');
   const mv=e=>{const r=stage.getBoundingClientRect(),pt=e.touches?e.touches[0]:e,x=pt.clientX-r.left,y=pt.clientY-r.top;reveal.style.clipPath='circle('+R()+'px at '+x+'px '+y+'px)';};
   on(stage,'pointermove',mv);on(stage,'touchmove',mv);
 }
 if(reduced){ // prefers-reduced-motion: camada de baixo estatica, sem animacao
   const img=document.createElement('div');img.style.cssText='position:absolute;inset:0;background-image:url('+botCv.toDataURL()+');background-size:cover;background-position:center';stage.appendChild(img);
   txt('<p style="letter-spacing:.25em;color:#0F1115;font-weight:700">PREFERS-REDUCED-MOTION</p><h2 style="color:#0F1115">Camada viva, sem movimento</h2>');return;
 }
 const cv=document.createElement('canvas');cv.className='demo-canvas';cv.setAttribute('aria-label','Rasgo WebGL SatoTech');stage.appendChild(cv);
 const gl=cv.getContext('webgl')||cv.getContext('experimental-webgl');
 if(!gl){cv.remove();fallbackCSS();return;}
 const fsrc=[
  'precision mediump float;','varying vec2 v_uv;','uniform sampler2D u_top;','uniform sampler2D u_bot;','uniform float u_time;','uniform vec2 u_res;','uniform vec4 u_tears[16];','uniform int u_count;','uniform float u_intensity;',
  'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}',
  'float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),f.y);}',
  'void main(){',
  ' vec2 uv=vec2(v_uv.x,1.0-v_uv.y);',
  ' vec4 top=texture2D(u_top,uv);',' vec4 bot=texture2D(u_bot,uv);',
  ' float aspect=u_res.x/max(1.0,u_res.y);',
  ' float reveal=0.0; float edgeGlow=0.0;',
  ' for(int i=0;i<16;i++){ if(i>=u_count) break; vec4 t=u_tears[i]; if(t.w<=0.001) continue;',
  '   vec2 dvec=vec2((uv.x-t.x)*aspect,uv.y-t.y); float d=length(dvec);',
  '   float n=noise(uv*22.0+vec2(u_time*0.35,-u_time*0.22)+float(i)*7.31);',
  '   float n2=noise(uv*47.0-vec2(u_time*0.18));',
  '   float edge=t.z*(0.82+0.30*n+0.10*n2);',
  '   float m=(1.0-smoothstep(edge-0.035,edge,d))*t.w;',
  '   reveal=max(reveal,m);',
  '   float ring=(1.0-smoothstep(0.0,0.028,abs(d-edge)))*t.w; edgeGlow=max(edgeGlow,ring);',
  ' }',
  ' vec4 col=mix(top,bot,clamp(reveal,0.0,1.0));',
  ' col.rgb+=vec3(0.0,0.85,0.42)*edgeGlow*0.35*u_intensity;',
  ' gl_FragColor=col;}'].join('\n');
 const prog=compileProgram(gl,GL_VS,fsrc,'ML-001');
 if(!prog){cv.remove();fallbackCSS();return;}
 const buf=setupQuad(gl,prog);gl.useProgram(prog);
 function mkTex(src){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);return t;}
 const texTop=mkTex(topCv),texBot=mkTex(botCv);
 const uTop=gl.getUniformLocation(prog,'u_top'),uBot=gl.getUniformLocation(prog,'u_bot'),uTime=gl.getUniformLocation(prog,'u_time'),uRes=gl.getUniformLocation(prog,'u_res'),uCount=gl.getUniformLocation(prog,'u_count'),uInt=gl.getUniformLocation(prog,'u_intensity'),uTears=gl.getUniformLocation(prog,'u_tears[0]');
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texTop);gl.uniform1i(uTop,0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texBot);gl.uniform1i(uBot,1);
 const resize=()=>{const dpr=Math.min(1.5,window.devicePixelRatio||1);cv.width=Math.max(2,Math.floor(stage.clientWidth*dpr));cv.height=Math.max(2,Math.floor(stage.clientHeight*dpr));gl.viewport(0,0,cv.width,cv.height);};
 resize();on(window,'resize',resize);
 const tears=[];let lastX=-9,lastY=-9,lastT=0;
 const t0=performance.now();
 function addTear(x,y,big){const now=(performance.now()-t0)/1000;tears.push({x:x,y:y,r:(big?0.24:0.13)*opts().intensity,birth:now,life:big?5.2:2.8});if(tears.length>16)tears.splice(0,tears.length-16);}
 function ptFromEvent(e){const r=cv.getBoundingClientRect(),pt=e.touches?e.touches[0]:e;return{x:(pt.clientX-r.left)/Math.max(1,r.width),y:(pt.clientY-r.top)/Math.max(1,r.height)};}
 const onMove=e=>{const p=ptFromEvent(e),now=performance.now();const dx=p.x-lastX,dy=p.y-lastY;if(Math.sqrt(dx*dx+dy*dy)>0.045||now-lastT>140){addTear(p.x,p.y,false);lastX=p.x;lastY=p.y;lastT=now;}};
 const onDown=e=>{const p=ptFromEvent(e);addTear(p.x,p.y,true);};
 on(stage,'pointermove',onMove);on(stage,'touchmove',onMove);on(stage,'mousedown',onDown);on(stage,'touchstart',onDown);
 /* Sem legenda HTML: a instrucao ja esta na textura da capa (Mova o cursor. Rasgue a capa.) e a legenda centralizada sobrepunha esse texto. */
 addTear(0.5,0.48,false); // seed inicial para a demo nao abrir "fechada"
 loop((t)=>{const now=(t-t0)/1000;for(let i=tears.length-1;i>=0;i--){if(now-tears[i].birth>tears[i].life)tears.splice(i,1);}
   const flat=new Float32Array(64);tears.forEach((tr,i)=>{const age=now-tr.birth;const fade=age<0.25?age/0.25:Math.max(0,1-Math.pow(Math.max(0,(age-0.4))/(tr.life-0.4),1.6));flat[i*4]=tr.x;flat[i*4+1]=tr.y;flat[i*4+2]=tr.r*(1+age*0.06);flat[i*4+3]=Math.max(0,Math.min(1,fade));});
   gl.uniform1f(uTime,now*opts().speed);gl.uniform2f(uRes,cv.width,cv.height);gl.uniform1i(uCount,tears.length);gl.uniform1f(uInt,opts().intensity);gl.uniform4fv(uTears,flat);
   gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texTop);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texBot);
   gl.drawArrays(gl.TRIANGLE_STRIP,0,4);});
 cleanups.push(()=>{try{gl.deleteTexture(texTop);gl.deleteTexture(texBot);}catch(e){console.warn('ML-001: cleanup de texturas falhou',e);}});
 glCleanup(gl,buf,prog);
},
'ML-002':()=>{const d=txt('<h2>Role aqui dentro ↓</h2><div id="scrolly" style="height:250px;overflow-y:auto;border:1px solid #333;border-radius:10px;text-align:left"><div style="height:660px;position:relative"><div id="cp" style="position:sticky;top:0;height:190px;background:linear-gradient(45deg,#00A651,#111);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900;font-size:22px;clip-path:inset(0 100% 0 0)">CENA REVELADA</div><p style="padding:16px">Continue rolando: a cena se revela com o progresso real do scroll desta área.</p><p style="padding:16px">Metade do caminho: metade da cena visível.</p><p style="padding:16px">Fim da rolagem: cena 100% revelada.</p></div></div><input id="cpr" type="range" min="0" max="100" value="0" style="width:100%" aria-label="Progresso da revelação (espelho do scroll)"><p style="margin:6px 0 0;font-size:12px;opacity:.75">O controle abaixo só espelha o scroll (e pode dirigir ele); o comportamento principal é rolar a área.</p>');const sc=d.querySelector('#scrolly'),p=d.querySelector('#cp'),r=d.querySelector('#cpr');const upd=()=>{const max=sc.scrollHeight-sc.clientHeight;const pr=max>0?sc.scrollTop/max:0;p.style.clipPath=`inset(0 ${Math.round((1-pr)*100)}% 0 0)`;r.value=Math.round(pr*100);};const fit=()=>{p.style.height=Math.min(190,sc.clientHeight)+'px';};fit();on(window,'resize',fit);on(sc,'scroll',upd);on(r,'input',()=>{const max=sc.scrollHeight-sc.clientHeight;sc.scrollTop=max*(r.value/100);});upd();},
'ML-003':()=>{const c=canvas(),x=c.getContext('2d');const img=document.createElement('canvas');img.width=960;img.height=600;const g=img.getContext('2d');const sky=g.createLinearGradient(0,0,0,600);sky.addColorStop(0,'#0b2a4a');sky.addColorStop(0.6,'#14666b');sky.addColorStop(1,'#0F1115');g.fillStyle=sky;g.fillRect(0,0,960,600);g.fillStyle='#FFD54F';g.beginPath();g.arc(770,140,64,0,7);g.fill();g.fillStyle='#08331f';g.beginPath();g.moveTo(0,430);g.lineTo(240,250);g.lineTo(480,430);g.closePath();g.fill();g.fillStyle='#0a4d2a';g.beginPath();g.moveTo(300,450);g.lineTo(560,270);g.lineTo(820,450);g.closePath();g.fill();g.fillStyle='#00A651';g.fillRect(0,450,960,150);g.strokeStyle='rgba(245,247,249,0.3)';g.lineWidth=2;for(let gx=0;gx<=960;gx+=60){g.beginPath();g.moveTo(gx,450);g.lineTo(gx,600);g.stroke();}g.fillStyle='#F5F7F9';g.font='900 92px Montserrat, Inter, sans-serif';g.fillText('SATOTECH',48,122);g.font='700 32px Inter, sans-serif';g.fillText('IMAGEM DISTORCIDA EM TEMPO REAL',50,170);let t=0;loop((now,dt)=>{t+=0.03*opts().speed*(dt/16.667);const w=c.width,h=c.height,it=opts().intensity;x.clearRect(0,0,w,h);const strip=5,sy=h/img.height;for(let yy=0;yy<img.height;yy+=strip){const off=(Math.sin(yy*0.045+t*1.6)+0.6*Math.sin(yy*0.013-t))*11*it;x.drawImage(img,0,yy,img.width,strip,off,yy*sy,w,strip*sy+1);}});txt('<h3 style="color:#fff;text-shadow:0 2px 12px #000">Liquid Distortion: a imagem ondula</h3>');},
'ML-004':()=>{const d=txt('<div class="sp-scene" style="position:relative;height:220px;border-radius:12px;overflow:hidden"><div style="position:absolute;inset:0;background:linear-gradient(120deg,#0d3b26,#00A651 55%,#00796B);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff"><div style="font-size:42px">🌅</div><div style="font-weight:900;font-size:24px;letter-spacing:.08em">CENA REVELADA</div><div style="font-size:13px;opacity:.9">Os painéis escondiam esta cena inteira</div></div><div style="position:absolute;inset:0;display:flex">'+['#00A651','#2b2b30','#00796B','#14181d'].map((col,i)=>`<div class="sp" style="flex:1;background:${col};transition-property:transform;display:flex;align-items:flex-start;justify-content:center;padding-top:10px;color:rgba(255,255,255,.8);font-weight:800;font-size:12px;letter-spacing:.15em">PAINEL ${i+1}</div>`).join('')+'</div></div><p>Passe o cursor ou toque em um painel: ele sobe e revela a cena que estava atrás dele</p><style>@media(max-width:480px){.sp{font-size:9px!important;letter-spacing:.04em!important;padding-left:2px!important;padding-right:2px!important}.sp-scene{height:168px!important}}</style>');d.querySelectorAll('.sp').forEach(p=>{const open=()=>{p.style.transitionDuration=(0.6/opts().speed)+'s';p.style.transform=`translateY(-${Math.min(96,Math.round(88*opts().intensity))}%)`;};const close=()=>{p.style.transitionDuration=(0.6/opts().speed)+'s';p.style.transform='';};on(p,'mouseenter',open);on(p,'mouseleave',close);on(p,'touchstart',e=>{e.preventDefault();p.style.transform?close():open();});});},
'ML-005':()=>{const d=txt('<h2 id="bf" style="font-size:44px">FOCO TOTAL</h2><button id="bb">Revelar</button>');const e=d.querySelector('#bf');const dur=()=>(1.2/opts().speed)+'s';e.style.transition='filter '+dur()+', transform '+dur();e.style.filter='blur('+(18*opts().intensity)+'px)';e.style.transform='scale('+(1+0.15*opts().intensity)+')';d.querySelector('#bb').onclick=()=>{e.style.transition='filter '+dur()+', transform '+dur();e.style.filter='blur(0)';e.style.transform='scale(1)';};},
'ML-006':()=>{const d=txt('<div style="height:220px;position:relative;overflow:hidden;background:linear-gradient(#87a,#223)"><div data-l="0.3" style="position:absolute;bottom:40px;font-size:60px">🏔️</div><div data-l="0.7" style="position:absolute;bottom:20px;font-size:44px">🌲🌲🌲</div><div data-l="1.4" style="position:absolute;bottom:0;font-size:30px">🚶 CAMADA FRONTAL</div></div><input id="pr" type="range" min="0" max="100" value="0" style="width:100%">');const r=d.querySelector('#pr');on(r,'input',()=>d.querySelectorAll('[data-l]').forEach(el=>el.style.transform=`translateX(${-r.value*parseFloat(el.dataset.l)}px)`));},
'ML-007':()=>{const caps=[['Capítulo 1','Chegada','A jornada começa.'],['Capítulo 2','Conflito','O obstáculo aparece.'],['Capítulo 3','Virada','A decisão que muda tudo.'],['Capítulo 4','Final','O desfecho da história.']];const d=txt('<div style="display:grid;grid-template-columns:160px 1fr;gap:12px;text-align:left;width:100%"><div style="background:#00A651;color:#111;padding:12px;border-radius:10px;height:fit-content"><div id="capt" style="font-weight:900">Capítulo 1 — Chegada</div><div id="capx" style="font-size:12px;margin-top:6px">A jornada começa.</div><div id="capdots" style="margin-top:8px;font-size:14px;letter-spacing:4px">●○○○</div></div><div id="capscroll" style="height:250px;overflow-y:auto;border:1px solid #333;border-radius:10px">'+caps.map((cp,i)=>`<div class="capblock" data-i="${i}" style="height:170px;padding:16px;border-bottom:1px solid #333"><b>${cp[0]} — ${cp[1]}</b><p style="opacity:.8">${cp[2]}</p><p style="opacity:.55">Role dentro desta área: o capítulo ativo muda sozinho, sem clicar em nada.</p></div>`).join('')+'</div></div>');const sc=d.querySelector('#capscroll'),blocks=[...d.querySelectorAll('.capblock')],tit=d.querySelector('#capt'),tx2=d.querySelector('#capx'),dots=d.querySelector('#capdots');const upd=()=>{const idx=Math.min(caps.length-1,Math.max(0,Math.floor((sc.scrollTop+sc.clientHeight/2)/170)));tit.textContent=caps[idx][0]+' — '+caps[idx][1];tx2.textContent=caps[idx][2];dots.textContent=caps.map((_,i)=>i===idx?'●':'○').join('');blocks.forEach((b,i)=>{b.style.background=i===idx?'rgba(0,166,81,0.18)':'transparent';b.style.boxShadow=i===idx?'inset 3px 0 0 #00A651':'none';});};on(sc,'scroll',upd);upd();},
'ML-008':()=>{const d=txt('<div id="hwrap" style="height:250px;overflow-y:auto;border:1px solid #333;border-radius:10px;text-align:left"><div style="height:1000px;position:relative"><div style="position:sticky;top:0;overflow:hidden;padding:14px"><div id="ht" style="display:flex;gap:12px;width:max-content;will-change:transform">'+[['CENA 1','#00A651','#111'],['CENA 2','#555','#fff'],['CENA 3','#222','#fff'],['CENA 4','#00796B','#fff'],['CENA 5','#8e24aa','#fff']].map(cn=>`<div style="min-width:210px;height:150px;background:${cn[1]};color:${cn[2]};padding:20px;border-radius:10px;font-weight:900">${cn[0]}<br><span style="font-weight:400;font-size:12px">chega pelo scroll vertical</span></div>`).join('')+'</div><p style="margin:10px 0 0">Role na vertical aqui dentro: o trilho anda na horizontal, sem animação automática.</p></div></div></div>');const w=d.querySelector('#hwrap'),tr=d.querySelector('#ht');const upd=()=>{const max=w.scrollHeight-w.clientHeight;const pr=max>0?w.scrollTop/max:0;const shift=Math.max(0,tr.scrollWidth-(w.clientWidth-28));tr.style.transform=`translateX(${-Math.round(pr*shift)}px)`;};on(w,'scroll',upd);upd();},
'ML-009':()=>{const c=canvas(),x=c.getContext('2d');const d=txt('<input id="fr" type="range" min="0" max="59" value="0" style="width:min(260px,100%)"><p>Arraste: sequência de frames</p>');let cur=0;const draw=v=>{cur=v;x.clearRect(0,0,c.width,c.height);x.save();x.translate(c.width/2,c.height/2);x.rotate(v*0.1);x.fillStyle='#00A651';const s=40+v*3;x.fillRect(-s/2,-s/2,s,s);x.restore();x.fillStyle='#fff';x.font='20px sans-serif';x.fillText('Frame '+v,20,30);};on(d.querySelector('#fr'),'input',e=>draw(+e.target.value));on(window,'resize',()=>draw(cur));draw(0);},
'ML-010':()=>{const d=txt('<div style="background:#222;height:12px;border-radius:99px;overflow:hidden;width:100%"><div id="pb" class="sync-prog" style="height:100%;width:0;background:#00A651"></div></div><div class="marquee" style="margin-top:20px;font-size:28px;font-weight:900"><span class="marquee-track">HISTÓRIA • PROGRESSO • HISTÓRIA • PROGRESSO •&nbsp;</span></div><p>Barra e marquee dividem o mesmo ciclo de animação: enchem e andam juntos, e o slider de velocidade acelera os dois ao mesmo tempo.</p>');if(reduced){d.querySelector('#pb').style.width='100%';}},
'ML-011':()=>{const c=canvas(),x=c.getContext('2d');let ps=[],mx=stage.clientWidth/2,my=stage.clientHeight/2,moved=false;const spawn=(n)=>{for(let i=0;i<n;i++)ps.push({x:mx,y:my,l:1,vx:(Math.random()-0.5)*2.4,vy:(Math.random()-0.5)*2.4});if(ps.length>260)ps.splice(0,ps.length-260);};let F=1;const drawPs=()=>{const sp=opts().speed;x.clearRect(0,0,c.width,c.height);ps=ps.filter(p=>p.l>0);ps.forEach(p=>{p.x+=p.vx*sp*F;p.y+=p.vy*sp*F;x.globalAlpha=Math.max(0,p.l);x.fillStyle='#00C853';x.beginPath();x.arc(p.x,p.y,Math.max(0.2,6*p.l*opts().intensity),0,7);x.fill();});x.globalAlpha=1;};if(reduced){for(let k=0;k<40;k++){mx=stage.clientWidth/2+Math.cos(k/6)*stage.clientWidth*0.28;my=stage.clientHeight/2+Math.sin(k/6)*stage.clientHeight*0.24;spawn(1);}ps.forEach(p=>{p.l=0.4+Math.random()*0.6;});drawPs();on(window,'resize',drawPs);txt('<p>Trilha de partículas (estática: prefers-reduced-motion)</p>');return;}const mv=e=>{const r=stage.getBoundingClientRect();const pt=e.touches?e.touches[0]:e;mx=pt.clientX-r.left;my=pt.clientY-r.top;moved=true;spawn(Math.max(1,Math.round(3*opts().intensity*opts().speed)));};on(stage,'pointermove',mv);on(stage,'pointerdown',mv);on(stage,'touchmove',mv);let t=0,nextEmit=14;loop((now,dt)=>{F=dt/16.667;t+=F;if(!moved&&t>=nextEmit){nextEmit+=14;mx=stage.clientWidth/2+Math.cos(t/28)*stage.clientWidth*0.28;my=stage.clientHeight/2+Math.sin(t/21)*stage.clientHeight*0.26;spawn(Math.max(1,Math.round(2*opts().speed)));}ps.forEach(p=>{p.l-=0.016*F;});drawPs();});txt('<p>Mova o cursor ou toque</p>');},
'ML-012':()=>{const d=txt('<button id="mg" style="font-size:20px;padding:18px 34px;border-radius:99px;background:#00A651;color:#111;border:0;font-weight:900;transition:transform .15s">BOTÃO MAGNÉTICO</button>');const b=d.querySelector('#mg');on(stage,'pointermove',e=>{const r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);b.style.transform=`translate(${dx*0.25*opts().intensity}px,${dy*0.25*opts().intensity}px)`;});on(stage,'mouseleave',()=>b.style.transform='');},
'ML-013':()=>{const content=txt('<style>@media(max-width:480px){.spot-h{font-size:26px!important}.spot-p{font-size:14px;line-height:1.45}}</style><h2 class="spot-h" style="font-size:34px;line-height:1.15">Texto escondido<br>sob a escuridão</h2><p class="spot-p">Este parágrafo só fica totalmente legível dentro do facho de luz. Fora dele, o véu escurece a cena.</p>');content.style.zIndex='1';content.style.color='#F5F7F9';
 const veil=document.createElement('div');veil.setAttribute('aria-hidden','true');veil.style.cssText='position:absolute;inset:0;z-index:2;pointer-events:none;background:radial-gradient(circle 150px at 50% 50%, rgba(5,5,8,0) 0, rgba(5,5,8,0) 105px, rgba(5,5,8,.93) 165px)';stage.appendChild(veil);
 const hint=txt('<p style="letter-spacing:.25em;font-size:11px;margin:0">SPOTLIGHT · MOVA O CURSOR / TOQUE</p>');hint.style.cssText='position:absolute;left:0;right:0;bottom:10px;z-index:3;text-align:center;pointer-events:none';
 const upd=(px,py)=>{const R=150*opts().intensity;veil.style.background=`radial-gradient(circle ${R}px at ${px}px ${py}px, rgba(5,5,8,0) 0, rgba(5,5,8,0) ${Math.round(R*0.7)}px, rgba(5,5,8,.93) ${Math.round(R*1.1)}px)`;};
 on(stage,'pointermove',e=>{const r=stage.getBoundingClientRect();upd(e.clientX-r.left,e.clientY-r.top);});
 on(stage,'touchmove',e=>{const r=stage.getBoundingClientRect();upd(e.touches[0].clientX-r.left,e.touches[0].clientY-r.top);});},
'ML-014':()=>{on(stage,'click',e=>{const r=stage.getBoundingClientRect(),size=180*opts().intensity,s=document.createElement('span');s.style.cssText=`position:absolute;left:${e.clientX-r.left-10}px;top:${e.clientY-r.top-10}px;width:20px;height:20px;border:3px solid #00A651;border-radius:50%;transition:all ${0.7/opts().speed}s;pointer-events:none`;stage.appendChild(s);requestAnimationFrame(()=>{s.style.width=size+'px';s.style.height=size+'px';s.style.left=(e.clientX-r.left-size/2)+'px';s.style.top=(e.clientY-r.top-size/2)+'px';s.style.opacity='0';});const to=setTimeout(()=>s.remove(),900/opts().speed+100);cleanups.push(()=>clearTimeout(to));});txt('<h2>Clique em qualquer lugar</h2>');},
'ML-015':()=>{const d=txt('<h2 id="ds" style="font-size:40px">'+'DISTORCER'.split('').map(ch=>`<span style="display:inline-block;transition-property:transform">${ch}</span>`).join('')+'</h2><p>Passe o cursor ou toque nas letras</p>');d.querySelectorAll('#ds span').forEach(sp=>{let to=null;const act=()=>{sp.style.transitionDuration=(0.15/opts().speed)+'s';sp.style.transform=`scale(${1.6*opts().intensity}) rotate(-8deg)`;};const deact=()=>{sp.style.transform='';};on(sp,'pointerenter',act);on(sp,'pointerleave',e=>{if(e.pointerType==='touch')return;deact();});on(sp,'pointerdown',()=>{act();if(to)clearTimeout(to);to=setTimeout(deact,500);});cleanups.push(()=>{if(to)clearTimeout(to);});});},
'ML-016':()=>{const word='REVELAR';const spans=word.split('').map((ch,i)=>reduced?`<span style="display:inline-block">${ch}</span>`:`<span style="display:inline-block;opacity:0;transform:translateY(30px);animation:up .6s ${i*0.09/opts().speed}s forwards">${ch}</span>`).join('');txt('<h2>'+spans+'</h2>'+(reduced?'':'<style>@keyframes up{to{opacity:1;transform:none}}</style>')+'<p>Split text com stagger</p>');},
'ML-017':()=>{const d=txt('<h2 id="sc" style="font-family:monospace;font-size:30px">SATOTECH</h2><button id="sb">Embaralhar</button>');const target='SATOTECH',chars='ABCDEF0123456789#';let iv=null;const stop=()=>{if(iv){clearInterval(iv);iv=null;}};const run=()=>{stop();if(reduced){d.querySelector('#sc').textContent=target;return;}let f=0;iv=setInterval(()=>{d.querySelector('#sc').textContent=target.split('').map((ch,i)=>i<f?ch:chars[Math.floor(Math.random()*chars.length)]).join('');f+=0.5;if(f>target.length)stop();},50/opts().speed);};cleanups.push(stop);d.querySelector('#sb').onclick=run;run();},
'ML-018':()=>{txt('<div class="marquee" style="font-size:44px;font-weight:900;width:100%"><span class="marquee-track">KINETIC • MOTION • KINETIC • MOTION •&nbsp;</span></div><div class="marquee" style="font-size:22px;width:100%;opacity:.6"><span class="marquee-track" style="animation-direction:reverse">design experience design experience&nbsp;</span></div>');},
'ML-019':()=>{txt('<h2 class="grad-text" style="font-weight:900">GRADIENTE<br>VIVO</h2>');},
'ML-020':()=>{const d=txt('<div style="display:flex;gap:24px;justify-content:center;flex-wrap:wrap"><div><span class="cnt" data-t="120" style="font-weight:900">0</span><br>projetos</div><div><span class="cnt" data-t="98" style="font-weight:900">0</span>%<br>satisfação</div><div><span class="cnt" data-t="35" style="font-weight:900">0</span><br>animações</div></div><button id="cb">Contar</button>');let ivs=[];const stopAll=()=>{ivs.forEach(iv=>clearInterval(iv));ivs=[];};cleanups.push(stopAll);d.querySelector('#cb').onclick=()=>{stopAll();if(reduced){d.querySelectorAll('.cnt').forEach(el=>{el.textContent=el.dataset.t;});return;}d.querySelectorAll('.cnt').forEach(el=>{el.textContent='0';let v=0;const t=+el.dataset.t;const iv=setInterval(()=>{v+=Math.ceil(t/40);if(v>=t){v=t;clearInterval(iv);}el.textContent=v;},40/opts().speed);ivs.push(iv);});};},
'ML-021':()=>{const d=txt('<div id="tilt" style="position:relative;overflow:hidden;width:240px;height:160px;background:linear-gradient(135deg,#00A651,#005C33);border-radius:16px;display:flex;align-items:center;justify-content:center;font-weight:900;color:#111;margin:auto;will-change:transform"><span style="position:relative;z-index:2;text-align:center">CARD 3D<br>Passe o cursor</span><div id="shine" style="position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(120px circle at 50% 50%, rgba(255,255,255,0), rgba(255,255,255,0) 70%)"></div></div>');const c=d.querySelector('#tilt'),sh=d.querySelector('#shine');on(c,'pointermove',e=>{const r=c.getBoundingClientRect(),fx=(e.clientX-r.left)/r.width,fy=(e.clientY-r.top)/r.height,x=fx-0.5,y=fy-0.5;c.style.transition=`transform ${(0.25/opts().speed).toFixed(3)}s`;c.style.transform=`perspective(600px) rotateY(${x*24*opts().intensity}deg) rotateX(${-y*24*opts().intensity}deg)`;sh.style.background=`radial-gradient(120px circle at ${Math.round(fx*100)}% ${Math.round(fy*100)}%, rgba(255,255,255,0.55), rgba(255,255,255,0) 70%)`;});on(c,'mouseleave',()=>{c.style.transform='';sh.style.background='radial-gradient(120px circle at 50% 50%, rgba(255,255,255,0), rgba(255,255,255,0) 70%)';});},
'ML-022':()=>{const d=txt('<button id="mo" aria-haspopup="dialog">Abrir menu fullscreen</button><p>O menu abre dentro do palco, sem mover elementos entre contêineres.</p>');
 const fm=document.createElement('div');fm.className='demo-menu';fm.setAttribute('role','dialog');fm.setAttribute('aria-label','Menu fullscreen demonstrativo');
 fm.innerHTML='<a href="#inicio">Início</a><a href="#projetos">Projetos</a><a href="#contato">Contato</a><button id="mc" type="button">Fechar menu</button>';
 stage.appendChild(fm);
 const openBtn=d.querySelector('#mo'),closeBtn=fm.querySelector('#mc');
 fm.querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
 openBtn.onclick=()=>{fm.classList.add('open');closeBtn.focus();};
 closeBtn.onclick=()=>{fm.classList.remove('open');openBtn.focus();};},
'ML-023':()=>{const d=txt('<h2>SATOTECH</h2><div style="background:#333;height:8px;width:min(260px,100%);border-radius:99px;overflow:hidden;margin:auto"><div id="ld" style="height:100%;width:0;background:#00A651"></div></div><p id="lp">0%</p><button id="lb">Reproduzir loading</button>');let iv=null;const stop=()=>{if(iv){clearInterval(iv);iv=null;}};cleanups.push(stop);d.querySelector('#lb').onclick=()=>{stop();let v=0;const bar=d.querySelector('#ld'),pct=d.querySelector('#lp');if(reduced){bar.style.width='100%';pct.textContent='100%';return;}bar.style.width='0%';pct.textContent='0%';iv=setInterval(()=>{v+=2;if(v>=100){v=100;stop();}bar.style.width=v+'%';pct.textContent=v+'%';},30/opts().speed);};},
'ML-024':()=>{const d=txt([1,2,3].map(i=>`<div style="text-align:left;border-bottom:1px solid #999"><button class="ac" style="width:100%;text-align:left;background:none;border:0;padding:12px;font-weight:700;color:inherit">Pergunta ${i} +</button><div class="ap" style="max-height:0;overflow:hidden;transition-property:max-height"><p style="padding:0 12px 12px">Resposta ${i}: conteúdo animado por altura, sem saltos.</p></div></div>`).join(''));d.querySelectorAll('.ac').forEach((b,i)=>b.onclick=()=>{const p=d.querySelectorAll('.ap')[i];p.style.transitionDuration=(0.4/opts().speed)+'s';p.style.maxHeight=p.style.maxHeight==='120px'?'0':'120px';});},
'ML-025':()=>{const d=txt('<div id="vp" style="overflow:hidden;width:100%;cursor:grab;touch-action:pan-y;border-radius:12px"><div id="trk" style="display:flex;gap:12px;padding:10px;width:max-content;will-change:transform">'+[1,2,3,4,5,6].map(i=>`<div style="min-width:170px;height:150px;background:hsl(${i*45},45%,45%);border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:900;user-select:none">ITEM ${i}</div>`).join('')+'</div></div><p>Arraste a vitrine com o mouse ou o dedo. Solte para ver a inércia.</p>');
 const vp=d.querySelector('#vp'),trk=d.querySelector('#trk');
 let pos=0,vel=0,dragging=false,startX=0,startPos=0,lastX=0,lastT=0,rafId=null;
 const maxOff=()=>Math.max(0,trk.scrollWidth-vp.clientWidth);
 const apply=()=>{trk.style.transform=`translateX(${pos}px)`;};
 const clamp=()=>{const m=maxOff();if(pos>0)pos=0;if(pos<-m)pos=-m;};
 let inertiaLast=0;
 const stepInertia=(now)=>{if(dragging)return;const dt=inertiaLast?Math.min(50,now-inertiaLast):16.667;inertiaLast=now;const f=dt/16.667;pos+=vel*f;vel*=Math.pow(0.94,f);const m=maxOff();if(pos>0||pos<-m){clamp();vel=0;}apply();if(Math.abs(vel)>=0.2){rafId=requestAnimationFrame(stepInertia);}else{rafId=null;inertiaLast=0;}};
 const stopInertia=()=>{if(rafId){cancelAnimationFrame(rafId);rafId=null;}inertiaLast=0;};
 cleanups.push(stopInertia);
 on(vp,'pointerdown',e=>{dragging=true;stopInertia();vp.setPointerCapture(e.pointerId);startX=e.clientX;startPos=pos;lastX=e.clientX;lastT=performance.now();vel=0;vp.style.cursor='grabbing';});
 on(vp,'pointermove',e=>{if(!dragging)return;pos=startPos+(e.clientX-startX);clamp();apply();const now=performance.now(),dt=Math.max(1,now-lastT);vel=(e.clientX-lastX)/dt*16;lastX=e.clientX;lastT=now;});
 const end=e=>{if(!dragging)return;dragging=false;vp.style.cursor='grab';vel=reduced?0:vel*opts().intensity;if(Math.abs(vel)>=0.2){stopInertia();rafId=requestAnimationFrame(stepInertia);}};
 on(vp,'pointerup',end);on(vp,'pointercancel',end);apply();if(reduced){const p=d.querySelector('p');if(p)p.textContent='Arraste a vitrine com o mouse ou o dedo. prefers-reduced-motion ativo: a inércia está desligada, ela para exatamente onde você solta.';}},
'ML-026':()=>{const c=canvas(),x=c.getContext('2d');let pts=Array.from({length:160},()=>({x:(Math.random()-0.5)*2,y:(Math.random()-0.5)*2,z:Math.random()*2+0.3})),a=0;loop((now,dt)=>{a+=0.008*opts().speed*(dt/16.667);x.clearRect(0,0,c.width,c.height);pts.forEach(p=>{const rx=p.x*Math.cos(a)-p.z*Math.sin(a)*0.3,s=180/(2+p.z);x.fillStyle='#00A651';x.globalAlpha=0.9-p.z*0.25;x.beginPath();x.arc(c.width/2+rx*120*opts().intensity,c.height/2+p.y*90,Math.max(1,s*0.02+1.5),0,7);x.fill();});x.globalAlpha=1;});},
'ML-027':()=>{const c=canvas(),x=c.getContext('2d');let t=0;loop((now,dt)=>{t+=0.04*opts().speed*(dt/16.667);x.clearRect(0,0,c.width,c.height);for(let k=0;k<5;k++){x.strokeStyle=`hsl(${200+k*30},80%,60%)`;x.lineWidth=2;x.beginPath();for(let px=0;px<c.width;px+=4){const y=c.height/2+Math.sin(px*0.015+t+k)*34*opts().intensity*Math.sin(k+1);px===0?x.moveTo(px,y):x.lineTo(px,y);}x.stroke();}});},
'ML-028':()=>{txt('<div class="cube-scene"><div class="cube"><div style="transform:translateZ(60px)">FRENTE</div><div style="transform:rotateY(90deg) translateZ(60px)">LADO</div><div style="transform:rotateY(180deg) translateZ(60px)">TRÁS</div><div style="transform:rotateY(-90deg) translateZ(60px)">LADO</div><div style="transform:rotateX(90deg) translateZ(60px)">TOPO</div><div style="transform:rotateX(-90deg) translateZ(60px)">BASE</div></div></div>');},
'ML-029':()=>{const c=canvas(),x=c.getContext('2d');let a=0;loop((now,dt)=>{a+=0.01*opts().speed*(dt/16.667);x.clearRect(0,0,c.width,c.height);for(let i=0;i<260;i++){const th=i*2.4,ph=Math.acos(1-2*(i+0.5)/260),R=110;let px=Math.sin(ph)*Math.cos(th+a),py=Math.cos(ph),pz=Math.sin(ph)*Math.sin(th+a);if(pz>-0.4){x.fillStyle=`rgba(0,166,81,${0.3+pz*0.5})`;x.beginPath();x.arc(c.width/2+px*R*opts().intensity,c.height/2+py*R,2,0,7);x.fill();}}});},
'ML-030':()=>{const c=canvas(),x=c.getContext('2d');let t=0;loop((now,dt)=>{t+=0.01*opts().speed*(dt/16.667);x.clearRect(0,0,c.width,c.height);for(let i=0;i<4;i++){const g=x.createRadialGradient(c.width*(0.3+0.15*Math.sin(t+i)),c.height*0.4,10,c.width/2,c.height/2,c.width*0.7);g.addColorStop(0,`hsla(${140+i*50+t*20},90%,60%,${Math.min(1,0.5*opts().intensity)})`);g.addColorStop(1,'transparent');x.fillStyle=g;x.fillRect(0,0,c.width,c.height);}});txt('<h3 style="text-shadow:0 2px 10px #000">Aurora</h3>');},
'ML-031':()=>{ // Distorção de imagem por cursor (ripple em textura procedural, WebGL real)
 const tex=document.createElement('canvas');tex.width=1024;tex.height=640;const g=tex.getContext('2d');
 const gr=g.createLinearGradient(0,0,1024,640);gr.addColorStop(0,'#0d3b26');gr.addColorStop(0.55,'#00A651');gr.addColorStop(1,'#00796B');g.fillStyle=gr;g.fillRect(0,0,1024,640);
 g.strokeStyle='rgba(245,247,249,0.14)';g.lineWidth=1;for(let x=0;x<=1024;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,640);g.stroke();}for(let y=0;y<=640;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(1024,y);g.stroke();}
 for(let i=0;i<18;i++){const x=(i*173)%1024,y=(i*229)%640,r=30+(i*41)%120;const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(255,255,255,0.30)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,7);g.fill();}
 g.fillStyle='#F5F7F9';g.font='900 110px Montserrat, Inter, sans-serif';g.fillText('SATOTECH',64,260);g.font='800 54px Montserrat, Inter, sans-serif';g.fillStyle='rgba(245,247,249,0.9)';g.fillText('RIPPLE WEBGL',68,336);g.font='600 26px Inter, sans-serif';g.fillStyle='rgba(245,247,249,0.65)';g.fillText('Mova o cursor: a imagem ondula em volta dele.',68,392);g.strokeStyle='#F5F7F9';g.lineWidth=3;g.strokeRect(44,44,936,552);
 const fsrc=[
  'precision mediump float;','varying vec2 v_uv;','uniform sampler2D u_tex;','uniform float u_time;','uniform vec2 u_mouse;','uniform float u_intensity;','uniform vec2 u_res;',
  'void main(){',
  ' vec2 uv=v_uv;',
  ' float asp=u_res.x/max(1.0,u_res.y);',
  ' vec2 m=vec2(u_mouse.x*asp,u_mouse.y);',
  ' vec2 p=vec2(uv.x*asp,uv.y);',
  ' float d=distance(p,m);',
  ' float w=sin(d*36.0-u_time*5.0)*0.012*u_intensity*exp(-d*2.6);',
  ' vec2 dir=(d>0.0001)?(p-m)/d:vec2(0.0);',
  ' uv+=dir*w/asp;',
  ' float dc=distance(uv,vec2(0.5));',
  ' uv+=vec2(sin(dc*24.0-u_time*2.0)*0.004*exp(-dc*2.0));',
  ' gl_FragColor=texture2D(u_tex,uv);',
  '}'].join('\n');
 startShaderDemo('ML-031',fsrc,{setup:(gl,prog)=>{
   const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tex);
   gl.uniform1i(gl.getUniformLocation(prog,'u_tex'),0);
   cleanups.push(()=>{try{gl.deleteTexture(t);}catch(e){console.warn('ML-031: cleanup de textura falhou',e);}});
 }});
 /* Sem legenda HTML: a instrucao ja esta escrita na propria textura (Mova o cursor...) e a legenda centralizada sobrepunha o titulo. */},
'ML-032':()=>{ // Campo de fluxo (flow field) em fragment shader puro
 const fsrc=[
  'precision mediump float;','varying vec2 v_uv;','uniform float u_time;','uniform vec2 u_res;','uniform vec2 u_mouse;','uniform float u_intensity;',
  'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}',
  'float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),f.y);}',
  'float fbm(vec2 p){float v=0.0;float a=0.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.0;a*=0.5;}return v;}',
  'void main(){',
  ' vec2 uv=v_uv; vec2 p=uv*3.0; float t=u_time*0.15;',
  ' vec2 flow=vec2(fbm(p+t),fbm(p+vec2(5.2,1.3)-t));',
  ' float n=fbm(p+flow*1.5*u_intensity+vec2(t,-t));',
  ' vec3 col=mix(vec3(0.02,0.05,0.04),vec3(0.0,0.65,0.32),smoothstep(0.25,0.85,n));',
  ' col=mix(col,vec3(0.0,0.85,0.55),smoothstep(0.6,0.95,fbm(p-flow+t))*0.6);',
  ' float d=distance(uv,u_mouse);',
  ' col+=vec3(0.0,0.4,0.2)*(1.0-smoothstep(0.0,0.45,d))*0.35;',
  ' gl_FragColor=vec4(col,1.0);',
  '}'].join('\n');
 startShaderDemo('ML-032',fsrc);
 txt('<p style="letter-spacing:.25em;text-shadow:0 2px 10px #000">FLOW FIELD · RUÍDO FBM EM TEMPO REAL</p>');},
'ML-033':()=>{ // Plasma / aurora em fragment shader puro
 const fsrc=[
  'precision mediump float;','varying vec2 v_uv;','uniform float u_time;','uniform vec2 u_res;','uniform vec2 u_mouse;','uniform float u_intensity;',
  'void main(){',
  ' float asp=u_res.x/max(1.0,u_res.y);',
  ' vec2 uv=vec2(v_uv.x*asp,v_uv.y)*3.0; float t=u_time*0.6;',
  ' float v=sin(uv.x*3.0+t)+sin(uv.y*4.0-t*1.3)+sin((uv.x+uv.y)*2.0+t*0.7)+sin(length(uv-vec2(1.5*asp,1.5))*5.0-t);',
  ' v=v*0.25+0.5;',
  ' vec3 col=mix(vec3(0.02,0.10,0.06),vec3(0.0,0.65,0.32),smoothstep(0.15,0.6,v));',
  ' col=mix(col,vec3(0.35,0.95,0.65),smoothstep(0.6,0.95,v)*clamp(u_intensity,0.0,1.5));',
  ' float d=distance(v_uv,u_mouse);',
  ' col+=vec3(0.1,0.5,0.3)*(1.0-smoothstep(0.0,0.5,d))*0.25;',
  ' gl_FragColor=vec4(col,1.0);',
  '}'].join('\n');
 startShaderDemo('ML-033',fsrc);
 txt('<p style="letter-spacing:.25em;text-shadow:0 2px 10px #000">PLASMA · SOMA DE SENOS, ZERO TEXTURA</p>');},
'ML-034':()=>{ // Esfera com fresnel e luz animada (raycast analítico no fragment)
 const fsrc=[
  'precision mediump float;','varying vec2 v_uv;','uniform float u_time;','uniform vec2 u_res;','uniform vec2 u_mouse;','uniform float u_intensity;',
  'void main(){',
  ' float asp=u_res.x/max(1.0,u_res.y);',
  ' vec2 uv=v_uv*2.0-1.0; uv.x*=asp;',
  ' vec3 bg=mix(vec3(0.03,0.04,0.05),vec3(0.0,0.10,0.07),v_uv.y);',
  ' float r2=dot(uv,uv);',
  ' if(r2>1.0){gl_FragColor=vec4(bg,1.0);return;}',
  ' float z=sqrt(1.0-r2);',
  ' vec3 n=normalize(vec3(uv,z));',
  ' vec3 lt=normalize(vec3(cos(u_time*0.7)*0.8,0.6,0.8));',
  ' vec3 lm=normalize(vec3((u_mouse.x-0.5)*2.0,(u_mouse.y-0.5)*2.0,0.8));',
  ' vec3 ldir=normalize(mix(lt,lm,0.5));',
  ' float diff=max(dot(n,ldir),0.0);',
  ' float fres=pow(1.0-z,2.2);',
  ' vec3 base=mix(vec3(0.0,0.25,0.14),vec3(0.0,0.65,0.32),diff);',
  ' vec3 col=base+vec3(0.2,1.0,0.55)*fres*u_intensity;',
  ' vec3 hv=normalize(ldir+vec3(0.0,0.0,1.0));',
  ' col+=vec3(0.9)*pow(max(dot(n,hv),0.0),48.0)*0.6;',
  ' gl_FragColor=vec4(col,1.0);',
  '}'].join('\n');
 startShaderDemo('ML-034',fsrc);
 txt('<p style="letter-spacing:.25em;text-shadow:0 2px 10px #000">ESFERA FRESNEL · MOVA O CURSOR PARA MOVER A LUZ</p>');},
'ML-035':()=>{ // Túnel de anéis em profundidade com parallax de mouse
 const fsrc=[
  'precision mediump float;','varying vec2 v_uv;','uniform float u_time;','uniform vec2 u_res;','uniform vec2 u_mouse;','uniform float u_intensity;',
  'void main(){',
  ' float asp=u_res.x/max(1.0,u_res.y);',
  ' vec2 uv=v_uv-0.5; uv.x*=asp;',
  ' uv+=(u_mouse-0.5)*0.15*u_intensity;',
  ' float a=atan(uv.y,uv.x);',
  ' float r=length(uv)+0.001;',
  ' float depth=0.25/r+u_time*0.6;',
  ' float rings=0.5+0.5*sin(depth*14.0);',
  ' float seg=0.5+0.5*sin(a*10.0+u_time*0.4);',
  ' float v=rings*0.7+seg*0.3;',
  ' vec3 col=mix(vec3(0.01,0.03,0.02),vec3(0.0,0.7,0.35),v*smoothstep(0.0,0.45,r));',
  ' col*=smoothstep(0.0,0.12,r)*0.9+0.1;',
  ' gl_FragColor=vec4(col,1.0);',
  '}'].join('\n');
 startShaderDemo('ML-035',fsrc);
 txt('<p style="letter-spacing:.25em;text-shadow:0 2px 10px #000">TÚNEL · MOVA O CURSOR PARA O PARALLAX</p>');},
};
(function(){const el=document.getElementById('techStats');if(!el)return;let gl=0,cv=0,c3=0;window.MOTION_CATALOG.forEach(it=>{const t=it.tech;if(t.indexOf('WebGL')>=0)gl++;else if(t.indexOf('CSS 3D')>=0)c3++;else if(t.indexOf('Canvas')>=0)cv++;});el.innerHTML='Tecnologia real: <b>'+gl+'</b> WebGL (GLSL) · <b>'+cv+'</b> Canvas 2D · <b>'+c3+'</b> CSS 3D';})();
render();
})();
