const VERSION = "pillo-v4.0.1";
const SHELL = `${VERSION}-shell`;
const RUNTIME = `${VERSION}-runtime`;

/* Nur das, was sicher existiert. Icons und Schriften landen zur Laufzeit im Cache,
   damit ein einzelnes fehlendes Asset die Installation nicht kippt. */
const CORE = ["./", "./index.html", "./manifest.webmanifest"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(SHELL).then(cache =>
      Promise.all(CORE.map(url =>
        cache.add(new Request(url, { cache: "reload" })).catch(() => null)
      ))
    )
  );
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== SHELL && k !== RUNTIME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", event => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    const cache = await caches.open(SHELL);
    cache.put("./index.html", response.clone());
    return response;
  } catch (e) {
    const cached = await caches.match("./index.html");
    return cached || Response.error();
  }
}

async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response && (response.ok || response.type === "opaque")) {
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone());
    }
    return response;
  } catch (e) {
    return cached || Response.error();
  }
}

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  /* Das Dokument immer zuerst aus dem Netz: sonst hängt die App auf einer alten Version. */
  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request));
    return;
  }

  /* Schriften von Google dauerhaft vorhalten, damit die App offline gleich aussieht. */
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(cacheFirst(request, RUNTIME));
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith(cacheFirst(request, SHELL));
  }
});
