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

(() => {
 let dispose=()=>{};
 const previousBind=bind;
 bind=function(){previousBind();dispose();const canvas=document.querySelector('.dreame-particle-band canvas');if(!canvas)return;
 const ctx=canvas.getContext('2d');const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let particles=[],waves=[],width=0,height=0,frame=0,visible=false,last=0,lastWave=-1000;const pointer={x:-1000,y:-1000,down:false};
 function resize(){const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 const mask=document.createElement('canvas');mask.width=Math.ceil(width);mask.height=Math.ceil(height);const m=mask.getContext('2d');m.font='900 100px MiSans, Arial, sans-serif';const size=width*1.02/m.measureText('Dreame UXD').width*100;m.font=`900 ${size}px MiSans, Arial, sans-serif`;m.textAlign='center';m.textBaseline='middle';m.fillText('Dreame UXD',width/2,height*.84);const pixels=m.getImageData(0,0,mask.width,mask.height).data;
 const step=width<600?5:7;particles=[];for(let y=3;y<height;y+=step)for(let x=3;x<width;x+=step){if(pixels[(Math.floor(y)*mask.width+Math.floor(x))*4+3]>100)continue;particles.push({x,y,size:step*.68,angle:0,near:false,delay:0});}draw();}
 function draw(){ctx.clearRect(0,0,width,height);const dark=document.body.classList.contains('dark');const now=performance.now();waves=waves.filter(w=>now-w.time<1600);ctx.fillStyle=dark?'#D1C09D':'#8C6533';for(const p of particles){let dx=0,dy=0,glow=0;for(const w of waves){const age=(now-w.time)/1000,dist=Math.hypot(p.x-w.x,p.y-w.y),delta=dist-age*230;const envelope=Math.exp(-delta*delta/1800)*Math.pow(Math.max(0,1-age/1.6),2);const displacement=Math.sin(delta/22)*envelope*7;dx+=(p.x-w.x)/(dist||1)*displacement;dy+=(p.y-w.y)/(dist||1)*displacement;glow+=envelope*.14;}ctx.globalAlpha=Math.min(.55,(dark?.29:.17)+glow);ctx.fillRect(p.x+dx-p.size/2,p.y+dy-p.size/2,p.size,p.size);}ctx.globalAlpha=1;}
 function tick(time){if(visible&&!document.hidden){draw();last=time;}frame=requestAnimationFrame(tick);}
 const move=e=>{const r=canvas.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;const now=performance.now();if(!reduced&&now-lastWave>110){waves.push({x:pointer.x,y:pointer.y,time:now});if(waves.length>10)waves.shift();lastWave=now;}};const leave=()=>{pointer.x=pointer.y=-1000;pointer.down=false;};const down=e=>{lastWave=-1000;move(e);pointer.down=true;canvas.setPointerCapture(e.pointerId);};const up=()=>pointer.down=false;
 canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerleave',leave);canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',leave);
 const observer=new ResizeObserver(resize);observer.observe(canvas);const intersection=new IntersectionObserver(es=>{visible=es[0].isIntersecting;});intersection.observe(canvas);resize();if(!reduced)frame=requestAnimationFrame(tick);document.fonts.ready.then(()=>{if(canvas.isConnected)resize();});
 dispose=()=>{cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();};
 };render();
})();
