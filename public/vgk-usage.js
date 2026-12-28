/* Anonymous Kids page and game counters; no ids, scores or personal data. */
(function(){
 if(location.hostname!=='kids.valiantguardianministries.org'||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return;
 const slug=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
 const allowed=/^\/(?:games(?:\/(?:cube-chess(?:\.html)?|(?:bible-trivia|code-breaker|guardian-armory)(?:\/index\.html)?\/?))?|world\/(?:ancient|medieval|feudal|modern|frontier|age-of-sail|industrial|future)\/(?:boys|girls)\/?)?\/?$/;
 if(!allowed.test(location.pathname))return;
 const send=(event,key)=>{void fetch('https://discipleship.valiantguardianministries.org/api/vgm-usage',{method:'POST',credentials:'omit',mode:'cors',referrerPolicy:'no-referrer',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({event,key})}).catch(()=>{});};
 window.vgkUsage=send;
 const game=location.pathname.match(/^\/games\/(cube-chess|bible-trivia|code-breaker|guardian-armory)(?:\.html|\/index\.html|\/)?$/);
 const page=game?game[1]:slug(location.pathname.replace(/\.html$/,''))||'home';send('page',page);
 document.addEventListener('change',e=>{
  if(!e.isTrusted||!(e.target instanceof HTMLSelectElement)||!e.target.closest('.filters'))return;
  const label=e.target.closest('label')?.querySelector('span')?.textContent;
  if(label==='Recommended age')send('filter','age-'+slug(e.target.value));
  if(label==='Resource'||label==='Audience')send('filter',slug(e.target.value));
 });
 document.addEventListener('click',e=>{
  if(!e.isTrusted||!(e.target instanceof Element))return;
  const a=e.target.closest('a[href]');if(!a)return;let u;try{u=new URL(a.href)}catch{return;}
  if(u.origin!==location.origin||u.pathname!=='/')return;
  for(const key of ['audience','resource'])if(u.searchParams.has(key))send('filter',slug(u.searchParams.get(key)));
 });
})();
