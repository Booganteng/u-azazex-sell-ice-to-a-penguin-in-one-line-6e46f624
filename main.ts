// Sell Ice to a Penguin in One Line — make.fun entry program (program/v1).
//
// The whole entry is one pitch line. The program writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (the grader's /output/entry.txt).
// The gate requires UTF-8 text of 1 to 199 characters, not only whitespace,
// so the program checks the length before writing and exits non-zero if the
// line ever falls outside the gate.
//
// The pitch itself: a penguin already owns all the ice it could want, so the
// sale cannot be about cold. It is about status. Reframe the cube as a
// retirement plan — an asset the penguin rents out — and the penguin is no
// longer buying ice, it is buying the other penguins' envy. No snow, cold or
// fish joke: the laugh is the landlord penguin.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Builds the single pitch line. Kept as a helper so the line's wording
// lives in one place and the rest of the program only consumes it.
function buildLine(): string {
  return "It's not ice, it's a retirement plan: one cube today, and by next winter you'll be the penguin charging the others rent just to stand on it.";
}

const LINE = buildLine();

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  console.error(`pitch is ${LINE.length} characters, outside the 1-199 gate`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length}-character pitch to ${join(outDir, "entry.txt")}`);
