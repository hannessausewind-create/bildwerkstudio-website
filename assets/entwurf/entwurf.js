/* Entwurf-Werkzeug von Bildwerk Studio: zeigt echte Vorlagen mit dem Namen des Besuchers. Eingaben bleiben im Browser. */
window.Entwurf=(()=>{
const BASIS=new URL('.',document.currentScript.src).href;
/* wort: so steht es im Satz „… ist eine Tischlerei in …“, grund: Farbe der Seite dahinter, f: Farben zur Wahl */
const G={
tischler:{wort:'eine Tischlerei',kurz:'Tischler',n:'Tischlerei Astwerk',o:'Stolpen',satz:'Holz nach Maß.',grund:'#efdcc0',f:['#4a2f1b','#1f3d36','#8a4b1f','#33373c','#111111']},
dach:{wort:'eine Dachdeckerei',kurz:'Dachdecker',n:'Dachdeckerei Firstwerk',o:'Pirna',satz:'Oben dicht.',grund:'#d6dfe6',f:['#33373c','#1f4257','#8c1f1a','#2f4a3f','#111111']},
maler:{wort:'ein Malerbetrieb',kurz:'Maler',n:'Malerbetrieb Farbklang',o:'Radeberg',satz:'Frische Farbe.',grund:'#f3e2d6',f:['#2f4a3f','#a8432a','#1f4257','#6b4a86','#111111']},
elektriker:{wort:'ein Elektrobetrieb',kurz:'Elektriker',n:'Elektro Leitwerk',o:'Bischofswerda',satz:'findet den Fehler.',grund:'#efe0c0',f:['#f3bd6b','#ffd400','#ff7a1a','#4aa3ff','#38b27b']},
sanitaer:{wort:'ein Sanitärbetrieb',kurz:'Heizung und Bad',n:'Hoffmann Haustechnik',o:'Neustadt in Sachsen',satz:'Bad und Heizung.',grund:'#d3e3ea',f:['#1f4257','#8c1f1a','#2f4a3f','#33373c','#111111']},
kfz:{wort:'eine Kfz-Werkstatt',kurz:'Kfz-Werkstatt',n:'Autowerkstatt Zündwerk',o:'Bautzen',satz:'Für alle Marken.',grund:'#ecd8d1',f:['#8c1f1a','#1f4257','#33373c','#c06a10','#111111']},
friseur:{wort:'ein Friseursalon',kurz:'Friseur',n:'Salon Haarwerk',o:'Dresden',satz:'',grund:'#f1ded2',f:['#5b2411','#1f3d36','#2b2d42','#7a2e3a','#111111']},
baecker:{wort:'eine Bäckerei',kurz:'Bäckerei',n:'Bäckerei Kornwerk',o:'Pirna',satz:'',grund:'#efe3d2',f:['#0f5344']},
fleischer:{wort:'eine Fleischerei',kurz:'Fleischerei',n:'Fleischerei Kesselwerk',o:'Bad Schandau',satz:'',grund:'#f0d9d3',f:['#c3161c','#7d1420','#8d3b26','#24513a','#1f2f45']},
fewo:{wort:'eine Ferienwohnung',kurz:'Ferienwohnung',n:'Haus Apfelbaum',o:'Bad Schandau',satz:'',grund:'#d9e6da',f:['#24513a','#1f4257','#6b3a1e','#5a2a3a','#33373c']},
garten:{wort:'ein Gartenbaubetrieb',kurz:'Gartenbau',n:'Grünwerk Gartenbau',o:'Lohmen',satz:'Raus in den Garten.',grund:'#dde6cb',f:['#2f4423','#5a3a1a','#33373c','#1f4257','#111111']},
zimmerei:{wort:'eine Zimmerei',kurz:'Zimmerei',n:'Zimmerei Balkenwerk',o:'Sebnitz',satz:'Gebaut aus Holz.',grund:'#eadcc6',f:['#5a3a1a','#33373c','#2f4423','#8c1f1a','#111111']},
fliesen:{wort:'ein Fliesenlegerbetrieb',kurz:'Fliesenleger',n:'Fliesen Lehmann',o:'Heidenau',satz:'Gerade bis in die Ecke.',grund:'#dbe3e4',f:['#34474f','#8a4b1f','#1f3d36','#5a2a3a','#111111']},
metall:{wort:'ein Metallbaubetrieb',kurz:'Metallbau',n:'Metallbau Stahlhof',o:'Kamenz',satz:'Stahl in Form.',grund:'#dadfe4',f:['#2c333a','#1f4257','#c0501a','#2f4a3f','#111111']},
bau:{wort:'ein Bauunternehmen',kurz:'Bauunternehmen',n:'Bau Schubert',o:'Großröhrsdorf',satz:'Stein auf Stein.',grund:'#eed9cb',f:['#5c2f20','#33373c','#1f4257','#c06a10','#111111']}};
/* Diese Berufe haben eine eigene, fertige Seite statt der Vorlage */
const EIGEN={fewo:'fewo/index.html',baecker:'baecker/index.html',fleischer:'fleischer/index.html'};
const hell=h=>{const n=parseInt(h.slice(1),16),f=x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4};return .2126*f(n>>16)+.7152*f(n>>8&255)+.0722*f(n&255)};
const M={};const hol=u=>M[u]??=fetch(BASIS+u).then(r=>{if(!r.ok)throw Error(u);return r}).catch(e=>{delete M[u];throw e});
const text=async u=>(await hol(u)).clone().text();
let K;const kern=()=>K??=Promise.all(['kern.js','standard.js'].map(u=>new Promise((ja,nein)=>{const s=document.createElement('script');s.src=BASIS+u;s.onload=ja;s.onerror=()=>{K=null;nein(Error(u))};document.head.append(s)})));
const S={};
async function seite(g){return S[g]??=(async()=>{const v=g==='friseur'||g==='elektriker'?g:'handwerk';const[vor,innen]=await Promise.all([text('v/'+v+'.txt'),text('innen.js'),kern()]);
 const roh={vorlage:v,gewerk:g,firma:'§F§',plzort:'§O§',telefon:'01234 56789',strasse:'Musterstraße 12',orte:'§L§',gebietText:'§L§'};
 if(v==='handwerk'){roh.zeile1='§F§';roh.zeile2=G[g].satz}if(v==='elektriker'){roh.zeile1='§F§';roh.zeile2=G[g].satz}
 if(v==='friseur'){roh.zeile1='§F§';roh.zeile2=roh.zeile3='\u200b';roh.unter='Einfach schöne Haare. Schnitt, Farbe und Locken in §O§.'}
 let h=Baukasten.seite(vor,roh,STANDARD).replace(/<div class="entw">[^<]*<\/div>/,'').replace('body>footer,footer:last-of-type{padding-bottom:58px!important}','');
 h=h.replace('<header class="kopf">',()=>'<style>.kopf .knopf{flex:none}@media(max-width:760px){.kopf .name.ln{font-size:18px!important;line-height:1.15;white-space:normal!important;text-wrap:balance}}'+(v==='friseur'?'h1 .b2,h1 .b3{display:none!important}h1{line-height:1!important}':'')+'</style><header class="kopf">');
 return h.replace('</body>',()=>'<script>'+innen+'<\/script></body>')})().catch(e=>{delete S[g];throw e})}
/* Nachbarorte: sieht sofort nach der eigenen Gegend aus */
let OL;const orte=async o=>{OL??=JSON.parse(await text('orte.json'));const n=o.toLowerCase().trim();if(n.length<3)return o;const k=Object.keys(OL.o),e=k.find(x=>x.toLowerCase()===n)||k.find(x=>x.toLowerCase().startsWith(n)||n.startsWith(x.toLowerCase()));if(!e)return o+' und alles drumherum';const[a,b]=OL.o[e];return[o,...k.filter(x=>x!==e&&!OL.k.includes(x)).map(x=>[Math.hypot(OL.o[x][0]-a,(OL.o[x][1]-b)*.63),x]).sort((x,y)=>x[0]-y[0]).slice(0,4).map(x=>x[1])].join(', ')};
const adresse=n=>(n.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/&/g,' und ').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40)||'ihr-betrieb')+'.de';
/* Zustand aus- und einpacken, für Links zum Teilen. Steht hinter dem #, geht also an keinen Server. */
const b64=x=>btoa(Array.from(new TextEncoder().encode(JSON.stringify(x)),c=>String.fromCharCode(c)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const packe=z=>b64([z.g,z.n,z.o,z.c,...(z.m?[z.m]:[])]);
const t=(x,l)=>typeof x==='string'||typeof x==='number'?String(x).replace(/[\u0000-\u001f<>]/g,'').slice(0,l).trim():'';
/* Echte Angaben eines Betriebs (Bäckerei): Telefon, Adresse, Zeiten, Läden, eigene Brotnamen. Nur Bekanntes kommt durch, alles gekürzt und als reiner Text. */
const zahl=(x,a,b)=>typeof x==='number'&&x>=a&&x<=b,woche=z=>Array.isArray(z)&&z.length===7?z.map(d=>{const l=(Array.isArray(d)?Array.isArray(d[0])?d:[d]:[]).filter(p=>Array.isArray(p)&&zahl(p[0],0,24)&&zahl(p[1],0,24)&&p[1]>p[0]).slice(0,3).map(p=>[p[0],p[1]]);return l.length?l:null}):null;
const WARE={baecker:['bauernbrot','kasten','mischbrot','broetchen','mohn','eierschecke','streusel'],fleischer:['bratwurst', 'hackepeter', 'kamm', 'kassler', 'knacker', 'leberwurst', 'schinken']};
const mehr=(m,g)=>{if(!m||typeof m!=='object'||Array.isArray(m))return null;const r={echt:1},setz=(k,v)=>{if(v)r[k]=v};setz('tel',t(m.tel,26));setz('strasse',t(m.strasse,50));setz('plz',t(m.plz,5));setz('schild',t(m.schild,40));setz('zeiten',woche(m.zeiten));if(zahl(m.auf,1,14))r.auf=m.auf;
 if(Array.isArray(m.laeden)){const l=m.laeden.slice(0,12).filter(x=>x&&typeof x==='object').map(x=>({name:t(x.name,34),ort:t(x.ort,34),strasse:t(x.strasse,50),plz:t(x.plz,5),tel:t(x.tel,26),zeiten:woche(x.zeiten)})).filter(x=>x.name&&(x.zeiten||x.strasse));if(l.length>1)r.laeden=l}
 if(m.mittag&&typeof m.mittag==='object'&&Array.isArray(m.mittag.tage)){const d=m.mittag.tage.slice(0,7).map(x=>g==='fleischer'?((x=(Array.isArray(x)?x:[]).slice(0,4).filter(Array.isArray).map(y=>[t(y[0],60),zahl(y[1],.1,99)?y[1]:0]).filter(y=>y[0])),x.length?x:null):t(x,60));if(d.some(Boolean))r.mittag={...(zahl(m.mittag.von,8,15)?{von:m.mittag.von}:{}),...(zahl(m.mittag.bis,9,20)?{bis:m.mittag.bis}:{}),ort:t(m.mittag.ort,40),tage:d}}
 if(g==='fleischer'&&m.feiern&&typeof m.feiern==='object'){const f={text:t(m.feiern.text,90)};if(zahl(m.feiern.bis,20,500))f.bis=m.feiern.bis;r.feiern=f}
 if(m.ware&&typeof m.ware==='object'){const w={};for(const k of WARE[g]){const x=m.ware[k];if(!x||typeof x!=='object')continue;const e={};for(const[f,l]of[['name',30],['kurz',18],['text',70],['menge',14],['allergene',50]]){const v=t(x[f],l);if(v)e[f]=v}if(zahl(x.preis,.1,99))e.preis=x.preis;if(Array.isArray(x.tage))e.tage=x.tage.filter(d=>zahl(d,0,6)&&d%1===0);if(Object.keys(e).length)w[k]=e}if(Object.keys(w).length)r.ware=w}
 return Object.keys(r).length>1?r:null};
const sauber=z=>{if(!z||!G[z.g])return null;const m=z.g==='baecker'||z.g==='fleischer'?mehr(z.m,z.g):null;return{g:z.g,n:t(z.n,44),o:t(z.o,34),c:/^#[0-9a-f]{6}$/i.test(z.c)?z.c:G[z.g].f[0],...(m?{m}:{})}};
const lies=s=>{try{const[g,n,o,c,m]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));return sauber({g,n,o,c,m})}catch{return null}};
/* Kurzer Link: Der Entwurf liegt verschlüsselt auf dem Server. Der Schlüssel steht nur im Link hinter dem #, geht also an keinen Server. */
const kurz=async(id,wort)=>{try{const b=Uint8Array.from(atob((await text('k/'+id+'.txt')).trim()),c=>c.charCodeAt(0)),k=await crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id+wort)),'AES-GCM',false,['decrypt']);return lies(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k,b.slice(12))))}catch(e){return null}};
/* Rahmen: ein Bildschirm, in dem die Website läuft. Wechsel schieben sich von unten übereinander. */
function rahmen(ziel,{breite=0,art='leise'}={}){let akt=null,nr=0;ziel.classList.add('anprobe');
 const mass=()=>{const s=breite?ziel.clientWidth/breite:1;ziel.style.setProperty('--s',s);ziel.style.setProperty('--w',breite?breite+'px':'100%');ziel.style.setProperty('--h',breite?Math.round(ziel.clientHeight/s)+'px':'100%')};mass();new ResizeObserver(mass).observe(ziel);
 const sag=async(f,z,mehr)=>{const p={...z,ct:hell(z.c)>.36?'#17130f':'#ffffff',...mehr};f.contentWindow?.postMessage({an:p},'*');if(z.o)orte(z.o).then(l=>f.contentWindow?.postMessage({an:{l}},'*')).catch(()=>{})};
 return{get z(){return akt?.z},
 async zeig(z,mehr={}){if(akt&&akt.z.g===z.g&&!mehr.neu&&JSON.stringify(akt.z.m)===JSON.stringify(z.m)){akt.z={...z};return sag(akt.f,z,mehr)}
  const ich=++nr,f=document.createElement('iframe');f.title='Entwurf der Website';f.setAttribute('tabindex',art==='gross'?'0':'-1');if(art!=='gross')f.setAttribute('aria-hidden','true');
  const h=EIGEN[z.g]?null:await seite(z.g);if(ich!==nr)return;
  await new Promise((fertig,nein)=>{const uhr=setTimeout(()=>{ab();f.remove();nein(Error('Zeit'))},15000),hoer=e=>{if(e.source!==f.contentWindow||!e.data)return;if(e.data.bereit){if(h!==null)f.contentWindow.postMessage({seite:h},'*')}if(e.data.da){ab();fertig()}},ab=()=>{clearTimeout(uhr);removeEventListener('message',hoer)};addEventListener('message',hoer);f.src=BASIS+(EIGEN[z.g]?EIGEN[z.g]+(z.m?'#m='+b64(z.m):''):'rahmen.html');ziel.append(f)});
  if(ich!==nr){f.remove();return}
  const alt=akt;akt={f,z:{...z}};await sag(f,z,mehr);requestAnimationFrame(()=>requestAnimationFrame(()=>f.classList.add('an')));if(alt)setTimeout(()=>alt.f.remove(),950)},
 sag(m){akt?.f.contentWindow?.postMessage({an:m},'*')},
 leer(){nr++;akt=null;ziel.querySelectorAll('iframe').forEach(f=>f.remove())},get f(){return akt?.f}}}
return{G,EIGEN,BASIS,rahmen,seite,orte,adresse,packe,lies,kurz,sauber,hell}})();
