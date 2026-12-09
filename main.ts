// The Funniest Thing Your Phone Would Say — program/v1 entry.
// Writes one line, the dying phone's last will, to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt for a local run).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP =
  "I'm at 1% after three years of your 4 a.m. scrolling, so here is my will:";
const TWIST =
  " Dave gets my charger, your 47,000 photos get nothing, and I finally get some sleep.";
const LINE = SETUP + TWIST;

const GATE = 200;

function gateCheck(text: string): void {
  // Gate: one line, 1–200 characters, not only whitespace.
  if (text.length < 1 || text.length > GATE || text.trim().length === 0) {
    throw new Error(`entry out of gate: ${text.length} chars`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(dir: string, text: string): string {
  gateCheck(text);
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv !== undefined && fromEnv !== "" ? fromEnv : "/output";
}

const outDir = resolveOutDir();
const target = writeEntry(outDir, LINE);
// Read back and confirm the written file is exactly the line.
if (readFileSync(target, "utf8") !== LINE) {
  throw new Error("entry.txt read-back mismatch");
}
