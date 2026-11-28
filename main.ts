// NusaStats — best national statistics site (Node 22, standard library only).
// The site is this directory's app/ folder: plain static files a browser opens
// at app/index.html (ES modules, CSS, no build step), its content held in its
// own files. Nothing it runs, styles or shows loads over the network. The
// program hands it in: it copies app/ and screenshots/ from beside this file
// to /output and writes /output/dossier.json, the summary the judge reads
// (your screenshots, the first load's files and bytes, and your source), with
// the vendored make.fun library. Leave vendor/makefun-frontend.ts as it is:
// the scorer requires dossier.json to be byte for byte what its own copy
// writes.
//
// The site: NusaStats, a national statistics portal for Indonesia — overview,
// economy, people, trade, society, a searchable data explorer with CSV
// download, and a sources page. Every figure is real (World Bank WDI,
// retrieved 28 Nov 2026; BPS province estimates 2024), every chart is drawn
// by hand-rolled SVG from those figures, and every control works.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const appDir = join(here, 'app');
const shotsDir = join(here, 'screenshots');

function fail(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// The entry is not shippable without its site and its screenshots.
if (!existsSync(join(appDir, 'index.html'))) fail('app/index.html is missing');
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((f) => /\.(png|jpe?g)$/i.test(f))
  : [];
if (shots.length < 3 || shots.length > 4) fail(`expected 3 or 4 screenshots, found ${shots.length}`);
// The scorer refuses any screenshot over 256 KiB; catch that here, before the
// dossier is written, instead of after the submit.
for (const shot of shots) {
  const size = statSync(join(shotsDir, shot)).size;
  if (size > 262144) fail(`screenshots/${shot} is ${size} bytes, over the 256 KiB cap`);
}

// The scorer refuses an app/ over 993 files or 16 MiB; check before copying.
const appFiles = readdirSync(appDir, { recursive: true })
  .map((f) => join(appDir, String(f)))
  .filter((f) => statSync(f).isFile());
if (appFiles.length > 993) fail(`app/ has ${appFiles.length} files, over the 993 cap`);
const appTotal = appFiles.reduce((sum, f) => sum + statSync(f).size, 0);
if (appTotal > 16777216) fail(`app/ is ${appTotal} bytes, over the 16 MiB cap`);

mkdirSync(out, { recursive: true });
cpSync(appDir, join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others refuse an entry the
// scorer would refuse (more than 4 screenshots or one over 256 KiB; more than 993 files and directories in app/ or
// 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

const appBytes = readdirSync(join(out, 'app'), { recursive: true })
  .reduce((sum, f) => sum + (statSync(join(out, 'app', String(f))).isFile() ? statSync(join(out, 'app', String(f))).size : 0), 0);

// The dossier is the judge's view of the entry: it must parse, and the output
// tree must hold the site, the screenshots and the dossier itself.
const dossier = JSON.parse(readFileSync(join(out, 'dossier.json'), 'utf8'));
if (!dossier || typeof dossier !== 'object') fail('dossier.json did not parse as an object');
for (const needed of ['app/index.html', 'dossier.json', `screenshots/${shots[0]}`]) {
  if (!existsSync(join(out, needed))) fail(`${needed} is missing from ${out}`);
}
console.log(`NusaStats handed in: ${shots.length} screenshots, app/ ${appFiles.length} files, ${appBytes} bytes -> ${out}`);
