// Bosta Fleet LM - notification buttons (Done / Remind me in 5 min)
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick", e => {
  const n = e.notification, act = e.action || (n.data && n.data.rem) || "open", t = (n.data && n.data.t) || "";
  n.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const page = all.find(c => c.url.startsWith(self.registration.scope)) || all[0];
    if (page) {
      page.postMessage({ rem: act, t });
      if (act === "open" || act === "upload") { try { await page.focus(); } catch (x) {} }
    } else {
      await self.clients.openWindow("./#rem-" + act + "-" + encodeURIComponent(t));
    }
  })());
});
