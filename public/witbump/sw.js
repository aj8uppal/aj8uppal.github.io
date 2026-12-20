// The same worker serves the standalone root build and both Pages paths.
// Only the static game shell belongs in this cache. API requests always go to the server.
const base = new URL(self.registration.scope)
const family = base.pathname.endsWith("/mathshot/")
  ? "mathshot-"
  : base.pathname.endsWith("/witbump/")
    ? "witbump-"
    : "quizique-"
const cacheName = family + "adfb0e11723fa65d"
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
  const path = url.pathname.slice(base.pathname.length)
  const warmup =
    base.pathname === "/quizique/" &&
    path.match(/^(logic|math|geography|science|grammar|history|vocabulary)\/(?:index\.html)?$/)
  if (event.request.mode === "navigate" && (!path || path === "index.html" || warmup)) {
    event.respondWith(
      fetch(event.request).catch(async () => {
        if (warmup) {
          const subject = { geography: "geo", vocabulary: "words" }[warmup[1]] || warmup[1]
          return Response.redirect(new URL("?try=" + subject, base))
        }
        const cache = await caches.open(cacheName)
        const shell = await cache.match(shellURL)
        if (!shell) return Response.error()
        return new Response(shell.body, { headers: { "Content-Type": "text/html; charset=utf-8" } })
      }),
    )
  } else if (
    files.includes(url.href) ||
    (["shell/game.js", "shell/game.css"].includes(path) &&
      cacheName === family + url.searchParams.get("v"))
  ) {
    event.respondWith(
      caches
        .open(cacheName)
        .then(async (cache) => (await cache.match(url.origin + url.pathname)) || fetch(event.request)),
    )
  }
})
