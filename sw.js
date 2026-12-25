const NAME = "yala-9b4c21efe4d8", FILES = ["/","/assets/entry-logo-DLzFiyHg.webp","/assets/entry-robot-esdiUyRl.webp","/assets/entry-scene-Bvh89W9j.webp","/assets/hub-BXstQoTV.webp","/assets/index-Bh3NsMXo.js","/assets/index-CRyaCwgB.css","/assets/noto-sans-latin-B_YrIC0X.woff2","/assets/noto-sans-thai-BI5SjJ7d.woff2","/assets/noto-sans-thai-latin-W5Cqzsla.woff2","/assets/player-profile-Dq157NYl.webp","/icons/apple-touch-icon.png","/icons/favicon.png","/icons/icon-192.png","/icons/icon-512.png","/icons/icon-maskable-512.png","/manifest.webmanifest"];
addEventListener("install", (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES))));
addEventListener("activate", (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((n) => n.startsWith("yala-") && n !== NAME).map((n) => caches.delete(n))))));
const kept = (key) => caches.open(NAME).then((c) => c.match(key));
// the page: from the network; from here if that fails or takes too long
const page = async (request) => {
  const net = fetch(request.url, { cache: "no-cache", credentials: "same-origin" });
  const late = new Promise((done) => setTimeout(done, 5000)).then(() => kept("/"));
  try {
    const answer = await Promise.race([net, late]);
    if (answer && answer.ok) return answer;
  } catch { /* no network */ }
  return (await kept("/")) ?? net;
};
addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  if (e.request.mode === "navigate") { if (url.pathname === "/" || url.pathname === "/index.html") e.respondWith(page(e.request)); return; }
  if (url.pathname !== "/" && FILES.includes(url.pathname)) e.respondWith(kept(url.pathname).then((r) => r ?? fetch(e.request)));
});
