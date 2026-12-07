// Proposed values; rendered reference images are not exact source measurements.
tokens.splice(0,tokens.length,
 ['surface/page','#F7F6F2','#121212','页面背景'],
 ['surface/card','#FFFFFF','#202020','内容表面'],
 ['surface/raised','#E9E5DE','#303030','选项与浮层'],
 ['text/primary','#29251F','#F5F5F5','主要文字'],
 ['text/secondary','#665D50','#C7C7C7','次要文字'],
 ['text/muted','#756D61','#A3A3A3','辅助文字'],
 ['border/default','#D7D0C4','#707070','表面边界'],
 ['accent/primary','#8C7045','#D5BA89','品牌金色强调'],
 ['action/fill','#C5B18B','#D5BA89','金色操作填充']);
const originalColors=pages.colors;
pages.colors=()=>originalColors()+`<section class="notice"><h3>主题规则</h3><p>浅色使用暖白背景与香槟金操作色；深色使用中性黑灰背景与品牌金色。文字色样表示文字颜色，不代表控件背景。色值为规范建议值，透明材质需在实际背景上验证。</p></section>`;
if(new URLSearchParams(location.search).get('preview')==='dark')tokenTheme='dark';
render();
