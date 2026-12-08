// Cross-product patterns from the supplied interaction-document synthesis.
navItems.splice(1,0,['styles','UI 风格','palette']);
const templatesNav=navItems.find(n=>n[0]==='templates');if(templatesNav)templatesNav[1]='页面组件';
document.querySelector('nav').innerHTML=navItems.map(([id,t,i])=>`<a href="#${id}">${icon(i)}${t}</a>`).join('');
const themeTabs=()=>active==='styles'?styleTabs():`<div class="toolbar"><div class="segments">${[['light','浅色'],['dark','暗黑']].map(([v,t])=>`<button data-token="${v}" class="${tokenTheme===v?'active':''}">${t}</button>`).join('')}</div></div>`;
const themeVars=()=>tokens.map(t=>`--${t[0].replace('/','-')}:${t[tokenTheme==='dark'?2:1]}`).join(';')+`;--module-icon-filter:${tokenTheme==='dark'?'invert(1)':'none'}`;
const modules=[
 ['设备状态','连接状态 / 电量 / 当前用户','Magic、NS01、NX01、Chrona：插件主页',`<div class="module-line"><strong>个护设备</strong>${icon('bluetooth')}</div><p>已连接 · 电量 86%</p><div class="module-line"><span>当前用户</span><strong>我的档案</strong></div>`],
 ['模式与参数','选择 / 调节 / 应用','共用容器；模式名称、参数边界按设备配置',`<h3>护理模式</h3><div class="modes"><button class="mode active">日常</button><button class="mode">自定义</button></div><label>护理时长 <input type="range" min="5" max="15" value="10" aria-label="模块护理时长"></label><p>5–15 min · 步长 1 min</p>`],
 ['执行控制','待机 / 运行 / 暂停','Chrona：暂停与重置独立；其他设备遵循各自文档',`<div class="module-timer">10:00</div><p>剩余时间 / min</p><div class="module-line"><button class="primary" data-library-action="暂停">${icon('pause')} 暂停</button><button class="secondary" data-library-action="重置">${icon('rotate-ccw')} 重置</button></div>`],
 ['档案与问卷','用户信息 / 单选 / 进度','Magic、NS01：头发档案；Chrona：肤质问卷',`<div class="module-line"><h3>个人档案</h3><span>02 / 05</span></div><p>选择适合你的护理偏好</p><div class="modes"><button class="mode active">舒缓</button><button class="mode">日常</button></div><button class="primary" data-library-action="下一步">下一步</button>`],
 ['报告与推荐','结果摘要 / 推荐 / 应用确认','档案、识别结果与方案关联；应用前确认',`<h3>护理建议</h3><p>根据当前档案推荐</p><div class="module-line"><span>推荐方案</span><strong>日常护理</strong></div><button class="primary" data-library-action="应用方案">应用方案</button>`],
 ['记录摘要','统计 / 趋势 / 记录列表','Chrona：疗程记录；NX01：吹风记录；统计口径分别配置',`<h3>本周记录</h3><div class="module-timer">45 <small>min</small></div><div class="module-bars">${[30,60,45,80,55,70,40].map(h=>`<i style="height:${h}px"></i>`).join('')}</div><p>今天 · 10 min</p>`],
 ['教程入口','封面 / 标题 / 时长','各产品教程与使用引导；返回保持原位置',`<div class="module-media">${icon('play')}</div><h3>设备使用教程</h3><p>操作步骤 · 02:30</p><button class="secondary" data-library-action="查看教程">查看教程</button>`],
 ['设备设置','列表 / 开关 / 更新状态','各产品：提醒、OTA、协议与重置；按能力显示',`<h3>设备设置</h3><label class="module-line">护理提醒<input type="checkbox" class="toggle" checked aria-label="护理提醒"></label><div class="module-line"><span>固件版本</span><span>1.0.0</span></div><div class="module-line"><span>法律信息</span>${icon('circle-help')}</div>`],
 ['异常反馈','离线 / 保留数据 / 重试','设备同步失败时保留当前值，避免误报成功',`<div class="module-media">${icon('bluetooth')}</div><h3>设备连接已断开</h3><p>当前设置已保留</p><button class="primary" data-library-action="重新连接">重新连接</button>`]
];
pages.templates=()=>`<section id="templates" class="module-catalog"><div class="section-title"><h2>页面模块</h2><span>PAGE PATTERNS</span></div>${themeTabs()}<div class="module-grid" style="${themeVars()}">${modules.map(([title,states,source,body],i)=>`<section class="module-entry"><div class="module-caption"><h2>${String(i+1).padStart(2,'0')} / ${title}</h2><p>${states}</p></div><div class="module-preview" data-module-theme="${tokenTheme}">${body}</div><p class="module-source">${source}</p></section>`).join('')}</div><div class="notice">示例数值仅用于模块展示。Magic AI、NS01 三阶段、NX01 理发师模式、Chrona M4 分区属于独立能力，不强行合并为通用模块。</div></section>`;
pages.styles=()=>heading('VISUAL LANGUAGE','UI 风格','以文档中的页面任务为基础，统一层级、材质与操作表达。')+themeTabs()+`<div class="style-overview"><div><h2>${tokenTheme==='dark'?'黑金 · 克制且清晰':'暖白 · 轻盈且有序'}</h2><p>MiSans 字体建立信息层级，金色聚焦关键操作。页面、内容与选项三级表面保持清晰关系。</p><div class="style-palette">${tokens.filter(t=>['surface/page','surface/card','surface/raised','action/fill'].includes(t[0])).map(t=>`<div><i style="background:${t[tokenTheme==='dark'?2:1]}"></i><small>${t[0]}</small></div>`).join('')}</div></div><div class="module-preview" style="${themeVars()}"><h3>护理控制</h3><p>设备已连接</p><div class="module-timer">10:00</div><div class="modes"><button class="mode active">日常</button><button class="mode">自定义</button></div><button class="primary" data-library-action="开始护理">开始护理</button></div></div><table><thead><tr><th>维度</th><th>统一规则</th><th>文档关联</th></tr></thead><tbody>${[
 ['信息层级','状态 → 当前任务 → 参数 → 主操作','插件主页、控制与操作盘'],
 ['字体','MiSans；标题 20/28，正文 16/24，辅助 12/18','统一字号为设计建议'],
 ['色彩','浅色暖白；暗黑中性黑灰；操作统一品牌金','采用你确认的黑金方向'],
 ['布局','4px 基础节奏；手机边距 16，模块间距 24','参数为统一建议，随容器响应'],
 ['图标','24px 图形，至少 44px 触控；选中配合文字','设备操作、状态与设置'],
 ['材质','正文使用稳定表面；透明效果不承担唯一层级','浅色、暗黑参考图'],
 ['反馈','离线、处理中、完成分别表达；重置前确认','各产品连接、执行与设置流程']
 ].map(row=>`<tr>${row.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table><div class="notice">依据：AirStyle Magic、Chrona Ultra、NS01、NX01 交互文档及浅色／暗黑参考图。此处整理跨产品风格；颜色与尺寸是统一建议，产品行为以已确认需求为准。<a href="#templates">查看页面组件 →</a></div>`;
const baseStylePage=pages.styles;
pages.styles=()=>baseStylePage()+`<section class="document-guidance"><div class="section-title"><h2>设计原则</h2><span>通用文档 · 第 2 章</span></div><div class="grid">${[
 ['状态优先','列表与详情直接显示在线、运行、离线和告警；文字、图标与颜色共同表达。'],
 ['一步操作','常用控制直接可达；设备卡片导航与快捷操作分开热区，触控区域至少 44 × 44。'],
 ['克制且一致','一个页面突出一个主要任务；普通成功使用轻提示，避免弹窗打断调节。']
 ].map(([t,d])=>`<article class="tile"><h3>${t}</h3><p>${d}</p></article>`).join('')}</div><div class="section-title"><h2>颜色角色与设备状态</h2></div><table><thead><tr><th>角色</th><th>应用规则</th><th>确认状态</th></tr></thead><tbody>${[
 ['品牌金','主按钮、开启态、选中与进度；金底配深色文字','已按本项目确认方向应用'],
 ['成功 / 警告 / 错误 / 信息','固定业务语义，不能全部替换为装饰金色；浅深主题分别检查','具体色值待品牌确认'],
 ['运行 / 待机 / 离线','运行用金色强调；待机和离线用中性色，离线必须有文字标签','表达规则采用文档第 3 章'],
 ['告警 / 预约','告警说明原因并提供处理入口；预约用标签，不能暗示设备故障','按产品 PRD 确定业务条件']
 ].map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table><div class="section-title"><h2>动效与反馈</h2><span>建议值 · 待评审</span></div><table><tbody><tr><td>开关 / 按压 / 滑块</td><td>150–200ms · ease-out；数值实时更新</td></tr><tr><td>面板展开</td><td>200–250ms · 高度与透明度过渡</td></tr><tr><td>页面转场</td><td>250–300ms · 全端保持一致</td></tr><tr><td>调节下发</td><td>文档建议松手提交；实际提交策略依设备协议确定</td></tr><tr><td>轻提示</td><td>1.5–2 秒；只承载短结果，失败保留上下文及重试入口</td></tr><tr><td>减少动态效果</td><td>跟随系统偏好，降级为直接状态切换</td></tr></tbody></table><div class="section-title"><h2>交付走查</h2></div><div class="notice">正文对比度至少 4.5:1；大号文字与必要控件边界至少 3:1。核查浅深主题、文字换行、44 × 44 触控区域、离线保留、告警文字、加载与失败状态。禁止只靠颜色、彩虹分区、厚重装饰或普通成功弹窗。</div><div class="section-title"><h2>文档采纳与待确认项</h2></div><p>来源：《智能家居 App UI 风格规范（通用版 · 待品牌确认）》v0.1。文档是通用讨论基线，本站仍为 1.0。保留 MiSans、品牌金与黑金主题，不采用蓝／青绿占位色和系统字体方案。字体层级沿用当前规范，14/22 正文、28/36 数值列为紧凑模块建议，不全局覆盖。</p><p>卡片圆角 12–16dp、阴影、语义色与动效参数仍待评审。App 的 dp/sp 与网页 CSS px 分别适配；不能直接视为源稿精确测量。场景、自动化与家庭管理为扩展能力，不代表现有个护产品已支持。</p></section>`;
modules.push(
 ['设备快捷卡','导航 / 快捷开关独立热区','通用文档 6.2、9.1；设备能力按实际产品配置',`<h3>护理设备</h3><p>在线 · 待机</p><label class="module-line">电源<input class="toggle" type="checkbox" aria-label="设备电源"></label><button class="secondary" data-library-action="设备详情">查看详情</button>`],
 ['场景与自动化','条件 / 动作 / 执行','扩展模块 · 文档 9.3；非现有个护能力承诺',`<h3>晚间护理</h3><p>条件：到达预约时间</p><div class="module-line"><span>动作</span><span>发送护理提醒</span></div><button class="primary" data-library-action="执行场景">执行场景</button>`],
 ['无设备空态','说明 / 添加入口','通用文档 9.4；离线与无设备必须区分',`<div class="module-media">${icon('circle-help')}</div><h3>尚未添加设备</h3><p>添加你的第一台护理设备</p><button class="primary" data-library-action="添加设备">添加设备</button>`]
);
const stylesBeforeGlass=pages.styles;
pages.styles=()=>stylesBeforeGlass()+`<section class="glass-guidelines"><div class="section-title"><h2>毛玻璃 · 通透材质</h2><span>Liquid Glass 风格参考</span></div><p>以半透明表面、背景模糊和细腻边缘高光建立浮层关系，沿用 MiSans 与品牌金色。以下为追觅适配建议，不是 Apple 官方参数。</p><div class="glass-scene ${tokenTheme==='dark'?'glass-night':''}"><div class="glass-surface"><div class="module-line"><strong>护理控制</strong><span>已连接</span></div><div class="glass-value">10:00 <small>剩余时间</small></div><div class="glass-segments modes"><button class="mode active">日常护理</button><button class="mode">自定义</button></div><button class="primary" data-library-action="开始护理">开始护理</button></div><div class="glass-dock"><span>${icon('heart')} 护理</span><span>${icon('chart-no-axes-column')} 记录</span><span>${icon('settings')} 设置</span></div></div><table><thead><tr><th>材质维度</th><th>建议基线</th><th>使用边界</th></tr></thead><tbody>${[
 ['浅色表面','白色填充 62%；背景模糊 24px','用于底部导航、浮动工具条和短内容浮层'],
 ['黑金表面','中性黑填充 72%；金色仅用于选中与操作','保持黑灰基底，不引入粉色染色'],
 ['边缘与投影','1px 浅色边缘 + 轻内高光；柔和低透明阴影','不堆叠光晕、不使用重拟物投影'],
 ['文字与控件','正文 ≥ 4.5:1，必要控件边界 ≥ 3:1','在最终背景上验证；复杂背景提高不透明度'],
 ['信息层级','一层材质承载一个操作区域','不叠加多层玻璃；长文、表格和关键告警使用实底'],
 ['性能与降级','不支持背景模糊时使用不透明表面','减少透明效果或低性能设备使用实底版本'],
 ['动效','短暂透明度过渡；避免持续折射与视差','跟随减少动态效果，不掩盖设备指令状态']
 ].map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table><div class="notice">玻璃效果用于层级与背景关联，不能替代状态表达。此预览实现半透明、背景模糊与高光边缘，不模拟系统级实时折射。设计交付需同时提供实底降级样式。</div></section>`;
let styleVariant=tokenTheme;
const standardStyles=pages.styles;
const styleTabs=()=>`<div class="toolbar"><div class="segments">${[['light','浅色'],['dark','暗黑']].map(([v,t])=>`<button data-style="${v}" class="${styleVariant===v?'active':''}">${t}</button>`).join('')}</div></div>`;
pages.styles=()=>styleVariant!=='experience'?standardStyles():heading('VISUAL LANGUAGE','UI 风格','体验 · 暖金环境与通透操作层。')+styleTabs()+`<section class="experience-spec"><h2>材质与表面</h2><p>暖金背景承托内容，半透明操作层与实底信息层保持明确区分。</p><div class="experience-materials"><div class="exp-glass">通透表面<small>白色 16% · 模糊 24px</small></div><div class="exp-solid">信息表面<small>暖白实底 · 深色文字</small></div><div class="exp-gold">操作强调<small>品牌金 · 深色文字</small></div></div><div class="experience-modules">${[['normal','常规','已连接'],['standby','待机','待机中'],['offline','置灰','设备离线']].map(([state,title,status])=>`<section><h3>${title}</h3><div class="exp-control ${state}"><div class="exp-device">${icon('fan')}<strong>护理设备</strong></div><p>${status}</p><div class="exp-reading">10 <small>min</small></div><button class="primary" ${state==='offline'?'disabled':''} data-library-action="开始护理">${icon('play')} 开始护理</button><button class="secondary" data-library-action="${state==='offline'?'连接帮助':'设备详情'}">${state==='offline'?'连接帮助':'设备详情'}</button></div></section>`).join('')}</div></section><table><thead><tr><th>维度</th><th>体验风格规则</th></tr></thead><tbody>${[
['层级','环境背景 → 设备与状态 → 快捷操作；设置与次级入口退后。'],
['材质','半透明层承载短操作；长文、记录和重要信息使用实底。透明度和模糊为建议值。'],
['状态','正常突出操作；待机保留控制；离线明确文字并禁用设备指令，帮助入口可用。'],
['排版','MiSans；数值、单位、状态分别分层，设备卡布局不随状态变化。'],
['边界','体验与浅色、暗黑并列，为探索样式；不改变产品业务逻辑。']
].map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
if(new URLSearchParams(location.search).get('style')==='experience')styleVariant='experience';
const iconNav=navItems.findIndex(n=>n[0]==='request');if(iconNav>=0)navItems.splice(iconNav,1);
document.querySelector('nav').innerHTML=navItems.map(([id,t,i])=>`<a href="#${id}">${icon(i)}${t}</a>`).join('');
const originalIconLibrary=pages.icons;
pages.icons=()=>originalIconLibrary().replace('<div class="icon-grid">','<label class="icon-library-search">搜索图标<input id="icon-library-search" type="search" placeholder="搜索名称或关键词，如风速、fan" aria-label="搜索图标"></label><p id="icon-library-count" role="status"></p><div class="icon-grid">');
pages.request=()=>pages.icons();
const libraryBind=bind;
bind=function(){libraryBind();document.querySelectorAll('[data-style]').forEach(b=>b.onclick=()=>{styleVariant=b.dataset.style;if(styleVariant!=='experience')tokenTheme=styleVariant;render()});const search=document.querySelector('#icon-library-search');if(search)search.oninput=()=>{const q=search.value.trim().toLowerCase();let count=0;document.querySelectorAll('.icon-item').forEach(item=>{const match=item.textContent.toLowerCase().includes(q);item.hidden=!match;if(match)count++});document.querySelector('#icon-library-count').textContent=count?`${count} 个图标`:'没有匹配图标'};document.querySelectorAll('[data-library-action]').forEach(b=>b.onclick=()=>toast(`${b.dataset.libraryAction} · 组件演示，未操作设备`));};
render();
