/* Loaded first. Fills in what older browsers lack, and keeps a short list of faults, in this browser only,
   for the check in quick.js. A fault in one tool must never take the rest of the site down with it. */
{
const def=(o,k,f)=>{if(!o[k])Object.defineProperty(o,k,{value:f,configurable:true,writable:true})},at=function(i){i=Math.trunc(i)||0;return this[i<0?this.length+i:i]};
def(Array.prototype,'at',at);def(String.prototype,'at',at);
if(!Array.prototype.findLast)def(Array.prototype,'findLast',function(f){for(let i=this.length-1;i>=0;i--)if(f(this[i],i,this))return this[i]});
if(window.AbortSignal&&!AbortSignal.timeout)AbortSignal.timeout=ms=>{const a=new AbortController();setTimeout(()=>a.abort(),ms);return a.signal};
const P=CanvasRenderingContext2D.prototype;
def(P,'roundRect',function(x,y,w,h,r=0){const[a,b=a,c=a,d=b]=[].concat(r).map(v=>Math.min(Math.abs(v?.x??v)||0,Math.abs(w)/2,Math.abs(h)/2));this.moveTo(x+a,y);this.lineTo(x+w-b,y);this.quadraticCurveTo(x+w,y,x+w,y+b);this.lineTo(x+w,y+h-c);this.quadraticCurveTo(x+w,y+h,x+w-c,y+h);this.lineTo(x+d,y+h);this.quadraticCurveTo(x,y+h,x,y+h-d);this.lineTo(x,y+a);this.quadraticCurveTo(x,y,x+a,y);this.closePath()});
/* Safari has no blur on a canvas. The item is painted aside, made small in steps, and painted back large */
if(!('filter'in P)){window.NO_FILTER=true;const KEY=Symbol(),raw={};Object.defineProperty(P,'filter',{configurable:true,get(){return this[KEY]||'none'},set(v){this[KEY]=String(v)}});
 const PASS=['fillStyle','strokeStyle','lineWidth','lineCap','lineJoin','miterLimit','font','textAlign','textBaseline','direction'];
 for(const k of['fill','stroke','fillRect','strokeRect','fillText','strokeText','drawImage']){raw[k]=P[k];P[k]=function(...a){const m=/blur\(([\d.]+)px\)/.exec(this[KEY]||''),r=m?+m[1]:0,C=this.canvas,W=C.width,H=C.height,path=k==='fill'||k==='stroke';
  /* a path that lives in the context itself cannot be copied aside, so it is painted sharp */
  if(r<.6||!W||!H||path&&!(a[0]instanceof Path2D))return raw[k].apply(this,a);
  const t=document.createElement('canvas');t.width=W;t.height=H;const x=t.getContext('2d');PASS.forEach(p=>{try{x[p]=this[p]}catch(e){}});x.setTransform(this.getTransform());raw[k].apply(x,a);
  let s=t,n=Math.max(0,Math.round(Math.log2(r*1.3)));const sz=[];for(let i=0;i<n&&Math.min(s.width,s.height)>4;i++){const q=document.createElement('canvas');sz.push([s.width,s.height]);q.width=Math.max(2,s.width>>1);q.height=Math.max(2,s.height>>1);raw.drawImage.call(q.getContext('2d'),s,0,0,q.width,q.height);s=q}
  while(sz.length>1){const[w,h]=sz.pop(),q=document.createElement('canvas');q.width=w;q.height=h;const y=q.getContext('2d');y.imageSmoothingQuality='high';raw.drawImage.call(y,s,0,0,w,h);s=q}
  this.save();this.setTransform(1,0,0,1,0,0);this.shadowColor='transparent';raw.drawImage.call(this,s,0,0,W,H);this.restore()}}}
/* faults */
const log=[];window.FAULTS=log;let last=0,used=0;['pointerdown','keydown'].forEach(n=>addEventListener(n,()=>used=Date.now(),true));
const note=(m,w)=>{m=String(m||'').slice(0,200);if(!m||/ResizeObserver|AbortError|aborted|Script error|play\(\) request|NotAllowedError/i.test(m))return;const o=log.find(x=>x.m===m);if(o){o.n++;return}log.push({m,w,n:1,t:Date.now()});if(log.length>20)log.shift();const n=Date.now();if(n-used<4000&&n-last>30000){last=n;window.studio?.toast?.('משהו לא עבד. העיצוב שלכם שמור, ואפשר לנסות שוב')}};
addEventListener('error',e=>{const t=e.target;if(t&&t!==window){if(t.tagName==='SCRIPT'&&t.src&&!t.dataset.late&&document.readyState!=='complete'){log.push({m:'לא נטען: '+t.src.split('/').pop(),w:'',n:1,t:Date.now()});addEventListener('load',lost,{once:true})}return}note(e.message,(e.filename||'').split('/').pop()+':'+e.lineno)},true);
addEventListener('unhandledrejection',e=>note(e.reason?.message||e.reason?.name||e.reason?.code||'',(e.reason?.stack||'').split('\n')[1]?.trim().slice(-60)||''));
const lost=()=>{if(document.getElementById('lost'))return;const d=document.createElement('div');d.id='lost';d.setAttribute('role','alert');d.style.cssText='position:fixed;inset:auto 12px 12px;z-index:90;background:#1c1c1c;color:#fff;border-radius:16px;padding:12px 16px;display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;font-size:16px';d.innerHTML='<span>חלק מהאתר לא נטען. בדקו את החיבור לאינטרנט.</span><button type="button" style="background:#fff;color:#1c1c1c;border-radius:12px;padding:0 18px;min-height:44px">טעינה מחדש</button>';d.lastChild.onclick=()=>location.reload();document.body.append(d)};
}
