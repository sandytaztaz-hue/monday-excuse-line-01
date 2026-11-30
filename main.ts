import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.txt");
const text = readFileSync(source, "utf8");
const lines = text.split(/\r?\n/);
const line = lines.find((candidate) => candidate.trim().length > 0) ?? "";

if (line.length < 1 || line.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${line.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
