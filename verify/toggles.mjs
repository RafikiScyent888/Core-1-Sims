// toggles.mjs SITE: the side panels that open from a button pinned at the top (PC Builder's "Instructions", PC Diagnostic's "Scenario").
// A real mouse click at the middle of each button, desk (1400x900) and phone (390x844), Easier reading off and on: the panel must open,
// and the button must sit clear of the Easier reading button. Found 13 December 2026: Easier reading's empty bar took these clicks.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const [ROOT] = process.argv.slice(2);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const rel = decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html'; fs.readFile(path.join(ROOT, rel), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(rel)] || 'application/octet-stream' }); r.end(e ? '' : b); }); }).listen(0);
const base = 'http://127.0.0.1:' + srv.address().port + '/';
const pw = await import('/opt/node22/lib/node_modules/playwright/index.mjs'); const { chromium } = pw.default || pw;
const B = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--headless=new', '--no-sandbox'] });
const CASES = [['PC Builder/PC Builder.html', '#slideToggle', '#slideout'], ['PC Diagnostic/PC Diagnostic.html', '.toggle-btn', '.slideout']];
let bad = 0;
for (const [PAGE, BTN, PANEL] of CASES) for (const [tag, w, h] of [['desk', 1400, 900], ['phone', 390, 844]]) for (const easier of [false, true]) {
  const ctx = await B.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  await ctx.addInitScript(on => { try { localStorage.setItem('cwp-easier-reading', on ? '1' : '0'); } catch (e) {} }, easier);
  const p = await ctx.newPage(); await p.goto(base + PAGE.split('/').map(encodeURIComponent).join('/'), { waitUntil: 'load' }); await p.waitForTimeout(500);
  const b = await p.locator(BTN).boundingBox(), e = await p.locator('#cwpEasierBtn').boundingBox();
  const clash = b && e && b.x < e.x + e.width && e.x < b.x + b.width && b.y < e.y + e.height && e.y < b.y + b.height;
  await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(600);
  const left = await p.evaluate(s => Math.round(document.querySelector(s).getBoundingClientRect().left), PANEL);
  const ok = left >= 0 && !clash; if (!ok) bad++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${tag}${easier ? ' easier' : ''} ${PAGE}: panel ${left >= 0 ? 'opens' : 'stays shut'}${clash ? ', the button overlaps Easier reading' : ''}`);
  await ctx.close();
}
console.log('TOGGLE FAILURES', bad); await B.close(); srv.close(); process.exit(bad ? 1 : 0);
