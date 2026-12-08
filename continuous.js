const chapterIds=['overview','styles','colors','typography','layout','icons','components','ai-plugins','rules'];
navItems.splice(navItems.findIndex(item=>item[0]==='rules'),0,['ai-plugins','AI插件','download']);
document.querySelector('nav a[href="#rules"]').insertAdjacentHTML('beforebegin','<a href="#ai-plugins">AI插件</a>');
pages['ai-plugins']=()=>`<div class="ai-plugin-layout"><div class="ai-plugin-heading"><span class="eyebrow">DREAME / RESOURCES</span><h1>AI插件</h1><p>设计工具，让创作更从容。</p></div><div class="ai-plugin-grid">${[
 ['01','MasterGo 文件修复','DREAME-MasterGo-文件修复.zip','dreame-mastergo-repair.zip','94 KB'],
 ['02','响应式布局适配','DREAME响应式布局适配.zip','dreame-responsive-layout.zip','164 KB'],
 ['03','暗黑模式适配','Dreame暗黑模式适配.zip','dreame-dark-mode.zip','87 KB']
].map(([number,title,name,file,size])=>`<a class="ai-plugin-item" href="downloads/${file}" download="${name}" aria-label="下载${title}"><div class="ai-plugin-top"><span class="ai-plugin-number">${number}</span><h2>${title}</h2><span class="ai-plugin-download" title="下载插件" aria-hidden="true">${icon('download')}</span></div><div class="ai-plugin-bottom"><span>下载插件</span><span>ZIP · ${size}</span></div></a>`).join('')}</div></div>`;
const isolatedRender=render;
let chapterObserver;
let continuousReady=false;
render=function(){
 const requested=location.hash.slice(1)||'overview';
 if(requested==='prototype'){continuousReady=false;chapterObserver?.disconnect();isolatedRender();return;}
 const previousY=window.scrollY;
 const focused=document.activeElement?.closest('.site-chapter');
 const anchor=focused?.id;
 const offset=focused?.getBoundingClientRect().top;
 $('#content').innerHTML=chapterIds.map(id=>{active=id;const content=id==='components'?pages.components()+pages.templates():pages[id]();return `<section class="site-chapter" id="${id}" aria-label="${navItems.find(n=>n[0]===id)?.[1]||id}"><div class="chapter-inner">${content}</div></section>`;}).join('');
 document.getElementById('ai-plugins')?.insertAdjacentHTML('beforebegin','<section class="dreame-particle-band" aria-label="Dreame UXD 粒子互动"><canvas aria-label="Dreame UXD" role="img"></canvas></section>');
 active=chapterIds.includes(requested)?requested:'overview';
 document.querySelectorAll('.home-link[href="#icons"]').forEach(link=>link.remove());
 document.querySelectorAll('.home-link>img').forEach(img=>{const frame=document.createElement('span');frame.className='home-icon-frame';img.before(frame);frame.append(img);});
 bind();continuousReady=true;
 chapterObserver?.disconnect();
 chapterObserver=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);if(!visible.length)return;const id=visible[0].target.id;document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id));$('#crumb').textContent='设计体系 / '+navItems.find(n=>n[0]===id)[1];},{rootMargin:'-15% 0px -65% 0px'});
 document.querySelectorAll('.site-chapter').forEach(n=>chapterObserver.observe(n));
 if(anchor)window.scrollTo(0,document.getElementById(anchor).getBoundingClientRect().top+window.scrollY-offset);else window.scrollTo(0,previousY);
};
function jumpChapter(){let id=location.hash.slice(1)||'overview';if(id==='templates')id='components';if(id==='prototype')return;if(!continuousReady)render();requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'}));}
window.addEventListener('hashchange',jumpChapter);
document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(!link||!['templates',...chapterIds].includes(link.hash.slice(1)))return;e.preventDefault();$('#sidebar').classList.remove('open');if(!continuousReady||!document.querySelector('.site-chapter'))render();history.pushState(null,'',link.hash==='#templates'?'#components':link.hash);jumpChapter();});
render();jumpChapter();
