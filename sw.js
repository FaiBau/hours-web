/*
 * Hours web app service worker (docs/WEB_APP.md).
 * - Makes the app installable ("Add to Home Screen") and opens it without a network after the first visit.
 * - Never caches Supabase or any other site: data always comes fresh from the network.
 * - Shows web push notifications and opens the right screen when one is tapped.
 * scripts/build-web.mjs fills in BUILD_ID and the two file lists. Every release gets its own cache, but
 * files that did not change (their names contain a hash) move over instead of being downloaded again.
 */
const CACHE = 'hours-20261228T1638-e908381';
/** All files of this release with a hash in their name. */
const HASHED = new Set(["/_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","/_expo/static/js/web/approvals-1db7c8f815b28f722c887f3a67ffcd33.js","/_expo/static/js/web/ar-b373e4cb0dce9772dbd63111f80466de.js","/_expo/static/js/web/blocked-be2fff70619e0b803d1e03c44e8ee66b.js","/_expo/static/js/web/contributions-354eca0e0335c1d8e71f5ba67344558a.js","/_expo/static/js/web/create-a70119a504e1f49aff6a9099d9ffc7ed.js","/_expo/static/js/web/de-fa9b4fe685e6b91c0d733c85d008b6eb.js","/_expo/static/js/web/deals-ce157ef12e69adaa5a2cdd87db090f51.js","/_expo/static/js/web/deals-ce40cc64a37ec0e2e5b22c63fee6144d.js","/_expo/static/js/web/disputes-730e6dbd025b7b85184dc1593a8ba2fc.js","/_expo/static/js/web/edit-6437cba787346354815dbd59d18bbb25.js","/_expo/static/js/web/entry-366ad6d1624946573934d46ea1d9b9ff.js","/_expo/static/js/web/feedback-78eebd92e6f78b393df3bc5be3ab45b8.js","/_expo/static/js/web/first-offers-c03ed5c2ebfe4a0d3cb9da1267e9a37a.js","/_expo/static/js/web/glossary-7dfb9b6d528b453d9f09a0aa806f6f15.js","/_expo/static/js/web/guidelines-8a1b27c1ee80bf698c57bed160f79342.js","/_expo/static/js/web/history-3b9610ae0eccf8fba2d1ad12804977ab.js","/_expo/static/js/web/inbox-a61744ca34dbf3ff4a1b05bc51393307.js","/_expo/static/js/web/index-ed5842f5af9402843fe9f8144792fd1e.js","/_expo/static/js/web/interests-6517bf45e27e475b2a2be9f04464f6e5.js","/_expo/static/js/web/listings-9e66af7d1a26c51f92af8bd945749db0.js","/_expo/static/js/web/me-ac8d8786e5c58e484b1fb77028690433.js","/_expo/static/js/web/members-1ea6edd4c76c8e8646b80eb15bc62eb2.js","/_expo/static/js/web/my-languages-ea9413e1921447b18af65e35e25ad1c9.js","/_expo/static/js/web/my-listings-4e4e938b57d554bf33bd93797021c84e.js","/_expo/static/js/web/my-skills-9c89305e66a5a61121a3dd340df6a1d7.js","/_expo/static/js/web/name-setup-3f39c5e97c7dd5857664c0d744f9e7f6.js","/_expo/static/js/web/numbers-2bfd481a76c6578c6f186f8cb03af63d.js","/_expo/static/js/web/polls-4e5925cbbedc96ea941e78a34ae7f456.js","/_expo/static/js/web/reports-fc84ed44e8c40d13de832d955da218b4.js","/_expo/static/js/web/sign-in-615b954d0323512635f0e01d2247d1a1.js","/_expo/static/js/web/skill-suggestions-d0dd81c85967a08b7f6ead19dcfcd9d4.js","/_expo/static/js/web/skills-setup-5472095f4ba5bab6aa4b9cad662e7c11.js","/_expo/static/js/web/tr-e6ab70e808fe811682bf0af0ff0641ea.js","/_expo/static/js/web/welcome-5ed3ad50cbd8f44887ab9669a68ab67e.js","/_expo/static/js/web/[deal]-431ff4001cc562b6de0b73dd6d19b63f.js","/_expo/static/js/web/[deal]-708359f21297fd95d0968bb459f113a3.js","/_expo/static/js/web/[id]-2684a999e60991f9efd4f0fb80ec5dc6.js","/_expo/static/js/web/[id]-73dbc09dc4023520318e496d2136b77a.js","/_expo/static/js/web/[id]-a67e7cd830bd8cf6f40aae36c3c4ebc1.js","/_expo/static/js/web/[id]-aa0591ea0a0b79a1a3b01032dfa71dd9.js","/_expo/static/js/web/[id]-aa389afb7f7ee47e2e21b30db3866e5e.js","/_expo/static/js/web/[id]-bdbc47cf6b362d6d9851122e562a6c5e.js","/_expo/static/js/web/_layout-60447df8491bb37532e25be80cf7e6c8.js","/_expo/static/js/web/_layout-6f14a1f06abb142e30d82eb36d73fc1d.js","/_expo/static/js/web/_layout-8fa166348de5ab14a5b91452397a907f.js","/_expo/static/js/web/__common-0d054555667525a78eb528bc2d56d51e.js","/_expo/static/js/web/__expo-metro-runtime-a75cbb0a3bb0b930e7b6db73a09a7b53.js","/assets/assets/fonts/HoursNaskh_400Regular.f887e31a17b30131aa614b2e443bcd9d.ttf","/assets/assets/fonts/HoursNaskh_500Medium.8ed8bcc8f60450524f07af364a7206e5.ttf","/assets/assets/fonts/HoursNaskh_600SemiBold.9dfd2e559efae74140386b54026b4cbf.ttf","/assets/assets/fonts/HoursNaskh_700Bold.43d0ea66820ccb1a982c5bd8fac9e214.ttf","/assets/assets/images/google-g.4e32fd915064e87e718f3c50702ce616.svg","/assets/assets/images/logo-hours-white-web.8a2c6ddba73d0e7328329f20ec885ecc.webp","/assets/assets/images/tabs/handshake-right.8776c1b28e3120f1ef31d2bf60fc1d95.png","/assets/assets/images/tabs/handshake-right.8776c1b28e3120f1ef31d2bf60fc1d95@2x.png","/assets/assets/images/tabs/handshake-right.8776c1b28e3120f1ef31d2bf60fc1d95@3x.png","/assets/assets/images/tabs/handshake-right.8776c1b28e3120f1ef31d2bf60fc1d95@4x.png","/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png"]);
/** The app's code, fetched after the first screen is shown, so the next screens open at once, also offline. */
const WARM = ["/_expo/static/js/web/guidelines-8a1b27c1ee80bf698c57bed160f79342.js","/_expo/static/js/web/feedback-78eebd92e6f78b393df3bc5be3ab45b8.js","/_expo/static/js/web/blocked-be2fff70619e0b803d1e03c44e8ee66b.js","/_expo/static/js/web/glossary-7dfb9b6d528b453d9f09a0aa806f6f15.js","/_expo/static/js/web/skills-setup-5472095f4ba5bab6aa4b9cad662e7c11.js","/_expo/static/js/web/name-setup-3f39c5e97c7dd5857664c0d744f9e7f6.js","/_expo/static/js/web/my-languages-ea9413e1921447b18af65e35e25ad1c9.js","/_expo/static/js/web/deals-ce40cc64a37ec0e2e5b22c63fee6144d.js","/_expo/static/js/web/listings-9e66af7d1a26c51f92af8bd945749db0.js","/_expo/static/js/web/history-3b9610ae0eccf8fba2d1ad12804977ab.js","/_expo/static/js/web/my-skills-9c89305e66a5a61121a3dd340df6a1d7.js","/_expo/static/js/web/interests-6517bf45e27e475b2a2be9f04464f6e5.js","/_expo/static/js/web/my-listings-4e4e938b57d554bf33bd93797021c84e.js","/_expo/static/js/web/members-1ea6edd4c76c8e8646b80eb15bc62eb2.js","/_expo/static/js/web/deals-ce157ef12e69adaa5a2cdd87db090f51.js","/_expo/static/js/web/contributions-354eca0e0335c1d8e71f5ba67344558a.js","/_expo/static/js/web/[id]-73dbc09dc4023520318e496d2136b77a.js","/_expo/static/js/web/inbox-a61744ca34dbf3ff4a1b05bc51393307.js","/_expo/static/js/web/welcome-5ed3ad50cbd8f44887ab9669a68ab67e.js","/_expo/static/js/web/[id]-aa0591ea0a0b79a1a3b01032dfa71dd9.js","/_expo/static/js/web/polls-4e5925cbbedc96ea941e78a34ae7f456.js","/_expo/static/js/web/numbers-2bfd481a76c6578c6f186f8cb03af63d.js","/_expo/static/js/web/first-offers-c03ed5c2ebfe4a0d3cb9da1267e9a37a.js","/_expo/static/js/web/skill-suggestions-d0dd81c85967a08b7f6ead19dcfcd9d4.js","/_expo/static/js/web/disputes-730e6dbd025b7b85184dc1593a8ba2fc.js","/_expo/static/js/web/[id]-aa389afb7f7ee47e2e21b30db3866e5e.js","/_expo/static/js/web/sign-in-615b954d0323512635f0e01d2247d1a1.js","/_expo/static/js/web/approvals-1db7c8f815b28f722c887f3a67ffcd33.js","/_expo/static/js/web/[deal]-708359f21297fd95d0968bb459f113a3.js","/_expo/static/js/web/index-ed5842f5af9402843fe9f8144792fd1e.js","/_expo/static/js/web/__expo-metro-runtime-a75cbb0a3bb0b930e7b6db73a09a7b53.js","/_expo/static/js/web/reports-fc84ed44e8c40d13de832d955da218b4.js","/_expo/static/js/web/create-a70119a504e1f49aff6a9099d9ffc7ed.js","/_expo/static/js/web/[deal]-431ff4001cc562b6de0b73dd6d19b63f.js","/_expo/static/js/web/_layout-6f14a1f06abb142e30d82eb36d73fc1d.js","/_expo/static/js/web/me-ac8d8786e5c58e484b1fb77028690433.js","/_expo/static/js/web/[id]-a67e7cd830bd8cf6f40aae36c3c4ebc1.js","/_expo/static/js/web/[id]-2684a999e60991f9efd4f0fb80ec5dc6.js","/_expo/static/js/web/_layout-60447df8491bb37532e25be80cf7e6c8.js","/_expo/static/js/web/[id]-bdbc47cf6b362d6d9851122e562a6c5e.js","/_expo/static/js/web/_layout-8fa166348de5ab14a5b91452397a907f.js","/_expo/static/js/web/edit-6437cba787346354815dbd59d18bbb25.js","/_expo/static/js/web/__common-0d054555667525a78eb528bc2d56d51e.js","/_expo/static/js/web/entry-366ad6d1624946573934d46ea1d9b9ff.js"];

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
