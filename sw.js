/* Grand Line — service worker : appli disponible hors ligne, mises à jour automatiques.
   À chaque mise à jour : node outils/assembler.js <numéro suivant>. */
const V = '45';
const CACHE = 'grand-line-v' + V;
const PREFIX = 'grand-line-v'; /* les applis Thousand Labs partagent le même domaine : on ne touche qu'à NOS caches */
const AUDIO = 'grand-line-audio'; /* voix déjà entendues : gardées d'une version à l'autre */
/* Voix réenregistrées sous le même nom : l'ancienne copie est retirée des téléphones */
const REFAITES = ['759e84a5', '6899cbe2', '620b73b9', '29485459', '30229516', '7a68ac3d', '314f9e3a', 'b996a7e0', 'b5442a66', '2ed2732c', '48f55c17', 'cc039f04', 'f04a6f9a', '06cd223a', 'c1ebaea6', 'a97844cc', '852fb86e', 'fc040ced', '5c3ab059', '0ee3724e', '0a8a9c05', 'f4e17f28', '6eef7b55', '4a6ac85e', 'de9ff19d', '935adfcb', '178029e5', '2b93a77f', '60a6b3ef', '57cc9741', 'd13b695e', '6963ed6d', '3b4973a0', '5a37468f', '6f94f39d', 'a55cf187', 'e5903084', 'ef0a0ef2', '61788b82', '341b5028', 'd9b5a495', '9ca2ae89', 'd2038b84', '7be3dcd6', '796325f4', 'a3a482fb', '0b7c8b8a', '500f806f', 'c90f0215', '4ff3c1f7', '218ee706', '55d69d61', '1b97cafc', 'b51565e7', '9e6290b1', 'a1c04351', '90ec6c16', 'f67aa336', 'e41dafd7'];
const q = u => u + '?v=' + V;
const ASSETS = ['./', './index.html', './manifest.webmanifest', './audio/index.json', './fonts/nunito.woff2', './icon.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png']
  .concat(['./style.css', './app.js', './license.js', './logo.js', './line.js', './stats.js',
    './data/tout.js', './data/defs.js'].map(q));
const EXTRA = ['./vendor/jszip.min.js', './vendor/sql-wasm.js', './vendor/sql-wasm.wasm']; /* import Anki : sans bloquer l'installation si l'un échoue */
const OFFLINE = () => new Response(
        '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;padding:24px;text-align:center"><h2>Hors ligne</h2><p>Ouvrez l\'appli une fois avec une connexion pour l\'activer hors ligne, puis réessayez.</p></body>',
        { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
const fresh = u => new Request(u, { cache: 'no-cache' });
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(fresh)).then(() => Promise.all(EXTRA.map(u => c.add(fresh(u)).catch(() => {})))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => caches.open(AUDIO)).then(c => Promise.all(REFAITES.map(h => c.delete('./audio/' + h + '.mp3')))).then(() => self.clients.claim())); });

/* Voix : le lecteur demande des morceaux (Range) que le cache refuse d'enregistrer.
   On télécharge donc le fichier entier une fois, puis on sert les morceaux nous-mêmes, même hors ligne. */
async function voice(r, path) {
  const c = await caches.open(AUDIO); let m = await c.match(path);
  if (!m) { const res = await fetch(path); if (res.status !== 200) return res; try { await c.put(path, res.clone()); } catch (x) { /* mémoire pleine : on lit sans garder */ } m = res; }
  const g = /^bytes=(\d*)-(\d*)$/.exec(r.headers.get('range') || ''); if (!g) return m;
  const b = await m.arrayBuffer(), n = b.byteLength, a = g[1] ? +g[1] : Math.max(0, n - +g[2]), z = g[1] && g[2] ? Math.min(+g[2], n - 1) : n - 1;
  if (a >= n) return new Response('', { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
  return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${a}-${z}/${n}`, 'Content-Length': String(z - a + 1) } });
}

self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const url = new URL(r.url), path = url.pathname; if (url.origin !== location.origin) return;
  const keep = res => { if (res.ok && res.status === 200) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)).catch(() => {}); } return res; };
  if (/\/audio\/[0-9a-f]{8}\.mp3$/.test(path)) { e.respondWith(voice(r, path)); return; }
  /* Brochures PDF (et autres documents) : toujours la version en ligne, la copie enregistrée seulement hors ligne */
  if (/\.pdf$/i.test(path)) {
    e.respondWith(fetch(r).then(keep).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || OFFLINE())));
    return;
  }
  /* La page : copie enregistrée tout de suite (ouverture immédiate, même sur un réseau lent).
     Le navigateur vérifie sw.js à chaque ouverture : une nouvelle version s'installe en arrière-plan,
     l'appli propose « Actualiser », et elle est de toute façon utilisée à l'ouverture suivante. */
  if (r.mode === 'navigate' && (path.endsWith('/') || path.endsWith('/index.html'))) {
    e.respondWith(caches.open(CACHE).then(c => c.match('./index.html')).then(m => m || fetch(r)).catch(() => OFFLINE()));
    return;
  }
  /* Liste des voix : la plus récente possible */
  if (/\.json$/i.test(path)) { e.respondWith(fetch(r, { cache: 'no-cache' }).then(keep).catch(() => caches.match(r, { ignoreSearch: true }))); return; }
  /* Tout le reste porte un numéro de version : copie enregistrée d'abord, ouverture immédiate */
  e.respondWith(caches.open(CACHE).then(c => c.match(r)).then(m => m || fetch(r).then(keep).catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || Response.error()))));
});
