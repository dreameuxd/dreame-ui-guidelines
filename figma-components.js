(() => {
const variables=window.dreameFigmaVariables.variables;
const names=['button/primary/bg/default','button/primary/bg/pressed','button/primary/text/default','button/secondary/bg/default','input/bg/default','input/text/value','input/border/focus','switch/track/on','switch/track/off','switch/thumb/default'];
const cssName=n=>'--fc-'+n.replaceAll('/','-');
const sheet=document.createElement('style');sheet.textContent=['Light','Dark'].map(mode=>`${mode==='Light'?'body':'body.dark'}{${names.map(n=>{const v=variables.find(v=>v.name===n);return `${cssName(n)}:${v.resolvedValuesByMode[mode].value}`}).join(';')}}`).join('');document.head.append(sheet);
for(let i=modules.length-1;i>=0;i--)if(['历史记录','模式与参数'].includes(modules[i][0]))modules.splice(i,1);
const toggle=(label,checked=false,disabled=false)=>`<label class="fc-setting">${label}<input type="checkbox" class="fc-switch" aria-label="${label}" ${checked?'checked':''} ${disabled?'disabled':''}></label>`;
const add=(title,body)=>modules.push([title,'Figma / 基础AI组件库','',`<div class="fc-demo">${body}</div>`]);
add('Button / Standard',`<div class="fc-buttons"><button class="fc-button" data-fc-action>按钮文案</button><button class="fc-button medium" data-fc-action>按钮文案</button><button class="fc-button large" data-fc-action>按钮文案</button><button class="fc-button neutral" data-fc-action>次要操作</button><button class="fc-button" disabled>不可用</button></div>`);
add('Input / Text',`<label class="fc-field">设备名称<input placeholder="Dreame X50" aria-label="设备名称"></label><label class="fc-field">不可用<input placeholder="Dreame X50" disabled></label>`);
add('Input / Password',`<label class="fc-field">密码<span class="fc-password"><input type="password" placeholder="输入密码" aria-label="密码" autocomplete="off"><button type="button" data-fc-password aria-label="显示密码" aria-pressed="false">${icon('eye')}</button></span></label>`);
add('Input / OTP',`<label class="fc-field">验证码<input class="fc-otp" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" placeholder="000000" aria-label="六位验证码" autocomplete="one-time-code"></label>`);
add('Input / Select',`<label class="fc-field">国家和地区<select aria-label="国家和地区"><option value="">请选择</option>中国</option><option>United States</option><option>Deutschland</option></select></label>`);
add('Switch / Toggle',`${toggle('关闭')}${toggle('开启',true)}${toggle('不可用',false,true)}`);
add('List / Item',`<div class="fc-list"><div>列表标题</div><label>设置项<span><select aria-label="设置项"><option>默认</option><option>自定义</option></select></span></label>${toggle('开关设置项')}<label>国家和地区<input type="checkbox" aria-label="选择国家和地区"></label><div><span>Dreame X50<small>设备名称</small></span><span>80%</span></div></div>`);
document.addEventListener('click',e=>{const p=e.target.closest('[data-fc-password]');if(p){const input=p.previousElementSibling;input.type=input.type==='password'?'text':'password';p.setAttribute('aria-pressed',String(input.type==='text'));p.setAttribute('aria-label',input.type==='text'?'隐藏密码':'显示密码');}const b=e.target.closest('[data-fc-action]');if(b){b.disabled=true;const label=b.textContent;b.textContent='正在加载';setTimeout(()=>{b.disabled=false;b.textContent=label;toast('演示完成');},700);}});
add('Agreement',`<label class="fc-agreement"><input type="checkbox">我已阅读并同意 <span>用户协议及隐私政策</span></label>`);
add('Step / Indicator',`<div class="fc-steps" role="group" aria-label="步骤">${[1,2,3,4,5].map(n=>`<button data-fc-step="${n}" aria-pressed="${n===1}">${n}/5<span></span></button>`).join('')}</div>`);
add('Navigation / Top Bar',`<div class="fc-topbar"><button data-fc-back aria-label="返回">${icon('arrow-left')}</button><strong>标题文本</strong><button data-fc-refresh aria-label="刷新">${icon('rotate-ccw')}</button></div>`);
add('Dialog / Standard',`<button class="fc-button large" data-fc-dialog>打开弹窗</button><dialog class="fc-dialog"><form method="dialog"><h3>弹窗标题</h3><p>确认当前操作？</p><div><button class="fc-button neutral" value="cancel">取消</button><button class="fc-button" value="confirm">确认</button></div></form></dialog>`);
document.addEventListener('click',e=>{const step=e.target.closest('[data-fc-step]');if(step)step.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===step)));const modal=e.target.closest('[data-fc-dialog]');if(modal)modal.nextElementSibling.showModal();if(e.target.closest('[data-fc-back]'))toast('返回 · 组件演示');if(e.target.closest('[data-fc-refresh]'))toast('已刷新 · 组件演示');});
document.addEventListener('input',e=>{if(e.target.matches('.fc-otp'))e.target.value=e.target.value.replace(/\D/g,'').slice(0,6);});
const originalTonePage=pages.styles;
const bindBeforeCoverTexture=bind;
bind=function(){
 bindBeforeCoverTexture();
 document.querySelectorAll('.tone-gold-cover').forEach((cover,index)=>{
  if(cover.querySelector('canvas'))return;
  const canvas=document.createElement('canvas');canvas.width=900;canvas.height=560;canvas.className='tone-cover-texture';canvas.setAttribute('aria-hidden','true');
  const ctx=canvas.getContext('2d');
  for(let layer=0;layer<6;layer++){
   const y=310+layer*32;
   ctx.beginPath();
   if(index===0){ctx.moveTo(-50,y+110);ctx.bezierCurveTo(210,y-110,430,y-95,950,y+100);}
   else if(index===1){ctx.moveTo(-50,y+50);ctx.bezierCurveTo(220,y+170,610,y-150,950,y-30);}
   else {ctx.moveTo(-50,y-10);ctx.bezierCurveTo(330,y+150,560,y+40,950,y-140);}
   ctx.lineTo(950,610);ctx.lineTo(-50,610);ctx.closePath();ctx.fillStyle='rgba(195,147,99,0.065)';ctx.fill();
  }
  cover.prepend(canvas);
 });
};
pages.styles=()=>{const template=document.createElement('template');template.innerHTML=originalTonePage();const head=template.content.querySelector('.pagehead');const links=document.createElement('div');links.className='tone-reference-links';links.innerHTML=[['glass','Glass','玻璃 UI'],['luminous','Luminous','光影 UI'],['neumorphism','Neumorphism','新拟态 UI风格']].map(([id,title,subtitle],i)=>`<a href="tone-${id}.html"><div class="tone-gold-cover"><span class="tone-cover-eyebrow">UI 调性 / 0${i+1}</span><strong>${title}</strong><span class="tone-cover-subtitle">${subtitle}</span><span class="tone-cover-footer">DREAME UXD DESIGN SYSTEM <span aria-hidden="true">↗</span></span></div></a>`).join('');if(head)head.after(links);else template.content.prepend(links);return template.innerHTML;};
render();
})();
