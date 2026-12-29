# Carte du code — Grand Line

À lire en premier. Chercher le repère avec `grep -n`, puis ne lire que ce passage : `app.js` contient de très longues lignes.

Site : https://thousandlabs.github.io/Grand-Line/ — Dépôt : https://github.com/ThousandLabs/grand-line

| Sujet | Fichier › repère |
|---|---|
| Page, règles de sécurité du navigateur | `index.html` › `Content-Security-Policy` |
| Tous les styles | `style.css` (sections commentées ; la mascotte est à la fin) |
| Thèmes et mode clair / sombre | `app.js` › `const THEMES`, `function pal`, `function applyTheme` ; vignettes : `function thCard` |
| Données de l'utilisateur, contrôle à la lecture | `app.js` › `const D0`, `function clean`, `const save`, `function swapState` |
| Voix anglaises enregistrées | `app.js` › `const VK`, `function playRec`, `const say` ; fichiers `audio/`, liste `audio/index.json` |
| Deuxième voix des leçons (phrases 2, 4, 6 et 8 de chaque unité ; les phrases 6 et 8 n'existent que dans cette voix) | `app.js` › `const SVC`, `const svOf` ; ne pas changer l'attribution, les fichiers en dépendent |
| Fabriquer une voix | `outils/voix.py` (mode d'emploi en tête) |
| Voix françaises (téléphone) | `app.js` › `const sayFr`, bouton `data-fr` |
| Voix hors ligne, téléchargement par niveau | `app.js` › `function keepAud`, `const lvAud` ; `sw.js` › `function voice` |
| Tintements | `app.js` › `function bell`, `function beep`, `const SFX` |
| Réponses proches, « Ma réponse était juste », expressions au toucher | `app.js` › `function eqIdx`, `function alts`, `function synOK`, `function okMe`, `function expAt` ; listes : `data/equiv.js` (`GLEQ`, `GLUK`, `GLIRR`, `GLPV`) |
| Fabrication des exercices | `app.js` › `function mkEx`, `function mk(`, `function plusEx` |
| Que répondez-vous, Mot intrus, mots à toucher | `app.js` › `function mkRp`, `function mkEr`, `function toks`, `const PROP` ; textes : `data/rep.js` |
| Sans micro, sans écoute, sans clavier | `app.js` › `const noExo`, `function altEx`, `function fitEx` |
| Compétences, point faible | `app.js` › `const SKN`, `function skAdd`, `const weak`, `function mkSkill` |
| Reprise d'une leçon interrompue | `app.js` › `function keepRep`, `function getRep`, `function resume` |
| Affichage et correction d'un exercice | `app.js` › `function show()`, `function check()`, `function typo`, `function verdict` |
| Fin de leçon | `app.js` › `function finish()`, `const endHTML` |
| Cartes, séries de 25 | `app.js` › `const srsN`, `function startSRS`, `function showCard` |
| Onglets et sous-onglets | `app.js` › `const NAV`, `const SEG`, `const VIEWS` |
| Accueil et parcours | `app.js` › `function vPath`, `function strip`, `function road`, `function unitHTML` |
| Décors des histoires | `decors.js` (`MAP` : histoire, décor) ; styles : `.cov`, `.une` |
| Animations et taille du texte | `app.js` › `const look_` ; `style.css` › `data-an`, `--z` |
| Histoires, podcasts, dialogues | `app.js` › `function vStory`, `function startStory`, `function startPod`, `function convStart` |
| Boutique, profil, réglages | `app.js` › `function vShop`, `function vMe`, `function vSet` |
| Feuille du bas, confirmation de sortie | `app.js` › `function openSheet`, `function askQuit` |
| Tous les clics | `app.js` › `Événements` et `function plusClick` |
| Licence, essai de 72 h, installation | `license.js` › `function trial`, `function lock`, `function card` |
| Statistiques envoyées | `stats.js` |
| Mascotte : dessin, humeurs, gestes | `line.js` › `const M`, `const ACT`, `window.LN` ; mouvements à la fin de `style.css` |
| Mascotte : scènes, accessoires, phrases | `line.js` › `LNscene`, `const WEAR`, `LNP` (français), `LNV` (anglais, avec sa voix) |
| Mascotte dans les exercices, voix | `app.js` › `function lzLine`, `const lnV`, `const finLn` |
| Appels de Line, Répéter et comparer | `app.js` › `function callRing`, `function shadStart` ; textes : `data/calls.js`, `data/calls2.js` |
| Textes à lire | `app.js` › `const TX`, `function startText`, `function txClick` ; contenu : `data/textes.js` |
| Examens de niveau | `app.js` › `function mkLex`, `function lexEnd`, `function lexSheet` (à ne pas confondre avec `mkTest`, qui sert à sauter un niveau) |
| Nombre de phrases par unité | `app.js` › `const rS`, `aS` : 8 par unité (4 dans les Pièges), ne jamais écrire 4 en dur |
| « Pourquoi ? » après une erreur | `app.js` › `function why`, `function diffW` |
| Brochure | `outils/brochure/brochure.html` (captures à côté), à imprimer en PDF A4 |
| Contenu des cours | `data/` (`base`, `a1b` à `c2b`, `c1c` : unités ; `d1` à `d5` : paquets ; `defs` : sens et exemples ; `stories`, `st2`, `st3` (suites), `st4` ; `pods` ; `convos`, `cv2`, `plus` (dialogues et grammaire) ; `rep`, `rep2` : répliques ; `calls`, `calls2` : appels et sons proches ; `phr` : phrases 5 à 8 de chaque unité ; `textes` ; `dico` : traductions au toucher). L'appli lit `data/tout.js`, assemblé par l'outil ci-dessous |
| Site de secours : adresses, clés reprises, transfert | `secours.js` › `CLES`, `LIC`, `TLSEC` ; page d'arrivée `secours.html` |
| Licence en ligne (réactivation par le code, un appareil à la fois, serveur Cloudflare `licences`) | `tl-licence.js` (identique dans les 5 applis web) ; branchement : `license.js` › `TLC.ok`, `TLC.sync`, `TLC.revoke` ; rappel de sauvegarde : `app.js` › `TLC.backup` |

## À chaque changement visible

1. `node outils/assembler.js <numéro suivant>` : assemble les cours dans `data/tout.js` et pose le numéro de version partout. Sans cela, personne ne reçoit la mise à jour.
2. « Nouveautés » et « Comment faire » dans `function vSet` ; le guide de démarrage `const TOUR`.
3. README, et la brochure `Grand-Line-presentation.pdf` si une grande fonction ou un prix change.

## Pièges connus
- Licence en ligne : ne jamais changer le préfixe `TL-LIC/v1|` ni les noms d'appli (`scoreup`, `grandline`, `budget`, `nexus`, `power`) dans `tl-licence.js` : les licences déjà enregistrées seraient perdues. Le serveur ne reçoit qu'une empreinte du code et l'identifiant aléatoire de l'appareil.

- Ne jamais renommer `grandline.v1`, `grandline_licence`, `tl_*` : progression et licences des utilisateurs.
- Un nouveau champ enregistré dans `S` doit être ajouté à `clean`, sinon il est effacé au démarrage.
- Les scripts et gestionnaires écrits dans la page (`<script>...`, `onclick=`) sont bloqués : tout va dans un fichier `.js`. Même chose pour une ressource d'un autre site.
- Un mot français se lit avec `sayFr`, jamais avec `say`.
- Mise à jour automatique : la page vient du réseau (3 s au plus, sinon copie enregistrée, `sw.js`) ; appli restée ouverte : `app.js` › `function majGo`.
- Voix : le nom du fichier est calculé à partir de la clé de voix (`VK`, `VM`) et du texte. Pour refaire toutes les voix, changer le numéro des clés (`oro.3` devient `oro.4`) : le ménage de `sw.js` retire les anciennes des téléphones grâce à `audio/index.json`, qui doit être à jour. Pour une seule voix à corriger, changer un caractère du texte ou passer au numéro suivant.
- Mots à deux prononciations (live, close, use, record, increase...) : la voix automatique se trompe souvent sur le mot seul. Donner la prononciation en phonétique, selon le sens français de la carte.
- Choix multiples : toujours passer par `autres()` (`app.js`), qui écarte les mots de même sens ou de même son.
- Le rang d'une unité dans son niveau est son identifiant : ajouter seulement à la fin.
- Recettes de toutes les voix, Line comprise : table `VOIX` de `outils/voix.py`.
- La classe `go` appartient à la mascotte.
- Deux thèmes sont toujours sombres (4e valeur de `THEMES`).
- Texte affiché venant de l'utilisateur : toujours `esc()`.

## Mise en ligne

GitHub Pages, branche principale, sans compilation. Auteur des enregistrements : Thousand Labs.

Copie de secours : https://thousandlabs.pages.dev/Grand-Line/ (Cloudflare), refaite toute seule quelques minutes après chaque envoi sur `main` par le programme « miroir » du compte Cloudflare.
