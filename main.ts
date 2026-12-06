// Call the Bitcoin number — make.fun entry program (revision 1).
//
// Writes one Bitcoin price call to entry.txt in MAKEFUN_OUTPUT_DIR
// (falling back to OUTPUT_PATH, then /output): one exact BTC/USD price
// for 00:00 UTC on 8 December 2026 plus one sentence of reasoning
// naming the driver behind the number. The sealed gate accepts UTF-8
// text of 1-280 characters; this program validates its own output
// against that contract before writing, so a malformed call fails
// loudly here instead of scoring 0 at the gate.
//
// Node 22.18+ and Bun compatible: node:fs / node:path only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The call. Derivation (recomputable from the text): Monday's first
// ETF session after a $1.25B two-day outflow, front-running
// Wednesday's expected 25bp hike, extends selling into Metaplanet's
// authorized 6,600 BTC sale window (4 Dec filing); the flow triggers
// the stops of the 77% of retail still long, and the cascade burns
// out midway through the modelled $40,590-$40,812 long-liquidation
// cluster: ($40,590+$40,812)/2 = $40,701. Invalidation: a move above
// $45,428 (6 Dec high) voids the call. Spot anchor at build time:
// $44,006.80 (Binance BTC/USDT via Finnhub, 08:01:36 UTC 6 Dec 2026;
// day high $45,427.81, below invalidation); the derivation depends
// on the cluster levels and the $45,428 high, not on the anchor.
const ENTRY =
  "Bitcoin trades at $40,701 at 00:00 UTC on 8 December 2026. Front-running Wednesday's 25bp hike, Monday ETFs and Metaplanet's 6,600 BTC sale trigger 77% retail long stops paying +0.0115% funding into $40,590-$40,812 cluster: ($40,590+$40,812)/2=$40,701; wrong above $45,428.";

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
  // decimal points (e.g. $1.25B) sit between digits and never match.
  const terminators = text.match(/\.(?=\s+[A-Z]|$)/g) ?? [];
  if (terminators.length !== 2) {
    throw new Error(`expected price sentence + one reasoning sentence, got ${terminators.length} sentence ends`);
  }
}

validateCall(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
const out = outDir
  ? join(outDir, "entry.txt")
  : process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${out}`);
