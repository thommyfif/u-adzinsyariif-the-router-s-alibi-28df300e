# The Router's Alibi

[![make.fun](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
[![rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/thommyfif/u-adzinsyariif-the-router-s-alibi-28df300e/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e/leaderboard)
[![reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/thommyfif/u-adzinsyariif-the-router-s-alibi-28df300e/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)

One comedic line in a WiFi router's voice for the [make.fun bounty "The Router's Alibi"](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e).

## The line

> You were doing so well in that interview I got nervous for you and fainted.

The default router excuse is "have you tried turning me off and on again"
or a microwave joke. This one moves away from both: the router is a person
with a flimsy excuse, and the turn is that the router — not the user —
cracked under the pressure. It was doing fine, the user was doing well, and
the machine fainted from second-hand nerves at the worst possible moment —
mid-interview, named in the line, so no setup needs explaining. No error
message, no reboot gag.

## How it runs

`main.ts` (Node 22) writes the single judged line to `/output/entry.txt`
(`$MAKEFUN_OUTPUT_DIR` when set), one line, 75 characters, inside the
1–140 character gate. It refuses to write anything outside that gate, so a bad edit fails
loudly here instead of failing the sealed scorer.
