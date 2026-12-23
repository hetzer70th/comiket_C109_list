// C109 巡回リスト オフライン用 Service Worker
// 画像はリポジトリ直下に配置されている前提
const CACHE = 'c109-v10';
const CORE = [
  './',
  './index.html',
  './zosho.html',
  './manifest.webmanifest',
  './icon-180.png',
  './icon-512.png'
];
const IMGS = [
  './Day1_A04ab.jpg',
  './Day1_A04ab_2.jpg',
  './Day1_A11ab.jpg',
  './Day1_A19ab.jpg',
  './Day1_B08ab.jpg',
  './Day1_F29a.jpg',
  './Day1_I26ab.jpg',
  './Day1_あ38a.jpg',
  './Day1_あ42ab.jpg',
  './Day1_あ42ab_2.jpg',
  './Day1_あ49ab.jpg',
  './Day1_き27ab.jpg',
  './Day1_け51a.jpg',
  './Day1_こ26b.jpg',
  './Day1_こ41a.jpg',
  './Day1_ア04ab.jpg',
  './Day1_ア04ab_2.jpg',
  './Day1_ア04ab_3.jpg',
  './Day1_ア18ab.jpg',
  './Day1_ア48ab.jpg',
  './Day1_ア48ab_2.jpg',
  './Day1_イ40ab.jpg',
  './Day1_ウ53ab.jpg',
  './Day1_オ18ab.jpg',
  './Day1_オ54ab.jpg',
  './Day1_オ59ab.jpg',
  './Day1_ナ27ab.jpg',
  './Day1_ナ27ab_2.jpg',
  './Day1_ナ27ab_3.jpg',
  './Day1_ネ31a.jpg',
  './Day1_ネ31a_2.jpg',
  './Day2_a29ab.jpg',
  './Day2_a29ab_2.jpg',
  './Day2_a29ab_3.jpg',
  './Day2_a29ab_4.jpg',
  './Day2_a39ab.jpg',
  './Day2_a43ab.jpg',
  './Day2_a49ab.jpg',
  './Day2_a49ab_2.jpg',
  './Day2_m01ab.jpg',
  './Day2_m09b.jpg',
  './Day2_q09a.jpg',
  './Day2_q23ab.jpg',
  './Day2_r36a.jpg',
  './Day2_あ25ab.jpg',
  './Day2_あ25ab_2.jpg',
  './Day2_あ25ab_3.jpg',
  './Day2_あ34b.jpg',
  './Day2_あ66ab.jpg',
  './Day2_あ66ab_2.jpg',
  './Day2_く28b.jpg',
  './Day2_く52ab.jpg',
  './Day2_さ42a.jpg',
  './Day2_ウ46a.jpg',
  './Day3_L27b.jpg',
  './Day3_a23ab.jpg',
  './Day3_a23ab_2.jpg',
  './Day3_a23ab_3.jpg',
  './Day3_a23ab_4.jpg',
  './Day3_g01a.jpg',
  './Day3_g01a_2.jpg',
  './Day3_p44a.jpg',
  './Day3_あ45ab.jpg',
  './Day3_あ52ab.jpg',
  './Day3_あ56ab.jpg',
  './Day3_あ56ab_2.jpg',
  './Day3_あ56ab_3.jpg',
  './Day3_う46b.jpg',
  './Day3_せ02a.jpg',
  './Day3_せ07ab.jpg',
  './Day3_そ21b.jpg',
  './Day3_つ06ab.jpg',
  './Day3_つ12ab.jpg',
  './Day3_つ12ab_2.jpg',
  './Day3_つ12ab_3.jpg',
  './Day3_は43b.jpg',
  './Day3_は43b_2.jpg',
  './Day3_は43b_3.jpg',
  './Day3_ひ28b.jpg',
  './Day3_ひ28b_2.jpg',
  './Day3_ふ13a.jpg',
  './Day3_め43ab.jpg',
  './Day3_め45ab.jpg',
  './Day3_め54ab.jpg',
  './Day3_め55b.jpg',
  './Day3_め55b_2.jpg',
  './Day3_め59ab.jpg',
  './Day3_ア64a.jpg',
  './Day3_ウ20ab.jpg',
  './Day3_ク52ab.jpg',
  './Day3_ケ01ab.jpg',
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);
    await Promise.all(IMGS.map(u => c.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const isImg = /\.jpg$/i.test(e.request.url);
  if (isImg) {
    e.respondWith(
      caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
        if (res && res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
        return res;
      }))
    );
    return;
  }
  e.respondWith(
    // ページ本体などは端末側の一時保存を使わず、毎回サーバーに最新か確認する
    fetch(e.request, { cache: 'no-cache' })
      .then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(e.request, { ignoreSearch: true })
          .then(hit => hit || caches.match('./index.html'))
      )
  );
});
