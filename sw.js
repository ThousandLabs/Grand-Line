/* Grand Line — service worker : appli disponible hors ligne, mises à jour automatiques.
   À chaque mise à jour : node outils/assembler.js <numéro suivant>. */
const V = '51';
const CACHE = 'grand-line-v' + V;
const PREFIX = 'grand-line-v'; /* les applis Thousand Labs partagent le même domaine : on ne touche qu'à NOS caches */
const AUDIO = 'grand-line-audio'; /* voix déjà entendues : gardées d'une version à l'autre */
const q = u => u + '?v=' + V;
const ASSETS = ['./', './index.html', './secours.html', './manifest.webmanifest', './audio/index.json', './fonts/nunito.woff2', './icon.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png']
  .concat(['./style.css', './app.js', './license.js', './tl-licence.js', './secours.js', './logo.js', './line.js', './decors.js', './stats.js',
    './data/tout.js', './data/defs.js'].map(q));
const EXTRA = ['./vendor/jszip.min.js', './vendor/sql-wasm.js', './vendor/sql-wasm.wasm']; /* import Anki : sans bloquer l'installation si l'un échoue */
const OFFLINE = () => new Response(
        '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;padding:24px;text-align:center"><h2>Hors ligne</h2><p>Ouvrez l\'appli une fois avec une connexion pour l\'activer hors ligne, puis réessayez.</p></body>',
        { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
const fresh = u => new Request(u, { cache: 'no-cache' });
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(fresh)).then(() => Promise.all(EXTRA.map(u => c.add(fresh(u)).catch(() => {})))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()).then(menage)); });

/* Ménage : les voix gardées qui ne sont plus dans la liste (réenregistrées, retirées) quittent les téléphones */
async function menage() {
  try {
    const m = await (await caches.open(CACHE)).match('./audio/index.json'), l = new Set(await m.json()); if (l.size < 1000) return;
    const c = await caches.open(AUDIO); for (const k of await c.keys()) { const h = (/([0-9a-f]{8})\.mp3/.exec(k.url) || [])[1]; if (h && !l.has(h)) await c.delete(k); }
  } catch (x) { /* rien de grave : ce sera fait à la prochaine version */ }
}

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
  /* La page : réseau d'abord, donc une nouvelle version s'ouvre du premier coup.
     Sans réponse au bout de 3 s (réseau lent), hors ligne ou page douteuse (wifi public) : copie enregistrée. */
  if (r.mode === 'navigate' && (path.endsWith('/') || path.endsWith('/index.html'))) {
    const mine = caches.open(CACHE).then(c => c.match('./index.html'));
    const net = fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }).then(x => { if (x.ok && !x.redirected && x.type === 'basic') return x; throw 0; });
    const wait = new Promise(ok => setTimeout(ok, 3000)).then(() => mine).then(m => m || net);
    e.respondWith(Promise.race([net, wait]).catch(() => mine).then(m => m || OFFLINE()));
    return;
  }
  /* Liste des voix : la plus récente possible */
  if (/\.json$/i.test(path)) { e.respondWith(fetch(r, { cache: 'no-cache' }).then(keep).catch(() => caches.match(r, { ignoreSearch: true }))); return; }
  /* Tout le reste porte un numéro de version : copie enregistrée d'abord, ouverture immédiate */
  e.respondWith(caches.open(CACHE).then(c => c.match(r)).then(m => m || fetch(r).then(keep).catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || Response.error()))));
});
