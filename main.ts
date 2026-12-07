import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I flushed the production cache at peak traffic because the TTL expired and I respect deadlines.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

if (EXCUSE.length < 1 || EXCUSE.length > 180) {
  throw new Error(`excuse must be 1-180 characters, got ${EXCUSE.length}`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("excuse must not be empty or whitespace only");
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("excuse must be a single line");
}
// Judge criterion 2: the excuse must name a recognisable piece of production.
if (!/production|prod/i.test(EXCUSE)) {
  throw new Error("excuse must name a piece of production");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, EXCUSE, "utf8");
console.log(`wrote ${outPath} (${EXCUSE.length} characters)`);
