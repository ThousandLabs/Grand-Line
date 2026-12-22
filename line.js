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
 n:`<g class="lne"><g class="lnp"><ellipse cx="50" cy="42" rx="5.4" ry="6.9" fill="${INK}"/><circle cx="51.9" cy="39.6" r="2.1" fill="#fff"/><circle cx="48.3" cy="44.6" r="1" fill="#fff" opacity=".85"/><ellipse cx="70" cy="42" rx="5.4" ry="6.9" fill="${INK}"/><circle cx="71.9" cy="39.6" r="2.1" fill="#fff"/><circle cx="68.3" cy="44.6" r="1" fill="#fff" opacity=".85"/></g></g>`,
 h:`<path d="M44 44q6-7.5 12 0M64 44q6-7.5 12 0" stroke="${INK}" stroke-width="3.1" fill="none" stroke-linecap="round"/>`,
 c:`<path d="M46 42q5 3.5 10 0M64 42q5 3.5 10 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
 w:`<g class="lnp"><ellipse cx="50" cy="41" rx="6.5" ry="8.3" fill="${INK}"/><circle cx="51.9" cy="38.6" r="2.5" fill="#fff"/><circle cx="48.3" cy="43.6" r="1" fill="#fff" opacity=".85"/><ellipse cx="70" cy="41" rx="6.5" ry="8.3" fill="${INK}"/><circle cx="71.9" cy="38.6" r="2.5" fill="#fff"/><circle cx="68.3" cy="43.6" r="1" fill="#fff" opacity=".85"/></g>`,
 s:`<g class="lne"><g class="lnp"><ellipse cx="50" cy="43.5" rx="5.1" ry="6.6" fill="${INK}"/><circle cx="51.9" cy="41.1" r="2.0" fill="#fff"/><circle cx="48.3" cy="46.1" r="1" fill="#fff" opacity=".85"/><ellipse cx="70" cy="43.5" rx="5.1" ry="6.6" fill="${INK}"/><circle cx="71.9" cy="41.1" r="2.0" fill="#fff"/><circle cx="68.3" cy="46.1" r="1" fill="#fff" opacity=".85"/></g></g><path d="M43 36l9-3.4M77 36l-9-3.4" stroke="${NV}" stroke-width="2.4" stroke-linecap="round"/>`,
 k:`<g class="lnp"><ellipse cx="50" cy="42" rx="5.4" ry="6.9" fill="${INK}"/><circle cx="51.9" cy="39.6" r="2.1" fill="#fff"/><circle cx="48.3" cy="44.6" r="1" fill="#fff" opacity=".85"/></g><path d="M64 43.5q6-6.5 12 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 u:`<g class="lne"><g class="lnp"><ellipse cx="50" cy="41" rx="5.4" ry="6.9" fill="${INK}"/><circle cx="51.9" cy="38.6" r="2.1" fill="#fff"/><circle cx="48.3" cy="43.6" r="1" fill="#fff" opacity=".85"/><ellipse cx="70" cy="41" rx="5.4" ry="6.9" fill="${INK}"/><circle cx="71.9" cy="38.6" r="2.1" fill="#fff"/><circle cx="68.3" cy="43.6" r="1" fill="#fff" opacity=".85"/></g></g><path d="M64 31q6-3.4 12 0" stroke="${NV}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
 d:`<path d="M46.5 44q4.5 2.5 9 0M64.5 44q4.5 2.5 9 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
 g:`<path d="M42 38h15v4q-1 6-7.5 6T42 42ZM63 38h15v4q-1 6-7.5 6T63 42Z" fill="${INK}"/><path d="M57 39.5h6" stroke="${INK}" stroke-width="2"/><path d="M45 40l4 0" stroke="#fff" stroke-width="1.2" opacity=".7"/>`
};
const BEAK={
 c:`<path d="M54.5 49.5q5.5-3 11 0L60 55.5Z" fill="${OR}"/>`,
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
const ACT={def:['jump','wave','look','sing','dance','spin','fly','flip','wiggle','nod','peck'],happy:['jump','spin','flip','wiggle','fly','nod'],big:['fly','flip','dance','jump','spin'],soft:['look','nod','look','shiver'],hold:['jump','look','spin','sing']};
const actFor=m=>{const a=actFor0(m);return M[m]&&M[m][0]!='down'?a.filter(x=>x!='wave'):a};
const actFor0=m=>['oops','sad','sleep','think'].includes(m)?ACT.soft:['happy','wink','hello','idle','cool','love'].includes(m)?ACT.happy:['cheer','party','perfect','dance','fly','sing'].includes(m)?ACT.big:M[m]&&M[m][0]=='hold'?ACT.hold:ACT.def;
const pick=a=>a[Math.floor(Math.random()*a.length)];
/* Garde-robe : [nom, prix, dessin] ; l'accessoire porté est dans window.LNW */
const WEAR={
 bonnet:['Bonnet de laine',50,`<path d="M30 33q2-25 30-25t30 25Z" ${SC}/><path d="M42 12l5 20M60 8v24M78 12l-5 20" stroke="#fff" stroke-width="2" opacity=".35"/><rect x="27" y="28" width="66" height="10" rx="5" fill="#f7f7f4"/><circle cx="60" cy="6" r="6.5" fill="#f7f7f4"/>`,1],
 noeud:['Nœud papillon',60,`<path d="M60 68l-17-8v17ZM60 68l17-8v17Z" fill="#d6336c"/><circle cx="60" cy="68.5" r="4.5" fill="#a61e4d"/>`],
 lunettes:['Lunettes de soleil',80,`<path d="M38 35h19v6q-1 9-9.500 9T38 41ZM63 35h19v6q-1 9-9.500 9T63 41Z" fill="#14212b"/><path d="M57 38h6M38 37l-6-2M82 37l6-2" stroke="#14212b" stroke-width="2.600"/><path d="M42 38.500l5 0M67 38.500l5 0" stroke="#fff" stroke-width="1.800" opacity=".7" stroke-linecap="round"/>`],
 capitaine:['Casquette de capitaine',100,`<g transform="translate(60 12) scale(1.04) translate(-60 -19)"><path d="M27 22q5-15 33-15t33 15q-2 7-9 8H36q-7-1-9-8Z" fill="#f7f7f4"/><path d="M33 27h54v7H33Z" fill="#16233a"/><path d="M31 34q29 9 58 0q-5 8-29 8t-29-8Z" fill="#0d1726"/><circle cx="60" cy="21" r="5.500" fill="#f2b705"/><path d="M60 17.500v7M56.500 21h7" stroke="#16233a" stroke-width="1.500"/></g>`,1],
 bouee:['Bouée',120,`<path d="M16 94a44 15 0 0 0 88 0a44 15 0 0 0-88 0Zm16-3a28 7 0 0 1 56 0a28 8 0 0 1-56 0Z" fill="#e8463c" fill-rule="evenodd"/><path d="M19 100l11-5M101 100l-11-5M50 108.500l3-10M70 108.500l-3-10" stroke="#fff" stroke-width="7"/>`],
 couronne:['Couronne dorée',250,`<path d="M36 27l-3-21 14 10L60 0l13 16L87 6l-3 21Z" fill="#f2b705" stroke="#c99400" stroke-width="1.600" stroke-linejoin="round"/><path d="M36 27h48v6H36Z" fill="#d9a000"/><circle cx="60" cy="18" r="3.400" fill="#d6336c"/><circle cx="44" cy="21" r="2.400" fill="#1e88e5"/><circle cx="76" cy="21" r="2.400" fill="#1e88e5"/>`,1]};
window.LNWEAR=WEAR;
window.LNM=Object.keys(M);
/* classes : "ln" + taille (sm, lg, xl) + "live" (gestes spontanés de temps en temps) + "go" (un geste dès l'apparition) */
window.LN=function(m,cls,wk){const wr=WEAR[wk!==undefined?wk:window.LNW];const d=M[m]||M.idle,[a,e,b,x,p,an]=d,c=cls||'ln',ar=ARMS[a];
 const go=/\bgo\b/.test(c)&&m!='sleep'?' act-'+pick(actFor(m)):'';
 return `<svg class="${c} a-${an}${go}" viewBox="-6 -14 132 150" role="img" aria-label="Line, la mascotte" data-lnm="${m}">`+
 `<ellipse class="lnsh" cx="60" cy="127" rx="30" ry="4" fill="rgba(0,0,0,.12)"/>`+
 x.filter(k=>k=='conf'||k=='spark').map(k=>X[k]).join('')+
 `<g class="lna"><g class="lnb">`+
 `<g class="lnf"><ellipse class="lnf1" cx="46" cy="121" rx="12" ry="5.5" fill="${OR}"/><ellipse class="lnf2" cx="74" cy="121" rx="12" ry="5.5" fill="${OR}"/></g>`+
 `<g class="lnL">${ar[0]}</g><g class="lnR">${ar[1]}</g>`+
 `<path d="M60 21c21 0 32 13 32 30c0 8 6 17 6 32c0 24-15 38-38 38S22 107 22 83c0-15 6-24 6-32c0-17 11-30 32-30Z" fill="${NV}"/>`+
 `<path d="M60 58c19 0 28 13 28 30c0 18-11 29-28 29S32 106 32 88c0-17 9-30 28-30Z" fill="${WH}"/>`+
 `<path class="lnh" d="M55 23q1-10 9-12q-3 5-1 8q4-4 8-3q-5 2-5 8Z" fill="${NV}"/>`+
 `<path d="M60 35c3-7 8-9 13-9c8 0 13 7 13 16c0 12-11 19-26 19S34 54 34 42c0-9 5-16 13-16c5 0 10 2 13 9Z" fill="${WH}"/>`+
 `<path d="M30 59q30 15 60 0l-1 10q-29 13-58 0Z" ${SC}/><path d="M74 67l8 14-9-2Z" ${SC}/>`+
 `<circle cx="60" cy="76" r="6" fill="#f2b705" stroke="#a87b00" stroke-width="1.4"/><path d="M60 71.5l1.8 4.5-1.8 4.5-1.8-4.5Z" fill="${NV}"/>`+
 `<g class="lnE">${EYES[e]}</g><g class="lnK">${BEAK[b]}</g>`+(wr&&!(wr[3]&&p=='phones')?`<g class="lnwr">${wr[2]}</g>`:'')+(PROPS[p]||'')+
 x.filter(k=>k!='conf'&&k!='spark').map(k=>X[k]).join('')+
 `<g class="lnsn">${X.notes}</g>`+
 `</g></g></svg>`};
/* Scènes : Line dans un petit décor animé (séries de réussites, fins de leçon) */
const SEA=`<g class="sw2"><path d="M-80 150q20-12 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V210H-80Z" style="fill:var(--sea,#0e7486)" opacity=".45"/></g>`,SEA1=`<g class="sw1"><path d="M-80 164q20-13 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V210H-80Z" style="fill:var(--sea,#0e7486)"/></g>`;
const RAYS=`<g class="srays">${[...Array(12)].map((_,i)=>`<path d="M160 100L146 -90L174 -90Z" transform="rotate(${i*30} 160 100)"/>`).join('')}</g>`;
const CL=`<g class="scl"><path d="M20 46q2-13 15-12q7-11 18-4q14-2 14 10q8 1 8 8H18q0-2 2-2Z"/><path d="M236 30q2-10 12-9q6-9 15-3q11-2 11 8q7 1 6 6h-45q0-2 1-2Z"/></g>`;
const SC_={
 surf:{m:'cheer',b:CL+SEA,f:SEA1,o:`<path d="M100 157q60 17 122-2q-10 18-60 18t-62-16Z" fill="#f2b705"/><path d="M110 160q50 12 100-1" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`},
 boat:{m:'wink',b:CL+SEA,f:SEA1,o:`<path d="M94 140h132l-17 34H112Z" fill="#b8653a"/><path d="M97 147h126" stroke="#f7f7f4" stroke-width="5"/><path d="M212 140V58" stroke="#7a4a35" stroke-width="5"/><path d="M215 60q34 16 4 48Z" fill="#f7f7f4"/>`,front:1},
 slide:{m:'happy',b:`<path d="M0 168q80-16 160-8t160 2v48H0Z" class="sice"/><path d="M30 178h70M140 184h90M210 174h60" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`,f:`<g class="ssp"><circle cx="78" cy="162" r="5"/><circle cx="64" cy="154" r="3.500"/><circle cx="56" cy="166" r="4"/><circle cx="46" cy="158" r="2.500"/></g>`,o:''},
 stage:{m:'dance',b:`<path class="sspot s1" d="M70 0L10 190H120Z"/><path class="sspot s2" d="M250 0L200 190H310Z"/><ellipse cx="160" cy="180" rx="130" ry="16" class="sfl"/>`,f:'',o:''},
 sky:{m:'fly',b:RAYS+CL,f:'',o:''},
 rays:{m:'perfect',b:RAYS,f:`<ellipse cx="160" cy="186" rx="90" ry="10" class="sfl"/>`,o:''},
 ice:{m:'party',b:CL+SEA,f:SEA1,o:`<path d="M92 156q68-13 136 0l-12 22H106Z" class="sice"/><path d="M92 156q68-13 136 0q-68 11-136 0Z" fill="#fff"/>`},
 fire:{m:'party',b:'<rect width="320" height="210" fill="#16243f"/><g class="fw f1" style="transform-origin:62px 56px" stroke="#ffd166" stroke-width="4" stroke-linecap="round"><path d="M75.5 56.0L92.0 56.0"/><path d="M72.9 63.9L86.3 73.6"/><path d="M66.2 68.8L71.3 84.5"/><path d="M57.8 68.8L52.7 84.5"/><path d="M51.1 63.9L37.7 73.6"/><path d="M48.5 56.0L32.0 56.0"/><path d="M51.1 48.1L37.7 38.4"/><path d="M57.8 43.2L52.7 27.5"/><path d="M66.2 43.2L71.3 27.5"/><path d="M72.9 48.1L86.3 38.4"/></g><g class="fw f2" style="transform-origin:258px 46px" stroke="#ff8fab" stroke-width="4" stroke-linecap="round"><path d="M273.3 46.0L292.0 46.0"/><path d="M270.4 55.0L285.5 66.0"/><path d="M262.7 60.6L268.5 78.3"/><path d="M253.3 60.6L247.5 78.3"/><path d="M245.6 55.0L230.5 66.0"/><path d="M242.7 46.0L224.0 46.0"/><path d="M245.6 37.0L230.5 26.0"/><path d="M253.3 31.4L247.5 13.7"/><path d="M262.7 31.4L268.5 13.7"/><path d="M270.4 37.0L285.5 26.0"/></g><g class="fw f3" style="transform-origin:160px 24px" stroke="#7fe0c8" stroke-width="4" stroke-linecap="round"><path d="M169.9 24.0L182.0 24.0"/><path d="M168.0 29.8L177.8 36.9"/><path d="M163.1 33.4L166.8 44.9"/><path d="M156.9 33.4L153.2 44.9"/><path d="M152.0 29.8L142.2 36.9"/><path d="M150.1 24.0L138.0 24.0"/><path d="M152.0 18.2L142.2 11.1"/><path d="M156.9 14.6L153.2 3.1"/><path d="M163.1 14.6L166.8 3.1"/><path d="M168.0 18.2L177.8 11.1"/></g>'+SEA,f:SEA1,o:`<path d="M92 156q68-13 136 0l-12 22H106Z" class="sice"/><path d="M92 156q68-13 136 0q-68 11-136 0Z" fill="#fff"/>`},
 sub:{m:'happy',b:'<rect width="320" height="210" fill="#1b7f96"/><path d="M40 0L10 200H70ZM150 0L130 200H190ZM270 0L240 200H300Z" fill="#fff" opacity=".08"/><path d="M0 178q80-18 160-6t160-6v44H0Z" fill="#e6c88a"/><path class="alg" d="M34 184q-9-20 0-36t0-34M52 184q9-16 0-30t0-26M286 180q-9-20 0-36t0-30" stroke="#2f8f5b" stroke-width="7" fill="none" stroke-linecap="round"/><g class="fsh s1"><path d="M40 64q14-13 30 0q-16 13-30 0Zm-2 0l-11-8v16Z" fill="#ffd166"/><circle cx="62" cy="62" r="2" fill="#14212b"/></g><g class="fsh s2"><path d="M236 112q14-13 30 0q-16 13-30 0Zm-2 0l-11-8v16Z" fill="#ff9f6b"/><circle cx="258" cy="110" r="2" fill="#14212b"/></g>',f:'<g class="bbl" fill="#fff" opacity=".7"><circle cx="108" cy="120" r="5"/><circle cx="214" cy="96" r="4"/><circle cx="226" cy="140" r="6"/><circle cx="94" cy="80" r="3.5"/></g>',o:''},
 night:{m:'sleep',b:`<circle cx="262" cy="42" r="20" fill="#ffd98a"/><g fill="#ffd98a" class="sst"><circle cx="50" cy="40" r="2.500"/><circle cx="100" cy="22" r="2"/><circle cx="200" cy="30" r="2"/><circle cx="30" cy="90" r="2"/></g>`+SEA,f:SEA1,o:`<path d="M92 156q68-13 136 0l-12 22H106Z" class="sice"/>`}};
window.LNscene=function(k,m,cap){const s=SC_[k]||SC_.rays,l=LN(m||s.m,'ln in').replace('<svg ','<svg x="104" y="36" width="112" height="127" ');
 return `<div class="scene sc-${k}" role="img" aria-label="Line fait la fête"><svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">${s.b}<g class="sob">${s.front?l+s.o:s.o+l}</g>${s.f}</svg>${cap?`<b class="scap">${cap}</b>`:''}</div>`};
/* Les yeux de Line suivent le doigt */
document.addEventListener('pointerdown',e=>{document.querySelectorAll('svg.ln').forEach(el=>{const p=el.querySelector('.lnp');if(!p)return;const r=el.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height*.35,d=Math.hypot(x,y)||1,k=Math.min(1,d/90);p.style.transform=`translate(${(x/d*2.6*k).toFixed(1)}px,${(y/d*2.4*k).toFixed(1)}px)`;clearTimeout(el._ey);el._ey=setTimeout(()=>{p.style.transform=''},1100)})},{passive:true});
/* Gestes spontanés : toutes les quelques secondes, un Line visible fait un geste au hasard */
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!RM)setInterval(()=>{if(document.hidden||+(document.documentElement.dataset.an||2)<2)return;document.querySelectorAll('svg.ln.live').forEach(el=>{if(el.dataset.busy||Math.random()<.4)return;const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 [...el.classList].filter(k=>k.startsWith('act-')).forEach(k=>el.classList.remove(k));void el.getBoundingClientRect();
 const a='act-'+pick(actFor(el.dataset.lnm));el.classList.add(a);el.dataset.busy=1;setTimeout(()=>{el.classList.remove(a);delete el.dataset.busy},1800)})},3200);
const es=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.LNsay=function(m,t,cls){return `<div class="lnsay ${cls||''}">${LN(m,'ln live go')}<div class="lnbub">${es(t)}</div></div>`};
/* Phrases de Line (vouvoiement, comme le reste de l'appli) */
window.LNV={
 5:[['Five in a row! Yay!','Cinq d\'affilée ! Youpi !'],['Five in a row! You are on fire!','Cinq d\'affilée ! Vous êtes en feu !']],
 10:[['Ten in a row! Amazing!','Dix d\'affilée ! Incroyable !'],['Wow, ten in a row! Let\'s surf!','Waouh, dix d\'affilée ! On surfe !']],
 15:[['Fifteen in a row! Unstoppable!','Quinze d\'affilée ! Rien ne vous arrête !']],
 20:[['Twenty in a row! You are a legend!','Vingt d\'affilée ! Vous êtes une légende !']],
 half:[['Halfway there! Keep going!','Déjà la moitié ! On continue !'],['You are doing great!','Vous vous débrouillez très bien !']],
 end:[['Lesson complete! Great job!','Leçon terminée ! Beau travail !'],['Hooray! You did it!','Hourra ! Vous avez réussi !'],['Well done, sailor!','Bien joué, matelot !'],['One more step! I am proud of you!','Un pas de plus ! Je suis fier de vous !']],
 perfect:[['Perfect! Not a single mistake!','Parfait ! Pas une seule erreur !'],['Wow, flawless!','Waouh, impeccable !']],
 fail:[['No worries! We will try again!','Pas de souci ! On réessaiera !']],
 story:[['What a lovely story!','Quelle belle histoire !'],['I love stories! One more?','J\'adore les histoires ! Encore une ?']],
 cards:[['Great memory! Cards done!','Quelle mémoire ! Cartes terminées !'],['These words are yours now!','Ces mots sont à vous maintenant !']],
 level:[['Level up! Hooray!','Niveau supérieur ! Hourra !']],
 streak:[['Your streak is growing! Yay!','Votre série grandit ! Youpi !']],
 chest:[['Ooh, treasure!','Oh, un trésor !']],
 hello:[['Welcome aboard! I am Line!','Bienvenue à bord ! Je suis Line !']],
 wear:[['Do I look good?','Ça me va bien ?'],['Oh, I love it!','Oh, j\'adore !']],
 tap:[['Hee hee, that tickles!','Hi hi, ça chatouille !'],['Hello there!','Coucou !'],['Ready to set sail?','Prêt à prendre la mer ?'],['Let\'s learn a new word!','Apprenons un nouveau mot !'],['I can almost fly! Look!','J\'arrive presque à voler ! Regardez !'],['Fish for lunch? Yummy!','Du poisson à midi ? Miam !'],['You can do it!','Vous pouvez le faire !']]
};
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
