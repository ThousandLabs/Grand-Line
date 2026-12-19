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
| Voix françaises (téléphone) | `app.js` › `const sayFr`, bouton `data-fr` |
| Voix hors ligne, téléchargement par niveau | `app.js` › `function keepAud`, `const lvAud` ; `sw.js` › `function voice` |
| Tintements | `app.js` › `function bell`, `function beep`, `const SFX` |
| Fabrication des exercices | `app.js` › `function mkEx`, `function mk(`, `function plusEx` |
| Affichage et correction d'un exercice | `app.js` › `function show()`, `function check()`, `function typo`, `function verdict` |
| Fin de leçon | `app.js` › `function finish()`, `const endHTML` |
| Cartes, séries de 25 | `app.js` › `const srsN`, `function startSRS`, `function showCard` |
| Onglets et sous-onglets | `app.js` › `const NAV`, `const SEG`, `const VIEWS` |
| Accueil et parcours | `app.js` › `function vPath`, `function strip`, `function road`, `function unitHTML` |
| Histoires, podcasts, dialogues | `app.js` › `function vStory`, `function startStory`, `function startPod`, `function convStart` |
| Boutique, profil, réglages | `app.js` › `function vShop`, `function vMe`, `function vSet` |
| Feuille du bas, confirmation de sortie | `app.js` › `function openSheet`, `function askQuit` |
| Tous les clics | `app.js` › `Événements` et `function plusClick` |
| Licence, essai de 72 h, installation | `license.js` › `function trial`, `function lock`, `function card` |
| Statistiques envoyées | `stats.js` |
| Mascotte | `line.js` (`LN`, `LNsay`, phrases `LNP`) |
| Contenu des cours | `data/` (`base`, `a1b` à `c2b` : unités ; `d1` à `d5` : paquets ; `defs` : sens et exemples ; `stories`, `st2`, `st3` ; `pods` ; `convos`, `cv2`) |

## À chaque changement visible

1. Changer `V` dans `sw.js` **et** tous les `?v=` d'`index.html` (même numéro). Sans cela, personne ne reçoit la mise à jour.
2. « Nouveautés » et « Comment faire » dans `function vSet` ; le guide de démarrage `const TOUR`.
3. README, et la brochure `Grand-Line-presentation.pdf` si une grande fonction ou un prix change.

## Pièges connus

- Ne jamais renommer `grandline.v1`, `grandline_licence`, `tl_*` : progression et licences des utilisateurs.
- Un nouveau champ enregistré dans `S` doit être ajouté à `clean`, sinon il est effacé au démarrage.
- Les scripts et gestionnaires écrits dans la page (`<script>...`, `onclick=`) sont bloqués : tout va dans un fichier `.js`. Même chose pour une ressource d'un autre site.
- Un mot français se lit avec `sayFr`, jamais avec `say`.
- La classe `go` appartient à la mascotte.
- Deux thèmes sont toujours sombres (4e valeur de `THEMES`).
- Texte affiché venant de l'utilisateur : toujours `esc()`.

## Mise en ligne

GitHub Pages, branche principale, sans compilation. Auteur des enregistrements : Thousand Labs.
