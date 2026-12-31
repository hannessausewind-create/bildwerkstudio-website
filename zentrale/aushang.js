// Aushang für die Website des Betriebs. Einbau, zwei Zeilen:
// <div data-aushang="KURZNAME"></div>
// <script src="https://bildwerkstudio.com/zentrale/aushang.js" defer></script>
(()=>{const e=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),D=s=>new Date(s+'T12:00'),M=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],W=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'],k=s=>`${D(s).getDate()}. ${M[D(s).getMonth()]}`;
const zeigen=(el,d)=>{if(!d){el.hidden=true;return}const t=d.aushang.filter(a=>a.art==='tag'),h=d.aushang.filter(a=>a.art!=='tag'&&a.von<=d.heute),z=[];
 if(d.urlaub)z.push(`<p class="au"><b>Wir machen Urlaub.</b> ${d.urlaub.von===d.urlaub.bis?'Am '+k(d.urlaub.von):`Vom ${k(d.urlaub.von)} bis ${k(d.urlaub.bis)}`} ist geschlossen.</p>`);
 for(const a of h)z.push(`<p class="au"><b>${e(a.titel)}${a.preis?', '+e(a.preis):''}</b>${a.text?'<br>'+e(a.text).replace(/\n/g,'<br>'):''}</p>`);
 if(t.length)z.push(`<ul class="at">${t.map(a=>`<li><b>${a.von===d.heute?'Heute':W[D(a.von).getDay()]}</b><span>${e(a.titel)}</span><em>${e(a.preis)}</em></li>`).join('')}</ul>`);
 if(d.zeiten)z.push(`<p class="az">${e(d.zeiten).replace(/\n/g,'<br>')}</p>`);
 el.innerHTML=`<style>.aushang{display:grid;gap:18px}.aushang p,.aushang ul{margin:0;padding:0}.aushang .at{list-style:none}.aushang .at li{display:grid;grid-template-columns:7.2em 1fr auto;gap:4px 16px;padding:11px 0;border-top:1px solid color-mix(in srgb,currentColor 18%,transparent)}.aushang em{font-style:normal;font-weight:600;white-space:nowrap}@media(max-width:480px){.aushang .at b{grid-column:1/-1}.aushang .at li{grid-template-columns:1fr auto}}</style><div class="aushang">${z.join('')}</div>`;el.hidden=!z.length};
window.AUSHANG=zeigen;
const s=document.currentScript,ziele=document.querySelectorAll('[data-aushang]');if(!ziele.length&&document.readyState!=='loading'||!s)return;
const los=async()=>{const z=document.querySelectorAll('[data-aushang]');if(!z.length)return;try{if(!window.ZENTRALE)await new Promise((ja,nein)=>{const x=document.createElement('script');x.src=new URL('konfig.js',s.src);x.onload=ja;x.onerror=nein;document.head.append(x)});const K=window.ZENTRALE;if(!K.url)return;
 for(const el of z){const r=await fetch(K.url+'/rest/v1/rpc/laden_oeffentlich',{method:'POST',headers:{'content-type':'application/json',apikey:K.schluessel},body:JSON.stringify({p_slug:el.dataset.aushang})});if(r.ok)zeigen(el,await r.json())}}catch{}};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',los):los()})();
