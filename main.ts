// What Your Empty Mug Texts You at 3 PM
// Brief: first-person text from an empty desk mug at 3 PM begging a refill.
// Judge weighs, in order: clearly that message; a twist paying off by the
// last word; the mug's own voice; tight wording under 160 chars; clean,
// everyday humour. A note slipped across the desk beats strained wordplay.
//
// Draft candidates considered:
// 1. "3:00 PM. I'm empty, you're rereading the same email. One of us can be
//    fixed in two minutes, and it isn't you. Refill me."
//    - Strong insult-twist, but the refill lands after the joke and the
//      mug's own behaviour is missing; it reads as a generic coworker jab.
// 2. "Per my last refill (9 AM): it's 3 PM, I'm empty, and your 2 PM
//    'quick sync' is why. Please escalate coffee."
//    - Office voice is fun, yet "per my last email" is a well-worn frame
//      and blaming the meeting muddies who should act.
// 3. "We need to talk. It's 3 PM, I'm empty, and you keep staring into me
//    like the answers are at the bottom. Refill me."
//    - Visual and mug-specific, but "we need to talk" is a stock opener.
// 4. "3 PM: I'm at 0%, you're at 4%, and only one of us plugs into the
//    kitchen. Refill me."
//    - Tightest of the set; battery percentages are a familiar gag and
//      the mug barely sounds like a mug.
// 5. "It's 3 PM. I'm empty, and I saw you drink water like that fixes
//    anything. Refill me with the real solution."
//    - Jealous-mug angle is distinct, but water-vs-coffee is a common bit.
//
// Chosen angle: the drinker keeps re-checking the empty mug, as if guilt
// might refill it. That small, recognisable desk ritual is specific to an
// empty mug (not generic coffee humour), gives the mug a deadpan voice,
// and lets the last words hand the job back to the drinker.
//
// Revision pass:
// - "checked me" -> "picked me up": the hopeful lift, feeling for weight
//   that is not there, is the physical beat a desk worker recognises.
// - Ending "That's your department" -> "Refilling me is your department":
//   the brief's first test is an explicit refill ask, so the ask is named
//   outright while "department" still lands as the final-word payoff.
// - Kept "out of guilt" and the flat "I haven't." — the deadpan two-beat
//   pause is where the laugh sits, and every other word earns its place.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "3 PM. I'm empty, and you've picked me up three times hoping I'd refill myself out of guilt. I haven't. Refilling me is your department.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
