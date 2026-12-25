/* IQ MAX8 service worker – cho phép mở app và chơi khi mất mạng.
   Không lưu dữ liệu từ máy chủ (bảng xếp hạng, đếm truy cập) hay mã QR. */
const VER = 'iqmax8-0cb2991639';
const SHELL = ['/', '/index.html', '/favicon.svg', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png', '/icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Trang: lấy bản mới nhất từ mạng (lưu theo từng trang), mất mạng thì dùng bản đã lưu
  if (req.mode === 'navigate') {
    const key = url.origin + url.pathname;
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(VER).then(c => c.put(key, copy)); return r; })
      .catch(() => caches.match(key).then(hit => hit || caches.match('/'))));
    return;
  }
  // File tĩnh của web + font: dùng bản đã lưu, đồng thời cập nhật ngầm
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (sameOrigin || isFont) {
    e.respondWith(caches.match(req).then(hit => {
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(VER).then(c => c.put(req, copy)); } return r; }).catch(() => hit);
      return hit || net;
    }));
  }
  // Còn lại (Supabase, VietQR, PayPal): đi thẳng qua mạng, không lưu
});
