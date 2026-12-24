/*
 * Hours web app service worker (docs/WEB_APP.md).
 * - Makes the app installable ("Add to Home Screen") and opens it without a network after the first visit.
 * - Never caches Supabase or any other site: data always comes fresh from the network.
 * - Shows web push notifications and opens the right screen when one is tapped.
 * scripts/build-web.mjs fills in BUILD_ID and the two file lists. Every release gets its own cache, but
 * files that did not change (their names contain a hash) move over instead of being downloaded again.
 */
const CACHE = 'hours-20261224T1829-14cea64';
/** All files of this release with a hash in their name. */
const HASHED = new Set(["/_expo/static/css/native-tabs.module-8a5f469691591872a4e98f1d404e7a06.css","/_expo/static/js/web/approvals-5e02425aa1a68ab1b5f53c01067303da.js","/_expo/static/js/web/ar-c208c2cc59865637a6ccebe6de9e9a8d.js","/_expo/static/js/web/blocked-88e8508733e93223ae8123b674274f50.js","/_expo/static/js/web/contributions-e45dfd0991fb1cab4739ec9534d97c91.js","/_expo/static/js/web/create-f56c2682868dd638009bfd573e41a992.js","/_expo/static/js/web/de-1b4a5f5083b57746bd86f1b69929ff04.js","/_expo/static/js/web/deals-18250a15547c30765d717bdb2c1a45cd.js","/_expo/static/js/web/deals-6a74d9f0f3c9582a7e96d0cfc568f95c.js","/_expo/static/js/web/disputes-3b97f58678b7ccafd740f5806467fb78.js","/_expo/static/js/web/edit-fc60d73789e87e830f5fb7a08b13a7b0.js","/_expo/static/js/web/entry-1db78a991e0a688efab736676659be39.js","/_expo/static/js/web/glossary-9974e1bcf5946bcc4b3f09fc1eb4e26b.js","/_expo/static/js/web/guidelines-82e98ff694b572be3de3a6246a492264.js","/_expo/static/js/web/history-d57deae565fbfb246c6abf63ff9aeeff.js","/_expo/static/js/web/inbox-6abbfc2da5bb7c03e4842bb4323a7113.js","/_expo/static/js/web/index-5d891b75bd5ea6ca219f986869837724.js","/_expo/static/js/web/listings-8f74f6f61bb61e0c731230d84d1df3f3.js","/_expo/static/js/web/me-768233f61e7c78e8bdbdb74476417bc2.js","/_expo/static/js/web/members-4dda5bb668869a60555e2a2a5869debe.js","/_expo/static/js/web/my-languages-1361c7c0fd99044dd097dd675fb23100.js","/_expo/static/js/web/my-listings-e4d97297ef04d211a1b044e6676d1430.js","/_expo/static/js/web/my-skills-6cb2f12ddbb4610b1817eda801bf1677.js","/_expo/static/js/web/name-setup-b8f28f154fd8faf0b86f23d65cbc6b8a.js","/_expo/static/js/web/polls-5195214c96b5337fe6fddd1697590dcb.js","/_expo/static/js/web/reports-3741c28e2f0f8a97341fbdf99314dea6.js","/_expo/static/js/web/sign-in-855e8bf1cb0ae649d96030fbd8a708f5.js","/_expo/static/js/web/skill-suggestions-349b5f6fb0c7f2c11eec111cc598690b.js","/_expo/static/js/web/skills-setup-2edb3ed82941b3b307b86addc9f8c9f2.js","/_expo/static/js/web/tr-e6fc5eb12ca3eefd73f2d5925cd3711a.js","/_expo/static/js/web/welcome-53cf53a5bef46467517a095035214df9.js","/_expo/static/js/web/[deal]-1c427e7c72cd40ae1f7329c007412dc7.js","/_expo/static/js/web/[deal]-8b682c008094d74b177bcc934b93d65a.js","/_expo/static/js/web/[id]-206b5337479c541fa8ae3bb4a6350cb9.js","/_expo/static/js/web/[id]-49517533f601692a8c3c09cc213c864b.js","/_expo/static/js/web/[id]-60d2cc05344c2b32ceeaa008a84ec1b6.js","/_expo/static/js/web/[id]-78224929094400dc5c8460c94b1f0f07.js","/_expo/static/js/web/[id]-97e8ec050dbf3ea1b54a50f4148f23be.js","/_expo/static/js/web/[id]-f127f98b84d5dfb80c06a126bf0ab256.js","/_expo/static/js/web/_layout-322f2d52d0620bdafd8c8e873b4e683e.js","/_expo/static/js/web/_layout-941f14436a3df5c03271a77c2d9a9e1a.js","/_expo/static/js/web/_layout-a7eb764902a59c3d619a931531193512.js","/_expo/static/js/web/__common-f5974184c457cf89215f05a0027adc48.js","/_expo/static/js/web/__expo-metro-runtime-a75cbb0a3bb0b930e7b6db73a09a7b53.js","/assets/assets/images/google-g.4e32fd915064e87e718f3c50702ce616.svg","/assets/assets/images/logo-hours-white-web.8a2c6ddba73d0e7328329f20ec885ecc.webp","/assets/assets/images/tabs/handshake-right.8776c1b28e3120f1ef31d2bf60fc1d95.png","/assets/assets/images/tabs/handshake-right.8776c1b28e3120f1ef31d2bf60fc1d95@2x.png","/assets/assets/images/tabs/handshake-right.8776c1b28e3120f1ef31d2bf60fc1d95@3x.png","/assets/assets/images/tabs/handshake-right.8776c1b28e3120f1ef31d2bf60fc1d95@4x.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/@expo-google-fonts/mirza/400Regular/Mirza_400Regular.7b9bf1b1db98e610b8d233eb7797b4e5.ttf","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/@expo-google-fonts/mirza/500Medium/Mirza_500Medium.51a50659e5abafd42c2c6ab1e8fd4f05.ttf","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/@expo-google-fonts/mirza/600SemiBold/Mirza_600SemiBold.780f3d1ea42f3ec58119d368262f523a.ttf","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/@expo-google-fonts/mirza/700Bold/Mirza_700Bold.281be5bc1cfc7b927554e2aac5fc7226.ttf","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/assets/_________Documents/FaiBau UG/Hours App/mobile/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png"]);
/** The app's code, fetched after the first screen is shown, so the next screens open at once, also offline. */
const WARM = ["/_expo/static/js/web/guidelines-82e98ff694b572be3de3a6246a492264.js","/_expo/static/js/web/deals-6a74d9f0f3c9582a7e96d0cfc568f95c.js","/_expo/static/js/web/blocked-88e8508733e93223ae8123b674274f50.js","/_expo/static/js/web/skills-setup-2edb3ed82941b3b307b86addc9f8c9f2.js","/_expo/static/js/web/name-setup-b8f28f154fd8faf0b86f23d65cbc6b8a.js","/_expo/static/js/web/glossary-9974e1bcf5946bcc4b3f09fc1eb4e26b.js","/_expo/static/js/web/my-languages-1361c7c0fd99044dd097dd675fb23100.js","/_expo/static/js/web/my-listings-e4d97297ef04d211a1b044e6676d1430.js","/_expo/static/js/web/my-skills-6cb2f12ddbb4610b1817eda801bf1677.js","/_expo/static/js/web/listings-8f74f6f61bb61e0c731230d84d1df3f3.js","/_expo/static/js/web/history-d57deae565fbfb246c6abf63ff9aeeff.js","/_expo/static/js/web/members-4dda5bb668869a60555e2a2a5869debe.js","/_expo/static/js/web/deals-18250a15547c30765d717bdb2c1a45cd.js","/_expo/static/js/web/contributions-e45dfd0991fb1cab4739ec9534d97c91.js","/_expo/static/js/web/inbox-6abbfc2da5bb7c03e4842bb4323a7113.js","/_expo/static/js/web/[id]-60d2cc05344c2b32ceeaa008a84ec1b6.js","/_expo/static/js/web/welcome-53cf53a5bef46467517a095035214df9.js","/_expo/static/js/web/[id]-f127f98b84d5dfb80c06a126bf0ab256.js","/_expo/static/js/web/polls-5195214c96b5337fe6fddd1697590dcb.js","/_expo/static/js/web/skill-suggestions-349b5f6fb0c7f2c11eec111cc598690b.js","/_expo/static/js/web/disputes-3b97f58678b7ccafd740f5806467fb78.js","/_expo/static/js/web/[id]-49517533f601692a8c3c09cc213c864b.js","/_expo/static/js/web/sign-in-855e8bf1cb0ae649d96030fbd8a708f5.js","/_expo/static/js/web/[deal]-1c427e7c72cd40ae1f7329c007412dc7.js","/_expo/static/js/web/approvals-5e02425aa1a68ab1b5f53c01067303da.js","/_expo/static/js/web/index-5d891b75bd5ea6ca219f986869837724.js","/_expo/static/js/web/reports-3741c28e2f0f8a97341fbdf99314dea6.js","/_expo/static/js/web/__expo-metro-runtime-a75cbb0a3bb0b930e7b6db73a09a7b53.js","/_expo/static/js/web/create-f56c2682868dd638009bfd573e41a992.js","/_expo/static/js/web/[deal]-8b682c008094d74b177bcc934b93d65a.js","/_expo/static/js/web/_layout-941f14436a3df5c03271a77c2d9a9e1a.js","/_expo/static/js/web/me-768233f61e7c78e8bdbdb74476417bc2.js","/_expo/static/js/web/[id]-97e8ec050dbf3ea1b54a50f4148f23be.js","/_expo/static/js/web/[id]-206b5337479c541fa8ae3bb4a6350cb9.js","/_expo/static/js/web/_layout-a7eb764902a59c3d619a931531193512.js","/_expo/static/js/web/[id]-78224929094400dc5c8460c94b1f0f07.js","/_expo/static/js/web/_layout-322f2d52d0620bdafd8c8e873b4e683e.js","/_expo/static/js/web/edit-fc60d73789e87e830f5fb7a08b13a7b0.js","/_expo/static/js/web/__common-f5974184c457cf89215f05a0027adc48.js","/_expo/static/js/web/entry-1db78a991e0a688efab736676659be39.js"];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(['/', '/manifest.webmanifest', '/icons/icon-192.png'])));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    keepUnchangedFiles()
      .catch(() => {})
      .then(() => caches.keys())
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

/** Copies the files that this release still uses from the older caches. */
async function keepUnchangedFiles() {
  const cache = await caches.open(CACHE);
  for (const key of await caches.keys()) {
    if (key === CACHE) continue;
    const old = await caches.open(key);
    for (const request of await old.keys()) {
      if (!HASHED.has(decodeURI(new URL(request.url).pathname)) || (await cache.match(request))) continue;
      const response = await old.match(request);
      if (response) await cache.put(request, response);
    }
  }
}

// The page sends "warm" once its first screen is shown. Three files at a time, to leave room for the app's data.
self.addEventListener('message', (event) => {
  if (event.data !== 'warm') return;
  event.waitUntil(
    caches.open(CACHE).then((cache) => {
      const queue = [...WARM];
      const next = async () => {
        for (let path = queue.shift(); path; path = queue.shift()) {
          try {
            if (await cache.match(path)) continue;
            const response = await fetch(path);
            if (response.ok) await cache.put(path, response);
          } catch {
            return; // Offline: the next start tries again.
          }
        }
      };
      return Promise.all([next(), next(), next()]);
    }),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Pages: network first, so a new release shows at once; the cached shell when offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Only an app page becomes the offline shell: the install pages are separate HTML files.
          if (response.ok && !/^\/install(ieren)?(\/|$)/.test(url.pathname)) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put('/', copy));
          }
          return response;
        })
        .catch(() => caches.match('/')),
    );
    return;
  }

  // Built files have a content hash in their name and never change: cache first.
  if (url.pathname.startsWith('/_expo/') || url.pathname.startsWith('/assets/') || url.pathname.startsWith('/icons/')) {
    event.respondWith(
      caches.match(request).then(
        (hit) =>
          hit ||
          fetch(request).then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          }),
      ),
    );
  }
});

// Web push: the payload is { title, body, url } from the Edge Function send-push.
self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { body: event.data ? event.data.text() : '' };
  }
  event.waitUntil(
    self.registration.showNotification(data.title || 'Hours', {
      body: data.body || '',
      icon: '/icons/icon-192.png',
      badge: '/icons/icon-192.png',
      data: { url: data.url || '/inbox' },
    }),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL((event.notification.data && event.notification.data.url) || '/inbox', self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ('focus' in client) {
          client.navigate(target).catch(() => {});
          return client.focus();
        }
      }
      return self.clients.openWindow(target);
    }),
  );
});
