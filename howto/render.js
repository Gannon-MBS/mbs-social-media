// Usage: node render.js <video.html> <out.mp4> [--fps=30] [--workers=4] [--stills=t1,t2,...]
// Renders a how-to page (window.V.dur, window.seek(t)) to 1920x1080 H.264. --stills writes PNGs only, for review.
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
const arg = k => (process.argv.find(x => x.startsWith(`--${k}=`)) || '').split('=')[1];
(async () => {
  const [page, out] = process.argv.slice(2).filter(x => !x.startsWith('--'));
  const url = 'file://' + path.resolve(page), fps = +(arg('fps') || 30), W = +(arg('workers') || 4);
  const b = await chromium.launch();
  const open = async () => { const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); await p.goto(url); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300); return p; };
  if (arg('stills')) {
    const p = await open();
    for (const t of arg('stills').split(',')) { await p.evaluate(t => seek(t), +t); await p.screenshot({ path: `${out}-${t}.png` }); }
    await b.close(); return;
  }
  const p0 = await open(); const dur = await p0.evaluate(() => V.dur); await p0.close();
  const n = Math.round(dur * fps), per = Math.ceil(n / W), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'howto-'));
  await Promise.all([...Array(W)].map(async (_, w) => {
    const p = await open(), a = w * per, z = Math.min(n, a + per);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', `${dir}/part${w}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = a; i < z; i++) {
      await p.evaluate(t => seek(t), i / fps);
      const buf = await p.screenshot({ type: 'png' });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (w === 0 && i % 150 === 0) console.log(`frame ${i}/${z}`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); await p.close();
  }));
  await b.close();
  fs.writeFileSync(`${dir}/list.txt`, [...Array(W)].map((_, w) => `file 'part${w}.mp4'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', `${dir}/list.txt`, '-c', 'copy', '-movflags', '+faststart', out]);
  fs.rmSync(dir, { recursive: true, force: true });
  console.log('wrote', out);
})();
