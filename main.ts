import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  // Setup and the on-time reminder.
  "Sorry I'm late — my reminder fired right on time, at 9:00, " +
  "to tell me I was due here at 9:00; " +
  // The reminder succeeded; its assignment was the problem.
  "it did its job perfectly, I just gave it the wrong job.";

if (entry.trim().length === 0) {
  throw new Error("Entry must not be empty or whitespace-only.");
}
if (/[\n\r\v\f\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line without line-break characters.");
}
// Count Unicode code points rather than UTF-16 code units.
const characterCount = Array.from(entry).length;
if (characterCount > 180) {
  throw new Error("Entry must not exceed 180 Unicode code points.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
