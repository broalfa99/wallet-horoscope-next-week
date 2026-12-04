// Wallet Horoscopes for Next Week — make.fun bounty entry.
// One line, at most 20 words, forecasting next week's horoscope for a crypto wallet.
// Judged by a tired degen: laugh first, then painfully true, then compression and freshness.
//
// Candidates (judged against the brief — horoscope form, funny, painfully true, fresh):
// 1. "Next week, Mercury retrogrades straight into your wallet: every coin you hold dips — except the one you just sold." (19w, 113c) — CHOSEN: classic horoscope voice, em-dash pause before the twist, painfully true.
// 2. "Your stars say HODL; your rent says sell..." — dropped: 21 words, over the limit.
// 3. "Venus enters your portfolio next week, bringing love, luck, and a gas fee larger than the trade itself." (18w) — good, but gas-fee joke is well worn.
// 4. "Next week the moon is in your wallet: full at first, then mysteriously empty by Thursday." (16w) — decent, weaker punchline.
// 5. "Your horoscope: a stranger's tweet will move your coins more than your own research. It already has." (17w) — true, but drifts from horoscope form.
// 6. "Jupiter blesses your bags next week — with a 4% pump on the coin you sold yesterday." (17w) — close second; "sold yesterday" twist is strong but overlaps #1.
// 7. "The stars align next week: your portfolio, your rent, and your regret, all in perfect retrograde." (16w) — poetic, less funny.
// 8. "Next week, Saturn teaches patience: your coin does nothing for six days, then moons while you sleep." (17w) — true, but "moons while you sleep" is stock slang.
// 9. "Your wallet's horoscope: great fortune approaches, then asks for your seed phrase. Do not answer." (15w) — funny, but a warning, not a forecast.
// 10. "Mars enters your exchange next week: expect red candles, bold trades, and a support ticket that never replies." (18w) — good texture, punchline lands soft.
// 11. "Next week your lucky numbers are 0, 0, and 0 — but your unlucky coin finally pumps without you." (19w) — fun, but lucky-numbers trope is stock.
// 12. "The cosmos says your diamond hands were right; your portfolio says check again on Monday." (15w) — solid, less of a horoscope.

import { writeFileSync, mkdirSync } from "node:fs";

const entry =
  "Next week, Mercury retrogrades straight into your wallet: every coin you hold dips — except the one you just sold.";

// Gate: 1–140 characters, at most 20 words. Fail loudly if the line ever drifts out.
if (entry.length < 1 || entry.length > 140) throw new Error("entry out of gate: " + entry.length + " chars");
if (entry.trim().split(/\s+/).length > 20) throw new Error("entry over 20 words");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
