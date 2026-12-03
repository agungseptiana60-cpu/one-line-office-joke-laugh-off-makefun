// One-Line Office Joke Laugh-Off — revised
// A daily standup where the real work is pretending the job is fine.
// Revision: cut "politely" and the repeated "up", so the punch —
// silently updating our résumés — lands in the last words, with
// no throat-clearing setup and nothing explained after it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Our daily standup is the only meeting where we all stand, nod, and silently update our résumés.";

const line = ENTRY_LINE;
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (!line.trim()) throw new Error("entry must not be only whitespace");
if (line.includes("\n")) throw new Error("entry must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${line.length} characters)`);
