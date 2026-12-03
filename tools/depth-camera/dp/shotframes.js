// shotframes.js: start, middle and end frame of every shot for a part, for the DP framing check.
// ROOT=out PORT=8811 node shotframes.js <outdir> C|D
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = process.env.ROOT || 'out', port = +(process.env.PORT || 8811);
const types = {'.mp4':'video/mp4','.html':'text/html; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.mp3':'audio/mpeg'};
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.stat(f, (e, st) => { if (e) { r.writeHead(404); r.end(); return } const ty = types[path.extname(f)] || 'application/octet-stream'; const rg = q.headers.range; if (rg) { const m = /bytes=(\d*)-(\d*)/.exec(rg); let s = m[1] ? +m[1] : 0, en = m[2] ? +m[2] : st.size - 1; if (en >= st.size) en = st.size - 1; r.writeHead(206, {'Content-Type': ty, 'Accept-Ranges': 'bytes', 'Content-Range': 'bytes ' + s + '-' + en + '/' + st.size, 'Content-Length': en - s + 1}); fs.createReadStream(f, {start: s, end: en}).pipe(r) } else { r.writeHead(200, {'Content-Type': ty, 'Accept-Ranges': 'bytes', 'Content-Length': st.size}); fs.createReadStream(f).pipe(r) } }) }).listen(port, '127.0.0.1');
(async () => {
  const [out, part] = process.argv.slice(2); fs.mkdirSync(out, {recursive: true});
  const br = await chromium.launch(); const p = await br.newPage({viewport: {width: 1080, height: 1920}, deviceScaleFactor: 1});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(`http://127.0.0.1:${port}/index.html?rec=1&part=${part}`);
  await p.waitForFunction(() => window.__ready && window.__ready(), null, {timeout: 90000});
  const shots = await p.evaluate(() => SHOTS.map(s => [s.from, s.img, s.t0, s.t1, !!s.vid]));
  const st = await p.$('#stage'); const list = [];
  for (let i = 0; i < shots.length; i++) { const [k, img, t0, t1, vid] = shots[i];
    const ts = [t0 + .2, (t0 + t1) / 2, t1 - .12];
    for (let j = 0; j < 3; j++) { await p.evaluate(t => window.__frame(t), ts[j]); const f = `${part}_${String(i).padStart(2,'0')}_${j}.jpg`; await st.screenshot({path: path.join(out, f), type: 'jpeg', quality: 85}); }
    list.push([i, +t0.toFixed(2), +t1.toFixed(2), img, k, vid]); }
  fs.writeFileSync(path.join(out, part + '_shots.json'), JSON.stringify(list));
  console.log(part, shots.length, 'shots', 'errors', JSON.stringify(errs)); await br.close(); srv.close();
})();
