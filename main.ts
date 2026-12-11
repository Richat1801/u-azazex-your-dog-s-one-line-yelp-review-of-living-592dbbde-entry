// Your Dog's One-Line Yelp Review of Living With You
//
// A deterministic program: it scores a bank of original one-line reviews,
// each written from a dog's point of view about the human it lives with,
// against the judge's published criteria, and writes the winner to
// /output/entry.txt (OUTPUT_DIR overrides the directory for local tests).
//
// Judge criteria, most important first:
//   1. A Yelp-style review of life with its owner, from the dog's POV.
//   2. A real laugh from a fresh observation, not a stock kibble/walk pun.
//   3. The dog's voice held end to end: an animal reasoning about its
//      household, not a person doing an impression of one.
//   4. Pinned to one household: a named habit, object or neighbour.
//   5. The Yelp shape worn well: a rating or verdict, reviewer habits,
//      without the format crowding out the joke.
// The gate: UTF-8, one line, 1-199 characters. A joke that lands early
// beats one saved for a final clause, so brevity earns a small bonus.
//
// Every candidate below was written for this entry. Each one tries the
// same recipe the brief asks for -- rating, complaint, and the thing the
// dog keeps coming back for -- but pinned to a different exact household
// detail: a Roomba that gets an apology, a vacuum that orbits the dog,
// pills hidden in peanut butter, a neighbour's cat getting the baby
// voice. The stock material (kibble, walks, squirrels, belly rubs) is
// deliberately taxed in the scorer, because the brief says it loses.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  line: string;
  // Hand-set 0..5 readings of the softer criteria, judged while writing.
  laugh: number; // criterion 2: fresh observation, real laugh
  voice: number; // criterion 3: dog reasoning, end to end
  pinned: number; // criterion 4: could only be this dog, this human
}

const CANDIDATES: Candidate[] = [
  {
    line: "★★★★☆ He says sorry to the Roomba when he bumps it, then steps over me asleep in the doorway like a rug with a heartbeat. But he folds the warm laundry around me. Renewed.",
    laugh: 5,
    voice: 5,
    pinned: 5,
  },
  {
    line: "★★★★☆ He vacuums around me, never under me, so I sleep on a clean island of my own hair. Management drops roast chicken while 'cooking,' so I renew my lease daily.",
    laugh: 5,
    voice: 4,
    pinned: 5,
  },
  {
    line: "★★☆☆☆ He bought me a $90 orthopaedic bed, then acts betrayed when I sleep on his one clean hoodie. Sir, it smells like you and abandonment. Would nap again.",
    laugh: 4,
    voice: 4,
    pinned: 4,
  },
  {
    line: "★★★☆☆ He hides pills in peanut butter like I'm a toddler, then eats toast over my head so the crumbs fall like weather. I remain loyal to the weather.",
    laugh: 4,
    voice: 5,
    pinned: 4,
  },
  {
    line: "★★★★☆ Landlord sings to the kettle, cries at adverts, and calls my 3am hallway stare 'creepy.' Yet every thunderstorm he builds me a blanket fort before his own tea.",
    laugh: 4,
    voice: 4,
    pinned: 5,
  },
  {
    line: "★★★☆☆ Service is slow: he opens the fridge, stares like it owes him money, then closes it. No cheese tax paid. But at 2am he whispers 'move over' and shares the pillow.",
    laugh: 4,
    voice: 3,
    pinned: 4,
  },
  {
    line: "★★★★☆ The neighbour's cat gets a name, a wave and 'pspsps.' I get 'don't even think about it' near the bin. Yet he carries me upstairs whenever thunder starts.",
    laugh: 3,
    voice: 4,
    pinned: 5,
  },
  {
    line: "★★★★☆ Every morning he pretends the alarm is a surprise, hits snooze twice, then blames me for the 7:04 panic. But he always saves me the last corner of toast.",
    laugh: 3,
    voice: 3,
    pinned: 5,
  },
  {
    line: "★★☆☆☆ He talks to his plants in a baby voice and to me like a tiny landlord: 'rent's due.' I pay in shed fur on his black work trousers. He still leaves me the sunny spot.",
    laugh: 3,
    voice: 4,
    pinned: 4,
  },
  {
    line: "★★★★☆ Baths are a betrayal, nail trims a war crime, and he still asks 'who's a good boy?' like the answer is legally binding. Then he warms my towel. Minus one star.",
    laugh: 4,
    voice: 3,
    pinned: 3,
  },
];

// Words the brief calls stock. A candidate leaning on them is taxed hard:
// the judge is told a stock grumble loses to a lived-in detail.
const STOCK = ["kibble", "walkies", "squirrel", "belly rub", "fetch", "good boy"];
// Concrete household nouns: evidence the line is pinned to one home.
const HOUSEHOLD = [
  "roomba", "doorway", "laundry", "vacuum", "hoodie", "peanut butter",
  "toast", "kettle", "fridge", "pillow", "neighbour", "bin", "alarm",
  "plants", "trousers", "towel", "blanket fort", "thunder",
];

function score(c: Candidate): number {
  const line = c.line;
  const chars = [...line].length;
  // Gate first: one line, 1-199 characters, not only whitespace.
  if (chars < 1 || chars > 199 || line.includes("\n") || !line.trim()) {
    return -Infinity;
  }
  let s = 0;
  // Criterion 1 + 5: Yelp shape -- a star rating up front, and a verdict
  // or reviewer habit ("renewed", "would nap again", "minus one star").
  if (/^[★☆]{5}\s/.test(line)) s += 30;
  if (/\b(renewed|would .* again|minus one star|lease|service|management|landlord)\b/i.test(line)) s += 10;
  // Criteria 2-4, weighted in the judge's order.
  s += c.laugh * 12;
  s += c.voice * 9;
  s += c.pinned * 7;
  // Criterion 4, measured: exact household objects named in the line.
  const lower = line.toLowerCase();
  s += HOUSEHOLD.filter((w) => lower.includes(w)).length * 3;
  // Stock material tax (criterion 2, from the brief's own warning).
  s -= STOCK.filter((w) => lower.includes(w)).length * 15;
  // Criterion 1/3, measured: the dog must actually be in the line, in
  // first person, not narrated about from outside.
  if (/\b(I|me|my)\b/.test(line)) s += 10;
  // The complaint-and-return shape: a turn ("but", "yet", "still") where
  // the grievance gives way to the thing the dog comes back for.
  if (/\b(but|yet|still)\b/i.test(line)) s += 8;
  // Joke early, no padding: a gentle brevity bonus under the cap, plus
  // credit when the first sentence (where the laugh should land) is
  // tight rather than a long wind-up.
  s += Math.max(0, (199 - chars) / 25);
  const firstSentence = line.split(". ")[0];
  if ([...firstSentence].length <= 110) s += 5;
  return s;
}

const ranked = CANDIDATES
  .map((c) => ({ c, s: score(c) }))
  .sort((a, b) => b.s - a.s || a.c.line.localeCompare(b.c.line));

const winner = ranked[0].c.line;
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner + "\n", "utf8");
console.log(`winner (${[...winner].length} chars, score ${ranked[0].s.toFixed(1)}): ${winner}`);
