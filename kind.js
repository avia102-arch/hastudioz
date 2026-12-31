/* A design keeps its kind. A video stays a video, a picture stays a picture and a presentation stays a presentation:
   the tools of the other kinds are not on the rail, and other parts of the site cannot switch to them either. */
{
const st=window.studio,$=i=>document.getElementById(i),c=st.c,NAME={film:'סרטון',deck:'מצגת',design:'עיצוב'};
const vids=()=>st.deck().list.some(st.hasVid);
st.kind=()=>{const l=st.lab()||'',{list}=st.deck();return l==='סרטון'||/^סרטון /.test(l)&&list.some(s=>/"n":"sc-|"vid":\{/.test(s))?'film':l==='מצגת'||!l&&list.length>1?'deck':'design'};
const shut=()=>({film:['deck','image'],deck:vids()?[]:['video'],design:vids()?['deck']:['deck','video']})[st.kind()];
const css=document.createElement('style');css.textContent=`#rail button[hidden]{display:none!important}body[data-kind=film] #panel [data-t=image] :is(#addimg,#webgo2,#labgo,#labgo+p,.addpg),body:not([data-kind=design]) .addpg,body[data-kind=film] #mnbox0{display:none!important}#panel [data-t=deck].only>:not(h2):not(#p4){display:none!important}`;document.head.append(css);
const deckH=document.querySelector('#panel [data-t=deck] h2'),imgH=document.querySelector('#panel [data-t=image] h2'),sec=document.querySelector('#panel [data-t=deck]'),go=st.go,textOf=(h,t)=>{const n=[...h.childNodes].find(x=>x.nodeType===3&&x.textContent.trim())||h;if(n.textContent!==t)n.textContent=t};
const see=()=>{const k=st.kind(),no=shut();document.body.dataset.kind=k;document.querySelectorAll('#rail button').forEach(b=>b.hidden=no.includes(b.dataset.tab));textOf(imgH,k==='film'?'צבע ופילטרים':'תמונה');const o=$('open');if(o){const t=k==='film'?'הוספת קטע':'פתיחת תמונה',n=[...o.childNodes].reverse().find(x=>x.nodeType===3&&x.textContent.trim())||o.querySelector('span:not(:has(svg))');if(n&&n.textContent!==t)n.textContent=t;o.title=t;if(o.hasAttribute('aria-label'))o.setAttribute('aria-label',t)}
 if(!home()&&(st.tab()==='deck'&&k!=='deck'&&!sec.classList.contains('only')||st.tab()==='video'&&no.includes('video')))setTimeout(()=>go('page'))},home=()=>$('home')?.hidden===false;
/* animation lives in the same drawer as presentations; from another kind only that part opens */
st.anim=()=>{const only=st.kind()!=='deck';sec.classList.toggle('only',only);textOf(deckH,only?'הנפשה':'מצגת');go('deck');$('dktabs').children[4].click();if(only)document.querySelectorAll('#rail button').forEach(b=>b.setAttribute('aria-pressed',false))};
st.go=t=>{const k=st.kind();if(t==='deck'&&k!=='deck'){st.toast(`זה ${NAME[k]}. מצגת חדשה פותחים מהתפריט הראשי`);return}if(t==='video'&&shut().includes('video')){st.toast(`זו ${k==='deck'?'מצגת':'תמונה'}. סרטון חדש פותחים מהתפריט הראשי`);return}if(t==='image'&&k==='film'&&st.one()?.type!=='image'){const o=c.getObjects().find(o=>o.vid)||c.getObjects().find(o=>o.type==='image');if(o&&o.selectable){c.setActiveObject(o);c.requestRenderAll()}}if(t==='deck'){sec.classList.remove('only');textOf(deckH,'מצגת')}go(t)};
$('rail').addEventListener('click',e=>{if(e.target.closest('button')?.dataset.tab==='deck'){sec.classList.remove('only');textOf(deckH,'מצגת')}},true);
/* a video that is dropped on a picture or a presentation page does not turn it into a film */
const add=st.addFiles;st.addFiles=async l=>{if(st.kind()==='design'&&!vids()&&!home()&&l.some(f=>st.vid.is(f))){const v=l.filter(f=>!st.vid.is(f));st.toast('זה עיצוב של תמונה. לסרטון פותחים "עריכת סרטון" בתפריט הראשי');if(!v.length)return;l=v}
 /* over a film a picture is a smaller item on top, never a cover for the video */
 if(st.kind()==='film'&&vids()&&!home()&&l.length&&l.every(f=>f.type.startsWith('image/'))){const[W,H]=st.size();for(const f of l)try{const o=await st.ingest(f);o.scale(Math.min(W*.4/o.width,H*.5/o.height));st.place(o);st.addAll([o])}catch(e){st.toast('לא הצלחתי לקרוא את הקובץ. נסו JPG או PNG')}return}return add(l)};
const op=$('open'),was=op.onclick;op.onclick=e=>{if(st.kind()==='film'&&!home()){const i=document.createElement('input');i.type='file';i.accept='video/*,image/*';i.multiple=true;i.onchange=()=>i.files.length&&st.addClips([...i.files]);i.click()}else was.call(op,e)};
const od=st.onDeck;st.onDeck=()=>{od?.();see()};const lab=st.setLab;st.setLab=v=>{lab(v);see()};if($('home'))new MutationObserver(see).observe($('home'),{attributes:true,attributeFilter:['hidden']});
document.querySelectorAll('#panel h3').forEach(h=>{if(h.textContent.trim()==='עוד עמוד'){for(let e=h,n=0;e&&n<3;n++){const x=e.nextElementSibling;e.classList.add('addpg');if(e!==h&&e.matches('.row'))break;e=x}}});
see();
}
