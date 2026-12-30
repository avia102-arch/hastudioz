/* The site as an app: works from the home screen, and opens without a connection once it was used */
{
const $=i=>document.getElementById(i),mine=matchMedia('(display-mode:standalone)').matches||navigator.standalone;
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
const css=document.createElement('style');css.textContent=`#happ{margin-top:18px;background:#fff;border-radius:22px;box-shadow:0 8px 26px #4a3b2a24;padding:14px 18px;display:flex;align-items:center;gap:14px;flex-wrap:wrap}#happ[hidden]{display:none}#happ img{width:54px;height:54px;border-radius:14px}#happ p{flex:1 1 220px;margin:0;font-size:16px;line-height:1.4}#happ b{font-size:18px}#happ button{padding:0 18px;border-radius:22px;background:#1c1c1c;color:#fff;font-size:15px;font-weight:500}`;document.head.append(css);
const d=document.createElement('div');d.id='happ';d.hidden=true;d.innerHTML='<img src="icon-192.png" alt=""><p><b>הסטודיז כאפליקציה</b><br><span></span></p><button type="button">התקנה</button>';
const ios=/iPhone|iPad/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform),say=t=>d.querySelector('span').textContent=t,b=d.querySelector('button');let ask=null;
addEventListener('load',()=>{$('hgal')?.parentElement.append(d);d.style.order=3;if(ios&&!mine){say('באייפון ובאייפד: פותחים את האתר ב־Safari, לוחצים על כפתור השיתוף ובוחרים "הוספה למסך הבית".');b.hidden=true;d.hidden=false}});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;say('אייקון במסך הבית או בשולחן העבודה, ופתיחה בלחיצה אחת.');d.hidden=false});
b.onclick=async()=>{if(!ask)return;ask.prompt();const r=await ask.userChoice.catch(()=>null);ask=null;if(r?.outcome==='accepted')d.hidden=true};addEventListener('appinstalled',()=>d.hidden=true);
}
