// The Office One-Liner Open — make.fun program/v1 entry.
//
// Writes one short joke about office life to /output/entry.txt.
// The joke turns a boss's "wearing many hats" spin into the punch:
// four jobs, one paycheck.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My boss calls it wearing many hats; I call it doing four jobs while my pay stub still says one.";

const MAX_CHARS = 280;

// Stock meeting lines the judge penalises: the entry must never contain
// one of these, so the check fails loudly instead of shipping a cliche.
const BANNED_PHRASES = [
  "this could have been an email",
  "per my last email",
  "circle back",
  "synergy",
  "think outside the box",
];

function validateEntry(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${trimmed.length}`,
    );
  }
  if (/\r|\n/.test(trimmed)) {
    throw new Error("entry must be a single line");
  }
  if (trimmed.includes("—")) {
    throw new Error("entry must not contain an em dash");
  }
  const lower = trimmed.toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (lower.includes(phrase)) {
      throw new Error(`entry must not use the stock line: "${phrase}"`);
    }
  }
  return trimmed;
}

function main(): void {
  const text = validateEntry(JOKE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
