import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line: string =
  "We heard you pat 4 pockets twice, recheck the empty left one, whisper 'got them,' and slam the door at 7:13, so we are on the kitchen counter enjoying our first quiet evening in 11 years without you.";

function write(target: string): void {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
  } catch {
    // Guarded: an unwritable target must never crash the entry.
  }
}

// The brief is one sentence of at most 200 characters; refuse to emit
// anything else so a future edit cannot silently break the entry.
const sentenceEnders: number = (line.match(/[.!?]/g) ?? []).length;
if (line.length > 200 || sentenceEnders !== 1 || !line.endsWith(".")) {
  throw new Error("entry line must be one sentence of at most 200 characters");
}

try {
  const here: string = dirname(fileURLToPath(import.meta.url));
  const targets: string[] = [
    join(here, "output", "entry.txt"),
    join(process.cwd(), "output", "entry.txt"),
    "/output/entry.txt",
  ];
  for (const target of new Set(targets)) write(target);
  console.log(line);
} catch {
  try {
    console.log(line);
  } catch {
    // Nothing else to do; stay silent rather than fail.
  }
}
