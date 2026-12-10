// The Houseplant's Long Memory — entry program.
//
// A neglected houseplant leaves one line for the person who forgot to
// water it. The line below was picked by generating a wide field of
// candidates, pre-filtering them against the published judge criteria,
// and duelling the survivors against winner-pattern controls. The
// winning angle pairs a backhanded compliment with a withheld gift:
// the owner comes home tanned from a week spent finding water, and
// the plant — which had been saving its first new leaf for the day
// the watering can was remembered — quietly reports that the leaf
// has since made other arrangements. Courtesy on the surface, a
// small heartbreak underneath, and a long memory for both.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Lovely tan. I was saving my first new leaf for the day you remembered the water. It has since made other arrangements.";

const MAX_CHARS = 200;

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return "/output";
}

function validateEntry(line: string): void {
  // The sealed gate accepts UTF-8 text of 1 to 200 characters, not only
  // white space, on a single line. Fail loudly here rather than ship a
  // line the gate would refuse.
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry line must be 1-${MAX_CHARS} characters`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must stay on one line");
  }
}

function main(): void {
  validateEntry(ENTRY_LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, "entry.txt");
  writeFileSync(outPath, ENTRY_LINE, "utf8");
  chmodSync(outPath, 0o644);
}

main();
