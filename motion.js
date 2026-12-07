const motionOverview=pages.overview;
modules.splice(0,1);
const historyModule=modules.find(item=>item[0]==='历史记录');
if(historyModule){
 const fragment=document.createElement('template');fragment.innerHTML=historyModule[3];
 fragment.content.querySelectorAll('.luxe-records article').forEach((item,index)=>{if(index>0)item.remove();});
 historyModule[3]=fragment.innerHTML;
 const historyIndex=modules.indexOf(historyModule),careIndex=modules.findIndex(item=>item[0]==='环形护理控制');
 if(careIndex>=0)[modules[historyIndex],modules[careIndex]]=[modules[careIndex],modules[historyIndex]];
}
pages.icons=()=>heading('ICON LIBRARY','图标库','')+`<label class="icon-library-search">搜索图标<input id="icon-library-search" type="search" placeholder="搜索名称或关键词" aria-label="搜索图标"></label><p id="icon-library-count" role="status"></p><div class="icon-tech-grid">${icons.map(([n,t],i)=>`<button class="icon-item icon-tech" data-download="${n}" title="${t} · 下载 SVG" aria-label="${t}，下载 SVG" style="--delay:-${i*.7}s"><div class="icon-tech-stage"><div class="icon-tech-art">${icon(n)}<div class="icon-tech-outline" style="mask-image:url('assets/${n}.svg');-webkit-mask-image:url('assets/${n}.svg')"></div><div class="icon-tech-bounds"><span>24 × 24</span><i></i><i></i><i></i><i></i></div></div></div><footer><strong>${t}</strong><small>${n}</small><span aria-hidden="true">↗</span></footer></button>`).join('')}</div>`;
function motionModule(item,duplicate){const [id,label]=item;return `<a href="#${id}" ${duplicate?'tabindex="-1"':''}><span class="motion-module-mark" aria-hidden="true">${String(chapterIds.indexOf(id)+1).padStart(2,'0')}</span><span>${label}</span><span class="motion-module-arrow" aria-hidden="true">↗</span></a>`;}
pages.overview=()=>motionOverview().replace('</section><section class="home-intro">',`</section><section class="motion-gallery" aria-label="设计体系模块">${[0,1,2].map(row=>{const items=chapterIds.slice(row*3,row*3+3).map(id=>navItems.find(n=>n[0]===id));return `<div class="motion-window"><div class="motion-track ${row===1?'reverse':''}">${[false,true].map(dup=>`<div class="motion-group" ${dup?'aria-hidden="true"':''}>${[...items,...items].map(item=>motionModule(item,dup)).join('')}</div>`).join('')}</div></div>`;}).join('')}</section><section class="home-intro">`);
const originalMotionBind=bind;
const motionBind=()=>{arrangeInteractionGallery();arrangeGlassControl();arrangePrdComposer();arrangeToneHeading();originalMotionBind();bindToneFlow();bindGlobalTheme();};
function arrangeToneHeading(){
 const section=document.querySelector('#styles .chapter-inner');
 section?.querySelector('.style-overview > .module-preview')?.remove();
 if(!section||section.querySelector('.tone-heading'))return;
 const heading=section.querySelector('.pagehead'),toolbar=section.querySelector('.toolbar');
 if(!heading||!toolbar)return;
 const band=document.createElement('div');band.className='tone-heading';section.prepend(band);band.append(heading,toolbar);
}
function arrangePrdComposer(){
 const section=document.querySelector('#rules .chapter-inner');
 const form=section?.querySelector('.prd-layout form');
 if(!form||section.querySelector('.prd-composer'))return;
 const stage=document.createElement('div');stage.className='prd-composer';
 section.prepend(stage);stage.append(section.querySelector('.pagehead'),form);
 const input=form.querySelector('#prd-text');input.placeholder='描述产品需求，或粘贴 PRD 内容…';
 const file=form.querySelector('#prd-file');const label=file.closest('label');label.classList.add('prd-upload');label.firstChild.textContent='上传 PRD';
 const actions=document.createElement('div');actions.className='prd-composer-actions';input.closest('label').after(actions);actions.append(label,form.querySelector('#prd-analyze'));
}
function bindGlobalTheme(){
 const change=theme=>{tokenTheme=theme;styleVariant=theme;document.body.classList.toggle('dark',theme==='dark');try{localStorage.setItem('dreame-theme',theme)}catch{}render();};
 document.querySelectorAll('[data-token]').forEach(b=>b.onclick=()=>change(b.dataset.token));
 document.querySelectorAll('[data-style]').forEach(b=>{if(b.dataset.style!=='experience')b.onclick=()=>change(b.dataset.style);});
 document.querySelector('#theme').onclick=()=>change(document.body.classList.contains('dark')?'light':'dark');
}
tokenTheme=document.body.classList.contains('dark')?'dark':'light';
if(styleVariant!=='experience')styleVariant=tokenTheme;
function arrangeGlassControl(){
 const scene=document.querySelector('#styles .glass-scene');
 if(!scene)return;
 const surface=scene.querySelector('.glass-surface');
 if(surface&&!surface.querySelector('.care-compact')){
  surface.innerHTML=modules.find(item=>item[0]==='环形护理控制')[3];
  surface.querySelector('h3').textContent='Calm Mode 10min';
  surface.querySelector('.care-compact>p').textContent='舒缓泛红 · 改善瑕疵 · 平衡油脂';
 }
 scene.querySelector('.glass-dock')?.remove();
}
let toneFlowCleanup=()=>{};
function bindToneFlow(){
 toneFlowCleanup();
 const cleanups=[];
 [document.querySelector('#styles .glass-scene')||document.querySelector('#styles .experience-materials'),document.querySelector('.prd-composer')].filter(Boolean).forEach(scene=>cleanups.push(createToneFlow(scene)));
 toneFlowCleanup=()=>cleanups.forEach(cleanup=>cleanup());
}
function createToneFlow(scene){
 if(!scene)return;
 scene.classList.add('tone-flow-scene');
 const canvas=document.createElement('canvas');canvas.className='tone-flow-canvas';canvas.setAttribute('aria-hidden','true');scene.prepend(canvas);
 const ctx=canvas.getContext('2d');let frame,w=1,h=1,visible=true,px=.5,py=.5;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const resize=new ResizeObserver(()=>{w=scene.clientWidth;h=scene.clientHeight;canvas.width=Math.round(w);canvas.height=Math.round(h);draw(0);});resize.observe(scene);
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;});observer.observe(scene);
 const move=e=>{const r=scene.getBoundingClientRect();px=(e.clientX-r.left)/r.width;py=(e.clientY-r.top)/r.height;};scene.addEventListener('pointermove',move);
 function draw(time){
  const dark=tokenTheme==='dark';ctx.clearRect(0,0,w,h);ctx.fillStyle=dark?'#191919':'#faf9f6';ctx.fillRect(0,0,w,h);
  for(let layer=0;layer<16;layer++){
   const y0=h*(.4+layer*.035),amp=h*(.1+layer*.002),t=time*.00018;
   const fill=ctx.createLinearGradient(0,y0-amp,0,h);fill.addColorStop(0,dark?'rgba(201,171,112,.16)':'rgba(181,150,90,.11)');fill.addColorStop(1,dark?'rgba(32,30,26,.05)':'rgba(250,248,243,.06)');ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(0,h);
   for(let x=0;x<=w+8;x+=8){const u=x/w;const y=y0+Math.sin(u*7+t+layer*.18+px)*amp+Math.sin(u*13-t*.7+layer*.1)*amp*.3+(py-.5)*35;ctx.lineTo(x,y);}ctx.lineTo(w,h);ctx.closePath();ctx.fill();
  }
 }
 function tick(t){if(visible&&!document.hidden&&!reduced.matches)draw(t);frame=requestAnimationFrame(tick);}frame=requestAnimationFrame(tick);
 return ()=>{cancelAnimationFrame(frame);resize.disconnect();observer.disconnect();scene.removeEventListener('pointermove',move);canvas.remove();};
}
function arrangeInteractionGallery(){
 const grid=document.querySelector('#components .grid');
 if(!grid||grid.dataset.flow)return;
 grid.dataset.flow='true';
 const cards=[...grid.children];
 for(let row=0;row<2;row++){
  const window=document.createElement('div');window.className='interaction-window';
  const track=document.createElement('div');track.className='interaction-track';
  cards.slice(row*3,row*3+3).forEach(card=>track.append(card));
  window.append(track);grid.append(window);
 }
}
bind=motionBind;
render();
