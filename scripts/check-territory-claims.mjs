// Fails the build if any page promises an exclusive or protected territory.
// /ignite (compliance-checked by Colin) leaves exclusivity to the franchise agreement; every page here must match.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dirs = ["client", "landing"];
const exts = /\.(tsx?|jsx?|html|md|json)$/;
const skip = new Set(["node_modules", "dist", ".git"]);

const claims = [
  /exclusive\s+(protected\s+)?territor/i,
  /exclusive\s+(and\s+protected\s+)?territor/i,
  /exclusive\s+territorial/i,
  /exclusive\s+rights/i,
  /protected\s+territor/i,
  /exclusive\s+and\s+protected/i,
  /yours\s+exclusively/i,
  /territory\s+is\s+yours/i,
];

function* walk(dir) {
  let entries;
  try { entries = readdirSync(dir); } catch { return; }
  for (const name of entries) {
    if (skip.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (exts.test(name)) yield path;
  }
}

const hits = [];
for (const dir of dirs) {
  for (const file of walk(join(root, dir))) {
    readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      if (claims.some((re) => re.test(line))) hits.push(`${relative(root, file)}:${i + 1}: ${line.trim().slice(0, 140)}`);
    });
  }
}

if (hits.length) {
  console.error("Territory claim check failed: match /ignite (exclusivity is confirmed in the franchise agreement).");
  for (const hit of hits) console.error("  " + hit);
  process.exit(1);
}
console.log("Territory claim check passed.");
