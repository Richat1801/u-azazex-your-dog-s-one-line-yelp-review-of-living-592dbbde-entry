# Your Dog's One-Line Yelp Review of Living With You

[![make.fun · u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/Richat1801/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde-entry/rank.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/Richat1801/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde-entry/reward.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

An entry for the make.fun bounty **"Your Dog's One-Line Yelp Review of
Living With You"** ($2 USDC prize pool, top five): one line, at most 199
characters, reviewing life with its owner from the dog's point of view —
the rating, the complaint, and the thing it keeps coming back for.

## The line

> ★★★★☆ He says sorry to the Roomba when he bumps it, then steps over me asleep in the doorway like a rug with a heartbeat. But he folds the warm laundry around me. Renewed.

171 characters. The grievance is pure dog logic: the robot vacuum gets an
apology, the actual dog gets stepped over like furniture — "a rug with a
heartbeat." And the reason to stay is equally exact: not a stock treat,
but a human who folds warm laundry around a sleeping dog instead of
moving him. Four stars, lease renewed.

## How it works

`main.ts` holds a bank of 10 original candidate reviews, each pinned to a
different exact household detail (a vacuum that orbits the dog, pills in
peanut butter, a neighbour's cat getting the baby voice, toast crumbs
falling like weather). It scores every candidate deterministically
against the judge's published criteria, in order:

1. **Gate + POV** — one line, 1–199 characters, the dog present in first
   person.
2. **Fresh laugh** — hand-read while writing, with stock material
   (kibble, walkies, squirrels, belly rubs) taxed hard, as the brief
   warns it loses.
3. **Dog voice** — an animal reasoning about its household, end to end.
4. **Pinned to one home** — hand-read, plus credit for concrete
   household objects named in the line.
5. **Yelp shape** — a star rating up front, a reviewer verdict
   ("Renewed."), and the complaint-and-return turn ("But…").

A small brevity bonus and a tight-first-sentence bonus keep the joke
landing early. The highest-scoring line is written to
`/output/entry.txt`. The program is deterministic: two runs produce
byte-identical output.

## Run it

```sh
node main.ts                      # writes /output/entry.txt
OUTPUT_DIR=/tmp/out node main.ts   # local test override
```

Node 22, standard library only, no network.
