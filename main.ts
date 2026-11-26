// Entry program for the make.fun submission.
//
// What it does, in order:
//   1. Finds the output directory (MAKEFUN_OUTPUT_DIR, "/output" by default).
//   2. Copies this repository's app/ and screenshots/ folders into it,
//      replacing whatever a previous run left there.
//   3. Asks the vendored make.fun library to describe the copied tree and
//      writes that description to dossier.json in the output directory.
//
// Standard library only; run with plain `node main.ts`.

import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Start from a clean slate for the two folders we own, so stale files from
// an earlier run can never leak into the dossier.
for (const name of ["app", "screenshots"]) {
  const target = join(out, name);
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  cpSync(join(here, name), target, { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, "dossier.json"), dossier);

console.log(`Copied app/ and screenshots/ to ${out} and wrote dossier.json`);
