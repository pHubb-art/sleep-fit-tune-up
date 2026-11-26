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
- 257 questions are asked: 77 rules from the rule table, plus the six parts (top layer and coils under shoulders,
  hips and legs) of each of the ten body types from the table's "Body type presets" sheet, in each of the three
  sleeping positions (ids like `PRE-01-CS` for the body type's own position, `PRE-01-BACK-CS` for the others). 23 technical rules and
  the 7 construction rules are not asked: the game assumes the top model, three zones a side and two sides. Spine
  alignment rules are asked as plain yes or no plus "how much"; strength 2 of 3 equals the drafted value.
- The Team page players see shows progress only. The full results (presets, every rule, Excel and CSV) are at `#data`.
- One name is one player. A returning player taps their name on the start screen and carries on, on any device.
  A name that is already playing cannot be typed in again.
- Points: 10 per answer, 15 for the first answer on a rule, 12 for the second or third, 2 for a note.
- One voice per person per rule: the same name on two devices counts once (latest answer wins), so nobody
  can validate a rule alone. A second pass replaces earlier answers and scores no extra points.
- "Tuned" is the share of the goal reached: a validated rule counts in full, an unvalidated one up to two thirds.
- Music is an original theme synthesized in the browser. Music and sound effects have separate switches.
