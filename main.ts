import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryBuf = readFileSync(join(here, "entry.txt"));
const entry = entryBuf.toString("utf8");

if (!entry || entry.trim().length === 0) {
  console.error("entry.txt is empty");
  process.exit(1);
}
if (entry.length > 140) {
  console.error(`entry.txt is ${entry.length} chars, over the 140-char gate`);
  process.exit(1);
}
if (entry.includes("\n")) {
  console.error("entry.txt must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entryBuf);

const back = readFileSync(outPath);
if (!back.equals(entryBuf)) {
  console.error("written entry.txt is not byte-identical to source entry.txt");
  process.exit(1);
}

process.stdout.write(entry);
