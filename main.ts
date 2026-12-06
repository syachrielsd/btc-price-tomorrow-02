// Bitcoin Price Tomorrow: One Number, One Reason
// Writes one exact BTC price call + one sentence of reasoning to entry.txt.
//
// Call (made 2026-12-06 ~15:51 UTC, ~8h before the 00:00 UTC 7 Dec close):
// BTC was trading ~$46,531, having bounced hard off a $41,334 two-day low
// after falling from ~$51,108. The rebound carries back to the $47,000
// round number by the daily close.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const PRICE_USD = 47000;
const REASON =
  "BTC bounced off its 41,334 two-day low and buyers carry the rebound back to the 47,000 round number by the close.";

const entry = `$${PRICE_USD.toLocaleString("en-US")} — ${REASON}`;

// Gate: exactly one price in the text (the call itself); the 41,334 low is
// named bare so no parser can mistake it for a second call.
const dollarAmounts = entry.match(/\$\d[\d,]*/g) ?? [];
if (dollarAmounts.length !== 1 || dollarAmounts[0] !== "$47,000") {
  throw new Error(`entry must carry exactly one price, found: ${dollarAmounts}`);
}

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry is ${entry.length} chars, must be 1-280`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(OUT_DIR, "entry.txt")}`);
console.log(entry);
void HERE;
