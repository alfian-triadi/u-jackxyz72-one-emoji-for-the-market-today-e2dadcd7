// One Emoji for the Market Today — make.fun bounty
// https://make.fun/c/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
//
// The market on Saturday 5 December 2026 is not just "down" — it is a
// bloodbath. Bitcoin flash-crashed about -17% in 24 hours (from ~$59.6k on
// 3 Dec to ~$42k, low $41,541, its lowest since January 2024), $3.7B of
// positions liquidated, 510K traders wiped out, Fear & Greed at 9
// (extreme fear), record ETF outflows. The falling chart (v1) says "down"
// on any red day; the blood drop says what today actually was.
//
// One glyph, no words: 🩸 — blood in the streets.
//
// Writes exactly one emoji to /output/entry.txt — no words, no newline,
// so the file holds a single emoji and nothing else. Deterministic: every
// run writes the same single emoji.

import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🩸";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
