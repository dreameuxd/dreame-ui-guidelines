const documentIcons=[
 ['power','开关','线性 · 第 2 页','<path d="M12 2v10M7 5a9 9 0 1 0 10 0"/>'],
 ['mode','模式切换','线性 · 第 2 页','<path d="M3 11a9 9 0 0 1 18 0l-4-2M21 14a9 9 0 0 1-18 0l4 2"/>'],
 ['levels','开关与档位','线性 · 第 3 页','<path d="M9 3h6M9 6h6M9 12h6"/><circle cx="12" cy="20" r="3"/>'],
 ['fan','风速','线性 · 第 3 页','<path d="M13 10V3Q13 0 16 3Q23 10 16 11Q13 12 13 10ZM14 13h7Q24 13 21 16Q14 23 13 16Q12 13 14 13ZM11 14v7Q11 24 8 21Q1 14 8 13Q11 12 11 14ZM10 11H3Q0 11 3 8Q10 1 11 8Q12 11 10 11Z"/>'],
 ['temperature','风温','线性 · 第 4 页','<path d="M9 14V5a3 3 0 0 1 6 0v9a6 6 0 1 1-6 0ZM12 7v10"/><circle cx="12" cy="18" r="1.5" fill="currentColor"/>'],
 ['hot','热风','线性 · 第 5 页','<circle cx="12" cy="12" r="5"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2"/>'],
 ['cold','冷风','线性 · 第 5 页','<path d="M12 1v22M2.5 6.5l19 11M2.5 17.5l19-11M9 3l3 3 3-3M9 21l3-3 3 3M3 10l1-3 3-1M17 18l3-1 1-3M3 14l1 3 3 1M17 6l3 1 1 3"/>'],
 ['wifi','Wi-Fi 灯显','线性 · 第 6 页','<path d="M2 8a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8 16a5 5 0 0 1 8 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/>'],
 ['ai','AI 灯显','正负形 · 第 6 页','<path d="M2 19 9 5h3l7 14h-4l-4.5-9-4.5 9ZM20 5h3v14h-3Z" fill="currentColor" stroke="none"/><path d="M3 14q6 5 12 0"/>'],
 ['arrow','配件单箭头','正负形 · 第 7 页','<path d="M7 5q0-1 1 0l12 6q2 1 0 2L8 19q-1 1-1-1Z" fill="currentColor" stroke="none"/>'],
 ['direction','配件左右箭头','正负形 · 第 8 页','<path d="M3 12h12" stroke-width="3"/><path d="m13 5 9 7-9 7Z" fill="currentColor" stroke="none"/>'],
 ['curl','内外卷','正负形 · 第 8 页','<path d="M11 21C23 15 17 6 9 5L7 2l-1 8 8-2-3-2C19 12 17 17 11 21Z" fill="currentColor" stroke="none"/>'],
 ['unlock','配件解锁','正负形 · 第 9 页','<rect x="5" y="10" width="14" height="12" rx="3"/><path d="M8 10V6a4 4 0 0 1 7.5-2"/><circle cx="12" cy="16" r="1" fill="currentColor"/>'],
 ['lock','配件上锁','正负形 · 第 9 页','<rect x="5" y="10" width="14" height="12" rx="3"/><path d="M8 10V6a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1" fill="currentColor"/>'],
 ['rotation','配件左右旋转','正负形 · 第 10 页','<path d="M4 12Q12 6 20 12M4 12l3-4M4 12h4M20 12l-3-4M20 12h-4"/><path d="M2 16v4h3M18 20v-4h2q3 1 0 2h-2l4 2" stroke-width="1"/>']
];
const documentIconSvg=path=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
const originalIconNames=['开关','档位','模式切换','风速','温度','热风','冷风','Wi-Fi','AI','上锁','温度模式','解锁','方向箭头','单箭头','左右旋转','卷向','解锁变体'];
pages.icons=()=>heading('ICON LIBRARY','图标库','')+`<label class="icon-library-search">搜索图标<input id="icon-library-search" type="search" placeholder="搜索名称或关键词" aria-label="搜索图标"></label><p id="icon-library-count" role="status"></p><div class="document-icon-grid">${originalIconNames.map((title,i)=>`<button class="icon-item document-icon" data-original-icon="${i+1}" aria-label="下载${title} SVG"><span class="document-icon-glyph"><img src="assets/original-icon-${i+1}.svg" alt="${title}"></span><h3>${title}</h3><p>原始矢量 · 第 ${i+1} 页</p></button>`).join('')}</div>`;
const documentIconBind=bind;
bind=function(){documentIconBind();document.querySelectorAll('[data-original-icon]').forEach(b=>b.onclick=()=>{const a=document.createElement('a');a.href=`assets/original-icon-${b.dataset.originalIcon}.svg`;a.download=`dreame-original-${b.dataset.originalIcon}.svg`;a.click();});};
render();

// Reference-backed foundations share the existing chapter and theme lifecycle.
(() => {
const typeScale=[['Heading 1',32,36],['Heading 2',28,32],['Heading 3',24,28],['Heading 4',20,24],['Title L',18,22],['Title M',16,20],['Body M',14,18],['Body M Paragraph',14,22],['Body S',12,16],['Label',11,14],['Caption',10,12]];
const shadows=[['Center XS',0,2,0,6],['Center SM',0,8,0,8],['Center MD',0,16,0,10],['Center LG',0,32,0,12],['Soft XS',2,6,-2,10],['Soft SM',4,12,-4,12],['Soft MD',8,24,-8,16],['Soft LG',12,40,-12,24]];
let weight=400;
pages.typography=()=>heading('FOUNDATIONS','MiSans 字体排版','')+`<div class="foundation-toolbar"><span>MiSans</span><div class="segments">${[['Light',300],['Regular',400],['Medium',500],['Semibold',600]].map(([n,v])=>`<button data-type-weight="${v}" aria-pressed="${weight===v}" class="${weight===v?'active':''}">${n}</button>`).join('')}</div></div><div class="foundation-types">${typeScale.map(([n,s,l])=>`<div class="foundation-type"><code>${n}</code><span data-type-preview style="font-size:${s}px;line-height:${l}px;font-weight:${weight}">追觅 Dreame · 012345</span><code>${s} / ${l} px</code></div>`).join('')}</div>`;
pages.layout=()=>heading('FOUNDATIONS','布局与间距','')+`<div class="foundation-section"><h2>Spacing · 4 px</h2><div class="foundation-spacing">${[4,8,12,16,20,24,32,40,48,56,64,72,80].map(n=>`<div><div class="foundation-ruler" style="height:${n}px"></div><strong>${n}</strong><code>${n/4}n</code></div>`).join('')}</div></div><div class="foundation-section"><h2>Radius</h2><div class="foundation-radii">${[2,4,8,12,16,20,24,999].map(n=>`<div><div style="border-radius:${n}px"></div><code>${n===999?'Full':n+' px'}</code></div>`).join('')}</div><div class="foundation-mapping">${[['Compact',4],['Control',8],['Floating',12],['Container',16],['Overlay',24],['Full',999]].map(([n,v])=>`<span>${n}<b>${v} px</b></span>`).join('')}</div></div><div class="foundation-section"><h2>Elevation</h2><div class="foundation-shadows">${shadows.map(([n,y,b,s,a])=>`<div><div class="foundation-shadow" style="box-shadow:0 ${y}px ${b}px ${s}px rgb(0 0 0 / ${a}%)">${n}</div><code>0 / ${y} / ${b} / ${s}</code><small>Black ${a}%</small></div>`).join('')}</div></div><div class="foundation-section"><h2>Divider</h2><div class="foundation-divider"><span>Solid · 0.5 px</span><hr><span>Dashed · 1.5 px</span><hr class="dashed"></div></div>`;
const originalComponents=pages.components;
function interactionContent(){const template=document.createElement('template');template.innerHTML=originalComponents();template.content.querySelector('.pagehead')?.remove();return template.innerHTML;}
pages.components=()=>heading('COMPONENTS','组件','交互控件与页面模块，共用一致的状态与视觉规则。')+`<section class="interaction-catalog"><div class="section-title"><h2>交互组件</h2><span>INTERACTIVE CONTROLS</span></div>${interactionContent()}<section class="foundation-section foundation-buttons"><h2>Button</h2>${[['Filled','filled'],['Outlined','outlined'],['Text','text']].map(([n,c])=>`<div class="foundation-button-row"><code>${n}</code><button class="foundation-button ${c}" data-demo-toggle aria-pressed="false">Brand</button><button class="foundation-button ${c} neutral" data-demo-toggle aria-pressed="false">Neutral</button><button class="foundation-button ${c}" disabled>Disabled</button></div>`).join('')}</section></section>`;
document.addEventListener('click',e=>{
 const w=e.target.closest('[data-type-weight]');
 if(w){weight=Number(w.dataset.typeWeight);document.querySelectorAll('[data-type-weight]').forEach(b=>{b.classList.toggle('active',b===w);b.setAttribute('aria-pressed',String(b===w));});document.querySelectorAll('[data-type-preview]').forEach(n=>n.style.fontWeight=weight);}
 const b=e.target.closest('[data-demo-toggle]');if(b)b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));
});
render();
})();
