/* A film from the person's own clips: they are shortened, joined one after the other and given music */
{
const st=window.studio,$=i=>document.getElementById(i),at=$('addvid')?.parentElement;
if(at&&st.clip&&st.setDeck){
const SIZE=[['לרוחב, כמו יוטיוב',1920,1080],['לאורך, כמו סטורי',1080,1920],['מרובע',1080,1080]];
const css=document.createElement('style');css.textContent='#mine{display:grid;gap:12px}#mnbar{height:8px;border-radius:4px;background:var(--line);overflow:hidden}#mnbar i{display:block;height:100%;width:0;background:linear-gradient(to left,#2f5bea,#d4337f 58%,#e8562a);transition:width .4s}';document.head.append(css);
const f=document.createElement('div');f.id='mine';f.innerHTML=`<h3>יש לך סרטונים מצולמים?</h3><label class="f"><span>צורה</span><select id="mnsz" style="grid-column:1/-1">${SIZE.map((s,i)=>`<option value="${i}">${s[0]}</option>`).join('')}</select></label><label class="ck"><input type="checkbox" id="mnmus" checked>עם מוזיקה</label><button type="button" class="btn" id="mnown">סרטון מהסרטונים שלי</button><input type="file" id="mnfiles" accept="video/*,image/*" multiple hidden><div id="mnbar" hidden><i></i></div><p id="mnmsg" role="status">בוחרים כמה סרטונים, והם נחתכים, מתחברים ומקבלים מוזיקה לבד.</p><div id="mndone" class="row" hidden><button type="button" class="btn go" id="mnplay">▶ צפייה</button><button type="button" class="btn" id="mndl">הורדה כסרטון</button></div>`;at.after(f);
let busy=false;const say=(t,p)=>{$('mnmsg').textContent=t;if(p!=null)$('mnbar').firstChild.style.width=p*100+'%'};
$('mnown').onclick=()=>$('mnfiles').click();
$('mnfiles').onchange=async e=>{const l=[...e.target.files].slice(0,20);e.target.value='';if(!l.length||busy)return;busy=true;const[,W,H]=SIZE[$('mnsz').value],out=[];let bad=0;$('mnown').disabled=true;$('mndone').hidden=true;$('mnbar').hidden=false;
 try{await st.fresh('סרטון');await st.useT({n:'סרטון',w:W,h:H,bg:'#ffffff',o:[]});for(const[i,q]of l.entries()){say(`מוסיף קטע ${i+1} מתוך ${l.length}`,.1+.8*i/l.length);try{const d=await st.clip(q,6);if(!d.j.objects[0].vid)d.j.objects[0].anim={n:['ken','kleft','kout','kright'][i%4],t:1};out.push(JSON.stringify(d))}catch(x){bad++}}
  if(!out.length)throw 0;if($('mnmus').checked)await st.addLib('שמח',0,40);await st.setDeck(out,0,'סרטון מהסרטונים שלי');st.go('video');say(`הסרטון מוכן, ${out.length} קטעים.${bad?` ${bad} קבצים לא נפתחו.`:''} בפס שמתחת לדף אפשר לשנות סדר.`,1);$('mndone').hidden=false}catch(x){say('לא הצלחתי לפתוח את הסרטונים. נסו קובצי MP4.')}finally{busy=false;$('mnown').disabled=false;$('mnbar').hidden=true}};
$('mnplay').onclick=()=>st.run(st.deck().list,0,false,n=>st.goPage(n),true);$('mndl').onclick=()=>st.video($('mndl'),st.deck().list);
/* the two buttons belong to the film that was just made, not to another design */
const od=st.onDeck;st.onDeck=()=>{od?.();if(!busy&&st.lab()!=='סרטון')$('mndone').hidden=true};
}
}
