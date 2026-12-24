/* Unterseiten */
{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const m=$('#menue'),n=$('#nav');m.onclick=()=>{const o=n.classList.toggle('offen');m.setAttribute('aria-expanded',o);m.textContent=o?'Schließen':'Menü'};
const spiel=v=>{const q=v.play();if(q)q.catch(()=>{})};
/* Beim Scrollen hereinkommen; was schon zu sehen ist, steht sofort da */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('da');io.unobserve(e.target)}}),{threshold:.08});$$('.zeig').forEach(e=>io.observe(e));
/* Pakete: Filme laufen nur, wenn man sie sieht. Am Handy zeigt die Leiste, wo man ist. */
const vo=new IntersectionObserver(es=>es.forEach(e=>{e.target.sieht=e.isIntersecting;e.target.querySelectorAll('video').forEach(v=>{if(e.isIntersecting&&v.offsetParent)spiel(v);else v.pause()})}),{threshold:.4});
$$('.pk,.werk').forEach(c=>{vo.observe(c);c.querySelectorAll('video').forEach(v=>v.onended=()=>setTimeout(()=>c.sieht&&spiel(v),2600))});
const PK=$$('.pk'),R=$('#p-reihe'),PW=$$('.p-wahl button');if(R){const wo=()=>{const x=R.getBoundingClientRect().left+R.clientWidth*.4;let k=PK[0];PK.forEach(c=>{if(c.getBoundingClientRect().left<x)k=c});PW.forEach(b=>b.setAttribute('aria-pressed',b.dataset.zu===k.dataset.p))};R.addEventListener('scroll',wo,{passive:true});PW.forEach(b=>b.onclick=()=>{const c=PK.find(x=>x.dataset.p===b.dataset.zu);R.scrollTo({left:c.offsetLeft-PK[0].offsetLeft,behavior:'smooth'})})}
/* Über mich: Auf dem Laptop laufen nacheinander drei Arbeiten */
const SF=$$('#s-filme video');if(SF.length){let i=-1;const naechster=()=>{i=(i+1)%SF.length;SF.forEach((v,k)=>v.classList.toggle('an',k===i));try{SF[i].currentTime=0}catch{}spiel(SF[i])};SF.forEach(v=>v.onended=()=>setTimeout(naechster,1400));naechster()}
/* Firmennamen gleich mit zum Entwurf nehmen (bleibt im Browser, steht nur hinter dem #) */
$$('.band-f').forEach(b=>b.onsubmit=e=>{e.preventDefault();const t=b.betrieb.value.trim();location.href=b.getAttribute('action')+(t?'#name='+encodeURIComponent(t):'')});
/* Ablauf: Das Handy zeigt den Schritt, der gerade dran ist */
const S=$$('.g-s'),Z=$$('.sz'),W=$('#gehweg'),O=$$('#orte span');J=$$('#fw img');let schritt=-1,laeuft=0;
function rechne(){laeuft=0;
 if(S.length){const mi=innerWidth<=860?innerHeight*.86:innerHeight*.62;let k=0;S.forEach((s,i)=>{if(s.getBoundingClientRect().top<mi)k=i});if(k!==schritt){schritt=k;S.forEach((s,i)=>s.classList.toggle('an',i===k));Z.forEach((z,i)=>{z.classList.toggle('an',i===k);z.classList.toggle('war',i<k)});W.style.setProperty('--g',S[k].dataset.g)}}
 if(J.length){const r=J[0].closest('.fw').getBoundingClientRect(),q=Math.min(1,Math.max(0,(innerHeight*.35-r.top)/(r.height-innerHeight*.9)))*(J.length-1);J.forEach((b,i)=>{if(i)b.style.setProperty('--q',Math.min(1,Math.max(0,(q-i+1)*1.6-.3)).toFixed(3))})}
 if(O.length){const a=innerHeight*.88,e=innerHeight*.45,r=O[0].parentNode.getBoundingClientRect(),q=(a-r.top)/(a-e+r.height*.4);O.forEach((o,i)=>o.style.setProperty('--o',q*O.length>i?1:.2))}}
addEventListener('scroll',()=>{if(!laeuft){laeuft=1;requestAnimationFrame(rechne)}},{passive:true});addEventListener('resize',rechne);rechne();
const uhr=$('#uhr');if(uhr){let s=24;setInterval(()=>{s++;uhr.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},1000)}
/* Formulare als Satz: Felder so breit wie ihr Inhalt, Versand über Web3Forms */
const SCHLUESSEL='WEB3FORMS_KEY';/* bis der echte Schlüssel da ist, öffnet sich das Mailprogramm */
const cx=document.createElement('canvas').getContext('2d');const breit=e=>{e.style.fontSize='';const s=getComputedStyle(e);cx.font=s.fontWeight+' '+s.fontSize+' '+s.fontFamily;const sel=e.tagName==='SELECT',t=sel?e.selectedOptions[0].text:e.value||e.placeholder,g=parseFloat(s.fontSize),w=Math.ceil(cx.measureText(t).width+(parseFloat(s.letterSpacing)||0)*t.length+(sel?g*1.05:8)+4),platz=e.closest('.e-satz').clientWidth-(sel?g*.4:0);if(w>platz)e.style.fontSize=Math.max(.6,platz/w*.98).toFixed(3)+'em';e.style.width=Math.min(w,platz)+'px'};
const L=$$('.e-satz input,.e-satz select');if(L.length){const alle=()=>L.forEach(breit);document.fonts?.ready.then(alle);addEventListener('resize',alle);alle();L.forEach(x=>x.addEventListener('input',()=>{breit(x);x.classList.toggle('voll',x.value.trim().length>1);const f=x.closest('form').querySelector('.e-fehler');if(f)f.textContent=''}))}
const MAIL=/^\S+@\S+\.\S+$/;
const schicke=async(f,betreff,D,antwort,danke)=>{if(f.botcheck.checked)return;const text=Object.entries(D).filter(x=>x[1]).map(x=>x.join(': ')).join('\n'),fertig=s=>{const p=document.createElement('p');p.className='bigger';p.style.marginTop='26px';p.setAttribute('role','status');p.textContent=s;f.replaceWith(p);danke?.()};
 if(SCHLUESSEL==='WEB3FORMS_'+'KEY'){location.href='mailto:hannes@bildwerkstudio.com?subject='+encodeURIComponent(betreff)+'&body='+encodeURIComponent(text);fertig('Ihr E-Mail-Programm öffnet sich mit Ihrer Anfrage. Bitte dort noch auf Senden tippen. Falls sich nichts öffnet, schreiben Sie an hannes@bildwerkstudio.com.');return}
 const b=f.querySelector('[type=submit]');b.disabled=true;try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:SCHLUESSEL,subject:betreff,from_name:'Website bildwerkstudio.com',...(antwort?{replyto:antwort}:{}),...D})});if(!r.ok)throw 0;fertig('Ihre Nachricht ist bei mir. Ich melde mich meist innerhalb eines Werktags.')}catch{b.disabled=false;f.querySelector('.e-fehler').textContent='Das hat gerade nicht geklappt. Bitte noch einmal versuchen oder an hannes@bildwerkstudio.com schreiben.'}};
/* Website-Check */
const cf=$('#cform');if(cf)cf.onsubmit=e=>{e.preventDefault();const w=cf.website,m=cf.email,t=w.value.trim().length<4?'Welche Website soll ich mir ansehen?':!MAIL.test(m.value.trim())?'Bitte tragen Sie Ihre E-Mail-Adresse ein.':'';if(t){cf.querySelector('.e-fehler').textContent=t;(w.value.trim().length<4?w:m).focus();return}schicke(cf,'Website-Check: '+w.value.trim(),{Website:w.value.trim(),'E-Mail':m.value.trim(),Selbsttest:window.Selbsttest?.()||''},m.value.trim())};
/* Erstgespräch: Mit jeder Angabe geht der Laptop weiter auf */
const f=$('#eform');if(f){const na=$('#e-name'),fi=$('#e-firma'),wa=$('#e-was'),ko=$('#e-kontakt'),tx=$('#e-text'),fe=$('#e-fehler'),la=$('.e-szene'),gr=$('#e-gruss');
 const letzt=()=>na.value.trim().split(' ').slice(-1)[0],stand=()=>{const v=[na,fi,ko].map(x=>x.value.trim().length>1),k=v.filter(Boolean).length;wa.classList.add('voll');la.style.setProperty('--auf',[.7,.82,.92,1][k]);la.style.setProperty('--hell',[0,.5,.8,1][k]);gr.textContent=na.value.trim()?'Guten Tag, '+letzt()+'.':'Guten Tag.'};
 [na,fi,wa,ko].forEach(x=>x.addEventListener('input',stand));tx.addEventListener('input',()=>{tx.style.height='auto';tx.style.height=tx.scrollHeight+'px'});setTimeout(stand,250);
 f.onsubmit=e=>{e.preventDefault();const N=na.value.trim(),K=ko.value.trim(),mail=MAIL.test(K),tel=K.replace(/\D/g,'').length>=7,t=!N?'Ihr Name fehlt noch.':!mail&&!tel?'Bitte tragen Sie eine Telefonnummer oder E-Mail-Adresse ein.':'';if(t){fe.textContent=t;(!N?na:ko).focus();return}
  const n=letzt();schicke(f,'Neue Anfrage über die Website',{Name:N,Betrieb:fi.value.trim(),Anliegen:wa.value,Kontakt:K,Nachricht:tx.value.trim()},mail?K:'',()=>{gr.textContent='Danke, '+n+'.';la.style.setProperty('--auf',1);la.style.setProperty('--hell',1)})}}}
