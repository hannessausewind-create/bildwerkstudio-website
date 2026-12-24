/* Baukasten-Kern: füllt eine Vorlage mit den Daten eines Betriebs. Läuft im Browser und in Node. */
(function(w){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const da=v=>Array.isArray(v)?v.length>0:v&&typeof v==='object'?true:v!==undefined&&v!==null&&v!==false&&String(v).trim()!=='';
const hol=(d,p)=>p==='.'?d['.']:p.split('.').reduce((a,k)=>a==null?a:a[k],d);
/* {{x}} sicher, {{{x}}} roh, {{json x}} für Skripte, {{#x}}…{{/x}} wenn da oder für jede Zeile, {{^x}}…{{/x}} wenn nicht da */
function fuell(t,d){
 t=t.replace(/\{\{([#^])([\w.]+)\}\}([\s\S]*?)\{\{\/\2\}\}/g,(m,a,n,i)=>{const v=hol(d,n);if(a==='^')return da(v)?'':fuell(i,d);if(!da(v))return'';if(Array.isArray(v))return v.map((x,k)=>fuell(i,Object.assign({},d,typeof x==='object'?x:{},{'.':x,nr:k,erste:k===0}))).join('');return fuell(i,typeof v==='object'?Object.assign({},d,v):d)});
 return t.replace(/\{\{json ([\w.]+)\}\}/g,(m,n)=>JSON.stringify(hol(d,n)??null).replace(/</g,'\\u003c')).replace(/\{\{\{([\w.]+)\}\}\}/g,(m,n)=>hol(d,n)??'').replace(/\{\{([\w.]+)\}\}/g,(m,n)=>esc(hol(d,n)))}
const hell=h=>{const n=parseInt(String(h).replace('#','').padEnd(6,'0').slice(0,6),16),f=x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4};return .2126*f(n>>16)+.7152*f(n>>8&255)+.0722*f(n&255)};
const auf=h=>hell(h)>.36?'#17130f':'#ffffff';
const tel=t=>{let z=String(t||'').replace(/[^\d+]/g,'');return z.startsWith('0')&&!z.startsWith('00')?'+49'+z.slice(1):z};
const kl=h=>h.replace(':00','');
const TAGE=['so','mo','di','mi','do','fr','sa'];
/* Zeiten wie „9-18“ oder „8:30-12, 13-18“ */
const zeit=s=>{const t=String(s||'').split(',').map(x=>x.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(?:-|–|bis)\s*(\d{1,2})(?::(\d{2}))?$/)).filter(Boolean).map(m=>[+m[1]+(+m[2]||0)/60,+m[3]+(+m[4]||0)/60]).filter(([a,b])=>b>a);return t.length?t:null};
function daten(roh,S){
 const v=roh.vorlage,g=v==='handwerk'?Object.assign({},S.handwerk.standard,S.handwerk.gewerke[roh.gewerk||'tischler']):S[v].standard,d=Object.assign({},g);
 /* Fertige Seite: nichts Erfundenes. Was der Betrieb nicht selbst gesagt hat, fällt weg und steht in d.fehlt */
 const PFLICHT={firma:'Firmenname',telefon:'Telefon',strasse:'Straße',plzort:'PLZ und Ort',mail:'E-Mail für Anfragen'};if(v==='friseur')PFLICHT.zeiten='Öffnungszeiten';
 d.fehlt=Object.keys(PFLICHT).filter(k=>!da(roh[k])).map(k=>PFLICHT[k]);
 if(roh.live)for(const k of['firma','telefon','strasse','plzort','zeiten','hinweis','preiseDamen','preiseHerren','preiseKinder','fakten','fragen','orte','gebietText','ladenText','ueber'])if(!da(roh[k]))d[k]=Array.isArray(g[k])?[]:'';
 d.beispielPreise=!roh.live&&v==='friseur'&&!['preiseDamen','preiseHerren','preiseKinder'].some(k=>da(roh[k]));d.langName=String(roh.firma||'').length>17;
 for(const k in roh)if(da(roh[k])||roh[k]===false||Array.isArray(roh[k]))d[k]=roh[k];
 /* Listen Eintrag für Eintrag: leere Felder behalten den Standard, {weg:true} nimmt einen Eintrag heraus */
 for(const n of['leistungen','arbeiten'])if(Array.isArray(roh[n])&&g[n])d[n]=Array.from({length:Math.max(roh[n].length,g[n].length)},(_,i)=>{const r=roh[n][i]||{},x=Object.assign({},g[n][i]);if(r.weg)return null;for(const q in r)if(da(r[q]))x[q]=r[q];if(da(r.titel)&&!da(r.um))x.um=r.titel;return x}).filter(x=>x&&da(x.titel)&&da(x.bild));
 /* Unsere Beispielfotos sind nie die Arbeiten eines echten Betriebs */
 if(v==='friseur'){if(roh.live)d.arbeiten=(roh.arbeiten||[]).filter(x=>x&&!x.weg&&da(x.bild)&&da(x.titel));d.hatArbeiten=d.arbeiten.length>0}
 d.zuBestaetigen=['zeile1','zeile2','zeile3','zeile4','unter','satz1','satz2','satz3','ladenTitel','gebietTitel','leistTitel'].filter(n=>da(g[n])&&!da(roh[n])).map(n=>g[n]).concat((g.leistungen||[]).map((x,i)=>!da(((roh.leistungen||[])[i]||{}).text)&&!((roh.leistungen||[])[i]||{}).weg?x.titel+': '+x.text:'').filter(Boolean));
 if(!/^#[0-9a-f]{6}$/i.test(d.farbe))d.farbe=g.farbe;
 d.bilder=Object.assign({},g.bilder,Object.fromEntries(Object.entries(roh.bilder||{}).filter(([,x])=>da(x))));
 const m=String(d.plzort||'').match(/^\s*(\d{5})?\s*(.*)$/);d.ort=(roh.ort||m[2]||'').replace(/\s+(OT\b|in Sachsen|i\. ?Sa\.?).*/,'');
 const er=x=>typeof x==='string'?x.replace(/\{ort\}/g,d.ort).replace(/\{firma\}/g,d.firma):Array.isArray(x)?x.map(er):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,y])=>[k,er(y)])):x;
 for(const k in d)d[k]=er(d[k]);
 d.telLink=tel(d.telefon);d.waLink=da(d.whatsapp)?tel(d.whatsapp).replace('+',''):'';d.farbeText=auf(d.farbe);d.farbeHell=hell(d.farbe)>.36;
 d.zeitenJ=Object.fromEntries(TAGE.map((t,i)=>[i,zeit((d.zeiten||{})[t])]).filter(([,z])=>z));
 d.titel=d.titel||d.firma+' · '+d.art+(d.ort?' in '+d.ort:'');d.beschreibung=d.beschreibung||[d.unter,d.firma+(d.ort?' in '+d.ort:'')+'.'].filter(da).join(' ');
 if(v==='friseur'){const f=x=>+String(x).replace(',','.')||0,r5=x=>Math.max(5,Math.round(x/5)*5);d.P={};
  const D=(d.preiseDamen||[]).filter(x=>da(x.n)),H=(d.preiseHerren||[]).filter(x=>da(x.n)),K=(d.preiseKinder||[]).filter(x=>da(x.n));
  if(D.length)d.P.Damen=Object.fromEntries(D.map(x=>[x.n,[[f(x.a),f(x.b||x.a),f(x.c||x.b||x.a)],[r5(f(x.m)*.85),r5(f(x.m)),r5(f(x.m)*1.15)]]]));if(H.length)d.P.Herren=Object.fromEntries(H.map(x=>[x.n,[f(x.a),r5(f(x.m))]]));if(K.length)d.P.Kinder=Object.fromEntries(K.map(x=>[x.n,[f(x.a),r5(f(x.m))]]));if(!Object.keys(d.P).length)d.P=null}
 /* Kein eigenes Ladenfoto: der Name des Betriebs steht auf der Hauswand */
 if(v==='friseur'&&!da((roh.bilder||{}).laden)){const w=String(d.firma).split(/\s+/),z=String(d.firma).length>13&&w.length>1?w.reduce((b,x)=>{let g=null;for(let i=1;i<w.length;i++){const p=[w.slice(0,i).join(' '),w.slice(i).join(' ')],m=Math.max(p[0].length,p[1].length);if(!g||m<g.m)g={p,m}}return g.p},0):[d.firma],g=Math.min(z.length>1?36:58,250/(Math.max(...z.map(x=>x.length))*.56));d.schild=true;d.schildY=352;d.schildZ=z.map((t,i)=>({z:t,g:g.toFixed(1),y:(z.length>1?(i-.62)*g*1.12:2).toFixed(1)}))}
 if(d.leistungen)d.leistungen=d.leistungen.filter(x=>da(x.titel)).map(x=>Object.assign({um:x.titel},x));
 if(d.fragen){d.fragen=d.fragen.filter(x=>da(x.f)&&da(x.a));d.hatFragen=d.fragen.length>0}
 if(typeof d.orte==='string')d.orteL=d.orte.split(',').map(x=>x.trim()).filter(Boolean);
 d.farbeUrl=encodeURIComponent(d.farbe);d.schema=JSON.stringify({'@context':'https://schema.org','@type':v==='friseur'?'HairSalon':v==='elektriker'?'Electrician':'HomeAndConstructionBusiness',name:d.firma,telephone:d.telLink,address:{'@type':'PostalAddress',streetAddress:d.strasse,postalCode:m[1]||'',addressLocality:d.ort,addressCountry:'DE'},url:d.adresse||undefined}).replace(/</g,'\\u003c');d.senden=SENDEN;d.sendeArt=d.live?(d.mail?'php':'mail'):'entwurf';d.jahr=new Date().getFullYear();return d}
/* Ein Absende-Weg für alle Vorlagen: Entwurf sendet nichts, fertige Seite schickt an senden.php, sonst Mailprogramm */
const SENDEN=`const sende=async(betreff,felder,foto)=>{const art={{json sendeArt}};if(art==='entwurf')return'entwurf';if(art==='php'){try{const f=new FormData;f.append('betreff',betreff);f.append('felder',JSON.stringify(felder));f.append('website','');if(foto)f.append('foto',foto);const r=await fetch('senden.php',{method:'POST',body:f});if(r.ok&&(await r.json()).ok)return'ok'}catch(e){}}location.href='mailto:{{mail}}?subject='+encodeURIComponent(betreff)+'&body='+encodeURIComponent(Object.entries(felder).map(([k,v])=>k+': '+v).join('\\n'));return'mail'};`;
function seite(vorlage,roh,S){const d=daten(roh,S);d.senden=fuell(SENDEN,d);return fuell(vorlage,d)}
w.Baukasten={fuell,daten,seite,esc,tel,auf,da};
})(typeof window!=='undefined'?window:globalThis);
