/* Videos. A video on a page is an ordinary picture (one frame of it) that also carries o.vid:
   u address of the file, d length, a-b the part that plays, t the moment shown while it stands still,
   m muted, v volume 0-100, r speed, l plays again and again.
   Everything that works on pictures works on it; a player swaps the frame for the running video. */
{
const st=window.studio,$=i=>document.getElementById(i),c=st.c,F='video/mp4,video/webm,video/quicktime,video/*',LIMIT=300e6;
const wait=(v,n,ms=9000)=>new Promise((ok,no)=>{const t=setTimeout(()=>no(Error(n)),ms);v.addEventListener(n,()=>{clearTimeout(t);ok()},{once:true});v.addEventListener('error',()=>{clearTimeout(t);no(Error('media'))},{once:true})});
const open=async u=>{const v=document.createElement('video');v.playsInline=true;v.preload='auto';v.muted=true;const m=wait(v,'loadedmetadata');v.src=u;v.load();await m;return v};
const seek=async(v,t)=>{const s=wait(v,'seeked');v.currentTime=t;await s};
const cost=b=>b>1e6?(b/1e6).toFixed(0)+' MB':Math.round(b/1e3)+' KB';
const vids=l=>l.flatMap(o=>o._objects?vids(o._objects):o.vid?[o]:[]);
/* a clip from a file as a page of its own, cut to a length that suits a film */
st.vidOpen=open;st.vidSeek=seek;st.vidsOf=vids;
st.clip=async(f,max)=>{const d=JSON.parse(await st.photo(f)),o=d.j.objects[0];if(o.vid&&max&&o.vid.d>max)Object.assign(o.vid,{b:max});return d};
st.hasVid=s=>s.includes('"vid":{');

st.vid={
 is:f=>/^video\//.test(f.type)||/\.(mp4|webm|mov|m4v)$/i.test(f.name||''),
 /* a chosen file becomes a picture with the video behind it */
 async read(f){if(f.size>LIMIT)throw Error('size');st.toast('פותח את הסרטון…');const b=/^video\/(?!quicktime)/.test(f.type)?f:new Blob([f],{type:'video/mp4'}),u=st.reg(b);
  try{const v=await open(u);if(!v.videoWidth)throw Error('media');if(!isFinite(v.duration)){v.currentTime=1e7;await wait(v,'seeked').catch(()=>{})}const d=v.duration;if(!isFinite(d)||d<=0)throw Error('media');await seek(v,Math.min(1,d*.1));
   const k=Math.min(1,1920/Math.max(v.videoWidth,v.videoHeight)),q=document.createElement('canvas');q.width=Math.round(v.videoWidth*k/2)*2;q.height=Math.round(v.videoHeight*k/2)*2;q.getContext('2d').drawImage(v,0,0,q.width,q.height);v.removeAttribute('src');v.load();
   const o=await st.imgFrom(await new Promise((y,n)=>q.toBlob(x=>x?y(x):n(Error('blob')),'image/jpeg',.92)),f.name||'סרטון');o.vid={u,d:+d.toFixed(2),a:0,b:+d.toFixed(2),t:+Math.min(1,d*.1).toFixed(2),m:false,v:100,r:1,l:false};return o}
  catch(e){st.unreg(u);throw e}},
 why:e=>e?.message==='size'?`הסרטון גדול מדי. אפשר להעלות עד ${cost(LIMIT)}`:'הדפדפן לא מצליח לפתוח את הסרטון. נסו קובץ MP4',
 /* the running videos of one item, for a player */
 async bind(item){const out=[];for(const o of vids([item]))try{const V=o.vid,v=await open(V.u),q=document.createElement('canvas'),e=o._originalElement||o._element;q.width=e.naturalWidth||e.width;q.height=e.naturalHeight||e.height;const x=q.getContext('2d');x.drawImage(e,0,0,q.width,q.height);await seek(v,V.a||0).then(()=>x.drawImage(v,0,0,q.width,q.height)).catch(()=>{});v.muted=!!V.m;v.volume=(V.v??100)/100;v.defaultPlaybackRate=v.playbackRate=V.r||1;
   const own=o.filters?.length?o.filters:null;let on=false,once=false;const end=()=>Math.min(V.b||V.d,v.duration||1e9);
   out.push({v,base:V.a||0,rate:V.r||1,muted:!!V.m,vol:(V.v??100)/100,get idle(){return!on},get live(){return on&&!v.paused},get done(){return!on||once},
    go(){if(on)return;on=true;v.play().catch(()=>{v.muted=true;v.play().catch(()=>{once=true})})},
    off(){v.pause()},reset(){v.pause();on=once=false;if(Math.abs(v.currentTime-(V.a||0))>.04)v.currentTime=V.a||0},
    get time(){return v.currentTime},set time(t){v.currentTime=t},
    draw(){if(v.readyState<2)return;if(on&&!once|| V.l){if(v.ended||v.currentTime>=end()-.03){once=true;if(V.l){v.currentTime=V.a||0;v.play().catch(()=>{})}else v.pause()}}x.drawImage(v,0,0,q.width,q.height);if(own){o._originalElement=q;if(!o._run){o._element=q;o._run=true}fabric.filterBackend?.evictCachesForKey?.(o.cacheKey);o.applyFilters()}else o._element=o._originalElement=q;for(let g=o;g;g=g.group)g.dirty=true}})}catch(e){}return out}
};

/* choosing files */
const inp=document.createElement('input');inp.type='file';inp.accept=F;inp.multiple=true;inp.hidden=true;inp.id='fileVid';document.body.append(inp);
let start=false;inp.onchange=async()=>{const l=[...inp.files];inp.value='';if(!l.length)return;if(start){start=false;await st.fresh('סרטון');st.entered?.();await st.openFile(l[0]);st.go('video');if(l.length>1)await st.addFiles(l.slice(1))}else await st.addFiles(l)};
st.pickVid=nu=>{start=!!nu;inp.click()};
['fileOpen','fileAdd','dkfile'].forEach(i=>{const e=$(i);if(e)e.accept='image/*,'+F});
const btn=(t,f,cls='btn')=>{const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=t;b.onclick=f;return b};
if($('dkphs')){const b=btn('סרטון מהמחשב',()=>st.pickVid());b.id='dkvid';$('dkphs').parentElement.after(b)}

/* the editing tool */
const css=document.createElement('style');css.textContent=`#vset{display:grid;gap:12px}#vset .tm{display:flex;justify-content:space-between;font-size:15px}#vset .tm b{direction:ltr;font-weight:500}#vset input[type=range]{width:100%}#vset label.t{display:grid;gap:2px}#fplay,#vplay{font-weight:700}#vbar{position:relative;height:58px;border-radius:12px;overflow:hidden;background:var(--line);direction:ltr;cursor:pointer;touch-action:none}#vbar canvas{display:block;width:100%;height:100%}#vbar i{position:absolute;top:0;bottom:0;background:#1c1c1cb0;pointer-events:none}#vbar u{position:absolute;top:0;bottom:0;width:4px;margin-left:-2px;background:#fff;box-shadow:0 0 0 1.5px #d4337f;border-radius:2px;pointer-events:none}`;document.head.append(css);
const sec=document.querySelector('#panel [data-t=video]'),top=document.createElement('div');top.style.cssText='display:grid;gap:12px';top.append(btn('הוספת סרטון',()=>st.pickVid(),'btn go'));top.firstChild.id='addvid';
const all=btn('▶ ניגון כל הקטעים',()=>st.run(st.deck().list,0,false,n=>st.goPage(n),true));all.id='vall';top.append(all);top.insertAdjacentHTML('beforeend','<p id="vnone">בחרו סרטון בדף כדי לערוך אותו, או הוסיפו סרטון מהמחשב.</p>');sec.append(top);
const s=document.createElement('div');s.id='vset';s.hidden=true;s.innerHTML=`<button type="button" class="btn go" id="vplay">▶ ניגון</button>
<h3>קיצור וחלוקה</h3><div id="vbar"><canvas width="520" height="116"></canvas><i id="vl" style="left:0"></i><i id="vr" style="right:0"></i><u id="vh"></u></div><label class="t"><span class="tm"><span>הרגע שמוצג</span><b id="vt-t"></b></span><input type="range" id="vt" min="0" step="0.05" dir="ltr"></label>
<div class="row"><button type="button" class="btn" id="vb1">סיום כאן</button><button type="button" class="btn" id="va1">התחלה כאן</button></div><div class="row"><button type="button" class="btn" id="vcut">חלוקה לשניים כאן</button><button type="button" class="btn" id="vfull">כל האורך</button></div><p id="vlen"></p><button type="button" class="btn" id="vnext">הוספת סרטון כקטע הבא</button>
<h3>מהירות</h3><div class="row chips" id="vsp" role="group" aria-label="מהירות">${[.5,.75,1,1.25,1.5,2].map(r=>`<button type="button" class="btn" data-r="${r}">${r===1?'רגילה':r+'×'}</button>`).join('')}</div>
<h3>קול</h3><label class="ck"><input type="checkbox" id="vsnd">עם הקול של הסרטון</label><label class="t"><span class="tm"><span>עוצמה</span><b id="vv-t"></b></span><input type="range" id="vv" min="0" max="100"></label><button type="button" class="btn" id="vmus">הוספת מוזיקה</button><label class="ck"><input type="checkbox" id="vloop">ניגון חוזר</label>
<h3>מראה</h3><div class="row"><button type="button" class="btn" id="vfx">פילטרים וכוונון</button><button type="button" class="btn" id="vcrop">חיתוך התמונה</button></div><button type="button" class="btn" id="vpic">שמירת הרגע כתמונה</button>`;sec.append(s);
const clock=t=>`${Math.floor(t/60)}:${(t%60).toFixed(1).padStart(4,'0')}`,cur=()=>{const o=st.one();return o?.vid?o:null},lim=(x,a,b)=>Math.max(a,Math.min(b,x)),r2=x=>+x.toFixed(2);
st.vidFrame=async(V,t,w)=>{const v=await open(V.u),k=w/v.videoWidth,q=document.createElement('canvas');await seek(v,Math.max(0,Math.min(t,V.d-.03)));q.width=Math.round(v.videoWidth*k);q.height=Math.round(v.videoHeight*k);q.getContext('2d').drawImage(v,0,0,q.width,q.height);v.removeAttribute('src');v.load();return q};
let strip='';
/* eight moments along the file, drawn once for every file */
const film=async V=>{if(strip===V.u)return;const u=strip=V.u,q=s.querySelector('#vbar canvas'),x=q.getContext('2d');x.clearRect(0,0,q.width,q.height);try{const v=await open(u),w=q.width/8;for(let i=0;i<8;i++){await seek(v,V.d*(i+.5)/8);if(strip!==u)return;const k=Math.max(w/v.videoWidth,q.height/v.videoHeight),a=v.videoWidth*k,b=v.videoHeight*k;x.save();x.beginPath();x.rect(i*w,0,w,q.height);x.clip();x.drawImage(v,i*w+(w-a)/2,(q.height-b)/2,a,b);x.restore()}}catch(e){}};
const now=o=>lim(o.vid.t??o.vid.a,0,o.vid.d);
const show=()=>{const o=cur(),n=st.deck().list.length;all.hidden=n<2;s.hidden=!o;$('vnone').hidden=!!o;if(!o)return;const V=o.vid,t=now(o);if(st.tab()==='video')film(V);$('vsnd').checked=!V.m;$('vloop').checked=!!V.l;$('vv').value=V.v??100;$('vv-t').textContent=(V.v??100)+'%';$('vv').disabled=!!V.m;$('vt').max=V.d;$('vt').value=t;$('vt-t').textContent=clock(t);$('vl').style.width=V.a/V.d*100+'%';$('vr').style.width=(1-V.b/V.d)*100+'%';$('vh').style.left=t/V.d*100+'%';const r=V.r||1;[...$('vsp').children].forEach(b=>{const on=+b.dataset.r===r;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});$('vlen').textContent=`ינוגנו ${((V.b-V.a)/r).toFixed(1)} שניות, מתוך קובץ של ${V.d.toFixed(1)}.`;$('vcut').disabled=t<V.a+.2||t>V.b-.2;$('vb1').disabled=t<V.a+.2;$('va1').disabled=t>V.b-.2};
const set=(p,done)=>{const o=cur();if(o){o.vid={...o.vid,...p};show();if(done)st.commit()}};
/* moving along the file shows the moment on the page itself */
let sv=null,want=null,busy=false;const put=(o,e)=>{o._originalElement=o._element=e;fabric.filterBackend?.evictCachesForKey?.(o.cacheKey);if(o.filters?.length)o.applyFilters();o.dirty=true;c.requestRenderAll()};
const frameAt=async(o,t)=>{const V=o.vid;if(sv?.u!==V.u)sv={u:V.u,v:await open(V.u)};const v=sv.v,e=o._originalElement||o._element,q=document.createElement('canvas');q.width=e.naturalWidth||e.width;q.height=e.naturalHeight||e.height;await seek(v,Math.min(t,V.d-.03));q.getContext('2d').drawImage(v,0,0,q.width,q.height);return q};
const work=async()=>{if(busy)return;busy=true;try{while(want){const{o,t,done}=want;want=null;const q=await frameAt(o,t);if(!o.canvas)break;put(o,q);if(done&&!want){const u=st.reg(await st.toBlob(q,'image/jpeg',.92)),i=await st.elOf(u);if(want||!o.canvas)continue;put(o,i);st.commit();show()}}}catch(e){}finally{busy=false}};
const scrub=(t,done)=>{const o=cur();if(!o)return;t=r2(lim(t,0,o.vid.d));set({t});want={o,t,done};work()};
$('vt').oninput=e=>scrub(+e.target.value);$('vt').onchange=e=>scrub(+e.target.value,true);
{const b=$('vbar'),at=(e,done)=>{const o=cur(),r=b.getBoundingClientRect();if(o)scrub((e.clientX-r.left)/r.width*o.vid.d,done)};let on=false;b.onpointerdown=e=>{on=true;b.setPointerCapture(e.pointerId);at(e)};b.onpointermove=e=>on&&at(e);b.onpointerup=e=>{if(on){on=false;at(e,true)}};b.onpointercancel=()=>on=false}
$('va1').onclick=()=>{const o=cur();if(o)set({a:now(o)},true)};$('vb1').onclick=()=>{const o=cur();if(o)set({b:now(o)},true)};$('vfull').onclick=()=>{const o=cur();if(o)set({a:0,b:o.vid.d},true)};
$('vsnd').onchange=e=>set({m:!e.target.checked},true);$('vloop').onchange=e=>set({l:e.target.checked},true);$('vv').oninput=e=>set({v:+e.target.value});$('vv').onchange=()=>st.commit();$('vsp').onclick=e=>{const r=+e.target.dataset.r;if(r)set({r},true)};
$('vmus').onclick=()=>st.go('sound');$('vfx').onclick=()=>st.go('image');$('vcrop').onclick=()=>st.go('crop');
$('vpic').onclick=async()=>{const o=cur();if(!o)return;try{await st.save('תמונה מהסרטון.png',await st.toBlob(await frameAt(o,now(o)),'image/png'),'תמונה מהסרטון')}catch(e){if(e?.code!=='declined')st.toast('התמונה לא נשמרה. נסו שוב')}};
/* parts of a film are pages one after the other, so they are ordered and removed in the strip under the page */
let hold=false;const once=f=>async()=>{if(hold)return;hold=true;try{await f()}catch(e){st.toast('הפעולה לא הצליחה. נסו שוב')}finally{hold=false}};
st.vcut=t0=>once(async()=>{const o=t0===undefined?cur():c.getObjects().find(x=>x.vid);if(!o)return;const t=t0??now(o),k=c.getObjects().indexOf(o);if(k<0)return st.toast('הסרטון מחובר לפריטים אחרים. לחצו קודם על פירוק');st.commit();const q=await frameAt(o,t),u=st.reg(await st.toBlob(q,'image/jpeg',.92)),{list,i}=st.deck(),A=JSON.parse(list[i]),B=JSON.parse(list[i]);A.j.objects[k].vid.b=t;Object.assign(B.j.objects[k],{src:u});Object.assign(B.j.objects[k].vid,{a:t,t});B.j.objects.forEach(x=>x.anim=null);delete B.say;if(B.ex)delete B.ex.tr;const l=list.slice();l.splice(i,1,JSON.stringify(A),JSON.stringify(B));await st.setDeck(l,i+1,'חלוקת הסרטון');const n=c.getObjects()[k];if(n){c.setActiveObject(n);c.requestRenderAll()}show();st.toast('הסרטון חולק לשני קטעים. אפשר לגרור, למחוק ולערוך כל קטע בפס שמתחת לדף')})();$('vcut').onclick=()=>st.vcut();
const nx=document.createElement('input');nx.type='file';nx.accept=F;nx.multiple=true;nx.hidden=true;nx.id='fileNext';document.body.append(nx);$('vnext').onclick=()=>nx.click();
nx.onchange=async()=>{const l=[...nx.files];nx.value='';if(!l.length)return;await once(async()=>{const n=[];for(const f of l)try{n.push(await st.photo(f))}catch(e){st.toast(st.vid.why(e))}if(!n.length)return;const{list,i}=st.deck(),k=list.slice();k.splice(i+1,0,...n);await st.setDeck(k,i+1,'הוספת קטע');const o=c.getObjects().find(x=>x.vid);if(o){c.setActiveObject(o);c.requestRenderAll()}show();st.toast('הקטע נוסף')})()};
['selection:created','selection:updated','selection:cleared'].forEach(n=>c.on(n,()=>setTimeout(show)));const od=st.onDeck;st.onDeck=()=>{od?.();show();down()};
/* playing on the page, from the bar beside the video or from its settings */
const fp=btn('▶ ניגון',()=>st.toggle?.(),'');fp.id='fplay';fp.hidden=true;$('fbar').prepend(fp);$('vplay').onclick=()=>st.toggle?.();
st.onLive=on=>{fp.textContent=$('vplay').textContent=on?'◼ עצירה':'▶ ניגון';const a=$('auplay');if(a)a.textContent=on?'◼ עצירה':'▶ ניגון עם העיצוב'};
/* a mark on every video, so it is told apart from a picture */
c.on('after:render',()=>{fp.hidden=!c.getActiveObject()?.vid;if(st.exporting())return;const x=c.getContext(),T=c.viewportTransform;x.save();x.setTransform(1,0,0,1,0,0);const r=c.getRetinaScaling();for(const o of vids(c.getObjects())){if(!o.visible)continue;const m=fabric.util.transformPoint(new fabric.Point(0,0),fabric.util.multiplyTransformMatrices(T,o.calcTransformMatrix())),R=22*r;x.fillStyle='#1c1c1cc9';x.beginPath();x.arc(m.x*r,m.y*r,R,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(m.x*r-R*.3,m.y*r-R*.45);x.lineTo(m.x*r+R*.5,m.y*r);x.lineTo(m.x*r-R*.3,m.y*r+R*.45);x.fill()}x.restore()});
/* download as a video, for a design that is not a presentation too */
const dv=document.createElement('div');dv.id='dlvid';dv.hidden=true;dv.innerHTML='<p style="margin:0 0 8px">יש כאן סרטון או צליל. הקובץ שלמטה הוא תמונה אחת בלבד.</p>';const go=btn('הורדה כסרטון',async()=>{await st.video(go,st.deck().list)},'btn go');go.style.width='100%';dv.append(go);$('dh').after(dv);$('export').addEventListener('click',()=>down(),true);
const down=()=>{dv.hidden=!st.tracks().length&&!st.deck().list.some(st.hasVid)};
}
