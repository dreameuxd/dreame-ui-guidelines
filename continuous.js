const chapterIds=['overview','styles','colors','typography','layout','icons','components','templates','rules'];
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
 $('#content').innerHTML=chapterIds.map(id=>{active=id;return `<section class="site-chapter" id="${id}" aria-label="${navItems.find(n=>n[0]===id)?.[1]||id}"><div class="chapter-inner">${pages[id]()}</div></section>`;}).join('');
 active=chapterIds.includes(requested)?requested:'overview';
 document.querySelectorAll('.home-link[href="#icons"]').forEach(link=>link.remove());
 bind();continuousReady=true;
 chapterObserver?.disconnect();
 chapterObserver=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);if(!visible.length)return;const id=visible[0].target.id;document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id));$('#crumb').textContent='设计体系 / '+navItems.find(n=>n[0]===id)[1];},{rootMargin:'-15% 0px -65% 0px'});
 document.querySelectorAll('.site-chapter').forEach(n=>chapterObserver.observe(n));
 if(anchor)window.scrollTo(0,document.getElementById(anchor).getBoundingClientRect().top+window.scrollY-offset);else window.scrollTo(0,previousY);
};
function jumpChapter(){const id=location.hash.slice(1)||'overview';if(id==='prototype')return;if(!continuousReady)render();requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'}));}
window.addEventListener('hashchange',jumpChapter);
document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(!link||!chapterIds.includes(link.hash.slice(1)))return;e.preventDefault();$('#sidebar').classList.remove('open');if(!continuousReady||!document.querySelector('.site-chapter'))render();history.pushState(null,'',link.hash);jumpChapter();});
render();jumpChapter();
