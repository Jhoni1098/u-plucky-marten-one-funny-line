// One Funny Line
// make.fun bounty: u-plucky-marten-98-one-funny-line-d685b47a
// The program writes exactly one line — the joke — to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. No trailing newline, so the count is the line itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original line: a setup that sounds like ordinary family tech support,
// then a payoff that turns the grandmother into the one running the joke —
// the password is personal, and it keeps changing because he keeps remarrying.
const LINE =
  "My grandmother's Wi-Fi password is her ex-husband's birthday — she changes it every time he remarries.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

// Guard the gate before writing: a single line, 1–200 characters,
// and not only white space. Fail loudly instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Line fails the gate: ${LINE.length} characters.`);
}
if (LINE.includes("\n")) {
  throw new Error("Line must be a single line.");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
