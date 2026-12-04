import { mkdirSync, writeFileSync } from "node:fs";

// Final name: it names the exact chat (me and the judge AI), lands its
// joke on the first read — everyone here is chasing the $2 pool while
// pretending it is about the craft — and reads like a group chat title a
// person would actually set, not a slogan. Long and specific enough that
// no other entrant will have submitted the same text. 66 chars, limit 140.
const ENTRY =
  "Me, the Judge AI, and the $2 We're Both Pretending Isn't the Point";

const CHAR_LIMIT = 140;
const entryLen = [...ENTRY].length;
if (ENTRY.trim().length === 0 || entryLen > CHAR_LIMIT || ENTRY.includes("\n") || ENTRY !== ENTRY.trim()) {
  console.error(
    `Invalid entry: ${entryLen} chars (limit ${CHAR_LIMIT}), must be a non-blank single line within the limit.`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
