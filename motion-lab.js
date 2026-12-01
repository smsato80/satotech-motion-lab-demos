/* SatoTech Motion Lab — Motor do catálogo — MIT SatoTech — código original */
(function(){
"use strict";
const grid=document.getElementById('grid'),countEl=document.getElementById('count');
const modal=document.getElementById('modal'),stage=document.getElementById('stage');
let favs=new Set(JSON.parse(localStorage.getItem('ml-favs')||'[]'));
let current=null,cleanups=[];
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function saveFavs(){localStorage.setItem('ml-favs',JSON.stringify([...favs]));}
function filters(){return{q:document.getElementById('q').value.toLowerCase(),cat:document.getElementById('fCat').value,tech:document.getElementById('fTech').value,lic:document.getElementById('fLic').value,mob:document.getElementById('fMob').value,fav:document.getElementById('fFav').checked};}
function render(){
 const f=filters();
 const list=window.MOTION_CATALOG.filter(it=>(!f.q||(it.name+it.description+it.id).toLowerCase().includes(f.q))&&(!f.cat||it.category===f.cat)&&(!f.tech||it.tech.includes(f.tech))&&(!f.lic||it.commercial)&&(!f.mob||it.mobile)&&(!f.fav||favs.has(it.id)));
 countEl.textContent=list.length+' de 30 animações';
 grid.innerHTML='';
 list.forEach(it=>{
  const el=document.createElement('article');el.className='card';
  el.innerHTML=`<span class="badge">${it.id} · ${it.category}</span><h3>${it.name}</h3><p>${it.description}</p><p><span class="perf-${it.performance}">● ${it.performance}</span> · ${it.tech}<br>Licença: ${it.license} · Mobile: ${it.mobile?'sim':'limitado'}</p>`;
  const b=document.createElement('button');b.className='primary';b.textContent='Abrir demo';b.onclick=()=>openDemo(it);
  const fv=document.createElement('button');fv.textContent=favs.has(it.id)?'★ Favorito':'☆ Favoritar';fv.onclick=()=>{favs.has(it.id)?favs.delete(it.id):favs.add(it.id);saveFavs();render();};
  el.append(b,fv);grid.appendChild(el);
 });
}
['q','fCat','fTech','fLic','fMob','fFav'].forEach(id=>{document.getElementById(id).addEventListener('input',render);document.getElementById(id).addEventListener('change',render);});
(function(){try{const t=localStorage.getItem('satotech-tema');if(t)document.documentElement.dataset.theme=t;}catch(e){}})();
document.getElementById('themeBtn').onclick=()=>{const h=document.documentElement;h.dataset.theme=h.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('satotech-tema',h.dataset.theme);}catch(e){}};
document.getElementById('closeBtn').onclick=closeDemo;
modal.addEventListener('click',e=>{if(e.target===modal)closeDemo();});
function on(el,ev,fn){el.addEventListener(ev,fn);cleanups.push(()=>el.removeEventListener(ev,fn));}
function loop(fn){let id,last=performance.now();const step=t=>{try{fn(t,Math.min(50,t-last));}catch(e){}last=t;id=requestAnimationFrame(step);};id=requestAnimationFrame(step);cleanups.push(()=>cancelAnimationFrame(id));}
function canvas(){const c=document.createElement('canvas');c.className='demo-canvas';stage.appendChild(c);const r=()=>{c.width=stage.clientWidth;c.height=stage.clientHeight;};r();on(window,'resize',r);return c;}
function txt(html,cls){const d=document.createElement('div');d.innerHTML=html;if(cls)d.className=cls;d.style.cssText='position:relative;z-index:2;padding:20px;max-width:90%';stage.appendChild(d);return d;}
function opts(){return{speed:parseFloat(document.getElementById('speed').value),intensity:parseFloat(document.getElementById('intensity').value)};}
document.getElementById('speed').addEventListener('input',()=>{if(current)openDemo(current,true);});
document.getElementById('intensity').addEventListener('input',()=>{if(current)openDemo(current,true);});
function closeDemo(){cleanups.forEach(f=>{try{f()}catch(e){}});cleanups=[];stage.innerHTML='';modal.classList.remove('open');current=null;}
function openDemo(it,keep){
 if(!keep){document.getElementById('speed').value=1;document.getElementById('intensity').value=1;}
 cleanups.forEach(f=>{try{f()}catch(e){}});cleanups=[];stage.innerHTML='';current=it;
 document.getElementById('mTitle').textContent=it.id+' — '+it.name;
 document.getElementById('mMeta').textContent=`${it.category} · ${it.tech} · Performance: ${it.performance} · ${it.license} (uso comercial ${it.commercial?'permitido':'não'}) · Mobile: ${it.mobile?'sim':'limitado'}`;
 document.getElementById('mDesc').textContent=it.description+(reduced?' [prefers-reduced-motion ativo: animação reduzida]':'');
 document.getElementById('mInsp').innerHTML=it.inspiration?`Fonte de inspiração: <a href="${it.inspiration}" target="_blank" rel="noopener">${it.inspiration}</a> — implementação SatoTech original, sem código copiado.`:'Implementação SatoTech original.';
 document.getElementById('copyPrompt').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(it.prompt);document.getElementById('copyMsg').textContent='Prompt copiado.';};
 document.getElementById('copyCode').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(it.code);document.getElementById('copyMsg').textContent='Código/referência copiado (MIT).';};
 modal.classList.add('open');
 const fn=DEMOS[it.id]; if(fn)fn();
 stage.classList.toggle('light',['ML-005','ML-019','ML-024'].includes(it.id));
}
/* ============ 30 DEMOS ORIGINAIS ============ */
const DEMOS={
'ML-001':()=>{ // ML-001 v2 "Rasgo WebGL" — shader original SatoTech
 const o=opts();
 const GREEN='#00A651',DARK='#0F1115';
 function makeTopTex(){const cv=document.createElement('canvas');cv.width=1024;cv.height=640;const g=cv.getContext('2d');g.fillStyle=DARK;g.fillRect(0,0,1024,640);g.strokeStyle='rgba(255,255,255,0.06)';g.lineWidth=1;for(let x=0;x<=1024;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,640);g.stroke();}for(let y=0;y<=640;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(1024,y);g.stroke();}g.fillStyle=GREEN;g.fillRect(72,86,72,8);g.fillStyle='#F5F7F9';g.font='900 92px Montserrat, Inter, sans-serif';g.fillText('SATOTECH',68,210);g.font='800 54px Montserrat, Inter, sans-serif';g.fillStyle='rgba(245,247,249,0.88)';g.fillText('MOTION LAB',72,282);g.font='600 26px Inter, sans-serif';g.fillStyle='rgba(245,247,249,0.55)';g.fillText('Mova o cursor. Rasgue a capa.',72,348);g.fillText('Clique para um rasgo maior.',72,388);g.strokeStyle=GREEN;g.lineWidth=3;g.strokeRect(48,48,928,544);g.font='700 20px Inter, sans-serif';g.fillStyle=GREEN;g.fillText('ML-001 · RASGO WEBGL',72,556);return cv;}
 function makeBottomTex(){const cv=document.createElement('canvas');cv.width=1024;cv.height=640;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,1024,640);gr.addColorStop(0,'#00A651');gr.addColorStop(0.55,'#00C853');gr.addColorStop(1,'#00796B');g.fillStyle=gr;g.fillRect(0,0,1024,640);for(let i=0;i<26;i++){const x=(i*167)%1024,y=(i*211)%640,r=40+(i*53)%150;const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(255,255,255,0.28)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,7);g.fill();}g.strokeStyle='rgba(15,17,21,0.20)';g.lineWidth=2;for(let i=-6;i<14;i++){g.beginPath();g.moveTo(i*110,640);g.lineTo(i*110+320,0);g.stroke();}g.fillStyle='#0F1115';g.font='900 108px Montserrat, Inter, sans-serif';g.fillText('VIVA',68,250);g.font='800 52px Montserrat, Inter, sans-serif';g.fillText('por baixo da capa',72,322);g.font='600 26px Inter, sans-serif';g.fillStyle='rgba(15,17,21,0.72)';g.fillText('Cena abstrata SatoTech — verde, luz e grade.',72,382);g.fillStyle='#0F1115';g.beginPath();g.arc(850,470,86,0,7);g.fill();g.fillStyle='#F5F7F9';g.font='900 34px Montserrat, sans-serif';g.textAlign='center';g.fillText('SATO',850,482);g.textAlign='left';return cv;}
 const topCv=makeTopTex(),botCv=makeBottomTex();
 if(reduced){ // prefers-reduced-motion: camada de baixo estatica, sem animacao
   const img=document.createElement('div');img.style.cssText='position:absolute;inset:0;background-image:url('+botCv.toDataURL()+');background-size:cover;background-position:center';stage.appendChild(img);
   txt('<p style="letter-spacing:.25em;color:#0F1115;font-weight:700">PREFERS-REDUCED-MOTION</p><h2 style="color:#0F1115">Camada viva, sem movimento</h2>');return;
 }
 const cv=document.createElement('canvas');cv.className='demo-canvas';cv.setAttribute('aria-label','Rasgo WebGL SatoTech');stage.appendChild(cv);
 const gl=cv.getContext('webgl')||cv.getContext('experimental-webgl');
 if(!gl){ // Fallback obrigatorio: mascara circular CSS da v1
   cv.remove();
   stage.style.background='linear-gradient(135deg,#0F1115,#12241A)';
   const reveal=document.createElement('div');reveal.style.cssText='position:absolute;inset:0;background:radial-gradient(circle at center,#00A651,#00796B 45%,#0F1115);display:flex;align-items:center;justify-content:center';
   reveal.innerHTML='<h2 style="font-size:42px;letter-spacing:.18em">SATO<br>VIVA</h2>';
   const R=()=>110*o.intensity;reveal.style.clipPath='circle('+R()+'px at 50% 50%)';stage.appendChild(reveal);
   txt('<p style="letter-spacing:.3em">SEM WEBGL — FALLBACK CSS · MOVA O CURSOR / TOQUE</p><h2 style="font-size:32px">Arquitetura<br>revelada</h2>');
   const mv=e=>{const r=stage.getBoundingClientRect(),pt=e.touches?e.touches[0]:e,x=pt.clientX-r.left,y=pt.clientY-r.top;reveal.style.clipPath='circle('+R()+'px at '+x+'px '+y+'px)';};
   on(stage,'pointermove',mv);on(stage,'touchmove',mv);return;
 }
 const resize=()=>{const dpr=Math.min(1.5,window.devicePixelRatio||1);cv.width=Math.max(2,Math.floor(stage.clientWidth*dpr));cv.height=Math.max(2,Math.floor(stage.clientHeight*dpr));gl.viewport(0,0,cv.width,cv.height);};
 resize();on(window,'resize',resize);
 const vsrc='attribute vec2 a_pos;varying vec2 v_uv;void main(){v_uv=a_pos*0.5+0.5;gl_Position=vec4(a_pos,0.0,1.0);}';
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
  '   float m=smoothstep(edge,edge-0.035, d)*t.w;',
  '   reveal=max(reveal,m);',
  '   float ring=smoothstep(0.028,0.0,abs(d-edge))*t.w; edgeGlow=max(edgeGlow,ring);',
  ' }',
  ' vec4 col=mix(top,bot,clamp(reveal,0.0,1.0));',
  ' col.rgb+=vec3(0.0,0.85,0.42)*edgeGlow*0.35*u_intensity;',
  ' gl_FragColor=col;}'].join('\n');
 function sh(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;}
 const prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,vsrc));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,fsrc));gl.linkProgram(prog);gl.useProgram(prog);
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const loc=gl.getAttribLocation(prog,'a_pos');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 function mkTex(src){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);return t;}
 const texTop=mkTex(topCv),texBot=mkTex(botCv);
 const uTop=gl.getUniformLocation(prog,'u_top'),uBot=gl.getUniformLocation(prog,'u_bot'),uTime=gl.getUniformLocation(prog,'u_time'),uRes=gl.getUniformLocation(prog,'u_res'),uCount=gl.getUniformLocation(prog,'u_count'),uInt=gl.getUniformLocation(prog,'u_intensity'),uTears=gl.getUniformLocation(prog,'u_tears[0]');
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texTop);gl.uniform1i(uTop,0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texBot);gl.uniform1i(uBot,1);
 const tears=[];let lastX=-9,lastY=-9,lastT=0;
 const t0=performance.now();
 function addTear(x,y,big){const now=(performance.now()-t0)/1000;tears.push({x:x,y:y,r:(big?0.24:0.13)*o.intensity,birth:now,life:big?5.2:2.8});if(tears.length>16)tears.splice(0,tears.length-16);}
 function ptFromEvent(e){const r=cv.getBoundingClientRect(),pt=e.touches?e.touches[0]:e;return{x:(pt.clientX-r.left)/Math.max(1,r.width),y:(pt.clientY-r.top)/Math.max(1,r.height)};}
 const onMove=e=>{const p=ptFromEvent(e),now=performance.now();const dx=p.x-lastX,dy=p.y-lastY;if(Math.sqrt(dx*dx+dy*dy)>0.045||now-lastT>140){addTear(p.x,p.y,false);lastX=p.x;lastY=p.y;lastT=now;}};
 const onDown=e=>{const p=ptFromEvent(e);addTear(p.x,p.y,true);};
 on(stage,'pointermove',onMove);on(stage,'touchmove',onMove);on(stage,'mousedown',onDown);on(stage,'touchstart',onDown);
 txt('<p style="letter-spacing:.28em;text-shadow:0 2px 10px #000">WEBGL · MOVA / TOQUE · CLIQUE = RASGO MAIOR</p>');
 // seed inicial para a demo nao abrir "fechada"
 addTear(0.5,0.48,false);
 loop((t)=>{const now=(t-t0)/1000;for(let i=tears.length-1;i>=0;i--){if(now-tears[i].birth>tears[i].life)tears.splice(i,1);}
   const flat=new Float32Array(64);tears.forEach((tr,i)=>{const age=now-tr.birth;const fade=age<0.25?age/0.25:Math.max(0,1-Math.pow(Math.max(0,(age-0.4))/(tr.life-0.4),1.6));flat[i*4]=tr.x;flat[i*4+1]=tr.y;flat[i*4+2]=tr.r*(1+age*0.06);flat[i*4+3]=Math.max(0,Math.min(1,fade));});
   gl.uniform1f(uTime,now*o.speed);gl.uniform2f(uRes,cv.width,cv.height);gl.uniform1i(uCount,tears.length);gl.uniform1f(uInt,o.intensity);gl.uniform4fv(uTears,flat);
   gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texTop);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texBot);
   gl.drawArrays(gl.TRIANGLE_STRIP,0,4);});
 cleanups.push(()=>{try{gl.deleteTexture(texTop);gl.deleteTexture(texBot);gl.deleteBuffer(buf);gl.deleteProgram(prog);const ext=gl.getExtension('WEBGL_lose_context');if(ext)ext.loseContext();}catch(e){}});
},
'ML-002':()=>{const d=txt('<h2>Role aqui dentro ↓</h2><div id="cp" style="height:180px;background:linear-gradient(45deg,#00A651,#111);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900">CENA REVELADA</div><input id="cpr" type="range" min="0" max="100" value="20" style="width:100%">');const p=d.querySelector('#cp'),r=d.querySelector('#cpr');const u=()=>{p.style.clipPath=`inset(0 ${100-r.value}% 0 0)`;};on(r,'input',u);u();},
'ML-003':()=>{const c=canvas(),x=c.getContext('2d');let t=0;loop(()=>{t+=0.03*opts().speed;const w=c.width,h=c.height;x.clearRect(0,0,w,h);for(let i=0;i<28;i++){x.fillStyle=`hsl(${35+i*4},60%,${30+i}%)`;const y=i*h/28;x.beginPath();for(let px=0;px<=w;px+=8){const yy=y+Math.sin(px*0.02+t+i)*8*opts().intensity;px===0?x.moveTo(px,yy):x.lineTo(px,yy);}x.lineTo(w,y+14);x.lineTo(0,y+14);x.fill();}});txt('<h3 style="color:#fff;text-shadow:0 2px 12px #000">Liquid Distortion</h3>');},
'ML-004':()=>{const d=txt('<div style="display:flex;gap:4px;height:200px"><div class="sp" style="flex:1;background:#00A651;transition:.6s"></div><div class="sp" style="flex:1;background:#333;transition:.6s"></div><div class="sp" style="flex:1;background:#00796B;transition:.6s"></div><div class="sp" style="flex:1;background:#111;transition:.6s"></div></div><p>Passe o cursor / toque para abrir os painéis</p>');d.querySelectorAll('.sp').forEach(p=>{on(p,'mouseenter',()=>p.style.flex='3');on(p,'mouseleave',()=>p.style.flex='1');on(p,'touchstart',()=>p.style.flex='3');});},
'ML-005':()=>{const d=txt('<h2 id="bf" style="font-size:44px;filter:blur(18px);transform:scale(1.15);transition:all 1.2s">FOCO TOTAL</h2><button id="bb">Revelar</button>');d.querySelector('#bb').onclick=()=>{const e=d.querySelector('#bf');e.style.filter='blur(0)';e.style.transform='scale(1)';};},
'ML-006':()=>{const d=txt('<div style="height:220px;position:relative;overflow:hidden;background:linear-gradient(#87a,#223)"><div data-l="0.3" style="position:absolute;bottom:40px;font-size:60px">🏔️</div><div data-l="0.7" style="position:absolute;bottom:20px;font-size:44px">🌲🌲🌲</div><div data-l="1.4" style="position:absolute;bottom:0;font-size:30px">🚶 CAMADA FRONTAL</div></div><input id="pr" type="range" min="0" max="100" value="0" style="width:100%">');const r=d.querySelector('#pr');on(r,'input',()=>d.querySelectorAll('[data-l]').forEach(el=>el.style.transform=`translateX(${-r.value*parseFloat(el.dataset.l)}px)`));},
'ML-007':()=>{const d=txt('<div style="display:grid;grid-template-columns:90px 1fr;gap:12px;text-align:left"><div style="position:sticky;top:10px;background:#00A651;color:#111;padding:10px;border-radius:8px;height:80px">STICKY<br>CAP.</div><div><p style="height:90px">Capítulo 1 — Chegada</p><p style="height:90px">Capítulo 2 — Conflito</p><p style="height:90px">Capítulo 3 — Virada</p><p style="height:90px">Capítulo 4 — Final</p></div></div>');stage.style.overflowY='auto';cleanups.push(()=>stage.style.overflowY='');},
'ML-008':()=>{const d=txt('<div id="ht" style="display:flex;gap:12px;transition:transform .2s"><div style="min-width:200px;background:#00A651;padding:30px;color:#111">CENA 1</div><div style="min-width:200px;background:#555;padding:30px">CENA 2</div><div style="min-width:200px;background:#222;padding:30px">CENA 3</div><div style="min-width:200px;background:#00796B;padding:30px">CENA 4</div></div><input id="hr" type="range" min="0" max="100" value="0" style="width:100%">');const r=d.querySelector('#hr');on(r,'input',()=>d.querySelector('#ht').style.transform=`translateX(${-r.value*3}px)`);},
'ML-009':()=>{const c=canvas(),x=c.getContext('2d');const d=txt('<input id="fr" type="range" min="0" max="59" value="0" style="width:260px"><p>Arraste: sequência de frames</p>');const draw=v=>{x.clearRect(0,0,c.width,c.height);x.save();x.translate(c.width/2,c.height/2);x.rotate(v*0.1);x.fillStyle='#00A651';const s=40+v*3;x.fillRect(-s/2,-s/2,s,s);x.restore();x.fillStyle='#fff';x.font='20px sans-serif';x.fillText('Frame '+v,20,30);};on(d.querySelector('#fr'),'input',e=>draw(+e.target.value));draw(0);},
'ML-010':()=>{const d=txt('<div style="background:#222;height:10px;border-radius:99px;overflow:hidden"><div id="pb" style="height:100%;width:10%;background:#00A651;transition:width .3s"></div></div><div class="marquee" style="margin-top:20px;font-size:28px;font-weight:900"><span class="marquee-track">HISTÓRIA • PROGRESSO • HISTÓRIA • PROGRESSO •&nbsp;</span></div><input id="pbr" type="range" min="0" max="100" value="10" style="width:100%">');const r=d.querySelector('#pbr');on(r,'input',()=>d.querySelector('#pb').style.width=r.value+'%');},
'ML-011':()=>{const c=canvas(),x=c.getContext('2d');let ps=[],mx=stage.clientWidth/2,my=stage.clientHeight/2,moved=false;const spawn=(n)=>{for(let i=0;i<n;i++)ps.push({x:mx,y:my,l:1,vx:(Math.random()-0.5)*2.4,vy:(Math.random()-0.5)*2.4});if(ps.length>260)ps.splice(0,ps.length-260);};const mv=e=>{const r=stage.getBoundingClientRect();const pt=e.touches?e.touches[0]:e;mx=pt.clientX-r.left;my=pt.clientY-r.top;moved=true;spawn(Math.round(3*opts().intensity));};on(stage,'pointermove',mv);on(stage,'pointerdown',mv);on(stage,'pointermove',mv);on(stage,'touchmove',mv);let t=0;loop(()=>{t++;if(!moved&&t%14===0){mx=stage.clientWidth/2+Math.cos(t/28)*stage.clientWidth*0.28;my=stage.clientHeight/2+Math.sin(t/21)*stage.clientHeight*0.26;spawn(2);}x.clearRect(0,0,c.width,c.height);ps=ps.filter(p=>p.l>0);ps.forEach(p=>{p.l-=0.016;if(p.l<=0)return;p.x+=p.vx;p.y+=p.vy;x.globalAlpha=Math.max(0,p.l);x.fillStyle='#00C853';x.beginPath();x.arc(p.x,p.y,Math.max(0.2,6*p.l*opts().intensity),0,7);x.fill();});x.globalAlpha=1;});txt('<p>Mova o cursor ou toque</p>');},
'ML-012':()=>{const d=txt('<button id="mg" style="font-size:20px;padding:18px 34px;border-radius:99px;background:#00A651;color:#111;border:0;font-weight:900;transition:transform .15s">BOTÃO MAGNÉTICO</button>');const b=d.querySelector('#mg');on(stage,'pointermove',e=>{const r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);b.style.transform=`translate(${dx*0.25*opts().intensity}px,${dy*0.25*opts().intensity}px)`;});on(stage,'mouseleave',()=>b.style.transform='');},
'ML-013':()=>{stage.style.background='#050508';const s=document.createElement('div');s.style.cssText='position:absolute;inset:0;background:radial-gradient(circle 140px at 50% 50%,transparent 0,rgba(0,0,0,.92) 150px)';stage.appendChild(s);txt('<h2>Texto escondido<br>sob a escuridão</h2><p>Ilumine com o cursor</p>');on(stage,'pointermove',e=>{const r=stage.getBoundingClientRect();s.style.background=`radial-gradient(circle ${140*opts().intensity}px at ${e.clientX-r.left}px ${e.clientY-r.top}px,transparent 0,rgba(0,0,0,.92) 160px)`;});},
'ML-014':()=>{on(stage,'click',e=>{const r=stage.getBoundingClientRect(),s=document.createElement('span');s.style.cssText=`position:absolute;left:${e.clientX-r.left-10}px;top:${e.clientY-r.top-10}px;width:20px;height:20px;border:3px solid #00A651;border-radius:50%;transition:all .7s;pointer-events:none`;stage.appendChild(s);requestAnimationFrame(()=>{s.style.width='180px';s.style.height='180px';s.style.left=(e.clientX-r.left-90)+'px';s.style.top=(e.clientY-r.top-90)+'px';s.style.opacity='0';});setTimeout(()=>s.remove(),800);});txt('<h2>Clique em qualquer lugar</h2>');},
'ML-015':()=>{const d=txt('<h2 id="ds" style="font-size:40px">'+'DISTORCER'.split('').map(ch=>`<span style="display:inline-block;transition:transform .15s">${ch}</span>`).join('')+'</h2><p>Passe o cursor sobre as letras</p>');d.querySelectorAll('#ds span').forEach(sp=>{on(sp,'mouseenter',()=>sp.style.transform=`scale(${1.6*opts().intensity}) rotate(-8deg)`);on(sp,'mouseleave',()=>sp.style.transform='');});},
'ML-016':()=>{const d=txt('<h2>'+'REVELAR'.split('').map((ch,i)=>`<span style="display:inline-block;opacity:0;transform:translateY(30px);animation:up .6s ${i*0.09/opts().speed}s forwards">${ch}</span>`).join('')+'</h2><style>@keyframes up{to{opacity:1;transform:none}}</style><p>Split text com stagger</p>');},
'ML-017':()=>{const d=txt('<h2 id="sc" style="font-family:monospace;font-size:30px">SATOTECH</h2><button id="sb">Embaralhar</button>');const target='SATOTECH',chars='ABCDEF0123456789#';const run=()=>{let f=0;const iv=setInterval(()=>{d.querySelector('#sc').textContent=target.split('').map((ch,i)=>i<f?ch:chars[Math.floor(Math.random()*chars.length)]).join('');f+=0.5;if(f>target.length)clearInterval(iv);},50/opts().speed);cleanups.push(()=>clearInterval(iv));};d.querySelector('#sb').onclick=run;run();},
'ML-018':()=>{txt('<div class="marquee" style="font-size:44px;font-weight:900;width:100%"><span class="marquee-track">KINETIC • MOTION • KINETIC • MOTION •&nbsp;</span></div><div class="marquee" style="font-size:22px;width:100%;opacity:.6"><span class="marquee-track" style="animation-direction:reverse">design experience design experience&nbsp;</span></div>');},
'ML-019':()=>{txt('<h2 class="grad-text" style="font-size:52px;font-weight:900">GRADIENTE<br>VIVO</h2>');},
'ML-020':()=>{const d=txt('<div style="display:flex;gap:24px;justify-content:center"><div><span class="cnt" data-t="120" style="font-size:44px;font-weight:900">0</span><br>projetos</div><div><span class="cnt" data-t="98" style="font-size:44px;font-weight:900">0</span>%<br>satisfação</div><div><span class="cnt" data-t="30" style="font-size:44px;font-weight:900">0</span><br>animações</div></div><button id="cb">Contar</button>');d.querySelector('#cb').onclick=()=>d.querySelectorAll('.cnt').forEach(el=>{let v=0;const t=+el.dataset.t,iv=setInterval(()=>{v+=Math.ceil(t/40);if(v>=t){v=t;clearInterval(iv);}el.textContent=v;},40/opts().speed);cleanups.push(()=>clearInterval(iv));});},
'ML-021':()=>{const d=txt('<div id="tilt" style="width:240px;height:160px;background:linear-gradient(135deg,#00A651,#005C33);border-radius:16px;display:flex;align-items:center;justify-content:center;font-weight:900;color:#111;transition:transform .15s;margin:auto">CARD 3D<br>Passe o cursor</div>');const c=d.querySelector('#tilt');on(c,'pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-0.5,y=(e.clientY-r.top)/r.height-0.5;c.style.transform=`perspective(600px) rotateY(${x*24*opts().intensity}deg) rotateX(${-y*24*opts().intensity}deg)`;});on(c,'mouseleave',()=>c.style.transform='');},
'ML-022':()=>{const d=txt('<button id="mo">Abrir menu fullscreen</button><div id="fm" style="display:none;position:absolute;inset:0;background:#111;z-index:5;flex-direction:column;align-items:center;justify-content:center;gap:14px"><a href="#" style="color:#fff;font-size:30px">Início</a><a href="#" style="color:#fff;font-size:30px">Projetos</a><a href="#" style="color:#fff;font-size:30px">Contato</a><button id="mc">Fechar</button></div>');stage.appendChild(d.querySelector('#fm'));d.querySelector('#mo').onclick=()=>d.querySelector('#fm').style.display='flex';d.querySelector('#mc').onclick=()=>d.querySelector('#fm').style.display='none';},
'ML-023':()=>{const d=txt('<h2>SATOTECH</h2><div style="background:#333;height:8px;width:260px;border-radius:99px;overflow:hidden;margin:auto"><div id="ld" style="height:100%;width:0;background:#00A651"></div></div><p id="lp">0%</p><button id="lb">Reproduzir loading</button>');d.querySelector('#lb').onclick=()=>{let v=0;const iv=setInterval(()=>{v+=2;if(v>100){v=100;clearInterval(iv);}d.querySelector('#ld').style.width=v+'%';d.querySelector('#lp').textContent=v+'%';},30/opts().speed);cleanups.push(()=>clearInterval(iv));};},
'ML-024':()=>{const d=txt([1,2,3].map(i=>`<div style="text-align:left;border-bottom:1px solid #999"><button class="ac" style="width:100%;text-align:left;background:none;border:0;padding:12px;font-weight:700;color:inherit">Pergunta ${i} +</button><div class="ap" style="max-height:0;overflow:hidden;transition:max-height .4s"><p style="padding:0 12px 12px">Resposta ${i}: conteúdo animado por altura, sem saltos.</p></div></div>`).join(''));d.querySelectorAll('.ac').forEach((b,i)=>b.onclick=()=>{const p=d.querySelectorAll('.ap')[i];p.style.maxHeight=p.style.maxHeight==='120px'?'0':'120px';});},
'ML-025':()=>{const d=txt('<div id="drag" style="display:flex;gap:12px;overflow-x:auto;padding:10px;cursor:grab;width:100%">'+[1,2,3,4,5].map(i=>`<div style="min-width:170px;height:150px;background:hsl(${i*45},45%,45%);border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:900">ITEM ${i}</div>`).join('')+'</div><p>Arraste a vitrine →</p>');},
'ML-026':()=>{const c=canvas(),x=c.getContext('2d');let pts=Array.from({length:160},()=>({x:(Math.random()-0.5)*2,y:(Math.random()-0.5)*2,z:Math.random()*2+0.3})),a=0;loop(()=>{a+=0.008*opts().speed;x.clearRect(0,0,c.width,c.height);pts.forEach(p=>{const rx=p.x*Math.cos(a)-p.z*Math.sin(a)*0.3,s=180/(2+p.z);x.fillStyle='#00A651';x.globalAlpha=0.9-p.z*0.25;x.beginPath();x.arc(c.width/2+rx*120*opts().intensity,c.height/2+p.y*90,Math.max(1,s*0.02+1.5),0,7);x.fill();});x.globalAlpha=1;});},
'ML-027':()=>{const c=canvas(),x=c.getContext('2d');let t=0;loop(()=>{t+=0.04*opts().speed;x.clearRect(0,0,c.width,c.height);for(let k=0;k<5;k++){x.strokeStyle=`hsl(${200+k*30},80%,60%)`;x.lineWidth=2;x.beginPath();for(let px=0;px<c.width;px+=4){const y=c.height/2+Math.sin(px*0.015+t+k)*34*opts().intensity*Math.sin(k+1);px===0?x.moveTo(px,y):x.lineTo(px,y);}x.stroke();}});},
'ML-028':()=>{txt('<div class="cube-scene"><div class="cube"><div style="transform:translateZ(60px)">FRENTE</div><div style="transform:rotateY(90deg) translateZ(60px)">LADO</div><div style="transform:rotateY(180deg) translateZ(60px)">TRÁS</div><div style="transform:rotateY(-90deg) translateZ(60px)">LADO</div><div style="transform:rotateX(90deg) translateZ(60px)">TOPO</div><div style="transform:rotateX(-90deg) translateZ(60px)">BASE</div></div></div>');},
'ML-029':()=>{const c=canvas(),x=c.getContext('2d');let a=0;loop(()=>{a+=0.01*opts().speed;x.clearRect(0,0,c.width,c.height);for(let i=0;i<260;i++){const th=i*2.4,ph=Math.acos(1-2*(i+0.5)/260),R=110;let px=Math.sin(ph)*Math.cos(th+a),py=Math.cos(ph),pz=Math.sin(ph)*Math.sin(th+a);if(pz>-0.4){x.fillStyle=`rgba(0,166,81,${0.3+pz*0.5})`;x.beginPath();x.arc(c.width/2+px*R*opts().intensity,c.height/2+py*R,2,0,7);x.fill();}}});},
'ML-030':()=>{const c=canvas(),x=c.getContext('2d');let t=0;loop(()=>{t+=0.01*opts().speed;x.clearRect(0,0,c.width,c.height);for(let i=0;i<4;i++){const g=x.createRadialGradient(c.width*(0.3+0.15*Math.sin(t+i)),c.height*0.4,10,c.width/2,c.height/2,c.width*0.7);g.addColorStop(0,`hsla(${140+i*50+t*20},90%,60%,.5)`);g.addColorStop(1,'transparent');x.fillStyle=g;x.fillRect(0,0,c.width,c.height);}});txt('<h3 style="text-shadow:0 2px 10px #000">Aurora</h3>');},
};
render();
})();
