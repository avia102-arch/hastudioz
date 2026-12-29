/* Several items at once: choosing them by clicks, throwing them away together, locking them, and opening the lock again.
   A locked item stays on the page but cannot be chosen, moved, written in or deleted until it is opened. */
{
const st=window.studio,$=i=>document.getElementById(i),c=st.c,bar=$('fbar');
if(c&&bar){
const ic=d=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,LOCK='M6 11h12v9H6zM9 11V7a3 3 0 0 1 6 0v4',OPEN='M6 11h12v9H6zM9 11V7a3 3 0 0 1 5.800-1',BIN='M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',MANY='M4 4h10v10H4zM18 9h2v11H9v-2M7 9l2 2 3-4';
const btn=(id,i,t,f,cls='')=>{const b=document.createElement('button');b.type='button';b.id=id;b.className=cls;b.innerHTML=ic(i)+`<span>${t}</span>`;b.onclick=f;return b};
const css=document.createElement('style');css.textContent=`#fbar{max-width:calc(100% - 12px);flex-wrap:wrap;justify-content:center}#fbar #fdel{color:#b01a3a!important}#fbar #fdel:hover{color:#fff!important;background:#c4163a!important}#lockbar{position:absolute;left:0;top:0;z-index:4;display:flex;gap:4px;padding:5px;background:#1c1c1c;color:#fff;border-radius:18px;box-shadow:0 6px 22px #2b2f3f47;white-space:nowrap}#lockbar button{display:flex;align-items:center;gap:7px;padding:0 13px;font-size:15px;font-weight:500}#lockbar button:hover{background:#3a3a38}#multi[aria-pressed=true]{background:#ffdcea;color:#b3206a;box-shadow:inset 0 0 0 2px #d4337f}#multi span{font-size:14px;margin-inline-start:6px}#multi{display:flex;align-items:center}@media(max-width:860px){#multi span{display:none}}@media(max-width:620px){#fbar button span,#fbar button{font-size:13px}#fbar button{padding:0 9px}}`;document.head.append(css);
const chosen=()=>c.getActiveObjects().filter(o=>o.name!==undefined||o.type),locked=()=>c.getObjects().filter(o=>o.locked),nice=n=>n===1?'הפריט':n+' פריטים';
const done=t=>{c.requestRenderAll();st.commit();st.sync();st.toast(t)};
const wipe=()=>{const l=chosen();if(!l.length)return;c.discardActiveObject();c.remove(...l);done((l.length===1?'הפריט נמחק':l.length+' פריטים נמחקו')+'. לחיצה על ביטול תחזיר')};
const shut=()=>{const l=chosen();if(!l.length)return;c.discardActiveObject();l.forEach(o=>o.set({locked:true,selectable:false,evented:false}));done((l.length===1?'הפריט ננעל':l.length+' פריטים ננעלו')+'. לחיצה עליו פותחת את הנעילה'.replace('עליו',l.length===1?'עליו':'על אחד מהם'))};
const open=l=>{if(!l.length)return;hide();l.forEach(o=>o.set({locked:false,selectable:true,evented:true}));c.discardActiveObject();c.setActiveObject(l.length>1?new fabric.ActiveSelection(l,{canvas:c}):l[0]);done(l.length===1?'הנעילה נפתחה':`נפתחה הנעילה של ${l.length} פריטים`)};
bar.append(btn('flock',LOCK,'נעילה',shut),btn('fdel',BIN,'מחיקה',wipe));
c.on('after:render',()=>{const n=c.getActiveObjects().length;$('flock').lastChild.textContent=n>1?`נעילת ${n}`:'נעילה';$('fdel').lastChild.textContent=n>1?`מחיקת ${n}`:'מחיקה'});

/* choosing by single clicks: every click adds an item or takes it out */
let multi=false;const mb=btn('multi',MANY,'בחירת כמה',()=>set(!multi));mb.title='בחירת כמה פריטים בלחיצות';mb.setAttribute('aria-pressed','false');$('bar').prepend(mb);
const set=v=>{multi=v;mb.setAttribute('aria-pressed',v);if(v){st.toast('לחצו על כל פריט שרוצים לבחור. לחיצה נוספת מוציאה אותו מהבחירה')}};
const key=c._isSelectionKeyPressed;c._isSelectionKeyPressed=function(e){return multi||key.call(this,e)};
/* in this mode a click on a picture that fills the page counts too, and a click on nothing keeps what was chosen */
let keep=null;c.on('mouse:down:before',()=>{keep=multi?c.getActiveObjects().slice():null});
c.on('mouse:up',e=>{if(multi&&!e.target&&keep?.length&&!c.getActiveObjects().length&&near(e)){const l=keep.filter(o=>o.canvas===c&&!o.locked);if(l.length){c.setActiveObject(l.length>1?new fabric.ActiveSelection(l,{canvas:c}):l[0]);c.requestRenderAll()}}});
st.many=()=>multi;st.pick=o=>{if(!multi)return false;const l=c.getActiveObjects().slice(),k=l.indexOf(o);k<0?l.push(o):l.splice(k,1);c.discardActiveObject();if(l.length)c.setActiveObject(l.length>1?new fabric.ActiveSelection(l,{canvas:c}):l[0]);c.requestRenderAll();st.sync();return true};

/* a click on a locked item offers to open it */
const lb=document.createElement('div');lb.id='lockbar';lb.hidden=true;lb.setAttribute('role','group');lb.setAttribute('aria-label','פריט נעול');lb.append(btn('lopen',OPEN,'פתיחת הנעילה',()=>open([at].filter(Boolean))),btn('lall',OPEN,'פתיחת הכול',()=>open(locked())));$('stage').append(lb);
let at=null,down=null;const hide=()=>{if(!at)return;at=null;lb.hidden=true;c.requestRenderAll()},near=e=>{const p=c.getPointer(e.e,true);return down&&Math.hypot(p.x-down.x,p.y-down.y)<5};
c.on('mouse:down:before',e=>{down=c.getPointer(e.e,true);hide()});
c.on('mouse:up',e=>{if(c.isDrawingMode||st.tab()==='crop'||!near(e))return;const p=c.getPointer(e.e,true),q=c.getPointer(e.e),[W,H]=st.size();if(q.x<0||q.y<0||q.x>W||q.y>H)return;const l=c.getObjects().filter(o=>o.visible&&o.containsPoint(p)),o=l.at(-1);if(!o?.locked||e.target&&!e.target._objects?.includes(o)&&l.includes(e.target)&&!e.target.locked&&l.indexOf(e.target)>l.indexOf(o))return;if(multi)return;c.discardActiveObject();at=o;$('lall').hidden=locked().length<2;lb.hidden=false;c.requestRenderAll()});
c.on('after:render',()=>{if(st.exporting()||!at)return;if(!at.canvas||!at.locked){at=null;lb.hidden=true;return}
 const r=at.getBoundingRect(),x=c.getContext(),k=c.getRetinaScaling(),s=$('stage').getBoundingClientRect(),v=$('view').getBoundingClientRect(),u=c.upperCanvasEl.getBoundingClientRect(),lim=(a,b,z)=>Math.max(b,Math.min(z,a));x.save();x.setTransform(k,0,0,k,0,0);x.strokeStyle='#1c1c1c';x.lineWidth=2;x.setLineDash([7,5]);x.strokeRect(r.left,r.top,r.width,r.height);x.restore();
 lb.style.transform=`translate(${lim(u.left-s.left+r.left+r.width/2-lb.offsetWidth/2,6,s.width-lb.offsetWidth-6)}px,${lim(u.top-s.top+r.top+r.height+10,6,v.bottom-s.top-lb.offsetHeight-6)}px)`});

/* the same from the list of layers */
const row=document.createElement('div');row.className='row';row.id='lkrow';const pb=(id,t,f)=>{const b=document.createElement('button');b.type='button';b.className='btn';b.id=id;b.textContent=t;b.onclick=f;return b};
row.append(pb('lkall','בחירת הכול',()=>{const l=c.getObjects().filter(o=>o.selectable&&o.visible);c.discardActiveObject();if(l.length)c.setActiveObject(l.length>1?new fabric.ActiveSelection(l,{canvas:c}):l[0]);c.requestRenderAll();st.sync()}),pb('lkon','נעילת הנבחרים',shut),pb('lkoff','פתיחת כל הנעולים',()=>open(locked())),pb('lkdel','מחיקת הנבחרים',wipe));$('layers').before(row);
const see=()=>{const n=c.getActiveObjects().length;$('lkon').disabled=$('lkdel').disabled=!n;$('lkoff').disabled=!locked().length;row.hidden=!c.getObjects().length};
['selection:created','selection:updated','selection:cleared'].forEach(n=>c.on(n,()=>setTimeout(see)));const od=st.onDeck;st.onDeck=()=>{od?.();see();if(at&&!c.getObjects().includes(at))hide()};see();
addEventListener('keydown',e=>{if(e.key==='Escape'){hide();if(multi)set(false)}});
}
}
