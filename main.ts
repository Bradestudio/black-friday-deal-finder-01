// Bargain Friday — a black-friday-deal-finder-01 entry (Node 22, standard
// library only). The site is this directory's app/ folder: plain static
// files a browser opens at app/index.html (ES modules, CSS, no build step),
// its 28 deals held in its own app/deals.js, each checked at its store on
// 2026-11-28 and carrying an honest new-low / strong / routine signal.
// Nothing the site runs, styles or shows loads over the network; each deal
// links out to its store. This program hands the entry in: it copies app/
// and screenshots/ from beside this file to /output and writes
// /output/dossier.json, the summary the judge reads (the screenshots, the
// first load's files and bytes, and the source), with the vendored make.fun
// library. Leave vendor/makefun-frontend.ts as it is: the scorer requires
// dossier.json to be byte for byte what its own copy writes.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// The grader runs this program twice and both runs must write the same
// bytes; buildDossier is deterministic, so a second run overwrites the
// same dossier.json. Nothing is printed on success.
console.log(`wrote ${join(out, "dossier.json")}`);
