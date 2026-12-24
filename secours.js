/* =====================================================================
   Grand Line — Site de secours (partie commune aux applis Thousand Labs)
   La même appli est en ligne à deux adresses : PRINCIPAL (GitHub) et SECOURS
   (Cloudflare, copie refaite seule après chaque mise à jour).
   • Dans l'appli : TLSEC.html() donne le contenu de la carte des Réglages.
   • À l'arrivée : secours.html lit le lien, range les données, ouvre l'appli.
   • Les données voyagent après le « # » du lien, que le navigateur n'envoie
     jamais à un serveur ; le lien expire après 15 minutes. L'appli les
     nettoie à l'ouverture, comme une sauvegarde.
   • CLES : seules clés reprises. LIC : clés de la licence et de l'essai.
   ===================================================================== */
(function () {
  'use strict';
  var APP = 'Grand Line', PRINCIPAL = 'https://thousandlabs.github.io/Grand-Line/', SECOURS = 'https://thousandlabs.pages.dev/Grand-Line/';
  var CLES = /^(grandline\.v1(\.rep|\.bak)?|grandline_licence)$/, LIC = ["grandline_licence"], DONNEES = "grandline.v1";
  var MAX = 1000000, DUREE = 15 * 60000, ICI = location.href.indexOf(SECOURS) === 0, AUTRE = ICI ? PRINCIPAL : SECOURS;
  function lit(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  /* Appli activée : signature dans la licence (objet) ou code enregistré seul */
  function active(f) { return LIC.some(function (k) { var v = f(k); if (!v) return false; if (/code$/.test(k)) return true; try { return !!JSON.parse(v).sig; } catch (e) { return false; } }); }
  function enB64(u) { var s = '', i; for (i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function deB64(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var b = atob(s), u = new Uint8Array(b.length), i; for (i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function flux(u, F) { return new Response(new Blob([u]).stream().pipeThrough(new F('gzip'))).arrayBuffer().then(function (b) { return new Uint8Array(b); }); }
  function emballe(o) { var u = new TextEncoder().encode(JSON.stringify(o)); return window.CompressionStream ? flux(u, CompressionStream).then(function (z) { return 'z' + enB64(z); }) : Promise.resolve('j' + enB64(u)); }
  function deballe(s) { return Promise.resolve().then(function () { var u = deB64(s.slice(1)); return s[0] === 'z' ? flux(u, DecompressionStream) : u; }).then(function (x) { return JSON.parse(new TextDecoder().decode(x)); }); }

  /* ---------- Page d'arrivée (secours.html) ---------- */
  if (document.documentElement.hasAttribute('data-arrivee')) {
    var $ = function (i) { return document.getElementById(i); }, recu = location.hash.slice(1);
    var dit = function (t, p, b) { $('t').textContent = t; $('p').textContent = p; $('b').hidden = !b; if (b) $('b').textContent = b; };
    var ouvre = function () { location.replace('./'); };
    $('a').addEventListener('click', ouvre);
    history.replaceState(null, '', location.pathname);
    if (!recu) { dit('Rien à reprendre', 'Ouvrez les Réglages de l’autre site, puis « Site de secours ».'); return; }
    deballe(recu).then(function (o) {
      if (!o || o.v !== 1 || !o.k || typeof o.k !== 'object') throw 0;
      if (!(Math.abs(Date.now() - o.t) < DUREE)) return dit('Ce lien a expiré', 'Recommencez depuis les Réglages de l’autre site.');
      var pose = function () {
        var garde = active(lit) && !active(function (k) { return o.k[k]; });
        try {
          if (!o.gros) Object.keys(localStorage).forEach(function (k) { if (CLES.test(k) && LIC.indexOf(k) < 0) localStorage.removeItem(k); });
          Object.keys(o.k).forEach(function (k) { if (!CLES.test(k) || typeof o.k[k] !== 'string' || garde && LIC.indexOf(k) >= 0) return; localStorage.setItem(k, o.k[k]); });
        } catch (e) { return dit('Mémoire du navigateur pleine', 'Libérez de la place, puis recommencez depuis l’autre site.'); }
        if (o.gros) dit('Votre licence est reprise', 'Il reste à restaurer votre fichier de sauvegarde dans les Réglages.'); else ouvre();
      };
      if (!lit(DONNEES) && !active(lit)) return pose();
      dit('Reprendre vos données ici ?', o.gros ? 'Votre licence sera reprise ici. Vos données sur ce site ne changent pas.' : 'Les données déjà présentes sur ce site seront remplacées par celles de l’autre site.', 'Reprendre mes données');
      $('b').onclick = pose;
    }).catch(function () { dit('Le transfert n’a pas marché', 'Recommencez depuis les Réglages de l’autre site. Vos données y sont toujours.'); });
    return;
  }

  /* ---------- Dans l'appli ---------- */
  function part(b) {
    var tx = b.textContent, fin = function (m) { b.disabled = false; b.textContent = m; setTimeout(function () { b.textContent = tx; }, 4000); };
    b.disabled = true;
    fetch(AUTRE + 'icon-192.png?t=' + Date.now(), { mode: 'no-cors', cache: 'no-store' }).then(function () {
      var o = { v: 1, t: Date.now(), k: {} };
      Object.keys(localStorage).forEach(function (k) { if (CLES.test(k)) o.k[k] = lit(k); });
      return emballe(o).then(function (s) {
        if (s.length <= MAX) { location.href = AUTRE + 'secours.html#' + s; return; }
        if (!confirm('Vos données sont trop lourdes pour le lien. Exportez d’abord une sauvegarde, puis restaurez-la sur l’autre site. Continuer avec la licence seulement ?')) { b.disabled = false; return; }
        o.gros = 1; Object.keys(o.k).forEach(function (k) { if (LIC.indexOf(k) < 0) delete o.k[k]; });
        return emballe(o).then(function (z) { location.href = AUTRE + 'secours.html#' + z; });
      });
    }).catch(function () { fin('Ce site ne répond pas'); });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-secours]'); if (!b) return; e.preventDefault(); e.stopPropagation();
    if (b.getAttribute('data-secours') === 'go') return part(b);
    var tx = b.textContent; try { navigator.clipboard.writeText(AUTRE).then(function () { b.textContent = '✓'; setTimeout(function () { b.textContent = tx; }, 1500); }); } catch (x) { }
  }, true);
  window.TLSEC = { html: function (c) {
    c = c || {}; var t = c.t || function (x) { return x; }, cl = c.b || 'btn', p = c.p || 'sub';
    return '<p class="' + p + '">' + t(ICI ? 'Vous utilisez le site de secours. Vous pouvez revenir au site principal quand vous voulez.' : 'Si le site principal a un problème, continuez sur une copie de l’appli hébergée ailleurs.') + '</p>'
      + '<p class="' + p + '">' + t('Vos données et votre licence vous suivent, sans nouveau code. Ensuite, chaque site garde ses propres données.') + '</p>'
      + '<p class="' + p + '">' + AUTRE.replace(/^https?:\/\/|\/$/g, '') + '</p>'
      + '<button type="button" class="' + cl + '" data-secours="go">' + t(ICI ? 'Revenir au site principal' : 'Continuer sur le site de secours') + '</button> '
      + '<button type="button" class="' + (c.b2 || cl) + '" data-secours="copie">' + t('Copier l’adresse') + '</button>';
  } };
})();
