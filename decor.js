/* Places the decoration described in decor.css; the drawings come from elements.js */
{
/* the logo and the selection frame take the site's violet and sky */
for(const p of document.querySelectorAll('#brand svg [fill]')){const f=p.getAttribute('fill');if(f==='#7d2ae8')p.setAttribute('fill','#ff4f8b');if(f==='#00c4cc')p.setAttribute('fill','#4b73ff')}
if(window.fabric)Object.assign(fabric.Object.prototype,{cornerStrokeColor:'#d4337f',borderColor:'#d4337f'});
const E=window.ELEMENTS||{},q=s=>document.querySelector(s);
const art=(g,i,st='')=>{const e=E[g]?.[i];return e?`<svg viewBox="0 0 100 100" aria-hidden="true" style="${st}">${e[2].map(([d,c,w])=>`<path d="${d}" ${w?`fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`:`fill="${c}"`}/>`).join('')}</svg>`:''};
/* a picture at the head of every tool */
for(const [t,g,i] of [['deck','חפצים',2],['hist','קישוטים',3],['ai','חפצים',5],['image','חפצים',0],['video','חפצים',1],['sound','חפצים',8],['crop','קישוטים',6],['text','קישוטים',0],['shape','קישוטים',2],['draw','קישוטים',7],['layers','חפצים',2],['more','קישוטים',1]]){
 const h=q(`#panel [data-t=${t}]>h2`);if(!h)continue;const d=document.createElement('div');d.className='hd';d.dataset.hd=t;h.replaceWith(d);d.append(h);d.insertAdjacentHTML('beforeend',art(g,i))}
/* circuit traces and chips, all in greys, in the four corners of the work area */
const S=b=>`<svg viewBox="0 0 200 200">${b}</svg>`,D=document.createElement('div');D.id='deco';D.setAttribute('aria-hidden','true');
const wire=(l,w=2.5)=>l.map(([d,x,y])=>`<path d="${d}" fill="none" stroke="#ddd4c3" stroke-width="${w}" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="5" fill="#faf7f0" stroke="#c9bfad" stroke-width="2.500"/>`).join('');
const chip=(x,y,s)=>{let p='';for(let i=0;i<5;i++){const q=s*(.14+i*.18);p+=`M${x+q} ${y-9}V${y+s+9}M${x-9} ${y+q}H${x+s+9}`}return`<path d="${p}" stroke="#d3cab9" stroke-width="4"/><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="7" fill="#e9e2d4"/><rect x="${x+s*.2}" y="${y+s*.2}" width="${s*.6}" height="${s*.6}" rx="4" fill="#f3eee3" stroke="#d3cab9" stroke-width="2"/><circle cx="${x+s*.33}" cy="${y+s*.33}" r="3" fill="#b0a694"/>`};
const screw=(x,y)=>`<circle cx="${x}" cy="${y}" r="8" fill="#efe9dd" stroke="#d3cab9" stroke-width="2"/><path d="M${x-4} ${y-4}L${x+4} ${y+4}" stroke="#b0a694" stroke-width="2.500" stroke-linecap="round"/>`;
const T1=wire([['M0 34H70L92 56V96',92,101],['M0 56H54L70 72V138',70,143],['M0 78H36L48 90V170',48,175],['M40 0V12L62 34H128',133,34],['M84 0L100 16H168',173,16]])+screw(20,108);
const T2=chip(112,30,58)+wire([['M103 46H64L48 62V92',48,97],['M103 66H84L72 78V120',72,125],['M133 97V122L116 139H92',87,139],['M154 97V150L138 166',134.500,169.500]])+screw(180,130);
D.innerHTML=S(T1)+S(T2)+S(`<g transform="matrix(1 0 0 -1 0 200)">${T1}</g>`)+S(`<g transform="matrix(1 0 0 -1 0 200)">${T2}</g>`);
q('#stage').prepend(D);
/* a small robot under the tool rail */
const f=document.createElement('div');f.id='robot';f.setAttribute('aria-hidden','true');
f.innerHTML=`<svg viewBox="0 0 92 160"><ellipse cx="46" cy="153" rx="34" ry="5" fill="#e6dfd0"/><path d="M46 24V10" stroke="#b0a694" stroke-width="3"/><circle cx="46" cy="8" r="5" fill="#ff6a3d"/>
<rect x="8" y="42" width="8" height="20" rx="3" fill="#c9bfad"/><rect x="76" y="42" width="8" height="20" rx="3" fill="#c9bfad"/><rect x="14" y="24" width="64" height="54" rx="13" fill="#e9e2d4"/><path d="M14 62V65A13 13 0 0 0 27 78H65A13 13 0 0 0 78 65V62A13 13 0 0 1 65 70H27A13 13 0 0 1 14 62Z" fill="#d8cfbe"/>
<rect x="21" y="33" width="50" height="31" rx="8" fill="#2b2f3f"/><rect x="31" y="41" width="7" height="11" rx="3.500" fill="#dfe3ff"/><rect x="54" y="41" width="7" height="11" rx="3.500" fill="#dfe3ff"/><path d="M40 57H52" stroke="#dfe3ff" stroke-width="2.500" stroke-linecap="round"/>
<rect x="38" y="78" width="16" height="7" fill="#b0a694"/><path d="M20 94Q8 98 9 118M72 94Q84 98 83 118" fill="none" stroke="#c9bfad" stroke-width="7" stroke-linecap="round"/><circle cx="9" cy="121" r="6" fill="#b0a694"/><circle cx="83" cy="121" r="6" fill="#b0a694"/>
<rect x="20" y="84" width="52" height="48" rx="10" fill="#e9e2d4"/><path d="M60 84H62A10 10 0 0 1 72 94V122A10 10 0 0 1 62 132H60Z" fill="#d8cfbe"/><rect x="29" y="93" width="26" height="17" rx="4" fill="#faf7f0"/><path d="M33 105L39 99L44 104L51 97" fill="none" stroke="#ff6a3d" stroke-width="2"/><circle cx="33" cy="121" r="3" fill="#b0a694"/><circle cx="43" cy="121" r="3" fill="#b0a694"/>
<path d="M34 132V146M58 132V146" stroke="#c9bfad" stroke-width="8"/><rect x="24" y="143" width="18" height="9" rx="4" fill="#b0a694"/><rect x="50" y="143" width="18" height="9" rx="4" fill="#b0a694"/></svg>`;
q('#app').append(f);
}
