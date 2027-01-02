/* Text styling: ready styles, effects, curved text, letter spacing, strike, lists and copying a look.
   Effects are drawn on the fly from o.fx = {n: name, s: strength 0-100, k: effect colour}; the text keeps its own colour. */
{
const st=window.studio,$=i=>document.getElementById(i),TB=window.fabric?.Textbox.prototype;
if(st?.mkText&&TB){
const {c,mkText,fontUp,place,each,one,commit,sync,range,swatch,setR,toast}=st;
const base={r:TB._render,i:TB.initDimensions,d:TB._getCacheCanvasDimensions,b:TB._renderTextLinesBackground};
const LS='letterSpacing' in CanvasRenderingContext2D.prototype;
TB._getWidthOfCharSpacing=function(){return LS?this.fontSize*(this.ls||0)/1000:0};
/* letters in the order the eye meets them from the left, so Hebrew, numbers and English all read right on a curve */
const units=(t,rtl)=>{const M={'(':')',')':'(','[':']',']':'['};if(rtl)return(t.match(/[A-Za-z0-9](?:[A-Za-z0-9.,:\/-]*[A-Za-z0-9%])?|\P{M}\p{M}*/gu)||[]).reverse().flatMap(r=>/^[A-Za-z0-9]/.test(r)?[...r]:[M[r]||r]);
 return(t.match(/[\u05d0-\u05ea](?:[\u0590-\u05ff ]*[\u05d0-\u05ea])?|\P{M}\p{M}*/gu)||[]).flatMap(r=>/^[\u05d0-\u05ea]./.test(r)?(r.match(/\P{M}\p{M}*/gu)||[]).reverse():[r])};
const mx=document.createElement('canvas').getContext('2d');
const arc=o=>{mx.save();o._setTextStyles(mx);const s=o.fontSize,u=units(o.text.replace(/\s*\n\s*/g,' '),o.direction==='rtl'),w=u.map(q=>mx.measureText(q).width+s*(o.ls||0)/1000);mx.restore();
 const T=w.reduce((a,b)=>a+b,0)||1,A=Math.abs(o.curve)/100*1.9*Math.PI,R=T/A,up=o.curve>0,Ro=R+s*(up?.85:.28),Ri=Math.max(0,R-s*(up?.28:.85)),h=A/2,bot=h>Math.PI/2?-Ro*Math.cos(h):-Ri*Math.cos(h),H=bot+Ro;
 return{u,w,T,A,R,up,h:H,w2:2*(h>Math.PI/2?Ro:Ro*Math.sin(h)),cy:(up?1:-1)*(Ro-H/2)}};
TB.initDimensions=function(){base.i.call(this);this._arc=null;if(this.curve&&this.text){const g=this._arc=arc(this);this.width=g.w2;this.height=g.h}};
TB._getCacheCanvasDimensions=function(){const d=base.d.call(this);if(this.fx||this.curve){d.width+=this.fontSize*d.zoomX;d.height+=this.fontSize*d.zoomY}return d};
const drawArc=(o,x)=>{const g=o._arc;o._setTextStyles(x);x.textAlign='left';x.direction='ltr';let p=-g.A/2;const go=k=>{let p=-g.A/2;g.u.forEach((q,i)=>{const a=g.w[i]/g.R,t=p+a/2;p+=a;x.save();x.translate(0,g.cy);x.rotate(g.up?t:-t);x.translate(-g.w[i]/2,g.up?-g.R:g.R);x[k](q,0,0);x.restore()})};if(o.stroke&&o.strokeWidth)go('strokeText');if(o.fill&&o.fill!=='transparent')go('fillText')};
/* letters in a changing colour: the letters are cut out of a sheet painted with the colours, so curves and effects work too */
const isG=v=>!!v?.colorStops,ink=v=>isG(v)?st.hex(v):v;
const sheet=(o,x,g,p)=>{const C=x.canvas,t=document.createElement('canvas');t.width=C.width;t.height=C.height;const y=t.getContext('2d');y.setTransform(x.getTransform());const own={};for(const k in p)own[k]=o[k];Object.assign(o,p);solid(o,y);Object.assign(o,own);let w=o.width,at=-w/2;if(!o._arc&&o._textLines){/* the colours run over the letters, not over the empty sides of the box */const n=Math.min(w,Math.max(1,...o._textLines.map((_,i)=>o.getLineWidth(i))));at=o.textAlign==='left'?-w/2:o.textAlign==='center'?-n/2:/justify/.test(o.textAlign)?-w/2:w/2-n;if(!/justify/.test(o.textAlign))w=n}const h=o.height,m=g.gradientUnits==='percentage',q=g.coords,X=v=>at+(m?v*w:v),Y=v=>-h/2+(m?v*h:v),f=g.type==='radial'?y.createRadialGradient(X(q.x1),Y(q.y1),0,X(q.x2),Y(q.y2),m?q.r2*Math.max(w,h):q.r2):y.createLinearGradient(X(q.x1),Y(q.y1),X(q.x2),Y(q.y2));g.colorStops.forEach(s=>f.addColorStop(Math.max(0,Math.min(1,s.offset)),s.color));y.globalCompositeOperation='source-in';y.fillStyle=f;const s=o.fontSize*3+w+h;y.fillRect(-s,-s,2*s,2*s);x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(t,0,0);x.restore()};
const plain=(o,x)=>{if(!isG(o.fill)&&!isG(o.stroke))return solid(o,x);const none={textBackgroundColor:'',underline:false,linethrough:false},put=p=>{const own={};for(const k in p)own[k]=o[k];Object.assign(o,p);solid(o,x);Object.assign(o,own)},F={textBackgroundColor:'',stroke:null,strokeWidth:0},S={...none,fill:'transparent'};
 if(o.textBackgroundColor)put({...none,textBackgroundColor:o.textBackgroundColor,fill:'transparent',stroke:null,strokeWidth:0});
 const fill=()=>{if(isG(o.fill))sheet(o,x,o.fill,{...F,fill:'#000000'});else if(o.fill&&o.fill!=='transparent')put(F)},line=()=>{if(!o.stroke||!o.strokeWidth)return;if(isG(o.stroke))sheet(o,x,o.stroke,{...S,stroke:'#000000'});else put(S)};if(o.paintFirst==='stroke'){line();fill()}else{fill();line()}};
const solid=(o,x)=>{if(o.stroke)o._setStrokeStyles(x,o);if(o.fill)o._setFillStyles(x,o);if(o._arc)return drawArc(o,x);if(LS)x.letterSpacing=o.fontSize*(o.ls||0)/1000+'px';base.r.call(o,x);if(LS)x.letterSpacing='0px'};
const rgba=(k,a)=>{const q=new fabric.Color(ink(k));q.setAlpha(a);return q.toRgba()},pale=k=>{const[r,g,b]=new fabric.Color(ink(k)).getSource();return`rgb(${[r,g,b].map(v=>Math.round(v+(255-v)*.82))})`};
TB._render=function(x){const f=this.fx,s=this.fontSize;if(!f||!f.n)return plain(this,x);const t=(f.s??50)/100,own={fill:this.fill,stroke:this.stroke,strokeWidth:this.strokeWidth,textBackgroundColor:this.textBackgroundColor};
 const m=x.getTransform(),z=Math.hypot(m.a,m.b),draw=(p={},dx=0,dy=0,al=1)=>{x.save();x.translate(dx,dy);x.globalAlpha*=al;Object.assign(this,p);plain(this,x);Object.assign(this,own);x.restore()};
 const shade=(k,a,off,blur,p)=>{x.save();x.shadowColor=rgba(k,a);x.shadowOffsetX=0;x.shadowOffsetY=off*s*z;x.shadowBlur=blur*s*z;draw(p);x.restore()},k=f.k||DEF[f.n]||own.fill,d=(.02+.1*t)*s;
 if(f.n==='shadow')shade(k,.6,.03+.11*t,.02+.12*t);else if(f.n==='lift')shade(k,.55,.03+.06*t,.15+.5*t);
 else if(f.n==='hollow')draw({fill:'transparent',stroke:own.fill,strokeWidth:(.012+.06*t)*s});
 else if(f.n==='outline')draw({stroke:k,strokeWidth:(.04+.22*t)*s});
 else if(f.n==='splice'){draw({fill:k,stroke:null,strokeWidth:0},-d,d);draw({fill:'transparent',stroke:own.fill,strokeWidth:.03*s,textBackgroundColor:''})}
 else if(f.n==='echo'){draw({fill:k},-2*d,2*d,.3);draw({fill:k,textBackgroundColor:''},-d,d,.55);draw({textBackgroundColor:''})}
 else if(f.n==='glitch'){draw({fill:'#00e5ff'},-d*.7,-d*.3);draw({fill:'#ff2e88',textBackgroundColor:''},d*.7,d*.3);draw({textBackgroundColor:''})}
 else if(f.n==='neon'){const p=isG(k)?{fill:k}:{fill:pale(k),stroke:k,strokeWidth:.012*s};shade(k,1,0,.2+.7*t,p);shade(k,1,0,.1+.3*t,{...p,textBackgroundColor:''})}
 else if(f.n==='bg')draw({textBackgroundColor:k});else draw()};
const DEF={shadow:'#000000',lift:'#000000',outline:'#ffffff',splice:'#ff9fbd',bg:'#ffd95c'};
TB._renderTextLinesBackground=function(x){if(this.fx?.n!=='bg'||!this.textBackgroundColor)return base.b.call(this,x);x.save();x.fillStyle=this.textBackgroundColor;const s=this.fontSize,t=(this.fx.s??50)/100;let y=this._getTopOffset();for(let i=0;i<this._textLines.length;i++){const h=this.getHeightOfLine(i),w=this.getLineWidth(i),p=s*(.1+.3*t),a=this.textAlign==='left'?-this.width/2:this.textAlign==='center'?-w/2:this.width/2-w,q=s*1.13;if(w){x.beginPath();x.roundRect(a-p,y-p*.25,w+2*p,q+p*.5,s*.28);x.fill()}y+=h}x.restore()};
TB._renderTextDecoration=function(x,k){if(k==='overline'||!this[k])return;x.save();x.fillStyle=this.fill==='transparent'?this.stroke:this.fill;const s=this.fontSize;let y=this._getTopOffset();for(let i=0;i<this._textLines.length;i++){const h=this.getHeightOfLine(i),w=this.getLineWidth(i),a=this.textAlign==='left'?-this.width/2:this.textAlign==='center'?-w/2:this.width/2-w;x.fillRect(a,y+h/this.lineHeight*(1-this._fontSizeFraction)+s*(k==='underline'?.1:-.28),w,s/15);y+=h}x.restore()};

/* controls */
const css=document.createElement('style');css.textContent='#tfx button,#tcombo button{padding:0;font-size:13px;padding-bottom:5px}#tfx img,#tcombo img{aspect-ratio:1.35;object-fit:contain;margin-bottom:3px}#tcombo img{aspect-ratio:1.15}#tmore button{flex:1 1 40%}';document.head.append(css);
$('tstyle').insertAdjacentHTML('afterend','<div class="row" id="tmore"><button type="button" class="btn" id="tstrike"><s>קו חוצה</s></button><button type="button" class="btn" id="tlist">• רשימה</button><button type="button" class="btn" id="tcopy">העתקת עיצוב</button><button type="button" class="btn" id="treset">ניקוי עיצוב</button></div><h3>אפקטים</h3><div id="tfx" class="g3"></div><div id="tfxo" style="display:grid;gap:10px" hidden><div id="tfxr"></div><div id="tfxk"><div class="sw" id="tfxc"></div></div></div><h3>צורה וריווח</h3><div id="tcurve" style="display:grid;gap:6px"></div>');
$('tr1').insertAdjacentHTML('beforebegin','');
const dims=o=>{const p=o.getCenterPoint();o._clearCache();o.initDimensions();o.setPositionByOrigin(p,'center','center')};
range('tcurve','tcv','עיקום הטקסט',-100,100,0,v=>each('text',o=>{const T=o._arc?.T;o.curve=Math.abs(v)<4?0:v;if(!o.curve&&T)o.width=T*1.05;dims(o)}));
if(LS)range('tcurve','tls','מרווח בין אותיות',-100,600,0,v=>each('text',o=>{o.ls=v;dims(o)}));
range('tfxr','tfs','עוצמת האפקט',0,100,50,v=>each('text',o=>{if(o.fx)o.fx={...o.fx,s:v}}));
swatch('tfxc',v=>each('text',o=>{if(o.fx)o.fx={...o.fx,k:v}}));
const FX=[['','ללא'],['shadow','צל'],['lift','הרמה'],['outline','מתאר'],['hollow','חלול'],['splice','היסט'],['echo','הד'],['glitch','גליץ׳'],['neon','ניאון'],['bg','רקע מעוגל']];
$('tfx').innerHTML=FX.map(([k,n])=>`<button type="button" data-x="${k}"><img alt="">${n}</button>`).join('');
$('tfx').onclick=e=>{const b=e.target.closest('button');if(!b)return;each('text',o=>o.fx=b.dataset.x?{n:b.dataset.x,s:50}:null);sync();commit()};
$('tstrike').onclick=()=>{each('text',o=>o.set('linethrough',!o.linethrough));sync();commit()};
$('tlist').onclick=()=>{each('text',o=>{const l=o.text.split('\n'),on=l.every(q=>/^•\s/.test(q));o.set('text',l.map(q=>on?q.replace(/^•\s/,''):'• '+q).join('\n'));if(!on&&o.textAlign==='center')o.set('textAlign',o.direction==='rtl'?'right':'left')});sync();commit()};
$('treset').onclick=()=>{each('text',o=>{o.fx=null;o.curve=0;o.ls=0;o.set({stroke:null,strokeWidth:0,textBackgroundColor:'',underline:false,linethrough:false,fontStyle:'normal',shadow:null,lineHeight:1.1});dims(o)});sync();commit()};
/* copy a look: the next text that is chosen takes it */
const LOOK=['fontFamily','fontWeight','fontStyle','fontSize','fill','stroke','strokeWidth','underline','linethrough','textAlign','lineHeight','textBackgroundColor','opacity','ls','curve'];let look=null;
$('tcopy').onclick=()=>{const o=one();if(!o)return;if(look){look=null;sync();return}look={from:o,p:Object.fromEntries(LOOK.map(k=>[k,o[k]])),fx:o.fx?{...o.fx}:null};sync();toast('העיצוב הועתק. לחצו על טקסט אחר כדי להחיל אותו')};
const paste=o=>{if(!look||!o||o===look.from||o.type!=='textbox')return;const {p,fx}=look;look=null;o.set(p);o.fx=fx;dims(o);fontUp(o).then(()=>{commit();sync()});toast('העיצוב הוחל')};
const chosen=()=>setTimeout(()=>paste(one()));c.on('selection:created',chosen);c.on('selection:updated',chosen);
st.text=o=>{const f=o.fx?.n||'';document.querySelectorAll('#tfx button').forEach(b=>{const on=b.dataset.x===f;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});$('tfxo').hidden=!f;$('tfxk').hidden=['hollow','glitch'].includes(f);if(f){setR('tfs',o.fx.s??50);$('tfxc-in').value=(o.fx.k||DEF[f]||'#'+new fabric.Color(o.fill).toHex()).toLowerCase()}
 setR('tcv',o.curve||0);if(LS)setR('tls',o.ls||0);$('tstrike').classList.toggle('on',!!o.linethrough);$('tlist').classList.toggle('on',/^•\s/.test(o.text));$('tcopy').classList.toggle('on',look?.from===o)};

/* ready styles: one or two texts each, placed together */
const X=(t,s,f,fill,p={},y=0)=>({t,s,f,fill,p,y});
const COMBO=[
 {n:'ניאון',bg:'#1d1547',l:[X('פתוח עכשיו',120,'Varela Round','#ff4fa3',{fx:{n:'neon',s:55}})]},
 {n:'מדבקה',bg:'#cdf3f3',l:[X('וואו!',190,'Rubik Bubbles','#ff5a36',{fx:{n:'outline',s:75},angle:-6})]},
 {n:'מעוגל',bg:'#fff1e3',l:[X('נעשה באהבה בבית',84,'Secular One','#c2364f',{curve:42})]},
 {n:'כותרת כפולה',bg:'#ffffff',l:[X('קולקציה חדשה',54,'Heebo','#7d2ae8',{fontWeight:400,ls:180},-95),X('חורף 2027',150,'Suez One','#241a3d',{},20)]},
 {n:'גליץ׳',bg:'#141414',l:[X('משחקים',150,'Rubik Mono One','#ffffff',{fx:{n:'glitch',s:60},fontWeight:400})]},
 {n:'כתב יד',bg:'#ffe3ea',l:[X('תודה רבה',190,'Gveret Levin','#5a2a8c',{fontWeight:400},-20),X('על הכול',50,'Assistant','#5a2a8c',{fontWeight:400,ls:250},110)]},
 {n:'הד',bg:'#ffedaa',l:[X('מסיבה',180,'Karantina','#7d2ae8',{fx:{n:'echo',s:60}})]},
 {n:'מודגש',bg:'#ffffff',l:[X('שימו לב\nמחר סגור',110,'Rubik','#241a3d',{fx:{n:'bg',s:45},lineHeight:1.35})]},
 {n:'היסט',bg:'#e9ddff',l:[X('סטודיו',180,'Secular One','#3b1a78',{fx:{n:'splice',s:60,k:'#ff9fbd'}})]},
 {n:'הזמנה',bg:'#f6f1e7',l:[X('מתחתנים',140,'Bellefair','#4a3b2a',{fontWeight:400,ls:60},-30),X('נשמח לראותכם',52,'Noto Serif Hebrew','#a07c4a',{fontWeight:400},85)]},
 {n:'חלול',bg:'#08707a',l:[X('קיץ',300,'Rubik','#ffffff',{fx:{n:'hollow',s:35}})]},
 {n:'חותמת',bg:'#ffffff',l:[X('טרי מהתנור',96,'Rubik Wet Paint','#b8234f',{fontWeight:400,curve:-34})]}];
const build=async(d,k=1)=>Promise.all(d.l.map(async q=>{const o=mkText(q.t,{fontFamily:q.f,fill:q.fill,fontSize:Math.round(q.s*k),width:800*k,...q.p});await fontUp(o);dims(o);o.dy=q.y*k;return o}));
$('texted').insertAdjacentHTML('beforebegin','<h3>סגנונות מוכנים</h3><div id="tcombo" class="g3"></div>');
$('tcombo').innerHTML=COMBO.map((d,i)=>`<button type="button" data-k="${i}"><img alt="">${d.n}</button>`).join('');
$('tcombo').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const[W,H]=st.size(),l=await build(COMBO[b.dataset.k],Math.min(W,H)/1080);l.forEach(o=>place(o,W/2,H/2+o.dy));st.addAll(l)};
const shot=(l,w,h,bg)=>{const s=new fabric.StaticCanvas(null,{width:w,height:h,backgroundColor:bg,enableRetinaScaling:false,renderOnAddRemove:false});let a=1e9,b=1e9,e=-1e9,f=-1e9;l.forEach(o=>{place(o,0,o.dy||0);const ww=o._arc?o.width:Math.max(...o._textLines.map((_,i)=>o.getLineWidth(i)));a=Math.min(a,-ww/2);e=Math.max(e,ww/2);b=Math.min(b,(o.dy||0)-o.height/2);f=Math.max(f,(o.dy||0)+o.height/2)});const z=Math.min(w*.84/(e-a),h*.8/(f-b));s.setViewportTransform([z,0,0,z,w/2-z*(a+e)/2,h/2-z*(b+f)/2]);l.forEach(o=>s.add(o));s.renderAll();return s.lowerCanvasEl.toDataURL('image/png')};
let drawn=false;const pics=async()=>{if(drawn)return;drawn=true;
 [...$('tfx').children].forEach(async(b,i)=>{const n=FX[i][0],o=mkText('אבג',{fontFamily:'Rubik',fontSize:120,width:400,fill:'#5a1fb8',fx:n?{n,s:55,...(n==='outline'?{k:'#ffb52e'}:{})}:null});await fontUp(o);b.firstChild.src=shot([o],160,118,'')});
 for(const[i,b]of[...$('tcombo').children].entries())b.firstChild.src=shot(await build(COMBO[i]),200,174,COMBO[i].bg)};
const seen=new IntersectionObserver(e=>{if(e.some(q=>q.isIntersecting)){seen.disconnect();pics()}});seen.observe($('tcombo'));
/* anything already on the page was measured before this file ran */
const all=l=>l.forEach(o=>o._objects?all(o._objects):o.type==='textbox'&&(o.curve||o.ls||o.fx)&&(dims(o),o.dirty=true));all(c.getObjects());c.requestRenderAll();
}
}
