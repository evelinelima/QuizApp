/* Guarda o app no aparelho para abrir mesmo sem internet (quando instalado pelo site).
   Estratégia "rede primeiro": com internet pega a versão mais nova; sem internet usa a cópia guardada. */
var CACHE = 'quiz-v11';
var ARQUIVOS = ['./', 'index.html', 'estilo.css', 'fontes.css', 'regras.js', 'app.js', 'manifest.webmanifest',
  'icones/icone.svg', 'icones/icone-192.png', 'icones/icone-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARQUIVOS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (chaves) {
    return Promise.all(chaves.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (resposta) {
    if (resposta.ok) {
      var copia = resposta.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copia); });
    }
    return resposta;
  }).catch(function () {
    return caches.match(e.request).then(function (r) { return r || caches.match('index.html'); });
  }));
});
