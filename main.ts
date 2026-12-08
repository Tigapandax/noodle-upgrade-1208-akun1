import { mkdirSync, renameSync, writeFileSync } from "node:fs";

const line =
  "Bloom the soup packet in hot chicken schmaltz with garlic, then whisk in starchy noodle water until the broth turns glossy and clings to every strand, rich as roast skin.";

if (line.length < 1 || line.length > 180 || line.trim() !== line) {
  throw new Error(`entry length ${line.length} outside 1..180`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt.tmp", line, "utf8");
renameSync("/output/entry.txt.tmp", "/output/entry.txt");
console.log(`wrote ${line.length} chars`);
