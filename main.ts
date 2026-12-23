// What Your Empty Mug Texts You at 3 PM
// One line, <=160 chars: a text from an empty desk mug begging for a refill.
// Built from scratch: candidate pool first, then scoring, then the writer.
//
// Candidate pool — 30 lines, 6 families.
// Family A: jealous of the water bottle
// A1 hey it's your mug. empty since 11, watching you flirt with the water bottle. refill me or i'm moving in with the coaster
// A2 hey. mug here. saw you refill the water bottle twice. twice. i'm right here, dry, with a ring stain and feelings
// A3 hey it's me, your mug. the water bottle gets carried everywhere and i get desk duty empty since 11. cool cool. refill?
// A4 hi, your mug. not jealous of the water bottle, just noting she got refilled at 2 and i've been air since 11
// A5 hey. your mug. you and the water bottle seem happy. i'll just sit here empty, holding a cold ring stain and my dignity
//
// Family B: threatening to bond with / leave for the coaster
// B1 hey, mug here. empty since the 11am meeting and the coaster keeps making eye contact. refill me before this gets serious
// B2 hey it's your mug. been dry for hours and i'm starting to bond with the coaster. third refill or i change my address
// B3 hey. your mug. if i sit on this coaster any longer we're basically married. please refill me before the ceremony
// B4 hi it's me, your mug. the coaster offered me a life together. i said i'd check if you still wanted a third refill
// B5 hey mug here, empty since 11. coaster says i deserve better and honestly? he's making some points. refill pls
//
// Family C: timeline neglect (filled 9, empty 11, texting at 3)
// C1 hey. mug here. filled at 9, empty by 11, now it's 3 and i'm a pen holder with memories. third refill?
// C2 hey it's your mug. six hours since my 9am fill, four since empty. this is not a mug, this is archaeology. refill?
// C3 hi, your mug. timeline: 9am coffee, 11am abandoned, 3pm texting you from beside your keyboard. see the problem?
// C4 hey. your mug. i've been empty longer than that meeting you complained about. and that meeting had snacks. refill?
// C5 hey it's me, your mug. last drink 11am. i remember it fondly. the ring stain is basically my diary now. refill?
//
// Family D: demoted to another desk object
// D1 hey. mug here. someone put a pen in me. a pen. refill me before i fully become desk storage
// D2 hi your mug. empty so long the sticky notes are using me as a wall. third refill would restore my purpose pls
// D3 hey it's your mug, currently a very round paperweight. one refill and i can go back to my actual job
// D4 hey. mug here. i've held nothing but air and one paperclip since 11. this was not in my job description
// D5 hi, your mug. downgraded to pen holder at 3pm. performance review says: needs coffee, urgently, from you
//
// Family E: breakup / relationship grievance
// E1 hey it's your mug. if this is a breakup just say so, don't leave me empty by the keyboard since 11
// E2 hey. mug here. we used to do three refills a day. now i get ring stains and silence. what happened to us
// E3 hi, your mug. i don't need much. just coffee, attention, and not to watch you choose the water bottle again
// E4 hey it's me. your mug. i still believe in us, which is why i'm texting instead of bonding with the coaster
// E5 hey. your mug. ghosting is when you leave me empty at 11 and act surprised i'm still here at 3. refill?
//
// Family F: witness to meetings / keyboard life
// F1 hey mug here. counted 47 of your keyboard sighs since i went empty at 11. refill me and i'll stop keeping score
// F2 hey it's your mug. survived your 11am meeting empty, heard everything, said nothing. loyalty deserves a third refill
// F3 hi, your mug. your keyboard got more touches today than i got coffee. just saying. 3pm refill?
// F4 hey. mug here, next to the meeting notes. you wrote 'follow up' three times but never followed up with me. refill?
// F5 hey it's your mug. i watched you nod through two meetings on empty. imagine what i could do full. third refill?
//
// Scoring — top 5 on 5 axes, 0-5 each:
//   clarity  = instantly reads as the empty mug texting for a refill
//   twist    = comedic turn in the back half, not a generic "refill me pls"
//   voice    = mug personality in casual text-message register, still readable
//   detail   = concrete desk/life specifics (time, ring stain, keyboard, ...)
//   tight    = fits the 160 cap with room, ideally landing 80-125 chars
// Char counts below were verified by running the strings through node.
//
// A1 (120 chars) clarity 5, twist 5, voice 5, detail 4, tight 4 = 23
//   "empty since 11" + "refill me" pass the clarity gate outright; two
//   stacked relationship beats (flirting with the water bottle, then
//   moving in with the coaster) give the mug a jealous personality.
// A2 (112 chars) clarity 3, twist 4, voice 5, detail 5, tight 4 = 21
//   Ring stain + "twice. twice." is lovely voice, but the mug never
//   actually asks for its own refill — the beg is only implied.
// B4 (113 chars) clarity 4, twist 5, voice 4, detail 3, tight 4 = 20
//   Coaster proposing a life together is a strong twist, but "empty"
//   is never said and there is no time/desk anchor beyond the coaster.
// C1 (101 chars) clarity 5, twist 4, voice 4, detail 5, tight 5 = 23
//   Best timeline (9 / 11 / 3) and tightest fit; "pen holder with
//   memories" lands, but it is one beat where A1 gets two.
// F1 (111 chars) clarity 5, twist 4, voice 4, detail 5, tight 4 = 22
//   "47 keyboard sighs" is specific and funny; the closing threat to
//   stop keeping score is softer than A1's moving-out ultimatum.
//
// Pairwise tournament (judge order: clarity first, then twist/voice):
//   A2 vs B4 -> B4: A2 never begs for itself, B4 at least names the refill.
//   F1 vs C1 -> C1: both clear; C1's 9-11-3 arc + pen-holder demotion
//     reads faster at 3 PM than counting sighs.
//   B4 vs F1 -> F1: B4's twist is bigger, but F1 says "empty since 11"
//     and begs outright, so it clears the first gate B4 only implies.
//   C1 vs A1 -> A1: tie on points, A1 wins the head-to-head on twist and
//     voice — jealous of the bottle AND leaving for the coaster beats a
//     single demotion joke, and "refill me or..." is the clearer beg.
//   Winner: A1.
//
// Compressions tried on A1 (counts verified with node, all rejected):
//   116 chars: "...refill me or i move in with the coaster"
//     Shorter, but "i move" is flat next to "i'm moving in" — loses the
//     already-decided, packing-bags energy of the threat.
//   119 chars: "hey, your mug. empty since 11 and watching you flirt..."
//     Saves 1 char, costs the natural texting opener "hey it's your mug"
//     and the fragment rhythm; "and watching" reads written, not texted.
//   120 chars: "hey it's your mug, empty since 11, watching you flirt..."
//     Same length, comma splice blurs the three-beat text cadence
//     (greeting / grievance / ultimatum) that the periods give A1.
//   Also checked: swapping in "third refill or..." (123 chars) adds a
//   count but weakens the direct personal beg "refill me".
// Kept: A1 verbatim at 120 chars, inside the 80-125 target band.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Winner A1 from the tournament above: clear empty-mug beg up front,
// jealous water-bottle grievance in the middle, coaster ultimatum last.
const LINE =
  "hey it's your mug. empty since 11, watching you flirt with the water bottle. refill me or i'm moving in with the coaster";

const MAX_CHARS = 160;

function validate(line: string): void {
  if (line.length === 0) throw new Error("entry line is empty");
  if (line.length > MAX_CHARS)
    throw new Error(`entry line is ${line.length} chars, over the ${MAX_CHARS} cap`);
  if (line.includes("\n") || line.includes("\r"))
    throw new Error("entry must be exactly one line");
  if (line !== line.trim())
    throw new Error("entry must not have leading or trailing whitespace");
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
  console.log(LINE);
  console.log(`${LINE.length} chars`);
}

main();
