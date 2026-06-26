#!/usr/bin/env node
// Vendor the built @axiorank/coding-guard CLI into bin/guard.mjs so the Claude Code
// plugin is self-contained (blocks offline with just `node`, no npm fetch at hook time).
// Run after building coding-guard: `node scripts/sync-binary.mjs`. The built CLI is a
// single self-contained ESM file (detectors bundled via tsup noExternal). bin/guard.mjs
// is committed; keep it in sync on every coding-guard release.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pluginRoot = join(here, "..");
const src = join(pluginRoot, "..", "coding-guard", "dist", "cli.js");
const destDir = join(pluginRoot, "bin");
const dest = join(destDir, "guard.mjs");

mkdirSync(destDir, { recursive: true });
copyFileSync(src, dest);

const head = readFileSync(dest, "utf8").slice(0, 200);
if (!head.includes("#!/usr/bin/env node")) {
  console.error("warning: vendored binary missing the node shebang");
}
console.log(`vendored ${src} -> ${dest}`);
