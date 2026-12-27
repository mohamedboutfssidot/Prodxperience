// Usage : node scripts/build.mjs web | mobile
import { cp, rm, readFile, writeFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';

const target = process.argv[2];
if (!['web', 'mobile'].includes(target)) {
  console.error('Usage: node scripts/build.mjs web|mobile');
  process.exit(1);
}
const out = `dist/${target}`;
await rm(out, { recursive: true, force: true });
await cp('src', out, { recursive: true });

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const all = await Promise.all(entries.map(e =>
    e.isDirectory() ? walk(join(dir, e.name)) : join(dir, e.name)));
  return all.flat();
}

// La structure « application » s'active sur tout écran de téléphone, dans les deux versions
await cp('mobile/app.css', `${out}/app.css`);
await cp('mobile/app.js', `${out}/app.js`);
{
  const page = `${out}/index.html`;
  let h = await readFile(page, 'utf8');
  if (!h.includes('name="viewport"')) h = h.replace('</head>', '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n</head>');
  h = h.replace('</body>', '<script src="app.js"></script>\n</body>');
  await writeFile(page, h);
}

if (target === 'mobile') {
  // Sur un ordinateur, la version mobile s'affiche dans un cadre de téléphone
  await cp('mobile/preview.html', `${out}/preview.html`);
  const idx = `${out}/index.html`;
  await writeFile(idx, (await readFile(idx, 'utf8')).replace('<head>', `<head>
<script>if (self === top && !location.search.includes('full') && !matchMedia('(max-width: 860px)').matches && !matchMedia('(pointer: coarse)').matches) location.replace('preview.html');</script>`));
  await cp('mobile/icons', `${out}/icons`, { recursive: true });
  await cp('mobile/manifest.webmanifest', `${out}/manifest.webmanifest`);
  const file = `${out}/index.html`;
  let html = await readFile(file, 'utf8');
  html = html.replace('</head>', `<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icons/icon-180.png">
<meta name="theme-color" content="#0a0910">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
</head>`);
  html = html.replace('</body>', `<script>if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');</script>\n</body>`);
  await writeFile(file, html);

  // Le nom du cache change à chaque modification des fichiers
  const files = (await walk(out)).sort();
  const hash = createHash('sha256');
  for (const f of files) hash.update(await readFile(f));
  const list = ['./', ...files.map(f => relative(out, f).replaceAll('\\', '/')).filter(f => f !== 'index.html')];
  const sw = (await readFile('mobile/sw.js', 'utf8'))
    .replace('__VERSION__', hash.digest('hex').slice(0, 10))
    .replace('__FILES__', JSON.stringify(list));
  await writeFile(`${out}/sw.js`, sw);
}
console.log(`Build ${target} -> ${out}`);
