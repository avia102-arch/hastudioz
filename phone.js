/* On a phone the tool panel is a sheet: a handle makes it small, regular or tall, and a second tap on a tool folds it */
{
const st=window.studio,$=i=>document.getElementById(i),mq=matchMedia('(max-width:620px)'),p=$('panel'),rail=$('rail'),app=$('app');
const css=document.createElement('style');css.textContent=`#grab{display:none}@media(max-width:620px){#app{height:100dvh;grid-template-rows:auto minmax(0,1fr) var(--sheet,40%) auto!important;transition:grid-template-rows .2s}#app[data-sheet="0"]{--sheet:0px}#app[data-sheet="2"]{--sheet:60%}#panel{position:relative;padding-top:34px!important;overscroll-behavior:contain;box-shadow:0 -6px 24px #4a3b2a24!important}#app[data-sheet="0"] #panel{visibility:hidden;padding:0!important;min-height:0;overflow:hidden}
#grab{display:grid;place-items:center;position:absolute;z-index:3;left:50%;transform:translateX(-50%);bottom:-14px;width:84px;height:30px;min-height:0;padding:0;border-radius:15px;background:#fff;box-shadow:0 3px 12px #4a3b2a3d}#grab::before{content:"";width:34px;height:5px;border-radius:3px;background:#b8ad9b}#grab::after{content:"";position:absolute;inset:-9px -10px}#app[data-sheet="0"] #grab{bottom:2px}
#rail{scrollbar-width:none;scroll-snap-type:x proximity;padding-bottom:max(4px,env(safe-area-inset-bottom))!important}#rail button{flex:0 0 62px!important;min-height:56px!important;font-size:12px;white-space:nowrap;letter-spacing:-.02em;scroll-snap-align:center}#rail svg.i{width:30px;height:30px}
#bar{overflow-x:auto;scrollbar-width:none;gap:0!important;margin-bottom:16px!important}#bar>*{flex:none}#bar button{min-width:44px;min-height:44px}#app[data-sheet="0"] #bar{margin-bottom:34px!important}
#panel .g3{grid-template-columns:repeat(3,minmax(0,1fr))}#panel input:not([type=range]):not([type=color]):not([type=checkbox]):not([type=radio]),#panel textarea,#panel select{font-size:16px}#panel input[type=range]{height:34px}#panel .sw button,#panel .sw input[type=color]{min-width:40px;min-height:40px}
#hstart button:last-child{grid-column:1/-1}body:has(#home:not([hidden])) #bot{top:auto;bottom:16px}#toast{bottom:92px}#stage{padding-bottom:0}}`;document.head.append(css);
const g=document.createElement('button');g.type='button';g.id='grab';$('stage').append(g);let y0=null;
const set=v=>{app.dataset.sheet=v;g.setAttribute('aria-label',['פתיחת האפשרויות','הגדלת האפשרויות','הקטנת האפשרויות'][v])},now=()=>+(app.dataset.sheet??1);set(1);
g.onclick=()=>{if(y0==='moved'){y0=null;return}set([1,2,1][now()])};
g.onpointerdown=e=>{y0=e.clientY;g.setPointerCapture(e.pointerId)};g.onpointerup=e=>{if(typeof y0!=='number')return;const d=e.clientY-y0;y0=null;if(Math.abs(d)>24){y0='moved';set(Math.max(0,Math.min(2,now()+(d<0?1:-1))));setTimeout(()=>y0=null,60)}};g.style.touchAction='none';
/* runs before the tool opens, so that it still knows which one was open */
rail.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!mq.matches)return;if(b.dataset.tab===st.tab()){set(now()?0:1)}else{if(!now())set(1);b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}},true);
}
