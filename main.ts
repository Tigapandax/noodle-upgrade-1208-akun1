import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One packet, one genius upgrade: one vivid sentence, at most 180 characters.
const ENTRY =
  "Swirl a spoon of black garlic oil through the finished noodles so the broth turns smoky amber, the strands gloss and slip, and roasted garlic perfumes every springy, slurped bite.";
const MAX = 180;

function validate(s: string): void {
  if (!s.trim()) throw new Error("entry must not be blank");
  if ([...s].length > MAX) throw new Error(`entry too long: ${[...s].length} > ${MAX}`);
  if (s.includes("\n")) throw new Error("entry must be one line");
  if ((s.match(/[.!?]/g) ?? []).length !== 1 || !s.endsWith("."))
    throw new Error("entry must be exactly one sentence");
  if (!/noodles?|ramen|instant/i.test(s)) throw new Error("entry must mention the noodles");
}

function selfTest(): void {
  const bad = ["", "   ", "x".repeat(MAX + 1), "two\nlines of noodles.", "No noodles here", "Noodles. Two sentences."];
  for (const b of bad) {
    let threw = false;
    try {
      validate(b);
    } catch {
      threw = true;
    }
    if (!threw) throw new Error(`self-test failed: invalid entry accepted: ${JSON.stringify(b)}`);
  }
  validate(ENTRY);
}

selfTest();
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const path = join(dir, "entry.txt");
writeFileSync(path, ENTRY, "utf8");
const back = readFileSync(path, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(ENTRY);
console.log(`chars=${[...ENTRY].length} bytes=${Buffer.byteLength(ENTRY, "utf8")}`);
