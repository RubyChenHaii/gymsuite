/* GymSuite Service Worker
 * - 只快取外殼自己的檔案；gymreco/、gymstats/ 底下的請求一律不處理（交給各自的 SW 或網路）。
 * - 快取命名：gymsuite:<scope 路徑>:<版本>；啟用時只刪自己前綴的舊版。
 * - VERSION 與 FILES 由 scripts/build.js 在組裝時改寫（看標記行），不要手動改。
 */
const VERSION = "b787a736511d"; // @suite:version
const FILES = ["./","icons/app-gymreco.png","icons/app-gymstats.png","icons/apple-touch-icon.png","icons/icon-192.png","index.html","manifest.webmanifest"]; // @suite:files

const PREFIX = `gymsuite:${new URL(self.registration.scope).pathname}:`;
const CACHE = PREFIX + VERSION;

const toURL = (p) => new URL(p, self.registration.scope).href;
const OWN = new Set(FILES.map(toURL));

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(FILES.map((p) => new Request(toURL(p), { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  url.search = "";
  url.hash = "";
  if (!OWN.has(url.href)) return; // 不是外殼自己的檔案（含子 App）→ 不處理
  event.respondWith(
    caches.open(CACHE).then((c) => c.match(url.href)).then((res) => res || fetch(req))
  );
});
