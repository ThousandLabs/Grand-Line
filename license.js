/* =====================================================================
   GRAND LINE — Licence, essai gratuit et installation (même système que les applis Thousand Labs)
   • Au 1er lancement, un identifiant d'appareil aléatoire est créé (ex : GL-7KQ2-M9XA).
   • Le client l'envoie sur WhatsApp ; le vendeur génère le code d'activation avec
     Thousand Admin (onglet Grand Line), qui signe l'identifiant (ECDSA P-256).
   • L'appli ne contient que la clé PUBLIQUE : impossible de fabriquer un code.
   • Essai gratuit de 72 h, une fois par appareil ; horloge reculée = essai terminé.
   • Transfert de licence vers un nouveau téléphone (vérifié dans Thousand Admin).
   ===================================================================== */
var GLL=(function(){
  var APP='Grand Line',APPK='grandline',TEAM='Thousand Labs',CONTACT='221711216581',CONTACT_FMT='71 121 65 81',PRICE='3 000 F',SITE='https://thousandlabs.github.io/Grand-Line/';
  var LIC_KEY='grandline_licence',ALPHA='ABCDEFGHJKMNPQRSTUVWXYZ23456789',TRIAL_MS=72*3600*1000;
  /* Clé publique Grand Line (créée dans Thousand Admin). Tant qu'elle est vide, seul l'essai gratuit fonctionne. */
  var GL_PUB={"kty":"EC","crv":"P-256","x":"ejwmUhb2qA3ggGcRruqqq3FYQJmsfnTD0aJFjYn2pQ0","y":"0TVmP8y4zpN0y8E_WN3_Ie__PN0NwY97igMzyCQrfOE"};
  var OK=false,timer=null,onStart=null,started=false;
  var $=function(s){return document.querySelector(s)};
  var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
  var I=function(p){return '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'};
  var IC={key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M15 8l2 2"/>',gift:'<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1s6 1 6 1Zm0 0c2-4 6-4 6-1s-6 1-6 1Z"/>',copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',msg:'<path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.2-4.6A8 8 0 1 1 21 12Z"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',dl:'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',swap:'<path d="M7 7h13l-4-4M17 17H4l4 4"/>',check:'<path d="m5 12 5 5L20 7"/>'};
  function save(l){try{localStorage.setItem(LIC_KEY,JSON.stringify(l));return true}catch(e){return false}}
  function get(){var l={};try{l=JSON.parse(localStorage.getItem(LIC_KEY))||{}}catch(e){}
    if(typeof l!=='object')l={};
    ['dev','sig','nid'].forEach(function(k){if(l[k]!=null)l[k]=String(l[k]).replace(/[^A-Za-z0-9_\-]/g,'').slice(0,200)});
    if(!l.dev){var r=function(){var x='',a=new Uint32Array(4);try{crypto.getRandomValues(a)}catch(e){for(var i=0;i<4;i++)a[i]=Math.random()*1e9}for(var j=0;j<4;j++)x+=ALPHA[a[j]%ALPHA.length];return x};l={dev:'GL-'+r()+'-'+r()};save(l)}
    return l}
  var sigOf=function(s){return String(s||'').replace(/\s+/g,'').replace(/^GLCODE:/i,'')};
  function unb64u(s){s=String(s).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
  function checkSig(sig){var c=sigOf(sig);if(!c||!GL_PUB||!(window.crypto&&crypto.subtle))return Promise.resolve(false);var x=get().xfer;if(x&&x.sig===c)return Promise.resolve(false);
    return crypto.subtle.importKey('jwk',GL_PUB,{name:'ECDSA',namedCurve:'P-256'},false,['verify']).then(function(k){return crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,unb64u(c),new TextEncoder().encode(get().dev))}).catch(function(){return false})}
  /* ---------- Essai gratuit 72 h ---------- */
  function trial(){var l=get(),s=+l.trial||0;if(l.xfer)return{started:true,active:false,left:0};if(!s)return{started:false,active:false,left:0};var n=Date.now(),seen=Math.max(+l.seen||0,s);var left=n<seen-10*60*1000?0:Math.max(0,s+TRIAL_MS-n);return{started:true,active:left>0,left:left,back:n<seen-10*60*1000}}
  /* Traces de l'essai : la date de début est recopiée à 4 endroits (stockage, cookie, base interne, cache). */
  var TLT=(function(){var K='tl_trial_'+APPK,okv=function(v){return v>1.6e12&&v<4e12};
    function ckGet(){try{var m=document.cookie.match(new RegExp('(?:^|;\\s*)'+K+'=(\\d+)'));return m?+m[1]:0}catch(e){return 0}}
    function ckSet(v){try{document.cookie=K+'='+v+';max-age=315360000;path=/;SameSite=Lax'}catch(e){}}
    function idb(w,v){return new Promise(function(res){try{var r=indexedDB.open('thousandlabs',1);r.onupgradeneeded=function(){try{r.result.createObjectStore('kv')}catch(e){}};r.onerror=function(){res(0)};r.onsuccess=function(){try{var tx=r.result.transaction('kv',w?'readwrite':'readonly'),st=tx.objectStore('kv');if(!w){var g=st.get(K);g.onsuccess=function(){res(+g.result||0)};g.onerror=function(){res(0)}}else{st.put(v,K);tx.oncomplete=function(){res(1)};tx.onerror=function(){res(0)}}}catch(e){res(0)}}}catch(e){res(0)}})}
    function cGet(){try{return caches.open('tl-trace').then(function(c){return c.match('./__tl/'+K)}).then(function(m){return m?m.text().then(function(t){return +t||0}):0}).catch(function(){return 0})}catch(e){return Promise.resolve(0)}}
    function cSet(v){try{caches.open('tl-trace').then(function(c){return c.put('./__tl/'+K,new Response(String(v)))}).catch(function(){})}catch(e){}}
    var last=0;
    function sync(cur,restore,force){var n=Date.now();if(!force&&n-last<30000)return;last=n;Promise.all([idb(false),cGet()]).then(function(r){var all=[+cur||0,ckGet(),r[0],r[1]].filter(okv);if(!all.length)return;var t=Math.min.apply(null,all);if(ckGet()!==t)ckSet(t);idb(true,t);cSet(t);if(t!==(+cur||0))restore(t)}).catch(function(){})}
    return{sync:sync}})();
  function heal(f){if(OK)return;TLT.sync(+get().trial||0,function(t){if(OK)return;var l=get();l.trial=t;l.seen=Math.max(+l.seen||0,t);save(l);if(!trial().active)return lock();tick()},f)}
  function touch(){heal();var l=get();if(!l.trial)return;l.seen=Math.max(+l.seen||0,Date.now());save(l)}
  var fmt=function(ms){var m=Math.max(1,Math.ceil(ms/60000)),h=Math.floor(m/60);return h?h+' h '+String(m%60).padStart(2,'0')+' min':m+' min'};
  /* ---------- Transfert ---------- */
  function xcode(id,sig){return crypto.subtle.digest('SHA-256',new TextEncoder().encode('TL-XFER/v1|'+APPK+'|'+id+'|'+sig)).then(function(b){var d=new Uint8Array(b),s='';for(var i=0;i<10;i++)s+=ALPHA.charAt(d[i]%ALPHA.length);return s.slice(0,5)+'-'+s.slice(5)})}
  var wa=function(t){return 'https://wa.me/'+CONTACT+'?text='+encodeURIComponent(t)};
  var buyMsg=function(){var n='';try{n=(JSON.parse(localStorage.getItem('grandline.v1')||'{}').name||'').trim()}catch(e){}return 'Bonjour, je souhaite activer '+APP+' ('+PRICE+').'+(n?'\nNom : '+n:'')+'\n\nMon identifiant : '+get().dev+'\n\nMerci de m\'indiquer comment payer (Wave ou Orange Money).'}
  function copy(t,msg){var done=function(){toast(msg||'Copié')};try{navigator.clipboard.writeText(t).then(done,fb)}catch(e){fb()}function fb(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');done()}catch(e){toast('Copie impossible : notez le texte à la main.')}a.remove()}}
  function toast(t){var d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2800)}
  function brand(){return '<div class="tlb"><svg width="30" height="30" viewBox="0 -2 120 120" aria-hidden="true"><path d="M20 102 V22 L60 72 L100 22 V102" fill="none" stroke="currentColor" stroke-width="15"/><circle cx="60" cy="44" r="7" fill="#E8A317"/><circle cx="70" cy="27" r="4.5" fill="#E8A317"/></svg><span><span class="small mut" style="display:block">Une appli de</span><b style="letter-spacing:1.5px">THOUSAND LABS</b></span></div><p class="small" style="text-align:center;margin:4px 0 0"><a href="https://thousandlabs.github.io/" target="_blank" rel="noopener">Découvrir nos autres applis</a></p>'}
  function idBlock(){var d=get().dev;return '<div class="glid"><span class="small mut">Votre identifiant</span><b>'+esc(d)+'</b><button class="btn ghost" data-gl="copyid">'+I(IC.copy)+'Copier</button></div>'}
  /* ---------- Écran d'activation ---------- */
  function lock(msg){var l=get(),ti=trial(),el=$('#glock');if(!el){el=document.createElement('div');el.id='glock';document.body.appendChild(el)}document.body.classList.add('gl-locked');
    var head;if(l.xfer)head='<h2>Licence transférée</h2><p class="mut">Cette licence a été transférée vers un autre téléphone le '+new Date(l.xfer.at).toLocaleDateString('fr-FR')+'. Pour réutiliser '+APP+' ici, il faut un nouveau code.</p><div class="card"><b>Code de transfert : '+esc(l.xfer.code)+'</b><p class="small mut">Envoyez ce code et la preuve de licence au vendeur s\'il ne les a pas encore reçus.</p><a class="btn" href="'+wa('Bonjour, je souhaite transférer ma licence '+APP+' vers un nouveau téléphone.\n\nAncien identifiant : '+l.dev+'\nCode de transfert : '+l.xfer.code+'\nPreuve de licence : '+l.xfer.sig+'\n\nNouvel identifiant : '+(l.xfer.nid||''))+'" target="_blank" rel="noopener">'+I(IC.msg)+'Envoyer sur WhatsApp</a></div>';
    else if(ti.back)head='<h2>Appli verrouillée</h2><p class="mut">L\'heure de cet appareil a été reculée pendant l\'essai gratuit. Seul un code d\'activation peut débloquer '+APP+'.</p>';
    else if(ti.active)head='<h2>Activer '+APP+'</h2><p class="mut">Il vous reste <b>'+fmt(ti.left)+'</b> d\'essai gratuit. Activez maintenant pour garder l\'appli à vie.</p><button class="btn ghost big" data-gl="back">Continuer l\'essai</button>';
    else if(ti.started)head='<h2>Votre essai de 72 h est terminé</h2><p class="mut">Merci d\'avoir essayé '+APP+' ! Votre progression, vos cartes et vos badges sont conservés : activez l\'appli pour continuer votre traversée.</p>';
    else head='<h2>Bienvenue à bord de '+APP+'</h2><p class="mut">L\'appli complète pour apprendre l\'anglais, du niveau A1 au C2 : leçons, histoires, prononciation, cartes et défis. Essayez-la gratuitement pendant 72 h, sans rien payer.</p><button class="btn sun big" data-gl="trial">'+I(IC.gift)+'Commencer l\'essai gratuit de 72\u00a0h</button>';
    el.innerHTML='<div class="glin"><div class="gllogo">'+(window.GL_LOGO||'')+'</div>'+head+
      '<div class="card"><h3>'+I(IC.key)+' Activer '+APP+'</h3><p class="small">Licence à vie pour cet appareil : <b>'+PRICE+'</b>, paiement unique.</p><ol class="small glst"><li>Envoyez votre identifiant au vendeur sur WhatsApp ('+CONTACT_FMT+').</li><li>Après le paiement (Wave ou Orange Money), vous recevez votre code d\'activation.</li><li>Collez le code ci-dessous et touchez « Activer ».</li></ol>'+idBlock()+
      '<a class="btn sun big" style="margin:10px 0" href="'+wa(buyMsg())+'" target="_blank" rel="noopener">'+I(IC.msg)+'Envoyer mon identifiant sur WhatsApp</a><p class="small mut" style="margin:-4px 0 8px">WhatsApp s\'ouvre avec le message déjà rempli : il ne reste qu\'à toucher Envoyer.</p>'+
      '<label class="f">Code d\'activation<textarea class="fld" id="glcode" rows="3" autocapitalize="off" spellcheck="false" placeholder="Collez ici le code reçu sur WhatsApp"></textarea></label>'+(msg?'<p class="glerr">'+esc(msg)+'</p>':'')+
      '<button class="btn sun" style="width:100%" data-gl="activate">'+I(IC.check)+'Activer</button>'+(GL_PUB?'':'<p class="small mut" style="margin-top:8px">L\'activation par code ouvre très bientôt. En attendant, l\'essai gratuit est disponible.</p>')+'</div>'+
      '<div class="card" data-tli></div>'+brand()+'<p class="small mut" style="text-align:center">Sur iPhone, installez l\'appli avant de l\'activer, puis ouvrez-la toujours depuis son icône.</p></div>';
    instUpd();window.scrollTo(0,0)}
  function back(){if(!OK&&!trial().active)return false;unlock();return true}
  function unlock(){document.body.classList.remove('gl-locked');var el=$('#glock');if(el)el.remove();if(!started&&onStart){started=true;onStart()}else if(window.GLRender)window.GLRender()}
  function enterTrial(first){touch();unlock();if(!timer)timer=setInterval(tick,30000);if(first)toast('Essai gratuit activé : 72 h pour tout découvrir.')}
  function tick(){if(OK){clearInterval(timer);timer=null;return}touch();if(!trial().active){clearInterval(timer);timer=null;lock();return}var b=$('#gltb');if(b)b.outerHTML=bar()}
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&timer)tick()});
  function bar(){if(OK)return '';var t=trial();if(!t.active)return '';return '<button id="gltb" class="gltb" data-gl="buy">'+I(IC.gift)+'<span>Essai gratuit : <b>'+fmt(t.left)+'</b></span><em>Activer</em></button>'}
  /* ---------- Carte « Licence » du profil ---------- */
  function card(){var l=get(),t=trial();var st=OK?'<p class="okt">'+I(IC.check)+' '+APP+' est activée sur cet appareil.</p>':t.active?'<p>Essai gratuit en cours : il reste <b>'+fmt(t.left)+'</b>.</p>':'<p>Non activée.</p>';
    return '<div>'+st+idBlock()+(OK?'<p class="small mut" style="margin-top:10px">Navigateur vidé ou nouveau téléphone : saisissez simplement votre code d\'activation sur l\'écran d\'activation. '+APP+' le réactive tout seul (3 fois par mois au plus) et l\'ancien appareil se verrouille.</p><details style="margin-top:10px"><summary><b>Transférer ma licence vers un nouveau téléphone</b></summary><p class="small mut">'+APP+' se verrouillera sur ce téléphone et affichera un code de transfert à envoyer au vendeur, qui vous donnera un code pour le nouveau téléphone. Faites d\'abord une sauvegarde de votre progression.</p><label class="f">Identifiant du nouveau téléphone (facultatif)<input class="fld" id="glnid" placeholder="GL-XXXX-XXXX"></label><button class="btn ghost" data-gl="xfer" style="color:var(--ko)">'+I(IC.swap)+'Transférer ma licence</button></details>':'<a class="btn" style="width:100%;margin-top:10px" href="'+wa(buyMsg())+'" target="_blank" rel="noopener">'+I(IC.msg)+'Envoyer mon identifiant sur WhatsApp</a><button class="btn sun" style="width:100%;margin-top:8px" data-gl="buy">'+I(IC.key)+'J\'ai reçu mon code : activer ('+PRICE+')</button>')+'</div><div class="gsep" data-tli></div>'}
  /* ---------- Installation (PWA) ---------- */
  var evt=null;try{addEventListener('beforeinstallprompt',function(e){e.preventDefault();evt=e;instUpd()});addEventListener('appinstalled',function(){evt=null;instUpd();toast(APP+' est installée sur votre appareil.')})}catch(e){}
  function sa(){try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}}
  function ios(){var u=navigator.userAgent||'';return /iphone|ipad|ipod/i.test(u)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
  function bw(){var u=navigator.userAgent||'';if(!/android/i.test(u))return '';return navigator.brave?'Brave':/OPR\/|Opera/.test(u)?'Opera':/Firefox\//.test(u)?'Firefox':/MiuiBrowser/.test(u)?'Mi Browser':/HeyTapBrowser/.test(u)?'HeyTap':/PHX\//.test(u)?'Phoenix':/UCBrowser/.test(u)?'UC Browser':''}
  function inst(){var h='<h3 style="margin-bottom:8px">'+I(IC.dl)+' Installer l\'application</h3>';
    if(evt)h+='<p class="small">Votre navigateur peut installer '+APP+' comme une vraie application : icône propre, plein écran et ouverture sans Internet.</p><button class="btn" style="width:100%" data-gl="install">'+I(IC.dl)+'Installer '+APP+'</button>';
    else if(sa())h+='<p class="small okt">'+I(IC.check)+' '+APP+' est ouverte comme une application.</p>';
    else h+='<p class="small">Installez '+APP+' sur votre écran d\'accueil : elle s\'ouvrira comme une vraie application, même sans Internet.</p>';
    var B=bw();if(B&&!evt&&!sa())h+='<p class="small glerr">Vous utilisez '+B+' : il ne crée qu\'un simple raccourci. Pour installer la vraie application, ouvrez ce lien dans Chrome.</p><button class="btn ghost" data-gl="copylink">'+I(IC.copy)+'Copier le lien</button>';
    var A='<p><b>Android (Chrome)</b></p><ol class="small glst"><li>Ouvrez le lien de l\'appli dans Chrome, avec Internet.</li><li>Touchez le menu (les trois points).</li><li>Choisissez « Installer l\'application » (évitez « Ajouter à l\'écran d\'accueil », qui crée un simple raccourci).</li><li>Si l\'option n\'apparaît pas : rechargez la page, attendez quelques secondes et réessayez.</li></ol>';
    var IO='<p><b>iPhone / iPad (Safari)</b></p><ol class="small glst"><li>Ouvrez le lien dans Safari.</li><li>Touchez Partager (le carré avec une flèche).</li><li>Choisissez « Sur l\'écran d\'accueil », puis Ajouter.</li></ol>';
    var C='<p><b>Ordinateur (Chrome, Edge)</b></p><p class="small">Cliquez sur l\'icône d\'installation à droite de la barre d\'adresse.</p>';
    return h+'<details style="margin-top:10px"'+(evt||sa()?'':' open')+'><summary><b>Comment installer, pas à pas</b></summary>'+(ios()?IO+A:A+IO)+C+'</details><p class="small mut" style="margin-top:8px">Lien officiel : <a href="'+SITE+'">'+SITE.replace('https://','')+'</a></p>'}
  function instUpd(){document.querySelectorAll('[data-tli]').forEach(function(e){e.innerHTML=inst()})}
  /* ---------- Actions ---------- */
  document.addEventListener('click',function(ev){var b=ev.target.closest('[data-gl]');if(!b)return;var a=b.getAttribute('data-gl');
    if(a==='copyid')return copy(get().dev,'Identifiant copié');
    if(a==='copylink')return copy(SITE,'Lien copié : collez-le dans Chrome');
    if(a==='trial'){var l=get();if(!l.trial){l.trial=Date.now();l.seen=l.trial;save(l);heal(true)}return trial().active?enterTrial(true):lock()}
    if(a==='buy')return lock();
    if(a==='back')return back();
    if(a==='install'&&evt){evt.prompt();evt.userChoice.then(function(){evt=null;instUpd()});return}
    if(a==='activate'){var c=sigOf(($('#glcode')||{}).value);if(!c)return lock('Collez votre code d\'activation.');var x=get().xfer;if(x&&x.sig===c)return lock('Ce code a été transféré vers un autre téléphone : il ne fonctionne plus ici.');if(!(window.crypto&&crypto.subtle))return lock('Ouvrez l\'appli depuis son lien https pour l\'activer.');
      (window.TLC?TLC.ok('grandline',c,checkSig,function(){return get().dev},function(d){var l=get();l.dev=d;save(l)}):checkSig(c)).then(function(ok){if(ok){var l=get();l.sig=c;l.at=Date.now();delete l.xfer;save(l);OK=true;clearInterval(timer);timer=null;toast(APP+' est activée. Bienvenue à bord !');unlock()}else lock(GL_PUB?'Ce code ne correspond pas à cet appareil. Vérifiez qu\'il a été fait pour l\'identifiant '+get().dev+'.':'L\'activation par code n\'est pas encore ouverte. Utilisez l\'essai gratuit en attendant.')});return}
    if(a==='xfer'){if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='Appuyez encore pour confirmer le transfert';return}var l=get();if(!OK||!l.sig)return;var nid=String(($('#glnid')||{}).value||'').trim().replace(/[^A-Za-z0-9-]/g,'').slice(0,40);
      xcode(l.dev,l.sig).then(function(code){l.xfer={code:code,sig:l.sig,nid:nid,at:Date.now()};try{TLC.revoke('grandline',l.sig)}catch(e){}delete l.sig;if(!save(l))return toast('Transfert impossible : le stockage du navigateur est bloqué.');OK=false;lock()});return}
  });
  /* ---------- Démarrage ---------- */
  function boot(start){onStart=start;var l=get();checkSig(l.sig).then(function(ok){OK=!!ok;if(OK){try{TLC.sync('grandline',l.sig,l.dev,function(){var x=get();delete x.sig;save(x);location.reload()})}catch(e){}return unlock()}heal(true);var t=trial();if(t.active)enterTrial(false);else lock()})}
  if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
  return{back:back,contact:CONTACT,boot:boot,bar:bar,card:card,instUpd:instUpd,ok:function(){return OK},essai:trial,dev:function(){return get().dev}};
})();
