/* Line, la mascotte de Grand Line : un manchot de bord, foulard de marin (couleur du thème) et boussole.
   LN(humeur, classes) renvoie le dessin SVG animé ; LNsay(humeur, texte) l'ajoute avec une bulle. */
(function(){
const NV='#1e2f4a',NV2='#16233a',WH='#f7f7f4',OR='#f08a24',OR2='#d9601a',INK='#14212b';
const SC='style="fill:var(--sea,#0e7486)"';
/* Ailerons selon la pose : [gauche, droite], chacun dans son groupe (animé depuis l'épaule) */
const FL=`<path d="M28 62q-13 22-7 44q10-8 14-31z" fill="${NV2}"/>`,FR=`<path d="M92 62q13 22 7 44q-10-8-14-31z" fill="${NV2}"/>`;
const UL=`<path d="M31 62q-22-9-27-31q15 3 33 22z" fill="${NV2}"/>`,UR=`<path d="M89 62q22-9 27-31q-15 3-33 22z" fill="${NV2}"/>`;
const ARMS={
 down:[FL,FR],
 up:[UL,UR],
 wave:[FL,`<g class="lnw">${UR}</g>`],
 hold:['',''],
 chin:[FL,`<ellipse cx="80" cy="62" rx="6.5" ry="15" fill="${NV2}" transform="rotate(-38 80 62)"/>`],
 mic:[FL,`<ellipse cx="82" cy="64" rx="6.5" ry="15" fill="${NV2}" transform="rotate(-30 82 64)"/>`]
};
/* Ailerons devant le ventre, pour tenir un objet */
const HANDS=`<ellipse cx="42" cy="90" rx="6.5" ry="13" fill="${NV2}" transform="rotate(-40 42 90)"/><ellipse cx="78" cy="90" rx="6.5" ry="13" fill="${NV2}" transform="rotate(40 78 90)"/>`;
const EYES={
 n:`<g class="lne"><ellipse cx="51" cy="42" rx="4" ry="5.2" fill="${INK}"/><ellipse cx="69" cy="42" rx="4" ry="5.2" fill="${INK}"/><circle cx="52.4" cy="40.2" r="1.5" fill="#fff"/><circle cx="70.4" cy="40.2" r="1.5" fill="#fff"/></g>`,
 h:`<path d="M46 43q5-6 10 0M64 43q5-6 10 0" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
 c:`<path d="M46 42q5 3.5 10 0M64 42q5 3.5 10 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
 w:`<ellipse cx="51" cy="41" rx="5" ry="6.6" fill="${INK}"/><ellipse cx="69" cy="41" rx="5" ry="6.6" fill="${INK}"/><circle cx="52.6" cy="38.8" r="1.9" fill="#fff"/><circle cx="70.6" cy="38.8" r="1.9" fill="#fff"/><path d="M45 31l10-2M75 31l-10-2" stroke="${NV}" stroke-width="2" stroke-linecap="round"/>`,
 s:`<g class="lne"><ellipse cx="51" cy="43" rx="3.8" ry="4.6" fill="${INK}"/><ellipse cx="69" cy="43" rx="3.8" ry="4.6" fill="${INK}"/><circle cx="52.2" cy="41.6" r="1.3" fill="#fff"/><circle cx="70.2" cy="41.6" r="1.3" fill="#fff"/></g><path d="M45 37l9-3M75 37l-9-3" stroke="${NV}" stroke-width="2.2" stroke-linecap="round"/>`,
 k:`<ellipse cx="51" cy="42" rx="4" ry="5.2" fill="${INK}"/><circle cx="52.4" cy="40.2" r="1.5" fill="#fff"/><path d="M64 43q5-5 10 0" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
 u:`<g class="lne"><ellipse cx="51" cy="42" rx="4" ry="5.2" fill="${INK}"/><ellipse cx="69" cy="42" rx="4" ry="5.2" fill="${INK}"/><circle cx="52.6" cy="39.4" r="1.6" fill="#fff"/><circle cx="70.6" cy="39.4" r="1.6" fill="#fff"/></g><path d="M64 33q5-3 10 0" stroke="${NV}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
 d:`<path d="M46.5 44q4.5 2.5 9 0M64.5 44q4.5 2.5 9 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
 g:`<path d="M42 38h15v4q-1 6-7.5 6T42 42ZM63 38h15v4q-1 6-7.5 6T63 42Z" fill="${INK}"/><path d="M57 39.5h6" stroke="${INK}" stroke-width="2"/><path d="M45 40l4 0" stroke="#fff" stroke-width="1.2" opacity=".7"/>`
};
const BEAK={
 c:`<path d="M53.5 49q6.5-3.5 13 0L60 56Z" fill="${OR}"/>`,
 o:`<path d="M53 48q7-4 14 0l-2 3H55Z" fill="${OR}"/><path d="M55 51h10q-5 7-10 0Z" fill="${OR2}"/>`,
 O:`<path d="M53.5 48q6.5-3.5 13 0l-2 2.5h-9Z" fill="${OR}"/><ellipse cx="60" cy="53.5" rx="3.6" ry="4.2" fill="${OR2}"/>`
};
const X={
 spark:`<g class="lns"><path d="M14 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#f2b705"/><path d="M104 16l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6Z" fill="#f2b705"/><path d="M108 70l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2Z" fill="#f2b705"/></g>`,
 conf:`<g class="lnc"><rect x="10" y="10" width="7" height="3.5" rx="1" fill="#f2b705" transform="rotate(30 13 12)"/><rect x="100" y="8" width="7" height="3.5" rx="1" fill="#e8590c" transform="rotate(-25 103 10)"/><rect x="6" y="52" width="6" height="3.5" rx="1" fill="#3cb6c6" transform="rotate(60 9 54)"/><rect x="108" y="48" width="6" height="3.5" rx="1" fill="#7b5ea7" transform="rotate(15 111 50)"/><circle cx="60" cy="6" r="2.6" fill="#e8590c"/><circle cx="22" cy="34" r="2" fill="#7b5ea7"/><circle cx="98" cy="32" r="2" fill="#f2b705"/></g>`,
 zz:`<g class="lnz"><text x="84" y="28" font-size="15" font-weight="800" font-family="sans-serif" ${SC}>z</text><text x="96" y="15" font-size="11" font-weight="800" font-family="sans-serif" ${SC}>z</text></g>`,
 q:`<text class="lnq" x="88" y="30" font-size="24" font-weight="800" font-family="sans-serif" ${SC}>?</text>`,
 ex:`<text class="lnq" x="92" y="30" font-size="24" font-weight="800" font-family="sans-serif" fill="#e8590c">!</text>`,
 drop:`<path d="M86 26q4.5 6.5 0 10q-4.5-3.5 0-10Z" fill="#7cc4e4"/>`,
 tear:`<path class="lnt" d="M47 50q3 4.5 0 7q-3-2.5 0-7Z" fill="#7cc4e4"/>`,
 notes:`<g class="lnn"><path d="M98 22v13a3.5 3 0 1 1-2-2.7V24l9-2v10a3.5 3 0 1 1-2-2.7V20Z" ${SC}/><path d="M16 30v10a3 2.6 0 1 1-1.8-2.3V30Z" fill="#f2b705"/></g>`,
 waves:`<path d="M98 40q4 5 0 10M104 36q7 9 0 18" stroke="var(--sea,#0e7486)" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
 heart:`<path d="M102 36l-8-8a4.6 4.6 0 0 1 8-5a4.6 4.6 0 0 1 8 5Z" fill="#e8590c"/>`
};
const PROPS={
 book:`<path d="M38 84l22 4 22-4v20l-22 4-22-4Z" fill="#c8553d"/><path d="M41 86l17 3v15l-17-3ZM79 86l-17 3v15l17-3Z" fill="#fbf7ee"/><path d="M44 91l11 2M44 95l11 2M65 93l11-2M65 97l11-2" stroke="#c9bfae" stroke-width="1"/>`+HANDS,
 phones:`<path d="M34 47q0-31 26-31t26 31" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="28" y="38" width="10" height="17" rx="4.5" ${SC}/><rect x="82" y="38" width="10" height="17" rx="4.5" ${SC}/>`,
 mic:`<path d="M84 46v8" stroke="#555" stroke-width="5" stroke-linecap="round"/><circle cx="84" cy="42" r="6" fill="#8a9299"/><path d="M80 40h8M80 43h8" stroke="#6c747a" stroke-width="1"/>`,
 pencil:`<g transform="rotate(-38 62 92)"><rect x="57" y="72" width="9" height="30" rx="2" fill="#f2b705"/><rect x="57" y="72" width="9" height="5" rx="1.5" fill="#e87a9a"/><path d="M57 102l4.5 9 4.5-9Z" fill="#f3d8b0"/><path d="M60 108l1.5 3 1.5-3Z" fill="${INK}"/></g><path d="M40 106h22" stroke="var(--sea,#0e7486)" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/>`+HANDS,
 cards:`<rect x="38" y="80" width="27" height="21" rx="3.5" fill="#fff" stroke="var(--sea,#0e7486)" stroke-width="2.2" transform="rotate(-12 51 90)"/><rect x="54" y="81" width="27" height="21" rx="3.5" fill="#fff" stroke="#f2b705" stroke-width="2.2" transform="rotate(9 67 91)"/><path d="M60 89h14M60 94h10" stroke="#c9bfae" stroke-width="1.6" transform="rotate(9 67 91)"/>`+HANDS,
 trophy:`<path d="M47 76h26v9a13 13 0 0 1-26 0Z" fill="#f2b705"/><path d="M47 78h-6a6 6 0 0 0 7 9M73 78h6a6 6 0 0 1-7 9" stroke="#f2b705" stroke-width="2.6" fill="none"/><rect x="57" y="97" width="6" height="6" fill="#d39e00"/><rect x="50" y="102" width="20" height="5.5" rx="1.5" fill="#d39e00"/><path d="M55 80v6" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/>`+HANDS,
 flame:`<g class="lnfl"><path d="M60 72q-14 11-12 24q2 11 12 11t12-11q2-13-12-24Z" fill="${OR}"/><path d="M60 86q-6 6-5 12q1 5 5 5t5-5q1-6-5-12Z" fill="#f2b705"/></g>`+HANDS,
 coin:`<circle cx="60" cy="90" r="12" fill="#f2b705" stroke="#c99400" stroke-width="2.2"/><text x="60" y="95.5" text-anchor="middle" font-size="14" font-weight="800" font-family="sans-serif" fill="#8a6500">B</text>`+HANDS
};
/* humeur : [ailerons, yeux, bec, extras, objet, animation] */
const M={
 idle:['down','n','c',[],'','bob'],
 hello:['wave','n','o',[],'','bob'],
 wink:['wave','k','o',[],'','bob'],
 happy:['down','h','o',[],'','hop'],
 cheer:['up','h','o',['spark'],'','jump'],
 oops:['down','s','c',['drop'],'','tilt'],
 think:['chin','u','c',['q'],'','bob'],
 sleep:['down','c','c',['zz'],'','breathe'],
 sad:['down','s','c',['tear'],'','droop'],
 surprise:['up','w','O',['ex'],'','pop'],
 party:['up','h','o',['conf'],'','jump'],
 perfect:['up','k','o',['spark','conf'],'','jump'],
 trophy:['hold','h','o',['spark'],'trophy','hop'],
 streak:['hold','n','o',[],'flame','bob'],
 read:['hold','d','c',[],'book','bob'],
 listen:['down','h','c',['notes'],'phones','sway'],
 speak:['mic','n','o',['waves'],'mic','bob'],
 write:['hold','d','c',[],'pencil','bob'],
 cards:['hold','n','c',[],'cards','bob'],
 coin:['hold','w','o',['spark'],'coin','hop'],
 cool:['down','g','c',[],'','sway'],
 dance:['up','h','o',['notes'],'','dance'],
 sing:['up','h','o',['notes'],'','sway'],
 fly:['up','h','o',['spark'],'','fly'],
 love:['down','h','c',['heart'],'','bob']
};
/* Gestes ponctuels (sur tout le corps) : saut, envol, pirouette, salto, danse, chant, coucou, regard */
const ACT={def:['jump','wave','look','sing','dance','spin','fly','flip'],happy:['jump','spin','flip','jump','fly'],big:['fly','flip','dance','jump','spin'],soft:['look','wave','sing','look'],hold:['jump','look','spin','sing']};
const actFor=m=>{const a=actFor0(m);return M[m]&&M[m][0]!='down'?a.filter(x=>x!='wave'):a};
const actFor0=m=>['oops','sad','sleep','think'].includes(m)?ACT.soft:['happy','wink','hello','idle','cool','love'].includes(m)?ACT.happy:['cheer','party','perfect','dance','fly','sing'].includes(m)?ACT.big:M[m]&&M[m][0]=='hold'?ACT.hold:ACT.def;
const pick=a=>a[Math.floor(Math.random()*a.length)];
window.LNM=Object.keys(M);
/* classes : "ln" + taille (sm, lg, xl) + "live" (gestes spontanés de temps en temps) + "go" (un geste dès l'apparition) */
window.LN=function(m,cls){const d=M[m]||M.idle,[a,e,b,x,p,an]=d,c=cls||'ln',ar=ARMS[a];
 const go=/\bgo\b/.test(c)&&m!='sleep'?' act-'+pick(actFor(m)):'';
 return `<svg class="${c} a-${an}${go}" viewBox="-6 -14 132 150" role="img" aria-label="Line, la mascotte" data-lnm="${m}">`+
 `<ellipse class="lnsh" cx="60" cy="127" rx="30" ry="4" fill="rgba(0,0,0,.12)"/>`+
 x.filter(k=>k=='conf'||k=='spark').map(k=>X[k]).join('')+
 `<g class="lna"><g class="lnb">`+
 `<ellipse cx="47" cy="121" rx="11" ry="5" fill="${OR}"/><ellipse cx="73" cy="121" rx="11" ry="5" fill="${OR}"/>`+
 `<g class="lnL">${ar[0]}</g><g class="lnR">${ar[1]}</g>`+
 `<ellipse cx="60" cy="72" rx="34" ry="48" fill="${NV}"/>`+
 `<ellipse cx="60" cy="84" rx="24" ry="33" fill="${WH}"/>`+
 `<path d="M56 25q4-9 10-8q-5 3-4 8Z" fill="${NV}"/>`+
 `<path d="M38 44q0-18 22-18t22 18q0 14-22 16q-22-2-22-16Z" fill="${WH}"/>`+
 `<path d="M34 60q26 14 52 0l-2 9q-24 12-48 0Z" ${SC}/><path d="M74 67l8 14-9-2Z" ${SC}/>`+
 `<circle cx="60" cy="76" r="6" fill="#f2b705" stroke="#a87b00" stroke-width="1.4"/><path d="M60 71.5l1.8 4.5-1.8 4.5-1.8-4.5Z" fill="${NV}"/>`+
 `<g class="lnE">${EYES[e]}</g><g class="lnK">${BEAK[b]}</g>`+(PROPS[p]||'')+
 x.filter(k=>k!='conf'&&k!='spark').map(k=>X[k]).join('')+
 `<g class="lnsn">${X.notes}</g>`+
 `</g></g></svg>`};
/* Gestes spontanés : toutes les quelques secondes, un Line visible fait un geste au hasard */
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!RM)setInterval(()=>{if(document.hidden)return;document.querySelectorAll('svg.ln.live').forEach(el=>{if(el.dataset.busy||Math.random()<.4)return;const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 [...el.classList].filter(k=>k.startsWith('act-')).forEach(k=>el.classList.remove(k));void el.getBoundingClientRect();
 const a='act-'+pick(actFor(el.dataset.lnm));el.classList.add(a);el.dataset.busy=1;setTimeout(()=>{el.classList.remove(a);delete el.dataset.busy},1800)})},3200);
const es=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.LNsay=function(m,t,cls){return `<div class="lnsay ${cls||''}">${LN(m,'ln live go')}<div class="lnbub">${es(t)}</div></div>`};
/* Phrases de Line (vouvoiement, comme le reste de l'appli) */
window.LNP={
 ok:['Bien vu !','Exactement !','Vous avez le pied marin !','Joli coup !','Parfait, on avance !','Rien ne vous arrête !','Très bonne réponse.'],
 ko:['Pas grave : on la revoit à la fin.','Presque ! Regardez bien la réponse.','Chaque erreur fait progresser.','On garde le cap, ça va venir.','Pas de panique, on retente plus tard.'],
 combo:{3:"3 bonnes réponses d'affilée !",5:"5 d'affilée, quelle série !",8:'8 sans erreur, vous êtes en feu !',10:"10 d'affilée : impressionnant !",15:"15 d'affilée : rien ne vous arrête !"},
 half:['Déjà la moitié ! On continue sur cette lancée ?','Mi-parcours : vous tenez le bon cap.','Vous êtes à mi-chemin, ne lâchez rien.','La moitié est faite. Le plus dur est derrière vous.'],
 end:['Leçon terminée, bravo !','Encore une étape de franchie.','Belle navigation aujourd\'hui !','Votre anglais prend le large.'],
 perfect:['Sans aucune erreur ! Chapeau.','Une leçon parfaite, rien à redire.','Zéro faute : vous naviguez comme un capitaine.'],
 fail:['Ce n\'est que partie remise. On réessaie ?','Une erreur a coulé le défi, mais pas votre progression.'],
 story:['Belle histoire ! Vous suivez l\'équipage de mieux en mieux.','Votre oreille s\'affine de jour en jour.'],
 cards:['Cartes révisées : votre mémoire vous remercie.','Révision faite, ces mots restent à bord.'],
 tap:['Hé, ça chatouille !','Allez, encore une leçon ?','Je garde le cap pour vous.','On apprend un mot de plus ?','Vous êtes en forme aujourd\'hui !','Un manchot qui parle anglais, ça existe : moi !']
};
})();
