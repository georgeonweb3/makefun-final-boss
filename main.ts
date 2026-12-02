// Name the Final Boss — make.fun program/v1 entry (Node 22).
// Tournament winner (blind pairwise 5-0); extra-mile variant tested and
// the original kept: the king named Nothing who remembers your deaths.
// The entry is the boss name and nothing else, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output). 36 characters.

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "King Null, Who Remembers Every Death";

const MAX_CHARS = 140;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: name must be one line");
  const chars = [...text].length;
  if (chars > MAX_CHARS) throw new Error(`gate: ${chars} characters, max ${MAX_CHARS}`);
  if (text !== text.trim()) throw new Error("brief: name only, no padding");
  // Final-encounter fit: the epithet is the threat; keep it intact.
  if (!text.includes("Remembers Every Death")) throw new Error("brief: epithet missing");
  if (text.split(/\s+/).length > 8) throw new Error("brief: boss name must stay short");
}

function main(): void {
  checkGate(NAME);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, NAME, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== NAME) throw new Error("verify: entry.txt mismatch");
  checkGate(written);
}

main();
