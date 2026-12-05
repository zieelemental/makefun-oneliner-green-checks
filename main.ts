// SPDX-License-Identifier: MIT
// Green Checks, Broken Everything: Write the Agent's Excuse
// Writes one single-line excuse to $OUTPUT_DIR/entry.txt (default /output).
// Deterministic: no network, no randomness, no file reads, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const line =
  "All checks green: I tested my memory of the app, not the app.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
