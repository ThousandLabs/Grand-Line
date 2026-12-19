/* Thousand Labs — statistiques : un identifiant d'appareil tiré au hasard, l'appli, l'événement
   (visite du jour, essai, activation), le modèle du téléphone, le statut (essai, à vie, expiré…) et
   l'identifiant d'activation (pour relier l'appareil au client dans Thousand Admin). Aucun nom, numéro
   ni contenu saisi dans l'appli n'est envoyé. */
(function(){var EP='https://script.google.com/macros/s/AKfycbzcejzdzXU6rjj0xL6upMCOKbj-ovVBOB70d6h4G7nX_fvtjRR468FWjTzAu4uH9tcjCA/exec',APP='grandline';
function g(k){try{return localStorage.getItem(k)}catch(e){return null}}
function s(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function j(k){try{return JSON.parse(g(k))||{}}catch(e){return{}}}
function ok(f){try{return!!f()}catch(e){return false}}
var TRIAL=function(){return !!j('grandline_licence').trial},ACTIVE=function(){return window.GLL&&GLL.ok()};
var dev=g('tl_dev');if(!dev||!/^[a-z0-9]{6,32}$/.test(dev)){dev=(Date.now().toString(36)+Math.random().toString(36).slice(2,10)).slice(0,20);s('tl_dev',dev)}
var DK='tl_stats_'+APP,QK='tl_stats_q';
function nomApp(){var n=g('tl_dev_nom');if(n)return n;var u=navigator.userAgent||'',m;
if(/iPad/.test(u))n='iPad';else if(/iPhone/.test(u))n='iPhone';else if((m=u.match(/Android[^;)]*;\s*([^;)]+?)\s*(?:Build|\))/))&&m[1]&&m[1]!=='K'&&!/^wv$/.test(m[1]))n=m[1];else if(/Android/.test(u))n='Android';else if(/Windows/.test(u))n='Ordinateur Windows';else if(/Macintosh/.test(u))n='Mac';else if(/CrOS/.test(u))n='Chromebook';else if(/Linux/.test(u))n='Ordinateur Linux';else n='Appareil';return n}
var NOM=nomApp();try{if(!g('tl_dev_nom')&&navigator.userAgentData&&navigator.userAgentData.getHighEntropyValues)navigator.userAgentData.getHighEntropyValues(['model']).then(function(h){var m=String(h&&h.model||'').trim();if(m){NOM=m.slice(0,40);s('tl_dev_nom',NOM)}},function(){})}catch(e){}
function statut(){try{if(GLL.ok())return 'vie';if(!!j('grandline_licence').xfer)return 'transfere';var t=GLL.essai();return t.active?'essai':t.started?'expire':'nouveau'}catch(e){return 'inconnu'}}
function infos(){var i='';try{i=String(GLL.dev())}catch(e){}return{n:String(NOM||'').slice(0,40),s:statut(),i:/^[A-Z]{2}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(i)?i:''}}
function push(v,flag){var d=j(DK);if(d[flag])return;d[flag]=1;s(DK,JSON.stringify(d));var q=g(QK);try{q=JSON.parse(q)||[]}catch(e){q=[]}q.push({a:APP,v:v,d:dev,t:Date.now(),x:infos()});s(QK,JSON.stringify(q.slice(-300)));send()}
var busy=false;function send(){if(!EP||busy||navigator.onLine===false)return;var q;try{q=JSON.parse(g(QK))||[]}catch(e){q=[]}if(!q.length)return;var lot=q.slice(0,50);busy=true;
fetch(EP,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain'},body:JSON.stringify({e:lot})}).then(function(){var r;try{r=JSON.parse(g(QK))||[]}catch(e){r=[]}s(QK,JSON.stringify(r.slice(lot.length)));busy=false;if(r.length>lot.length)send()},function(){busy=false})}
function check(){var day=new Date().toISOString().slice(0,10);push('visite','v'+day+'-'+statut());if(ok(TRIAL))push('essai','essai');if(ok(ACTIVE))push('activation','activation');
var d=j(DK),old=Object.keys(d).filter(function(k){return/^v\d/.test(k)&&k<'v'+new Date(Date.now()-40*864e5).toISOString().slice(0,10)});if(old.length){old.forEach(function(k){delete d[k]});s(DK,JSON.stringify(d))}}
setTimeout(check,3000);setInterval(check,60000);addEventListener('online',send);document.addEventListener('visibilitychange',function(){if(!document.hidden)check()})})();
