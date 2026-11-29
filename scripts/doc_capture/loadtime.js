// Mede o tempo até "axon:ready" com rede limitada (CDP). Uso: node loadtime.js <url> <rotulo> [Mbps]
const { chromium } = require('playwright');
(async () => {
  const [url, label, mbps = '30'] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 1500, height: 900 } });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  const cdp = await ctx.newCDPSession(p);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 40, downloadThroughput: +mbps * 1e6 / 8, uploadThroughput: 5e6 / 8 });
  let bytes = 0; cdp.on('Network.loadingFinished', e => { bytes += e.encodedDataLength; });
  await p.addInitScript(() => { window.__t = {}; document.addEventListener('axon:ready', () => { window.__t.ready = performance.now(); }); document.addEventListener('axon:muscles', () => { window.__t.muscles = performance.now(); }); });
  const t0 = Date.now();
  await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 600000 });
  await p.waitForFunction(() => window.__t.ready, null, { timeout: 600000, polling: 200 });
  const atReady = bytes;
  const r = await p.evaluate(() => ({ ready: window.__t.ready, dcl: performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart }));
  await p.waitForFunction(() => window.__t.muscles, null, { timeout: 600000, polling: 500 }).catch(() => {});
  const m = await p.evaluate(() => window.__t.muscles || null);
  console.log(JSON.stringify({ label, mbps: +mbps, dcl_s: +(r.dcl / 1000).toFixed(1), ready_s: +(r.ready / 1000).toFixed(1), MB_at_ready: +(atReady / 1e6).toFixed(1), muscles_s: m && +(m / 1000).toFixed(1), MB_total: +(bytes / 1e6).toFixed(1), wall_s: (Date.now() - t0) / 1000, errors: errs }));
  await b.close();
})();
