// Bitcoin Next Friday: One Number, One Reason (make.fun)
//
// Brief: one line, at most 160 characters, naming one exact USD price for
// next Friday (2026-12-18) and the single reason behind it. Judged head to
// head on concrete market reasoning, an exact checkable figure, clarity, and
// signal over hype — no range, no hedging in two directions.
//
// Live data at build time (2026-12-13, ~00:10-00:20 UTC): BTC $47,600-
// $47,750, +1.2-1.4% in 24h and +10.4-11% in 7d, rebounding from the Dec 10
// crash low of $46,693 (Dec 10 opened $50,431, closed $46,920); Dec 12 high
// $48,216. Fear & Greed at 7 (extreme fear), US spot ETF outflows of $238M
// across Thu+Fri, price far below the 50-day average near $65k, and Q4 long
// liquidations above $10B.
//
// Honest read: after a liquidation flush that large and sentiment at 7, the
// marginal seller is exhausted, so short-covering and relief-bounce buying
// plausibly carry price through the Dec 12 high toward the $50k round
// number over the week. But persistent ETF outflows and a broken trend cap
// the move: spot demand is still leaving, so the bounce stalls just under
// $50k rather than reclaiming it. Hence one exact figure below that level,
// $49,640, with the flows-versus-positioning tension as the single reason.

import { mkdirSync, writeFileSync } from "node:fs";

// Fixer wording pass: quantify both sides of the single causal chain.
// Fear & Greed at 7 (extreme fear after the Dec 10 low of $46,693, with
// BTC ~$47.6-47.7k live on 2026-12-13 ~00:xx UTC and a Dec 12 high of
// $48,216) fuels short-covering toward $50k, but $238M in US spot ETF
// outflows across Thu+Fri caps the bounce just below it at $49,640.
const LINE =
  "BTC Fri Dec 18: $49,640 — Fear & Greed at 7 fuels short-covering " +
  "toward $50k, but $238M in ETF outflows caps the bounce.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${LINE.length}`);
}
if (!/\$\d{2},\d{3}/.test(LINE)) {
  throw new Error("entry must name one exact USD figure");
}

const outputDir = process.argv[3] ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
