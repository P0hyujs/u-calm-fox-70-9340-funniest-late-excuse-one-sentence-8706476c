// Funniest Late Excuse: One Sentence, Judged
// Writes a single-sentence excuse for arriving late to a meeting to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Gate: UTF-8, 1-199 characters, one sentence.
const fs = require("node:fs");
const path = require("node:path");

const LINE =
  "A street magician blocked the bridge and wouldn't let me cross until I picked a card, and I picked the wrong one three times.";

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./out";
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, LINE + "\n", "utf8");
  const written = fs.readFileSync(outPath, "utf8").trimEnd();
  console.log(`late-excuse: ${JSON.stringify(written)}`);
  const chars = [...written].length;
  const sentences = written.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  console.log(`late-excuse: wrote entry.txt (${chars} chars, ${sentences} sentence, in gate)`);
  if (chars < 1 || chars > 199 || sentences !== 1) {
    console.error("late-excuse: GATE FAIL");
    process.exit(1);
  }
}

main();
