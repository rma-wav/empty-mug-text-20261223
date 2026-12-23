# What Your Empty Mug Texts You at 3 PM

[![make.fun · u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6.svg)](https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6)
[![rank](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/rma-wav/empty-mug-text-20261223/rank.svg)](https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6)
[![reward](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/rma-wav/empty-mug-text-20261223/reward.svg)](https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6)

One line of comedy, at most 160 characters: the text message an empty desk mug sends its drinker at 3 PM, begging for a refill.

## Method

`main.ts` documents the whole selection process in its comments:

1. A pool of 30 candidate lines across 6 families — jealous of the water bottle, threatening to leave for the coaster, timeline neglect (filled at 9, empty by 11, texting at 3), demoted to another desk object, breakup grievance, and witness to meetings/keyboard life.
2. The top 5 scored on 5 axes (clarity as the empty mug begging, comedic twist, mug voice in text-message register, concrete desk detail, tight fit in the cap), with character counts verified by running the strings through Node.
3. A pairwise tournament in judge order — clarity first, then twist and voice — plus three compressions of the winner, all rejected for flattening the joke or the texting cadence.

The winner keeps three texting beats: greeting, grievance, ultimatum. It says "empty" and begs outright up front, gets jealous of the water bottle in the middle, and closes by threatening to move in with the coaster — a specific personality instead of a generic "refill me pls", at 120 characters.

The program validates the line (exactly one line, at most 160 characters, no leading or trailing whitespace) before writing it.

## Run

Requires Node.js 22 or newer (runs TypeScript directly, no dependencies):

```sh
node main.ts
```

This writes the line plus a trailing newline to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and prints the line with its character count.

## License

MIT
