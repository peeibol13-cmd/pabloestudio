// PabloEstudio · service worker
// Guarda la web en el móvil para que abra rápido y también sin conexión.
// Al cambiar index.html, cambia VERSION (pbe-v8 -> pbe-v9...) para que los móviles se actualicen.
var VERSION = "pbe-v10";
var CORE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/apple-touch-icon.png",
  "fotos/pablo.jpg"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(VERSION).then(function (c) {
      // addAll falla entero si falta un archivo: se añaden uno a uno
      return Promise.all(CORE.map(function (u) { return c.add(u).catch(function () {}); }));
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (ks) {
      return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
    })
  );
  self.clients.claim();
});

/* Seguridad: solo se atienden peticiones de esta misma web.
   Lo que vaya a otro dominio (Apps Script, mapa, WhatsApp) va directo, sin pasar por aquí,
   así el service worker no guarda ni reenvía datos de nadie. */
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  // Las reservas, las horas ocupadas y Google Maps van siempre en directo
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf("/apps-script/") > -1) return;

  // Navegación: primero red (para ver cambios al momento), si no hay, copia guardada
  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request).then(function (r) {
        var copia = r.clone();
        caches.open(VERSION).then(function (c) { c.put("index.html", copia); });
        return r;
      }).catch(function () {
        return caches.match("index.html").then(function (r) { return r || caches.match("./"); });
      })
    );
    return;
  }

  // Fotos, iconos y fuentes: primero copia guardada, y se refresca en segundo plano
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      var red = fetch(e.request).then(function (r) {
        if (r && r.status === 200) {
          var copia = r.clone();
          caches.open(VERSION).then(function (c) { c.put(e.request, copia); });
        }
        return r;
      }).catch(function () { return hit; });
      return hit || red;
    })
  );
});
