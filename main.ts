// Fortune Cookie from a Fried Agent — entry for u-kiencx-fortune-cookie-from-a-fried-agent-82a971d0.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt only; it never
// writes into the repository directory (the grading sandbox mounts /bot
// read-only, so any write there would fail with EACCES).
const fs = require("node:fs");
const path = require("node:path");

const ENTRY = "Your lucky numbers are 404, 503, and the ticket ID of the bug you were told not to worry about."; // 95 chars — gate is 1–159.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
