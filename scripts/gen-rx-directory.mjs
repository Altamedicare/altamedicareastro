#!/usr/bin/env node
// gen-rx-directory.mjs — retired generator, kept so `npm run rx:dir` and the
// `rx:check` build gate keep working.
//
// It used to rewrite the #all-medications directory inside the static file
// public/prescription-drug-assistance.html from the record registry, and
// `--check` failed the build when that file was out of sync.
//
// The finder is now an Astro page (src/pages/prescription-drug-assistance.astro)
// that renders the directory directly from the registry
// (src/data/medicationAssistance) on every build, grouped by condition in
// src/data/conditions.ts order. It cannot drift, so there is nothing to
// generate. This script now only verifies that the page still does that.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const page = join(root, 'src', 'pages', 'prescription-drug-assistance.astro');
const legacy = join(root, 'public', 'prescription-drug-assistance.html');

const fail = (msg) => { console.error(`gen-rx-directory: ${msg}`); process.exit(1); };

if (existsSync(legacy)) fail('public/prescription-drug-assistance.html exists again. It would shadow the Astro page at the same URL — remove it.');
if (!existsSync(page)) fail('src/pages/prescription-drug-assistance.astro is missing.');
const src = readFileSync(page, 'utf8');
for (const needle of ['MEDICATION_ASSISTANCE', 'id="all-medications"', '-assistance-program']) {
  if (!src.includes(needle)) fail(`the finder page no longer contains "${needle}" — the medication directory must render from the record registry.`);
}
console.log('  rx directory OK — rendered from the record registry at build time');
