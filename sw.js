/* Grand Line — service worker : appli disponible hors ligne, mises à jour automatiques */
const CACHE = 'grand-line-v40';
const PREFIX = 'grand-line-v'; /* les applis Thousand Labs partagent le même domaine : on ne touche qu'à NOS caches */
const ASSETS = ['./', './index.html', './manifest.webmanifest', './app.js', './data/pods.js', './data/extra.js', './license.js', './logo.js', './data/stories.js', './data/st2.js', './data/pf.js', './data/grammar.js', './data/convos.js', './data/cv2.js', './data/d5.js', './data/base.js', './data/a1b.js', './data/a2b.js', './data/b1.js', './data/b1b.js', './data/b2.js', './data/b2b.js', './data/c1.js', './data/c1b.js', './data/c2.js', './data/c2b.js', './data/d1.js', './data/d2.js', './data/d3.js', './data/d4.js', './data/st3.js', './data/defs.js', './line.js', './icon.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
const EXTRA = ['./data/decks.js','./data/more.js'];
const OFFLINE = () => new Response(
        '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;padding:24px;text-align:center"><h2>Hors ligne</h2><p>Ouvrez l\'appli une fois avec une connexion pour l\'activer hors ligne, puis réessayez.</p></body>',
        { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS).then(() => Promise.all(EXTRA.map(u => c.add(u).catch(() => {})))))); /* EXTRA : lecteurs (QR, PDF) gardés hors ligne dès l'installation, sans bloquer si l'un échoue */ self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const path = new URL(r.url).pathname;
  /* Brochures PDF (et autres documents) : toujours la version en ligne, la copie enregistrée seulement hors ligne */
  if (/\.pdf$/i.test(path)) {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(path, cp)); } return res; })
      .catch(() => caches.match(path).then(m => m || OFFLINE())));
    return;
  }
  /* Seule la page de l'appli est traitée comme l'appli (avant : ouvrir la brochure PDF la remplaçait hors ligne) */
  if (r.mode === 'navigate' && (path.endsWith('/') || path.endsWith('/index.html'))) {
    /* Réseau d'abord (pour recevoir les mises à jour), mais :
       • au bout de 3 s sans réponse (connexion lente), on ouvre la copie enregistrée ;
       • on n'enregistre que la vraie page de l'appli (pas une erreur 404 ni la page
         de connexion d'un wifi public, qui remplaceraient l'appli hors ligne). */
    const good = res => res && res.ok && !res.redirected && res.type === 'basic';
    /* cache: 'no-cache' : on demande toujours au serveur si la page a changé (sinon le navigateur peut garder l'ancienne version jusqu'à 10 min) */
    const net = fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => { if (good(res)) { const cp = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', cp)); } return res; });
    e.waitUntil(net.then(() => {}, () => {}));
    const cached = () => caches.match('./index.html').then(m => m || caches.match('./'));
    e.respondWith(new Promise(done => {
      let sent = false; const send = x => { if (!sent && x) { sent = true; done(x); } };
      const timer = setTimeout(() => cached().then(send), 3000);
      net.then(res => { if (good(res)) { clearTimeout(timer); send(res); } else cached().then(m => { clearTimeout(timer); send(m || res); }); })
        .catch(() => { clearTimeout(timer); cached().then(m => send(m || OFFLINE())); });
    }));
    return;
  }

  if (/\.(js|webmanifest|json)$/i.test(path) && new URL(r.url).origin === location.origin) {
    e.respondWith(fetch(r, { cache: 'no-cache' }).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; }).catch(() => caches.match(r, { ignoreSearch: true })));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
    if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
    return res;
  })));
});
