# Sleep Fit Tune-Up

A phone game for the together bed team. Players meet one sleeper at a time and say what that sleeper's
bed should be: softer, firmer or no change. The pooled answers fill the `team_weight` and `team_notes`
columns of the Sleep Fit rule table.

- `index.html` is the whole game in one file. It is generated; do not edit it by hand.
- `setup.sql` creates the shared database (one table and one save function) in Supabase.
- `src/` holds the readable source: `tune-up.src.html` (styles and markup), `game.js` (logic),
  `how.html` (the info page), `standalone-config.json` (database address) and `build.py`, which embeds
  the rule table and the logo and writes `index.html`. The build reads the rule table spreadsheet and
  the logo from the project's shared files, so it is run from the project workspace, not from this repo.

## How the data flows

1. Each phone creates a private random key on first visit and keeps it in the browser.
2. Answers are saved through the `save_votes` function, which only updates that phone's own row.
   Nobody can write to the table directly.
3. Every phone reads the `votes` table every few seconds. That drives the adaptive question picker,
   the leaderboard and the answered / validated bar.
4. The private results page (`#data`) downloads Excel or CSV with the rule table's columns and stable `rule_id`s.

## The database keys

`index.html` contains the Supabase project URL and the publishable key. Both are designed to be
public. Never put a secret or `service_role` key in this repo.

To wipe every answer and start fresh, run `truncate table public.votes;` in the Supabase SQL Editor.

## Scoring, in short

- A rule is **validated** when its top answer has three or more votes, leads the next answer by two or
  more, and holds 60% or more of the votes. Until then the game keeps asking, so one odd answer
  cannot decide a rule.
- Team weight = the median of all answers in feel steps (one step is Medium to Plush), converted to
  the rule table's unit. Proposed rules use the 0 to 3 strength scale.
- 186 questions are asked: 78 rules from the rule table, plus one question per zone (top, center, bottom) for each
  of the 36 rows of the table's "Body type presets" sheet (twelve body types, each in three sleeping positions; ids
  like `PRE-01-S-TOP`). A zone answer is a pair, stored as `p` + top layer (0 to 2) + support (0 to 2). Each layer is
  validated on its own; the zone is settled when both are. A body type in its usual sleeping position is asked as one
  whole-bed screen (three zones at once, saved as three zone answers), so a player sees about 162 screens. The game follows whatever rows the sheet has when built.
  23 technical rules, the 7 construction rules and 6 rules on material
  differences and the guided builder are not asked. Spine alignment rules are asked as plain yes or no plus "how much".
- Players can change an answer, remove it, or delete all of theirs ("My answers"). A removal is kept as a time stamp
  (`_x` inside the answers) so an older answer under the same name on another device does not come back.
- Contested questions are listed under "Still to settle" on `#data`, with who said what. A final call (`_final` inside
  the answers of whoever made it) counts as the team's answer and can be taken back.
- The Team page players see shows progress only. The full results (presets, every rule, Excel and CSV) are at `#data`.
- One name is one player. A returning player taps their name on the start screen and carries on, on any device.
  A name that is already playing cannot be typed in again.
- Points: 10 per answer, 15 for the first answer on a rule, 12 for the second or third, 2 for a note.
- One voice per person per rule: the same name on two devices counts once (latest answer wins), so nobody
  can validate a rule alone. A second pass replaces earlier answers and scores no extra points.
- "Tuned" is the share of the goal reached: a validated rule counts in full, an unvalidated one up to two thirds.
- Music is an original theme synthesized in the browser. Music and sound effects have separate switches.
