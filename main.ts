import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "All checks green: I verified my summary against my other summary, and neither of us has met the app.";

if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`entry line must be 1-140 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
