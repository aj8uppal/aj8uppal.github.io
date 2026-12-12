// The same worker serves the standalone root build and both Pages paths.
// Only the static game shell belongs in this cache. API requests always go to the server.
const base = new URL(self.registration.scope)
const family = base.pathname.endsWith("/mathshot/") ? "mathshot-" : "witbump-"
const cacheName = family + "67569693897b6021"
const shellURL = new URL("shell/offline.html", base).href
const files = [
  "shell/offline.html",
  "shell/game.js",
  "shell/game.css",
  "duel.svg",
  "favicon.svg",
  "touch.png",
  "icon.png",
  "manifest.webmanifest",
  "wordnet.txt",
  "atlas.txt",
].map((path) => new URL(path, base).href)
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) => cache.addAll(files.map((url) => new Request(url, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  )
})
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(family) && key !== cacheName)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url)
  if (
    url.origin !== base.origin ||
    !url.pathname.startsWith(base.pathname) ||
    event.request.method !== "GET"
  )
    return
  if (
    event.request.mode === "navigate" &&
    [base.pathname, base.pathname + "index.html"].includes(url.pathname)
  ) {
    event.respondWith(
      fetch(event.request).catch(async () => {
        const cache = await caches.open(cacheName)
        const shell = await cache.match(shellURL)
        if (!shell) return Response.error()
        return new Response(shell.body, { headers: { "Content-Type": "text/html; charset=utf-8" } })
      }),
    )
  } else if (files.includes(url.href)) {
    event.respondWith(
      caches
        .open(cacheName)
        .then(async (cache) => (await cache.match(url.href)) || fetch(event.request)),
    )
  }
})
