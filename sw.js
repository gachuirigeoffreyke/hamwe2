/* HAMWE 2 offline cache. Network first, so updates arrive when online; its own cache when offline.
   Only caches named "hamwe2-..." are ever cleared or read, so HAMWE 1 ("unity-...") on the same address keeps its own. */
const CACHE = "hamwe2-v0.18.1";
/* Python for lessons (Pyodide 314.0.8, about 13 MB) has its own cache. It is filled the first time a lesson runs Python,
   read cache-first after that, and kept when HAMWE 2 updates, so it is downloaded once. */
const PY_CACHE = "hamwe2-py-314.0.8";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon.svg", "favicon.svg", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "img/basecamp-day.webp", "img/basecamp-dusk.webp",
  "fonts/google-sans-latin-400-normal.woff2", "fonts/google-sans-latin-500-normal.woff2", "fonts/google-sans-latin-600-normal.woff2", "fonts/google-sans-latin-700-normal.woff2", "fonts/jetbrains-mono-latin-400-normal.woff2", "fonts/jetbrains-mono-latin-700-normal.woff2",
  "lib/marked.min.js", "lib/katex.min.js", "py/pyrun-worker.js",
  "volumes/Mvuke_Programme_Control_Pack.md", "volumes/Mvuke_V01_Foundation_People_Governance.md", "volumes/Mvuke_V04_Sourcing_Growing_Quality.md", "volumes/Mvuke_V05_Products_Pricing.md", "volumes/Mvuke_V06_Marketing_Sales.md", "volumes/Mvuke_V07_Operations_Fulfilment.md", "volumes/Mvuke_V08_Finance_Funding.md", "volumes/Mvuke_V09_Technology.md", "volumes/Mvuke_V11_Group_Merger_Shop.md", "volumes/Planties_Pilot_Holiday_Market_Test.md", "volumes/Planties_R04_Horticulture_Production.md", "volumes/Planties_V00_Overview.md", "volumes/Planties_V06_Marketing_Sales.md", "volumes/Planties_V07_Operations_Fulfilment.md",
  "volumes/THE_FRAME_V0_Navigator.md", "volumes/THE_FRAME_V1_Principles_and_Evidence.md", "volumes/THE_FRAME_V2_Phase_I_120-Day_Build.md", "volumes/THE_FRAME_V2R_Back_First.md", "volumes/THE_FRAME_V6_Kenyan_Fuel_Guide.md",
  "volumes/FSE-C00-Workbench-from-zero.md", "volumes/FSE-C02-Python-from-zero.md", "volumes/STR-S1-Forces-and-members-from-zero.md", "volumes/AI-S1-Using-AI-well.md", "volumes/HZ-S1-Steady-ground.md", "volumes/FSE-C01-Workbench.md", "volumes/FSE-C02a-Python.md", "volumes/FSE-C11a-CSFoundations.md", "volumes/STR-V01-Mechanics-Maths.md",
  "hz/V00-Operating-System.md", "hz/V01-Market-Plumbing.md", "hz/V02-Behavioural-Finance.md", "hz/V03-Portfolio-Construction.md", "hz/V04-Indexing-Funds-ETFs.md", "hz/V05-Equity-Deep-Dive.md", "hz/V06-Fixed-Income.md", "hz/V07-Real-Estate-REITs.md", "hz/V08-Commodities.md", "hz/V09-Forex-Macro.md", "hz/V10-Tax-Regulation-Kenya.md", "hz/V11-Income-Streams.md", "hz/V12-Pan-African.md", "hz/V13-AI-Screening.md", "hz/V14-Estate-Succession.md", "hz/CAP-30-Year-Plan.md", "hz/W00-Failure-Taxonomy.md", "hz/W01-Platform-Failures.md"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("hamwe2-") && k !== CACHE && k !== PY_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  const path = new URL(req.url).pathname;
  if (/\/py\/(?!pyrun-worker\.js)[^/]+$/.test(path)) {
    e.respondWith(caches.open(PY_CACHE).then(c => c.match(req, { ignoreSearch: true }).then(r => r || fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.open(CACHE).then(c => c.match(req, { ignoreSearch: true }).then(r => r || c.match("index.html"))))
  );
});
