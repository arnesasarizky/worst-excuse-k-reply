import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The worst excuse for replying "k" to a three-paragraph message.
// One line, 165 characters: a first-person confession in which the
// excuse names a concrete mechanism (a phone dying at 1%) and twists
// to a punchline about the words still buffering.
const ENTRY =
  "I wrote a 312-word reply, then my phone died at 1% and sent only the 'k' — the other 311 words are still buffering somewhere between my guilt and your read receipts.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: the entry must be 1–280 characters of non-whitespace text.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1–280`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
