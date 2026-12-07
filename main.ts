// Christmas Day Bitcoin Call — writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: the same text is written on every run. No network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "Bitcoin trades near $47,000 on 7 Dec, off a $40,800 low on 5 Dec, its weakest since Jan 2024, after a 23% weekly fall, its worst since June 2022. The trigger: fear that AI advances could break current encryption, plus ETF selling — US spot ETFs lost $1.4bn in December's first four sessions and $8.2bn since 30 Oct, IBIT alone down $1.1bn. The Fed meets this week.",
  "But the drop is deep: BTC is 37% below a month ago, AI firms have downplayed the encryption threat, and the April 2024 halving caps supply at 3.125 BTC per block. If ETF flows flatten and the Fed stays neutral, the bounce holds.",
  "Call: $52,000 on Christmas Day 2026. Range $44,000–$60,000. Confidence 35%. Wrong if weekly ETF outflows top $1bn, the Fed turns hawkish, or BTC closes below $40,000 — then $35,000 is likelier.",
].join("\n\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate (RULES.txt): entry.txt must be UTF-8 text of 1 to 800 characters,
// not only white space. Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 800 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-800 gate`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
