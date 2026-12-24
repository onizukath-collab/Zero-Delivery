// Service worker สำหรับแจ้งเตือน วางไว้โฟลเดอร์เดียวกับ index.html
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("push", (event) => {
  let data = {};
  try { data = (event.data && event.data.json().data) || {}; } catch (e) { /* ข้อความไม่ใช่ JSON */ }
  event.waitUntil(self.registration.showNotification(data.title || "0% Delivery", {
    body: data.body || "มีรายการใหม่ แตะเพื่อเปิดดู",
    tag: data.tag || "zero",
    renotify: true,
    requireInteraction: true,
    vibrate: [300, 150, 300, 150, 300],
    data: { url: data.url || "./" }
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow(new URL(event.notification.data.url, self.location.href).href));
});
