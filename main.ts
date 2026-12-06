// Call the Bitcoin number — make.fun entry program.
//
// Writes one Bitcoin price call to /output/entry.txt: one exact BTC/USD
// price for 00:00 UTC on 8 December 2026 plus one sentence of reasoning
// naming the driver behind the number. The sealed gate accepts UTF-8
// text of 1-280 characters; this program validates its own output
// against that contract before writing, so a malformed call fails
// loudly here instead of scoring 0 at the gate.
//
// Node 22.18+ and Bun compatible: node:fs / node:path only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The call. Derivation (recomputable from the text): Monday's pre-FOMC
// de-risking squeezes the 77% of retail accounts still long and paying
// positive funding through the $40,833 flush low into the modelled
// long-liquidation cluster $40,590-$40,812; the call pins the cluster
// midpoint ($40,590+$40,812)/2 = $40,701. Spot anchor at build time
// was $43,361 (Binance, 01:52 UTC 6 Dec 2026); the derivation does
// not depend on the anchor, only on the cluster levels.
const ENTRY =
  "Bitcoin trades at $40,701 at 00:00 UTC on 8 December 2026. Front-running Wednesday's expected 25bp hike, Monday desks squeeze the 77% of retail still long and paying +0.0115% funding through the $40,833 low to the $40,590-$40,812 cluster midpoint: ($40,590+$40,812)/2=$40,701.";

const MAX_CHARS = 280;
const MOMENT = "00:00 UTC on 8 December 2026";

function validateCall(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry length ${text.length} outside 1-${MAX_CHARS}`);
  }
  if (text.trim() !== text || text.includes("\n")) {
    throw new Error("entry must be a single trimmed line");
  }
  if (!text.includes(MOMENT)) {
    throw new Error(`entry must name the moment: ${MOMENT}`);
  }
  // Exactly one definite dollar price for the call itself: the first
  // $-amount in the text is the called price.
  const price = text.match(/\$\d{2},\d{3}/);
  if (!price) {
    throw new Error("entry must state one exact BTC/USD price");
  }
  // One reasoning sentence after the price sentence: the text is the
  // price sentence, then exactly one sentence of reasoning. A sentence
  // ends at a period followed by a space + capital, or at end of text;
  // decimal points (e.g. +0.0115%) sit between digits and never match.
  const terminators = text.match(/\.(?=\s+[A-Z]|$)/g) ?? [];
  if (terminators.length !== 2) {
    throw new Error(`expected price sentence + one reasoning sentence, got ${terminators.length} sentence ends`);
  }
}

validateCall(ENTRY);

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${out}`);
