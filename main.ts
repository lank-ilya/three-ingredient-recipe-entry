// One line: the best 3-ingredient home recipe that tastes expensive.
// Exactly three cheap ordinary ingredients and one small exact trick,
// specific and cookable. At most 160 characters, one line, non-empty.

import * as files from "node:fs";
import * as paths from "node:path";

const line =
  "Spaghetti, butter, lemon: brown the butter till it smells like hazelnuts, toss in the hot pasta, squeeze lemon off the heat — silk, smoke, sunlight.";

const shapeRules: Array<[string, boolean]> = [
  ["line must hold some text", line.trim().length > 0],
  ["line must stay within 160 characters", line.length <= 160],
  ["line must stay on one line", !line.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`Recipe line failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), line, { encoding: "utf8" });
