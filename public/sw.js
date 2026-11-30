/**
 * Service worker (mobile/PWA batch): app-shell precache + stale-while-
 * revalidate for the questions JSON. The assessment itself is pure client
 * math against /api/assess — that stays online-only (scoring is cheap and
 * always fresh); what we offline is the load-time shell so the app opens
 * instantly and works offline up to the submit step.
 *
 * Version bump = cache name change; old caches delete on activate.
 */
const VERSION = "v1";
const SHELL_CACHE = `pgc-shell-${VERSION}`;
const DATA_CACHE = `pgc-data-${VERSION}`;
const SHELL = ["/", "/index.html", "/manifest.webmanifest", "/icons/icon-192.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== SHELL_CACHE && k !== DATA_CACHE).map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;

  // App shell: cache-first (the shell changes only on deploys).
  if (SHELL.includes(url.pathname)) {
    event.respondWith(
      caches.match(url.pathname).then((hit) => hit || fetch(event.request))
    );
    return;
  }

  // Questions: stale-while-revalidate — instant open, fresh data next visit.
  if (url.pathname === "/api/questions") {
    event.respondWith(
      caches.open(DATA_CACHE).then(async (cache) => {
        const cached = await cache.match(event.request);
        const network = fetch(event.request)
          .then((response) => {
            if (response.ok) cache.put(event.request, response.clone());
            return response;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
    return;
  }

  // Everything else (assess, results): network only — never cache scoring.
});
