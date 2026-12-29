/* Assemble les cours en un seul fichier (ouverture plus rapide) et pose le numéro de version partout.
   À lancer après chaque changement : node outils/assembler.js 44   (numéro suivant) */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),V=process.argv[2];
if(!/^\d+$/.test(V||''))throw 'Numéro de version manquant';
const F=['base','a1b','a2b','b1','b1b','b2','b2b','c1','c1b','c2','c2b','d1','d2','d3','d4','stories','st2','pf','grammar','convos','cv2','d5','st3','pods','extra','calls','c1c','st4','plus','rep','rep2','calls2','phr','textes','dico','equiv'];
fs.writeFileSync(path.join(R,'data/tout.js'),F.map(f=>fs.readFileSync(path.join(R,'data',f+'.js'),'utf8').trim()).join('\n;\n')+'\n');
const maj=(f,g)=>{const p=path.join(R,f);fs.writeFileSync(p,g(fs.readFileSync(p,'utf8')))};
maj('index.html',t=>t.replace(/\?v=\d+(?=")/g,(m,i)=>/icon|touch/.test(t.slice(i-25,i))?m:'?v='+V).replace(/data-v="\d+"/,'data-v="'+V+'"'));
maj('sw.js',t=>t.replace(/const V = '\d+'/,"const V = '"+V+"'"));
console.log('Version',V,'prête');
