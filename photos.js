/* Photos from the internet, on this site from Pexels. The search opens there. */
{
const st=window.studio,$=i=>document.getElementById(i),box=$('aimode');
const css=document.createElement('style');css.textContent=`#web{display:grid;gap:12px}#web p{margin:0}#web p a{color:inherit}`;document.head.append(css);
const tab=document.createElement('button');tab.type='button';tab.className='btn';tab.dataset.m='web';tab.textContent='צילום מהאינטרנט';tab.setAttribute('aria-pressed','false');box.append(tab);
const w=document.createElement('div');w.id='web';w.hidden=true;w.innerHTML=`<button type="button" class="btn go" id="webgo">חיפוש תמונות</button><p id="webmsg" role="status">כתבו מה רוצים לראות, ונפתח צילומים אמיתיים באתר Pexels.</p><a id="webopen" target="_blank" rel="noopener" hidden style="color:inherit">לא נפתח? לחצו כאן לצילומים</a><button type="button" class="btn go" id="webadd" hidden>הוספת הצילום שהורדתי</button><p style="font-size:14px"><a href="https://www.pexels.com" target="_blank" rel="noopener">הצילומים מ־Pexels</a>, חינם לשימוש.</p>`;box.parentElement.append(w);
const own=[...box.parentElement.children].filter(e=>!['H2','DIV'].includes(e.tagName)&&e.id!=='aitx'&&e!==w||['aiid','aipv','aihist'].includes(e.id));let on=false,hold=null;
/* everything the drawing tool shows is put aside while this one is open, and comes back as it was */
const mode=v=>{if(v===on)return;on=v;w.hidden=!v;if(v){hold=own.map(e=>e.style.display);own.forEach(e=>e.style.display='none');[...box.children].forEach(b=>{const t=b===tab;b.classList.toggle('on',t);b.setAttribute('aria-pressed',t)});$('aitx').placeholder='למשל: ילדה מחייכת בשדה חמניות'}else{own.forEach((e,i)=>e.style.display=hold[i]);tab.classList.remove('on');tab.setAttribute('aria-pressed','false')}};
box.addEventListener('click',e=>{const m=e.target.dataset?.m;if(m==='web'){e.stopImmediatePropagation();mode(true)}else if(m)mode(false)},true);
$('aigo').addEventListener('click',e=>{if(on){e.stopImmediatePropagation();find()}},true);
$('aitx').addEventListener('keydown',e=>{if(on&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();e.stopImmediatePropagation();find()}},true);
const say=t=>$('webmsg').textContent=t,WHY={unknown_words:'לא הכרתי את המילים האלה. נסו מילים פשוטות יותר, או כתבו באנגלית.',not_fit:'את זה לא מחפשים כאן. נסו חיפוש אחר.'};
/* there is no server here: the photos open on Pexels, and the one that was downloaded is added like any file */
const find=()=>{const q=$('aitx').value.trim().slice(0,300);if(!q){say('כתבו קודם מה לחפש.');$('aitx').focus();return}const{q:en,unknown}=WORDS.english(q);if(!en){say(WHY.unknown_words);return}if(!WORDS.fit(en)){say(WHY.not_fit);return}const u='https://www.pexels.com/search/'+encodeURIComponent(en)+'/';open(u,'_blank','noopener');$('webopen').href=u;$('webopen').hidden=$('webadd').hidden=false;say((unknown.length?`לא הכרתי: ${unknown.join(', ')}. חיפשתי לפי שאר המילים. `:'')+'הצילומים נפתחו בלשונית חדשה. מורידים שם צילום, חוזרים לכאן ומוסיפים אותו.')};
$('webgo').onclick=find;$('webadd').onclick=()=>$('addimg').click();
$('aimode').hidden=true;mode(true);st.webOff=()=>{};st.web=()=>{st.go('ai');mode(true);$('aitx').focus()};
const b=document.createElement('button');b.type='button';b.className='btn';b.id='addweb';b.textContent='תמונה מהאינטרנט';b.onclick=st.web;$('addimg').after(b);
/* the site's own pages, reached from the main menu */
const foot=document.createElement('p');foot.id='foot';foot.style.cssText='text-align:center;padding:24px 16px 90px;font-size:15px;margin:0';foot.innerHTML='<a href="about.html" style="color:inherit">על הסטודיז</a> &nbsp;·&nbsp; <a href="privacy.html" style="color:inherit">פרטיות</a>';
addEventListener('load',()=>$('home')?.append(foot));
}
