// Verbindung zum Speicher. Ohne Zugang (konfig.js leer) antwortet die Probe aus probe.js.
(()=>{const K=window.ZENTRALE||{},ort='zentrale-anmeldung';
const lesen=()=>{try{return JSON.parse(localStorage.getItem(ort))}catch{return null}},merken=x=>{try{x?localStorage.setItem(ort,JSON.stringify(x)):localStorage.removeItem(ort)}catch{}};
async function schicken(pfad,daten,marke,art='POST'){let r;
 try{r=await fetch(K.url+pfad,{method:art,headers:{'content-type':'application/json',apikey:K.schluessel,...(marke||!/^sb_/.test(K.schluessel)?{authorization:'Bearer '+(marke||K.schluessel)}:{})},body:JSON.stringify(daten)})}catch{throw Error('KEIN_NETZ')}
 const t=await r.text();let d=null;try{d=t?JSON.parse(t):null}catch{}
 if(!r.ok)throw Object.assign(Error(d?.error_code||d?.message||d?.msg||'FEHLER'),{status:r.status});return d}
const neu=d=>{const x={marke:d.access_token,frisch:d.refresh_token,bis:Date.now()+(d.expires_in-60)*1000,mail:d.user?.email};merken(x);return x};
let laeuft=null;
const auffrischen=alt=>laeuft||=schicken('/auth/v1/token?grant_type=refresh_token',{refresh_token:alt.frisch}).then(neu).catch(e=>{const x=lesen();if(x&&x.frisch!==alt.frisch)return x;if(e.message!=='KEIN_NETZ')merken(null);throw e.message==='KEIN_NETZ'?e:Error('ABGEMELDET')}).finally(()=>laeuft=null);
const marke=async()=>{let x=lesen();if(!x)throw Error('ABGEMELDET');if(x.bis<Date.now())x=await auffrischen(x);return x.marke};
window.NETZ=!K.url?window.PROBE:{
 angemeldet:()=>lesen()?.mail||'',
 anmelden:(mail,passwort)=>schicken('/auth/v1/token?grant_type=password',{email:mail,password:passwort}).then(neu),
 zugang:(mail,passwort)=>schicken('/auth/v1/signup?redirect_to='+encodeURIComponent(location.origin+location.pathname),{email:mail,password:passwort}),
 vergessen:mail=>schicken('/auth/v1/recover?redirect_to='+encodeURIComponent(location.origin+location.pathname),{email:mail}),
 passwort:async p=>schicken('/auth/v1/user',{password:p},await marke(),'PUT'),
 abmelden:async()=>{const x=lesen();merken(null);if(x)await schicken('/auth/v1/logout',{},x.marke).catch(()=>{})},
 // Der Link aus einer Mail bringt die Anmeldung in der Adresse mit
 ausLink(){const p=new URLSearchParams(location.hash.slice(1)),a=p.get('access_token');if(!a)return'';history.replaceState(null,'',location.pathname);
  let mail='';try{mail=JSON.parse(atob(a.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).email}catch{}neu({access_token:a,refresh_token:p.get('refresh_token'),expires_in:+p.get('expires_in')||3600,user:{email:mail}});return p.get('type')||'ja'},
 rufen:async(fn,a={})=>{const los=async()=>schicken('/rest/v1/rpc/'+fn,a,await marke());try{return await los()}catch(e){if(e.status!==401)throw e;const x=lesen();if(!x)throw Error('ABGEMELDET');await auffrischen(x);return los()}},
 offen:(fn,a={})=>schicken('/rest/v1/rpc/'+fn,a)};
window.FEHLER=e=>({KEIN_NETZ:'Keine Verbindung. Bitte prüfen Sie Ihr Internet.',ABGEMELDET:'Bitte melden Sie sich neu an.',invalid_credentials:'Mail-Adresse oder Passwort stimmt nicht.',email_not_confirmed:'Bitte klicken Sie zuerst auf den Link in unserer Mail.',weak_password:'Das Passwort ist zu kurz.',over_email_send_rate_limit:'Bitte warten Sie kurz und versuchen Sie es dann noch einmal.',
 SCHON_ERLEDIGT:'Das hat gerade schon jemand erledigt.',FEHLT:'Das gibt es nicht mehr.',NUR_CHEF:'Das darf nur der Chef ändern.',KONTAKT_FEHLT:'Bitte geben Sie eine Telefonnummer oder Mail-Adresse an.',ZU_VIELE:'Gerade kommen sehr viele Nachrichten an. Bitte rufen Sie uns an.',FOTO_ZU_GROSS:'Das Foto ist zu groß.',KEIN_FOTO:'Diese Datei ist kein Foto.',DATUM:'Bitte prüfen Sie die beiden Tage.',BETRIEB_FEHLT:'Dieses Formular gibt es nicht mehr.'}[e?.message]||(/duplicate key.*slug/.test(e?.message)?'Diese Adresse ist schon vergeben.':/check constraint/.test(e?.message)?'Eine Angabe ist zu lang oder passt nicht.':'Das hat nicht geklappt. Bitte versuchen Sie es noch einmal.'));
})();
