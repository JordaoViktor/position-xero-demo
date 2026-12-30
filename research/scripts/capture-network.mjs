import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { connectToTarget, getPositionXeroTarget, setViewport, navigateFresh, waitFor, evaluate, sleep, writeJson, TARGET_URL } from './cdp-lib.mjs';

const OUT = 'research/intercepted';
const RAW = path.join(OUT, 'raw');
await fs.mkdir(RAW, { recursive: true });

const target = await getPositionXeroTarget();
if (!target) throw new Error('Position Xero target not open');
const cdp = await connectToTarget(target);
await cdp.send('Network.enable', { maxTotalBufferSize: 300 * 1024 * 1024, maxResourceBufferSize: 64 * 1024 * 1024, maxPostDataSize: 1024 });
await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });

const requests = new Map();
const order = [];
cdp.on('Network.requestWillBeSent', (p) => {
  if (!requests.has(p.requestId)) order.push(p.requestId);
  const prev = requests.get(p.requestId) || {};
  requests.set(p.requestId, { ...prev, requestId: p.requestId, url: p.request.url, method: p.request.method, resourceType: p.type, initiator: p.initiator?.type || null, startedAt: p.timestamp });
});
cdp.on('Network.responseReceived', (p) => {
  const prev = requests.get(p.requestId) || { requestId: p.requestId };
  const r = p.response;
  requests.set(p.requestId, { ...prev, url: r.url, status: r.status, statusText: r.statusText, mimeType: r.mimeType, resourceType: p.type, fromDiskCache: r.fromDiskCache, fromServiceWorker: r.fromServiceWorker, headers: { 'content-type': r.headers['content-type'] || r.headers['Content-Type'] || null, 'content-length': r.headers['content-length'] || r.headers['Content-Length'] || null, 'content-encoding': r.headers['content-encoding'] || r.headers['Content-Encoding'] || null }, responseTimestamp: p.timestamp });
});
cdp.on('Network.loadingFinished', (p) => {
  const prev = requests.get(p.requestId) || { requestId: p.requestId };
  requests.set(p.requestId, { ...prev, encodedDataLength: p.encodedDataLength, finished: true, finishedAt: p.timestamp });
});
cdp.on('Network.loadingFailed', (p) => {
  const prev = requests.get(p.requestId) || { requestId: p.requestId };
  requests.set(p.requestId, { ...prev, failed: true, errorText: p.errorText, canceled: p.canceled || false });
});

await setViewport(cdp, { width: 1440, height: 900, dpr: 1, mobile: false });
await navigateFresh(cdp, TARGET_URL);
await waitFor(cdp, `document.readyState === 'complete'`, 45000);
await waitFor(cdp, `!!document.querySelector('#calc-worth')`, 45000);
await sleep(4500);

for (let p = 0; p <= 100; p += 2) {
  await evaluate(cdp, `window.scrollTo(0, Math.round((document.documentElement.scrollHeight - innerHeight) * ${p / 100}))`);
  await sleep(p === 100 ? 1500 : 320);
}
await sleep(2500);

let bodyOk = 0, bodyFail = 0;
const host = 'www.positionxero.com';
const bySaved = new Map();
const records = [];
for (const id of order) {
  const req = requests.get(id);
  if (!req || !req.url) continue;
  const u = new URL(req.url);
  const firstParty = u.hostname === host || u.hostname.endsWith('.positionxero.com');
  const rec = { requestId: id, url: req.url, host: u.hostname, method: req.method, resourceType: req.resourceType, mimeType: req.mimeType || null, status: req.status ?? null, encodedDataLength: req.encodedDataLength ?? null, contentLengthHeader: req.headers?.['content-length'] ?? null, contentEncoding: req.headers?.['content-encoding'] ?? null, firstParty, savedPath: null, bytes: null, sha256: null };
  if (firstParty && req.status && req.status >= 200 && req.status < 400 && !req.failed) {
    try {
      const body = await cdp.send('Network.getResponseBody', { requestId: id });
      const buf = body.base64Encoded ? Buffer.from(body.body, 'base64') : Buffer.from(body.body, 'utf8');
      let rel = u.pathname.replace(/^\/+/, '');
      if (!rel || rel.endsWith('/')) rel += 'index.html';
      if (!path.extname(rel)) rel += (rec.mimeType || '').includes('html') ? '.html' : '.bin';
      rel = rel.replace(/[^A-Za-z0-9._/@-]/g, '_');
      let dest = path.join(RAW, rel);
      const sha = crypto.createHash('sha256').update(buf).digest('hex');
      if (bySaved.has(rel)) {
        const other = bySaved.get(rel);
        if (other !== sha) {
          const ext = path.extname(rel);
          rel = rel.slice(0, -ext.length) + '__' + sha.slice(0, 8) + ext;
          dest = path.join(RAW, rel);
        }
      }
      if (!bySaved.has(rel) || bySaved.get(rel) !== sha) {
        await fs.mkdir(path.dirname(dest), { recursive: true });
        await fs.writeFile(dest, buf);
      }
      bySaved.set(rel, sha);
      rec.savedPath = path.relative(process.cwd(), dest);
      rec.bytes = buf.length;
      rec.sha256 = sha;
      bodyOk++;
    } catch (e) {
      rec.bodyError = String(e.message || e).slice(0, 300);
      bodyFail++;
    }
  }
  records.push(rec);
}

await writeJson(path.join(OUT, 'network-manifest.json'), { capturedAt: new Date().toISOString(), target: TARGET_URL, viewport: [1440, 900], cacheDisabled: true, requestCount: records.length, savedCount: bodyOk, bodyFailures: bodyFail, records });
const saved = records.filter(r => r.savedPath);
const groups = {};
for (const r of saved) {
  const k = r.resourceType + ' / ' + (r.mimeType || '?');
  groups[k] = (groups[k] || 0) + 1;
}
const totalBytes = saved.reduce((a, r) => a + (r.bytes || 0), 0);
console.log(JSON.stringify({ requestCount: records.length, savedCount: bodyOk, bodyFail, totalSavedBytes: totalBytes, groups, external: records.filter(r => !r.firstParty).map(r => [r.host, r.resourceType, r.mimeType, r.status]).slice(0, 30), saved: saved.map(r => [r.resourceType, r.status, r.mimeType, r.bytes, r.savedPath]) }, null, 2));
cdp.close();
