// The Fog Lighthouse — the entrypoint (Node 22, standard library only).
//
// One job: hand the game in. It copies this repository's game/ and
// screenshots/ into the output directory and writes output/dossier.json
// with buildDossier from the vendored make.fun library, so the judge reads
// the game and its screenshots. It runs twice in the grader and both runs
// must write the same bytes, so it writes nothing time- or random-based:
// plain copies plus the deterministic dossier.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The game itself is static files under game/: index.html opens in desktop
// Chrome and plays offline, no network request. Screenshots live in
// screenshots/, the first by name the cover.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from './vendor/makefun-game.ts';

// The repository root is the directory this file lives in; the output
// directory is /output in the grader, or MAKEFUN_OUTPUT_DIR locally.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's own caps for a game entry: the dossier text cap, the
// screenshot count and size caps, and the game tree caps. buildDossier
// refuses an entry over any of them, and the run fails loudly then.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), {
    recursive: true,
  });
}

try {
  writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
