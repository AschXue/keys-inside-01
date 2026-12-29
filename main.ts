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
  }
}

try {
  const here: string = dirname(fileURLToPath(import.meta.url));
  write(join(here, "output", "entry.txt"));
  write(join(process.cwd(), "output", "entry.txt"));
  write("/output/entry.txt");
  console.log(line);
} catch {
  try {
    console.log(line);
  } catch {
  }
}
