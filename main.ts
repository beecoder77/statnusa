// StatNusa hand-in program (Node 22, standard library only).
//
// It ships the finished site: every file under app/ and every screenshot
// under screenshots/ is copied into the grader's output directory, and a
// dossier.json is written there with the vendored make.fun dossier
// builder. The dossier is the judge's view of the entry: the screenshots
// in order, the first-load files and bytes, and the site's own source.
//
// Run outside the grader with MAKEFUN_OUTPUT_DIR set:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader the output directory is /output and the repository
// is mounted read-only at the program's own folder.

import { existsSync, mkdirSync, readdirSync, statSync, copyFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appDir = join(repoRoot, 'app');
const shotsDir = join(repoRoot, 'screenshots');

function copyTree(src: string, dst: string): number {
  let copied = 0;
  mkdirSync(dst, { recursive: true });
  for (const entry of readdirSync(src)) {
    const from = join(src, entry);
    const to = join(dst, entry);
    if (statSync(from).isDirectory()) {
      copied += copyTree(from, to);
    } else {
      copyFileSync(from, to);
      copied += 1;
    }
  }
  return copied;
}

if (!existsSync(appDir)) {
  throw new Error('app/ is missing from the repository');
}

const appFiles = copyTree(appDir, join(outDir, 'app'));
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
let shotFiles = 0;
if (existsSync(shotsDir)) {
  shotFiles = copyTree(shotsDir, join(outDir, 'screenshots'));
}

// The scorer's own caps: the text cap shapes the dossier's bytes; the
// other caps refuse an entry the gate would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 app files or 16 MiB
// of app files, counted beside /output's own 1000-entry cap).
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log(
  `statnusa: handed in ${appFiles} app file(s), ${shotFiles} screenshot(s), dossier ${dossier.length} bytes`,
);
