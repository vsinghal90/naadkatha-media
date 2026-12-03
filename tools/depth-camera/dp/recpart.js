// recpart.js: every frame of one part, for the side-by-side compare. ROOT=out PORT=.. node recpart.js <outdir> <part> <fps> <t0> <t1>
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = process.env.ROOT || 'out', port = +(process.env.PORT || 8811);
const types = {'.mp4':'video/mp4','.html':'text/html; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.mp3':'audio/mpeg'};
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.stat(f, (e, st) => { if (e) { r.writeHead(404); r.end(); return } const ty = types[path.extname(f)] || 'application/octet-stream'; const rg = q.headers.range; if (rg) { const m = /bytes=(\d*)-(\d*)/.exec(rg); let s = m[1] ? +m[1] : 0, en = m[2] ? +m[2] : st.size - 1; if (en >= st.size) en = st.size - 1; r.writeHead(206, {'Content-Type': ty, 'Accept-Ranges': 'bytes', 'Content-Range': 'bytes ' + s + '-' + en + '/' + st.size, 'Content-Length': en - s + 1}); fs.createReadStream(f, {start: s, end: en}).pipe(r) } else { r.writeHead(200, {'Content-Type': ty, 'Accept-Ranges': 'bytes', 'Content-Length': st.size}); fs.createReadStream(f).pipe(r) } }) }).listen(port, '127.0.0.1');
(async () => {
  const [out, part, fpsS, a, b] = process.argv.slice(2); const fps = +fpsS; fs.mkdirSync(out, {recursive: true});
  const br = await chromium.launch(); const p = await br.newPage({viewport: {width: 1080, height: 1920}, deviceScaleFactor: 0.5});
  await p.goto(`http://127.0.0.1:${port}/index.html?rec=1&part=${part}`);
  await p.waitForFunction(() => window.__ready && window.__ready(), null, {timeout: 90000});
  const total = await p.evaluate(() => window.__total); const st = await p.$('#stage');
  const n0 = Math.round(+a * fps), n1 = Math.round(Math.min(+b, total) * fps);
  for (let n = n0; n < n1; n++) { await p.evaluate(t => window.__frame(t), n / fps); await st.screenshot({path: path.join(out, String(n).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 85}); }
  console.log(part, a, b, 'done'); await br.close(); srv.close();
})();
