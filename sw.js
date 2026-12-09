// Offline: every file of this version is stored on the phone at install and served from there (no internet needed).
// The page itself comes from the internet when there is internet (so a new version shows at once), else from the phone.
// A new version's files download in the background and take over right away.
// __VERSION__ and __FILES__ are filled in by the build (mobile/vite.config.ts).
const CACHE = "office-20261209025656";
const FILES = ["./","./assets/zxing_reader-DphUacma.wasm","./assets/index-CaPiEyj1.css","./assets/index-ByQn8DcC.js","./assets/ponyfill-C2wI7zjz.js","./assets/sqlite3-k2cTanUO.wasm","./assets/sqlite3-worker1-BYDdaDeI.js","./assets/sqlite3-opfs-async-proxy-DeAec6oc.js","./assets/worker-BrO9XdTc.js","./apple-touch-icon.png","./icon-192.png","./icon-512.png","./manifest.webmanifest","./starter-medicines.json"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("office-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const page = e.request.mode === "navigate";
  const cached = () => caches.open(CACHE).then((c) => c.match(page ? "./" : e.request, { ignoreSearch: page, ignoreVary: true }));
  e.respondWith(page
    ? fetch(e.request, { cache: "no-store" }).catch(async () => (await cached()) ?? Response.error())
    : cached().then((r) => r ?? fetch(e.request)));
});
