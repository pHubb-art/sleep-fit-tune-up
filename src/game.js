const RULES = __RULES__;
/* ---------- body type presets: the presets from the rule table's "Body type presets" sheet, six parts each ---------- */
const PRESETS = __PRESETS__;
const COMFORT = ['Plush', 'Medium', 'Firm'], SUPPORT = ['Medium', 'Firm', 'Extra Firm'];
/* the three zones of a side, head to foot: [id suffix, zone in the rule table, sheet column suffix, name shown to players] */
const ZONES = [['TOP', 'Shoulders', 'shoulders', 'Top zone'], ['MID', 'Hips', 'hips', 'Center zone'], ['BOT', 'Legs', 'legs', 'Bottom zone']];
const ZONE_NAME = { Shoulders: 'Top zone', Hips: 'Center zone', Legs: 'Bottom zone' };
const zoneFull = z => ZONE_NAME[z] ? `${ZONE_NAME[z]} (${z.toLowerCase()})` : z;
const LAYERS = [COMFORT, SUPPORT];
const pairName = (c, s) => `${COMFORT[c]} on ${SUPPORT[s]}`;
/* one question per body type, sleeping position and zone. The answer is a pair: 'p' + top layer (0-2) + support (0-2). */
const presetId = (pre, z) => `${pre.preset_id}-${ZONES[z][0]}`;
PRESETS.forEach(pre => ZONES.forEach((zn, z) => { const own = pre.usual_position === 'Yes', d = [pre['comfort_' + zn[2]], pre['support_' + zn[2]]];
  RULES.push({ rule_id: presetId(pre, z), status: 'Preset', chapter: 'Body types', question: `${pre.body_type} (${pre.example_size})`, answer: `Sleeps on the ${pre.sleep_position.toLowerCase()}`, zone: zn[1], layer: 'Comfort and support', effect: 'Set the firmness of the top layer and the support', current_value: `${d[0]} on ${d[1]}`, unit: 'top layer on support', team_weight: null, team_notes: null, plain_explanation: 'The team sets the starting bed for this body type, sleeping position and zone.', source: 'Body type presets sheet. Set in the team game.', review_flag: null, pre, pos: pre.sleep_position, own, z, draft: d }); }));
/* ROUND 2 (Patrick, 8 Dec): the sleepers of the new Sleep Fit, 13 body types x 3 positions, each with their sleep stats.
   New question ids (PR2-...), so round 1 answers stay stored, untouched, as an archive. */
const PRESETS2 = __PRESETS2__;
PRESETS2.forEach(pre => ZONES.forEach((zn, z) => { const own = pre.usual_position === 'Yes', d = [pre['comfort_' + zn[2]], pre['support_' + zn[2]]];
  RULES.push({ rule_id: presetId(pre, z), status: 'Preset', chapter: 'Sleepers', question: `${pre.body_type} (${pre.example_size})`, answer: `Sleeps on the ${pre.sleep_position.toLowerCase()}`, zone: zn[1], layer: 'Comfort and support', effect: 'Set the firmness of the top layer and the support', current_value: `${d[0]} on ${d[1]}`, unit: 'top layer on support', team_weight: null, team_notes: null, plain_explanation: 'Round 2: the team sets the build for this sleeper, sleeping position and zone.', source: 'Sleep Fit fit-presets.json (14533ea). Set in the team game, round 2.', review_flag: null, pre, pos: pre.sleep_position, own, z, draft: d, round: 2 }); }));
const SITS = { Even: 'Evenly', Shoulders: 'Shoulders and chest', Middle: 'Around the middle', Hips: 'In the hips', 'All over': 'All over' };
const BODY_TYPES = [...new Set(PRESETS2.map(p => p.body_type))].map(bt => PRESETS2.filter(p => p.body_type === bt));

const COLS = ['rule_id','status','chapter','question','answer','zone','layer','effect','current_value','unit','team_weight','team_notes','plain_explanation','source','review_flag'];
const ROUND = 20;
const GENERIC = new Set(['Any', 'Everyone', 'Both', 'Both true']);
const STARTERS = ['POS-SIDE-01', 'SOR-SHO-01', 'NEW-24'];
const NAMES = ['Maya', 'Sam', 'Jordan', 'Priya', 'Luis', 'Noor', 'Kai', 'Imani', 'Theo', 'Jun', 'Dana', 'Remy'];
/* size choices: [label, hint, feel steps, strength 0-3] */
const FEEL_SIZES = [['A little', 'A quarter step', .25, 1], ['Half a step', '', .5, 1.5], ['A full step', 'Like Medium to Plush', 1, 2], ['Two steps', 'Like Firm to Plush', 2, 3]];
/* the size hints name the real move from the starting bed (Medium top layer on Firm support), in the direction picked.
   Two steps would leave the three levels, so it is only shown when an older answer already uses it. */
function feelSizes(dir, both, sup, two) {
  const up = dir === 'firmer', base = sup ? 'Firm' : 'Medium', to = sup ? (up ? 'Extra Firm' : 'Medium') : (up ? 'Firm' : 'Plush');
  const hints = both ? [`Same levels, a touch ${dir}`, 'Halfway to the next level', `Both go one level ${dir}`] : [`Still ${base}, a touch ${dir}`, `Halfway to ${to}`, `${base} to ${to}`];
  return FEEL_SIZES.slice(0, two ? 4 : 3).map((z, i) => i < 3 ? [z[0], hints[i], z[2], z[3]] : [z[0], '', z[2], z[3]]);
}
const PULL_SIZES = [['A nudge', 'One voice among many', 0, 1], ['A real pull', 'Usually wins', 0, 2], ['It decides', 'Outranks the body answers', 0, 3]];
/* sleeper presets for built rules: [field, what is different, compared with] */
const SIDE = ['sleeps', 'sleeps on the side'], STOM = ['sleeps', 'sleeps on the stomach'];
const tell = t => ['says', t];
const MALE = ['frame', 'has a V shape: broad shoulders, narrow hips'], FEM = ['frame', 'has an hourglass shape: hips fuller than the shoulders'];
const SHO = ['frame', 'has broad, heavy shoulders'], HIP = ['frame', 'carries most of their weight in the hips'], CRV = ['frame', 'is curvy: a narrow waist and a fuller seat'];
const BMI = ['build', 'is heavyset: 5\u20198\u201D and 224 lb'];
const sore = w => ['sore', 'wakes up with ' + w];
const P = {
  'POS-SIDE-01': SIDE, 'POS-SIDE-02': SIDE, 'POS-SIDE-03': SIDE, 'POS-STOM-01': STOM, 'POS-STOM-02': STOM, 'POS-STOM-03': STOM, 'POS-STOM-04': STOM,
  'FRM-MALE-01': MALE, 'FRM-MALE-02': MALE, 'FRM-MALE-03': MALE, 'FRM-MALE-04': ['frame', 'has a V shape: broad shoulders, narrow hips'], 'FRM-FEM-01': FEM, 'FRM-FEM-02': FEM,
  'SHP-SHO-01': SHO, 'SHP-SHO-02': SHO, 'SHP-HIP-01': HIP, 'SHP-HIP-02': HIP, 'SHP-CRV-01': CRV, 'SHP-CRV-02': CRV, 'SHP-LEG-01': ['frame', 'is tall, with very long legs'],
  'WGT-BMI-01': BMI, 'WGT-BMI-02': BMI, 'WGT-BMI-03': BMI, 'WGT-BMI-04': BMI, 'WGT-BMI-05': ['build', 'is solidly built: 5\u20198\u201D and 205 lb'], 'WGT-BMI-06': ['build', 'is very heavy: 5\u20198\u201D and 270 lb'],
  'SOR-SHO-01': sore('sore shoulders'), 'SOR-HIP-01': sore('sore hips'), 'SOR-HIP-02': sore('sore hips'), 'SOR-BCK-01': sore('a stiff lower back'), 'SOR-BCK-02': sore('a stiff lower back'), 'SOR-BCK-03': sore('a stiff lower back'), 'SOR-KNE-01': sore('sore knees'),
  'NEW-02': tell('moves a lot at night'), 'NEW-03': tell('often sits or sleeps on the edge of the bed'), 'NEW-04': tell('gets a numb arm at night'), 'NEW-05': tell('likes the shoulder to sink in'), 'NEW-06': tell('likes the shoulder to be held up'),
  'NEW-08': tell('says the bed at home sags like a hammock'), 'NEW-09': tell('has a gap under the lower back when lying flat'), 'NEW-10': tell('feels pressure at the heels or knees'), 'NEW-11': tell('has restless legs'),
  'NEW-13': tell('likes to sink into a bed'), 'NEW-14': tell('likes to float on top of a bed'), 'NEW-15': tell('likes a slow hug from a bed'), 'NEW-16': tell('likes a quick bounce from a bed'), 'NEW-17': tell('likes something between a slow hug and a quick bounce'),
  'NEW-18': tell('says the bed at home is too soft'), 'NEW-19': tell('says the bed at home is too firm'), 'NEW-20': tell('wants the very top to feel very plush'), 'NEW-21': tell('sleeps hot'), 'NEW-22': tell('sleeps cold'),
  'NEW-23': tell('says natural materials are very important'), 'NEW-26': tell('gets woken up by a partner\u2019s movement'), 'NEW-33': tell('says cooling and pressure relief are very important'), 'NEW-39': ['frame', 'carries most of their weight in the hips'], 'NEW-40': ['frame', 'carries most of their weight around the middle'], 'NEW-41': ['frame', 'carries most of their weight in the shoulders and chest'],
  'NEW-44': sore('a sore neck'), 'NEW-45': sore('sore hips and pressure points'),
  /* care questions (lineup of 2 Dec): pressure points, injuries, arthritis, lower back pain. Expert build advice, not medical advice. */
  'CARE-01': ['care', 'feels pressure points at the shoulders'], 'CARE-02': ['care', 'feels pressure points at the hips'], 'CARE-03a': ['care', 'has lower back pain'],
  'CARE-05': ['care', 'has arthritis, with sore joints all over'], 'CARE-06': ['care', 'has sore knees and legs'],
  /* Patrick, 2 Dec: one need, one zone. How would you set that zone's block for it? */
  'CARE-07S': ['care', 'has had an injury or surgery at a shoulder'], 'CARE-07H': ['care', 'has had an injury or surgery at a hip or the lower back'], 'CARE-07K': ['care', 'has had an injury or surgery at a knee'],
  'CARE-08S': ['care', 'has arthritis in a shoulder'], 'CARE-08H': ['care', 'has arthritis in a hip'], 'CARE-08K': ['care', 'has arthritis in the knees']
};
/* yes or no rules, told as a sleeper: [what we know, the question] */
const AQ = {
  'POS-SIDE-07': [w => `${w} sleeps on the side.`, 'Should the wider of the shoulders and hips sink deeper, so the spine stays straight?'],
  'CHK-ALN-01': [() => 'Every bed gets a straight-spine check.', 'We try each shoulder and hip combination and keep the one with the straightest spine. Keep doing that?'],
  'PIL-GAP-01': [() => 'The pillow is part of the fit.', 'Thin, medium or thick is picked to fill the gap between head and mattress once the shoulder has sunk in. Keep doing that?'],
  'NEW-01': [w => `${w} falls asleep in one position and wakes up in another.`, 'Should the bed be built to suit both positions?'],
  'NEW-07': [w => `${w} sleeps with an arm under the pillow.`, 'Should the pillow go one size lower?'],
  'NEW-12': [w => `${w}\u2019s feet reach the end of the bed.`, 'Should we suggest the longer size?'],
  'NEW-24': [w => `${w} has an allergy to natural latex foam.`, 'Should that rule out natural latex foam everywhere in the bed?'],
  'NEW-25': [w => `${w} is sensitive to wool.`, 'Should that rule out wool in the bed (the quilted top of the Natural bed)?'],
  'NEW-27': [w => `${w}\u2019s body is likely to change in the next few years.`, 'Should we point out which parts to expect to swap later?'],
  'NEW-28': [w => `${w} is heavyset and wants a soft top.`, 'Should the bed get a second comfort layer, so it is soft on top without losing support?'],
  'NEW-32': [w => `${w} has no preference for what holds the bed up.`, 'Should pocketed coils be the default?'],
  'NEW-34': [w => `${w} wants natural and performance, both.`, 'Should the bed be pocketed coils, natural latex foam first, with memory foam on top?'],
  'NEW-47': [w => `${w} sleeps mostly in one position and sometimes in a second one.`, 'Should the bed lean about 70% to the main position and 30% to the second?'],
  'NEW-43': [w => `${w} wakes up with a sore neck.`, 'Before changing the bed, should we check the pillow height first?'],
  'NEW-46': [w => `${w} wakes up with sore hips and pressure points.`, 'Should the bed get a second comfort layer, for more padding there?'],
  'CARE-03b': [w => `${w} has lower back pain.`, 'Should the top layer at the hips never go softer than Medium, whatever else the answers say?'],
  'CARE-04a': [w => `${w} has neck pain.`, 'Should the top layer at the shoulders never go firmer than Medium?'],
  'CARE-04b': [w => `${w} has neck pain.`, 'Should the results also give pillow advice, since the pillow matters as much as the bed?'],
  'CARE-07': [w => `${w} has had a past injury or surgery.`, 'Today Sleep Fit leaves the bed as it is and suggests a fitting in a store. Should there also be a default change to the bed?'],
  'BED-01': [w => `${w} has an allergy to natural latex foam.`, 'Should we suggest the Performance bed (memory foam, smooth top), and never use natural latex foam in any block?'],
  'BED-02': [w => `${w} is sensitive to wool.`, 'The Natural bed has a quilted wool top. Should we suggest the Performance bed instead?'],
  'BED-03': [w => `${w} has pressure points at the shoulders or hips, or sore joints.`, 'Should we suggest the Performance bed, since memory foam is what builders reach for first for pressure?'],
  'BED-04': [w => `${w} and their partner both like a firmer bed.`, 'Should we suggest the Natural bed, since natural latex foam keeps you on top of the bed?'],
  'BED-05': [w => `${w} likes to sink into the bed.`, 'Should we suggest the Performance bed, since memory foam lets you sink in?'],
  'BED-06': [() => 'Nothing in the answers points to one bed.', 'Should we suggest the bed they came to look at, or the Hybrid if they did not pick one?']
};
const AGREE_NEW = new Set(['CARE-07','CARE-03b','CARE-04a','CARE-04b','BED-01','BED-02','BED-03','BED-04','BED-05','BED-06','NEW-43','NEW-46','NEW-47','NEW-01','NEW-07','NEW-12','NEW-24','NEW-25','NEW-27','NEW-28','NEW-29','NEW-30','NEW-31','NEW-32','NEW-34','NEW-35','NEW-36','NEW-37','NEW-38']);
RULES.forEach((r, i) => {
  const num = typeof r.current_value === 'number' && r.current_value !== 0, built = r.status === 'Built';
  r.dir = /soft/i.test(r.effect) ? 'softer' : 'firmer';
  r.who = NAMES[i % NAMES.length];
  if (built) { if (P[r.rule_id]) { r.kind = 'feel'; r.fixed = !num; r.p = P[r.rule_id]; } else r.kind = num ? 'tune' : 'agree'; }
  else if (AGREE_NEW.has(r.rule_id)) r.kind = 'agree';
  else r.kind = /^(Softer|Firmer|One step)/.test(r.effect) ? 'feel' : 'pull';
  if (!built && P[r.rule_id]) r.p = P[r.rule_id];
  r.step = r.layer === 'Support' ? 0.28 : r.layer === 'Comfort' ? 0.26 : 0.27;
  r.mult = r.unit.startsWith('score points across') ? 2 : 1;      /* asked against an average sleeper = half the range */
  r.per = r.unit.startsWith('score points per BMI') ? 10 : 1;     /* asked for a sleeper ten BMI points heavier */
});
RULES.forEach(r => { if (r.pre) r.kind = 'pair'; });
/* wording rule (Patrick, 2 Dec): always "natural latex foam", never bare "latex"; hybrid foam is "a blend of memory foam with a latex feel".
   Display text only: rule ids, answer keys and saved answers are untouched, and the export keeps the rule table's own wording. */
const HYB = 'hybrid foam: a blend of memory foam with a latex feel';
function foamWords(t) {
  if (typeof t !== 'string' || !/latex|hybrid foam/i.test(t)) return t;
  return t.replace(/Hybrid foam is the feel between latex and memory foam\./, 'Hybrid foam is a blend of memory foam with a latex feel, in between the other two.')
    .replace(/\b([Aa]) latex allergy/g, (m, a) => (a === 'A' ? 'An' : 'an') + ' allergy to natural latex foam').replace(/\blatex allergy/g, 'allergy to natural latex foam')
    .replace(/(with a latex feel)|(?:\b(?:[Nn]atural|all-natural|All-natural) )?\b([Ll])atex\b(?! foam)/g, (m, keep, L) => keep ? keep : (/^All/.test(m) ? 'All-natural' : /^all/.test(m) ? 'all-natural' : (/^N/.test(m) || L === 'L') ? 'Natural' : 'natural') + ' latex foam');
}
RULES.forEach(r => { r.raw = {}; ['question', 'answer', 'effect', 'plain_explanation'].forEach(c => { r.raw[c] = r[c]; r[c] = foamWords(r[c]); }); });
const BY_ID = Object.fromEntries(RULES.map(r => [r.rule_id, r]));
/* lineup of 2 December: one comfort block per zone on the butterfly coil, under a fixed top (quilted wool for Natural, smooth for Performance and Hybrid).
   There is no second comfort layer and no choice of support, so these questions are no longer asked. Answers already given are kept and still show in the team results. */
const RETIRED = new Set(['NEW-28', 'NEW-32', 'NEW-34', 'NEW-46',
  /* Patrick, 2 Dec: care questions are about zones and firmness levels, not the whole bed. The which-bed questions, the pillow advice and the
     whole-bed injury question are no longer asked; answers already given are kept and still show in the team results. */
  'BED-01', 'BED-02', 'BED-03', 'BED-04', 'BED-05', 'BED-06', 'CARE-04b', 'CARE-07']);
RULES.forEach(r => { r.retired = RETIRED.has(r.rule_id); r.care = /^(CARE|BED)-/.test(r.rule_id); });
/* round 2 care questions: the same zone-by-zone care questions under new ids, plus lower back (top layer) and neck pain as zone questions */
const careR2 = (id, from, ch) => { const o = BY_ID[from]; if (!o) return; const r = { ...o, ...ch, rule_id: id, round: 2, raw: { ...o.raw, ...(ch.answer ? { answer: ch.answer } : {}), ...(ch.effect ? { effect: ch.effect } : {}) },
  care: true, source: `Round 2 of the team game (8 Dec 2026), same question as ${from}${ch.answer ? ', reworded' : ''}.` }; RULES.push(r); BY_ID[id] = r; };
[['C2-01', 'CARE-01'], ['C2-02', 'CARE-02'], ['C2-06', 'CARE-06'], ['C2-05', 'CARE-05'], ['C2-03a', 'CARE-03a'],
 ['C2-07S', 'CARE-07S'], ['C2-07H', 'CARE-07H'], ['C2-07K', 'CARE-07K'], ['C2-08S', 'CARE-08S'], ['C2-08H', 'CARE-08H'], ['C2-08K', 'CARE-08K']].forEach(([a, b]) => careR2(a, b, {}));
careR2('C2-03c', 'CARE-03a', { layer: 'Comfort', effect: 'One step firmer', p: ['care', 'has lower back pain'] });
careR2('C2-04c', 'CARE-01', { answer: 'Neck pain', p: ['care', 'has neck pain'] });
/* everything asked before round 2 is archived: not asked, not counted in the tuning or the leaderboard, but every answer stays stored and is shown under Round 1 */
RULES.forEach(r => { if (r.round !== 2) { r.archived = true; r.retired = true; } });
const LIVE_R = () => RULES.filter(r => !r.retired && !r.tech);
/* rapid-fire care screens: one need, each place it can show up, each place set as its own zone in one go. Every row is still its own rule
   and is saved as its own answer, exactly as if it had been asked alone. */
const CARE_GROUPS = [
  { ids: ['C2-01', 'C2-02', 'C2-06'], head: w => `${w} wakes up with pressure points.`, rows: ['At the shoulders', 'At the hips', 'At the knees and legs'] },
  { ids: ['C2-08S', 'C2-08H', 'C2-08K', 'C2-05'], head: w => `${w} has arthritis.`, rows: ['In a shoulder', 'In a hip', 'In the knees', 'In joints all over'] },
  { ids: ['C2-07S', 'C2-07H', 'C2-07K'], head: w => `${w} has had an injury or surgery.`, rows: ['At a shoulder', 'At a hip or the lower back', 'At a knee'] },
  { ids: ['C2-03c', 'C2-03a', 'C2-04c'], head: w => `${w} has a sore lower back and a stiff neck.`, rows: ['Lower back', 'Lower back', 'Neck'] }
].map(g => ({ ...g, rules: g.ids.map(id => BY_ID[id]).filter(Boolean) })).filter(g => g.rules.length > 1);
/* the technical numbers (load multipliers, penalties, tolerances) are not gut calls, so the game does not ask them */
/* construction is not up for a vote: the game assumes the top model (three zones a side, two sides), so the standard build rules are not asked */
const ASSUMED = new Set(['NEW-29', 'NEW-30', 'NEW-31', 'NEW-35', 'NEW-36', 'NEW-37', 'NEW-38']);
/* NEW-42 (weight carried evenly, no change) is the baseline, so there is nothing to ask */
/* NEW-48 to NEW-53 (firm is firm, material differences, the guided builder labels) are for the builders to weight later, not for the game */
const TECH = new Set(['POS-BACK-00', 'WGT-BMI-07', 'WGT-QCK-02', 'NEW-42', 'NEW-48', 'NEW-49', 'NEW-50', 'NEW-51', 'NEW-52', 'NEW-53', ...ASSUMED]);
/* alignment rules are engine numbers, so they are asked as a plain judgment: yes or no, then how much.
   The team's strength (0 to 3) converts to the rule's own unit: zero + per * strength. Strength 2 is today's value. */
const ALIGN_SIZES = [['A little', '', 0, 1], ['A fair amount', '', 0, 2], ['A lot', '', 0, 3]];
const straighter = who => `Because of that, should the bed hold ${who}\u2019s spine straighter than usual?`;
const ALIGN = {
  'SOR-BCK-05': { p: sore('a stiff lower back'), ask: straighter, sub: 'A straighter spine can mean giving up a little softness.', how: 'How much straighter?', zero: .30, per: -.06 },
  'SHP-CRV-04': { p: ['frame', 'sleeps on the back and has a very curvy waist and seat'], ask: who => `Should ${who}\u2019s hips be allowed to sink a little deeper before it counts as sagging?`, sub: 'A curvier seat needs more room to keep the spine straight.', how: 'How much deeper?', zero: 0, per: .003 },
  'CHK-ALN-02': { head: 'Every bed is tuned to keep the spine straight.', ask: () => 'Should it also stay close to the feel the sleeper\u2019s answers pointed to, even if another feel is slightly straighter?', sub: 'Yes keeps the bed near what the sleeper told us. No lets the straightest spine win.', zero: 0, per: .06 }
};
const SAY = { 'CHK-ALN-01': 'For every sleeper, the bed tests each shoulder and hip combination and keeps the one with the straightest spine.' };
RULES.forEach(r => { if (ALIGN[r.rule_id]) { r.kind = 'pull'; r.al = ALIGN[r.rule_id]; r.p = r.al.p; } r.say = SAY[r.rule_id]; });
RULES.forEach(r => { r.tech = r.kind === 'tune' || TECH.has(r.rule_id); });
/* ---------- the cast: 24 named characters, a woman and a man for each of the twelve body types.
   Names come from the project's master list (characters/character-names.md). Pictures are img/<id>.webp. ---------- */
const CAST = { '01w': 'Mei', '01m': 'Paolo', '02w': 'Imani', '02m': 'Theo', '03w': 'Elena', '03m': 'Marcus', '04w': 'Dana', '04m': 'Luis', '05w': 'Nia', '05m': 'Remy', '06w': 'Zuri', '06m': 'Sam',
  '07w': 'Maya', '07m': 'Jun', '08w': 'Sofia', '08m': 'Nico', '09w': 'Kate', '09m': 'Mateo', '10w': 'Simone', '10m': 'Andre', '11w': 'Hana', '11m': 'Arjun', '12w': 'Priya', '12m': 'Kai', '13w': 'Leila', '13m': 'Ben' };
const castInfo = id => { const pre = [...PRESETS2, ...PRESETS].find(p => p.preset_id.slice(4, 6) === id.slice(0, 2)) || {}; return { id, name: CAST[id], bt: pre.body_type || '', size: pre.example_size || '', she: id[2] === 'w' }; };
/* questions about a body trait get the character who has that trait */
const TRAIT = { 'FRM-MALE-01': '07m', 'FRM-MALE-02': '07w', 'FRM-MALE-03': '07m', 'FRM-MALE-04': '07w', 'FRM-FEM-01': '03w', 'FRM-FEM-02': '05w', 'SHP-SHO-01': '09m', 'SHP-SHO-02': '09w', 'SHP-HIP-01': '05w', 'SHP-HIP-02': '05m',
  'SHP-CRV-01': '03w', 'SHP-CRV-02': '05w', 'SHP-CRV-04': '03w', 'SHP-LEG-01': '06m', 'WGT-BMI-01': '12m', 'WGT-BMI-02': '12w', 'WGT-BMI-03': '12m', 'WGT-BMI-04': '12w', 'WGT-BMI-05': '08w', 'WGT-BMI-06': '05m',
  'NEW-39': '03m', 'NEW-40': '04m', 'NEW-41': '09w', 'NEW-28': '12w' };
/* every other sleeper question is asked about someone of medium or slim build with the weight spread evenly, so the body does not sway the answer */
const NEUTRAL = ['11w', '11m', '02w', '02m'], NO_PERSON = new Set(['CHK-ALN-01', 'CHK-ALN-02', 'PIL-GAP-01', 'BED-06']);
{ let k = 0; RULES.forEach(r => {
  if (r.pre) { const n = r.pre.preset_id.slice(4, 6), pi = Math.max(0, 'SBT'.indexOf(r.pre.preset_id.slice(7, 8))); r.cast = n + ((+n + pi) % 2 ? 'm' : 'w'); }
  else if (r.tech || NO_PERSON.has(r.rule_id)) return;
  else r.cast = TRAIT[r.rule_id] || NEUTRAL[k++ % NEUTRAL.length];
  const c = castInfo(r.cast); r.who = c.name;
  /* the weight questions keep their original height and weight, so new answers judge the same sleeper as the answers already given */
  if (r.p) r.p = [r.p[0], r.p[1].replace(/\btheir\b/, c.she ? 'her' : 'his')];
  r.general = !!r.p && (r.p[0] === 'frame' || r.p[0] === 'build') && r.kind === 'feel';
}); }
/* the opening line-up: one person per body type, drawn at true relative height (example_size is "5 ft 6 in, 130 lb") */
const LINEUP = ['01w', '04w', '03w', '02w', '12m', '05w', '13w', '11m', '08m', '07w', '09m', '06m', '10m'];
const tallIn = id => { const m = /(\d+) ft (\d+) in/.exec(castInfo(id).size); return m ? +m[1] * 12 + +m[2] : 68; };
function artFor(r) {
  if (!r.cast) return null;
  if (S.cur.artEl && S.cur.artId === r.cast) return S.cur.artEl;
  const c = castInfo(r.cast), base = [[-16, -34], [44, -14], [20, 46]];
  S.cur.artId = r.cast;
  return S.cur.artEl = h('div', { class: 'art' },
    base.map((b, i) => h('i', { class: 'g', style: `left:${(b[0] + rnd(-8, 8)).toFixed(1)}%;top:${(b[1] + rnd(-6, 6)).toFixed(1)}%;--r:${rnd(-4, 4).toFixed(1)}deg;background-color:rgb(${MATS[Math.floor(rnd(0, 6))]} / ${[.36, .5, .62][i]})` })),
    h('img', { src: `img/${c.id}.webp`, alt: `${c.name}: ${c.bt.toLowerCase()}`, decoding: 'async' }),
    h('div', { class: 'cap' }, h('b', null, c.name), r.p && r.p[0] === 'build' ? null : [h('span', null, c.bt), h('em', null, c.size)]));
}
const PLAY = RULES.filter(r => !r.tech);
const med = a => { const v = [...a].sort((x, y) => x - y), m = v.length >> 1; return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2; };

const S = { db: null, uid: null, mode: 'loading', name: '', mine: {}, team: {}, session: 0, skipped: new Set(), revisited: new Set(), relap: new Set(), lap: false, cur: null, phase: 'intro', filter: 'Round 2', saving: false, dirty: false, isOwner: false };
const $ = id => document.getElementById(id);
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const k in (attrs || {})) { const v = attrs[k]; if (v == null || v === false) continue; if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v === true ? '' : v); }
  for (const kid of kids.flat(3)) if (kid != null && kid !== false) e.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  return e;
}
const fmt = v => { const a = Math.abs(v); const d = a >= 10 ? 1 : a >= 1 ? 2 : 3; return String(parseFloat(v.toFixed(d))); };
const pc = x => Math.round(x * 100);
const ls = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

/* ---------- scoring ---------- */
function scaled(r, f) { const base = r.unit.startsWith('times') ? 1 : 0; return base + (r.current_value - base) * f; }
function cleanVote(r, a) {
  if (!a || typeof a !== 'object') return null;
  const sz = n => Number.isInteger(a.s) && a.s >= 0 && a.s < n;
  if (r.kind === 'pair') return typeof a.c === 'string' && /^p[0-2][0-2]$/.test(a.c) ? a : null;
  if (r.kind === 'tune') return ['less', 'right', 'more'].includes(a.c) ? a : null;
  if (r.kind === 'agree') return ['keep', 'drop'].includes(a.c) ? a : null;
  if (r.kind === 'pull') return a.c === 'no' || (a.c === 'yes' && sz(3)) ? a : null;
  return a.c === 'same' || (['softer', 'firmer'].includes(a.c) && (r.fixed || sz(4))) ? a : null;
}
/* one person = one name. The same name on another phone or on another day is the same player. */
const norm = n => String(n || '').trim().toLowerCase();
const myKey = () => norm(S.name) || S.uid;
/* coming back under a name that already has answers: pick them up, so nothing is asked twice and the credit carries on */
/* a removed answer is remembered as S.mine._x = { rule_id: time } ('*' = everything). A removal beats any older answer under the same name, on any device. */
const deadAt = (x, id) => (x && typeof x === 'object') ? Math.max(+x[id] || 0, +x['*'] || 0) : 0;
function forget(id) { const x = S.mine._x && typeof S.mine._x === 'object' ? S.mine._x : {}; x[id] = Date.now(); if (id === '*') S.mine = S.mine._final ? { _final: S.mine._final } : {}; else delete S.mine[id]; S.mine._x = x; }
function adopt() {
  const k = norm(S.name); if (!k) return;
  const x = S.mine._x && typeof S.mine._x === 'object' ? S.mine._x : {};
  for (const uid in S.team) { const p = S.team[uid]; if (uid === S.uid || norm(p.name) !== k) continue; const px = (p.a || {})._x; if (px && typeof px === 'object') for (const id in px) x[id] = Math.max(+x[id] || 0, +px[id] || 0); }
  if (Object.keys(x).length) S.mine._x = x;
  for (const id in S.mine) if (id[0] !== '_' && ((S.mine[id] || {}).t || 0) <= deadAt(x, id)) delete S.mine[id];
  for (const uid in S.team) { const p = S.team[uid]; if (uid === S.uid || norm(p.name) !== k) continue;
    for (const id in (p.a || {})) { if (id[0] === '_') continue; const a = p.a[id], m = S.mine[id]; if (a && typeof a === 'object' && (a.t || 0) > deadAt(x, id) && (!m || (a.t || 0) > (m.t || 0))) S.mine[id] = a; } }
}
function votesFor(r) {
  const out = [];
  const seen = {}, dead = {};
  for (const uid in S.team) { const p = S.team[uid], d = deadAt((p.a || {})._x, r.rule_id); if (d) { const key = norm(p.name) || uid; dead[key] = Math.max(dead[key] || 0, d); } }
  for (const uid in S.team) { const p = S.team[uid]; const a = cleanVote(r, (p.a || {})[r.rule_id]); if (!a) continue;
    const v = { uid, name: p.name, c: a.c, s: a.s, k: Number.isInteger(a.k) && a.k > 0 ? Math.min(3, a.k) : 0, t: typeof a.t === 'number' ? a.t : 0, n: typeof a.n === 'string' ? a.n.slice(0, 300) : '' };
    const key = norm(p.name) || uid, old = seen[key]; v.key = key; if (v.t <= (dead[key] || 0)) continue;
    if (!old) { seen[key] = v; out.push(v); } else if (v.t > old.t) { out[out.indexOf(old)] = v; seen[key] = v; } }
  return out;
}
/* what one vote is worth, in the unit the team weight is averaged in */
function worth(r, v) {
  if (r.kind === 'pull') return v.c === 'yes' ? PULL_SIZES[v.s][3] : 0;
  if (r.status === 'Proposed') return v.c === r.dir ? FEEL_SIZES[v.s][3] : 0;
  return v.c === 'same' ? 0 : (v.c === r.dir ? 1 : -1) * FEEL_SIZES[v.s][2];
}
/* a final call settles a question the team could not: stored as a._final = { rule_id: { c, s, t } } on the row of whoever made it. The latest one wins; c = null takes it back. */
function finalFor(r) {
  let best = null;
  for (const uid in S.team) { const p = S.team[uid], f = ((p.a || {})._final || {})[r.rule_id]; if (f && typeof f === 'object' && (!best || (f.t || 0) > (best.t || 0))) best = { c: f.c, s: f.s, t: f.t || 0, by: p.name || 'Someone', uid }; }
  return best && best.c && cleanVote(r, best) ? best : null;
}
function setFinal(r, c) {
  const vs = votesFor(r).filter(v => v.c === c && v.s != null).map(v => v.s), rec = c ? { c, t: Date.now() } : { c: null, t: Date.now() };
  if (c && ((r.kind === 'feel' && !r.fixed && c !== 'same') || (r.kind === 'pull' && c === 'yes'))) rec.s = vs.length ? Math.round(med(vs)) : r.kind === 'pull' ? 1 : 2;
  const f = S.mine._final && typeof S.mine._final === 'object' ? S.mine._final : {}; f[r.rule_id] = rec; S.mine._final = f; syncMe(); save(); results();
}
function stat(r, exceptUid) {
  const s = stat0(r, exceptUid), f = finalFor(r);
  s.raw = s.conf;
  if (f) { const o = stat0(r, null, [Object.assign({ uid: 'final', key: 'final', k: 0, n: '' }, f)]); s.team = o.team; s.keep = o.keep; s.top = o.top; s.net = o.net; s.conf = 'valid'; s.final = f; }
  return s;
}
function stat0(r, exceptUid, only) {
  const mk = exceptUid ? myKey() : null, vs = only || votesFor(r).filter(v => v.uid !== exceptUid && v.key !== mk), n = vs.length;
  const s = { n, vs, team: null, agree: 0, conf: 'none', c: {}, top: null, net: 0, keep: null };
  if (!n) return s;
  const c = { tune: { less: 0, right: 0, more: 0 }, agree: { keep: 0, drop: 0 }, pull: { yes: 0, no: 0 }, feel: { softer: 0, same: 0, firmer: 0 }, pair: {} }[r.kind];
  vs.forEach(v => { c[v.c] = (c[v.c] || 0) + 1; }); s.c = c;
  s.top = Object.keys(c).sort((a, b) => c[b] - c[a])[0]; s.agree = c[s.top] / n;
  if (r.kind === 'tune') { s.net = (c.more - c.less) / n; s.team = scaled(r, 1 + 0.5 * s.net); }
  else if (r.kind === 'pair') s.team = [1, 2].map(k => Math.round(med(vs.map(v => +v.c[k]))));
  else if (r.kind === 'agree') s.keep = c.keep >= c.drop;
  else if (r.kind === 'feel' && r.fixed) s.keep = c[r.dir] >= n / 2;
  else { const mid = med(vs.map(v => worth(r, v))); s.team = r.al ? r.al.zero + r.al.per * mid : (r.kind === 'feel' && r.status === 'Built') ? mid * r.step * r.mult / r.per : mid; }
  const ranked = Object.values(c).sort((a, b) => b - a);
  s.conf = n < 3 ? 'thin' : (ranked[0] >= 3 && ranked[0] - (ranked[1] || 0) >= 2 && s.agree >= 0.6) ? 'valid' : 'split';
  if (r.kind === 'pair') {   /* each layer is judged on its own: the pair is settled when both layers are */
    s.parts = [1, 2].map(k => { const cc = [0, 0, 0]; vs.forEach(v => cc[+v.c[k]]++); const rk = [...cc].sort((a, b) => b - a); return { c: cc, share: rk[0] / n, ok: rk[0] >= 3 && rk[0] - rk[1] >= 2 && rk[0] / n >= 0.6 }; });
    s.agree = Math.min(s.parts[0].share, s.parts[1].share);
    s.conf = n < 3 ? 'thin' : s.parts[0].ok && s.parts[1].ok ? 'valid' : 'split';
  }
  return s;
}
const CONF = { none: 'No answers', thin: 'Answered', valid: 'Validated', split: 'Not clear yet' };
const strengthWords = m => m < 0.5 ? 'ignore it' : m < 1.5 ? 'a nudge' : m < 2.5 ? 'a full step' : 'outranks the body answers';
function teamText(r, s) {
  if (!s.n) return '–';
  if (r.kind === 'pair') return pairName(s.team[0], s.team[1]);
  if (s.keep != null) return s.keep ? 'Keep' : 'Drop';
  if (r.kind === 'tune') { const d = Math.round(s.net * 50); return `${fmt(s.team)}${d ? ` (${d > 0 ? '+' : ''}${d}%)` : ' (no change)'}`; }
  if (r.al) { const m = (s.team - r.al.zero) / r.al.per; return `${fmt(s.team)} (${m < 0.5 ? 'no' : m < 1.5 ? 'a little' : m < 2.5 ? 'a fair amount' : 'a lot'})`; }
  if (r.status === 'Proposed') return `${s.team.toFixed(1)} of 3, ${strengthWords(s.team)}`;
  const opp = r.dir === 'softer' ? 'firmer' : 'softer';
  return Math.abs(s.team) < 0.0005 ? '0 (no change)' : `${s.team < 0 ? opp : r.dir} by ${fmt(Math.abs(s.team))}`;
}
function draftText(r) {
  if (r.kind === 'pair') return r.current_value || 'No preset yet';
  if (r.kind === 'tune' || r.al) return fmt(r.current_value);
  if (r.status === 'Proposed') return r.kind === 'agree' ? 'Proposed rule' : 'No weight yet';
  if (r.kind === 'agree' || r.fixed) return r.kind === 'agree' ? 'Fixed rule' : r.effect;
  return `${r.dir} by ${fmt(r.current_value)}`;
}
function breakdown(r, s) {
  if (!s.n) return 'No answers yet';
  if (r.kind === 'pair') return s.parts ? s.parts.map((p, k) => `${k ? 'Support' : 'Top layer'}: ` + LAYERS[k].map((o, x) => `${p.c[x]} ${o.toLowerCase()}`).join(', ')).join('. ') : '';
  const c = s.c;
  if (r.kind === 'tune') return `${c.less} down · ${c.right} right · ${c.more} up`;
  if (r.kind === 'agree') return `${c.keep} keep · ${c.drop} drop`;
  if (r.kind === 'pull') return `${c.yes} yes · ${c.no} no`;
  return `${c.softer} softer · ${c.same} same · ${c.firmer} firmer`;
}
function scores() {
  const pts = {}, cnt = {}, nm = {}, mk = myKey();
  for (const r of RULES) if (!r.archived) votesFor(r).sort((a, b) => a.t - b.t).forEach((v, i) => { pts[v.key] = (pts[v.key] || 0) + (i === 0 ? 15 : i < 3 ? 12 : 10) + (v.n ? 2 : 0) + v.k * 5; cnt[v.key] = (cnt[v.key] || 0) + 1; nm[v.key] = v.name; });
  return Object.keys(pts).map(uid => ({ uid, me: uid === mk, name: nm[uid] || 'Someone', pts: pts[uid], n: cnt[uid] })).sort((a, b) => b.pts - a.pts);
}
function progress() {
  let ans = 0, val = 0, split = 0, total = 0, credit = 0;
  /* tuned: every rule needs three answers that agree. A validated rule is full; until then answers count up to two thirds. */
  const LIVE = PLAY.filter(r => !r.retired);
  LIVE.forEach(r => { const s = stat(r); total += s.n; if (s.n) ans++; if (s.conf === 'valid') val++; if (s.conf === 'split') split++; credit += s.conf === 'valid' ? 3 : Math.min(2, s.n); });
  const tuned = credit / (LIVE.length * 3);
  return { ans, val, split, total, N: LIVE.length, tuned, pct: tuned > 0 && tuned < .01 ? 1 : Math.floor(tuned * 100) };
}

/* ---------- adaptive question picker ---------- */
function pick() {
  let pool = PLAY.filter(r => !r.retired && !S.mine[r.rule_id] && !S.skipped.has(r.rule_id)), again = false;
  if (!pool.length) { pool = PLAY.filter(r => !r.retired && S.mine[r.rule_id] && !S.revisited.has(r.rule_id) && stat(r).conf === 'split'); again = true; }
  if (!pool.length && PLAY.some(r => S.mine[r.rule_id])) { pool = PLAY.filter(r => !r.retired && S.mine[r.rule_id] && !S.relap.has(r.rule_id)); if (!pool.length) { S.relap.clear(); S.skipped.clear(); pool = PLAY.filter(r => !r.retired && S.mine[r.rule_id]); }
    const lo = Math.min(...pool.map(r => (S.mine[r.rule_id].k || 0))), few = pool.filter(r => (S.mine[r.rule_id].k || 0) === lo), r = few[Math.floor(Math.random() * few.length)]; return { r, tag: 'Asked another way', again: true, lap: true }; }
  if (!pool.length) return null;
  const done = PLAY.filter(r => !r.retired && S.mine[r.rule_id]).length;
  if (false && !again && done < 3) { /* no warm-up in round 2: the new sleepers come first */
    const strong = pool.map(r => [r, stat(r)]).filter(x => x[1].conf === 'valid').sort((a, b) => b[1].agree * b[1].n - a[1].agree * a[1].n).slice(0, 4);
    const r = strong.length ? strong[Math.floor(Math.random() * strong.length)][0] : pool.find(r => r.rule_id === STARTERS[done]) || pool[0];
    return { r, tag: 'Warm-up' };
  }
  const need = { none: 100, split: 85, thin: 70, valid: 4 };
  let best = null, bestScore = -1, bestSt = null;
  for (const r of pool) { const st = stat(r, S.uid); const sc = need[st.conf] - (st.conf === 'thin' ? st.n * 10 : 0) + Math.random() * 12 + (r.own ? 10 : 0) + (r.care ? 14 : 0) + (r.pre && r.pre.src === 'est' ? 40 : 0); if (sc > bestScore) { bestScore = sc; best = r; bestSt = st; } }
  const tag = again ? 'Team is split · second look' : { none: 'New', thin: bestSt.n === 2 ? 'One more validates it' : 'Needs a second answer', split: 'Team disagrees. You decide', valid: 'Confirming' }[bestSt.conf];
  return { r: best, tag, again };
}

/* ---------- standalone database (used when the page is hosted outside Claude) ---------- */
const CFG = (window.TB_CONFIG && /^https:\/\//.test(window.TB_CONFIG.url || '') && window.TB_CONFIG.key) ? window.TB_CONFIG : null;
function remoteDb(cfg, secret) {
  const base = cfg.url.replace(/\/+$/, '') + '/rest/v1', hd = { apikey: cfg.key, Authorization: 'Bearer ' + cfg.key, 'Content-Type': 'application/json' };
  const fail = async res => { if (!res.ok) throw { code: res.status >= 500 || res.status === 429 ? 'unavailable' : 'invalid_argument', message: await res.text().catch(() => '') }; return res; };
  let listener = null, onErr = null, timer = 0, failed = 0, busy = false;
  async function poll() {
    if (busy) return; busy = true;
    clearTimeout(timer);
    try {
      const rows = await (await fail(await fetch(base + '/votes?select=id,name,a,u', { headers: hd, cache: 'no-store' }))).json();
      failed = 0;
      if (listener) listener({ docs: rows.map(r => ({ id: r.id, data: () => ({ name: r.name, a: r.a, u: r.u }) })), metadata: { fromCache: false } });
    } catch (e) { if (++failed === 3 && onErr && !S.first) onErr(e); }
    busy = false; clearTimeout(timer);
    timer = setTimeout(poll, document.hidden ? 30000 : 8000);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && listener) poll(); });
  return {
    doc: () => ({ set: async d => { await fail(await fetch(base + '/rpc/save_votes', { method: 'POST', headers: hd, body: JSON.stringify({ secret, player: d.name, answers: d.a }) })); } }),
    collection: () => ({ onSnapshot: (next, err) => { listener = next; onErr = err; poll(); } })
  };
}
async function deviceIdentity() {
  let secret = ls.get('tb-secret');
  if (typeof secret !== 'string' || secret.length < 32) { secret = [...crypto.getRandomValues(new Uint8Array(24))].map(b => b.toString(16).padStart(2, '0')).join(''); ls.set('tb-secret', secret); }
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(secret));
  return { secret, uid: [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('') };
}
function saveFile(filename, data) { const u = URL.createObjectURL(data instanceof Blob ? data : new Blob([data])); const a = h('a', { href: u, download: filename }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }

/* ---------- storage ---------- */
function meDoc() { return { name: S.name, a: S.mine, u: Date.now() }; }
function syncMe() { if (S.uid) S.team[S.uid] = { name: S.name, a: S.mine }; }
async function save() {
  syncMe();
  if (S.mode !== 'team') { ls.set('tb-tune2', { name: S.name, a: S.mine }); return; }
  if (S.saving) { S.dirty = true; return; }
  S.saving = true;
  do {
    S.dirty = false;
    try { await S.db.doc('votes/' + S.uid).set(meDoc()); }
    catch (e) {
      if (e && e.code === 'unavailable') { try { await new Promise(r => setTimeout(r, 800 + Math.random() * 800)); await S.db.doc('votes/' + S.uid).set(meDoc()); continue; } catch (e2) { e = e2; } }
      S.mode = 'local'; ls.set('tb-tune2', { name: S.name, a: S.mine });
      banner(LOCAL_MSG);
      break;
    }
  } while (S.dirty);
  S.saving = false;
}
const LOCAL_MSG = 'Your answers are saved on this device only. After a round, tap Send my answers.';
function myCode() { return 'TB1:' + btoa(unescape(encodeURIComponent(JSON.stringify({ name: S.name, a: S.mine })))); }
function sendBox() {
  if (S.mode !== 'local' || !Object.keys(S.mine).length) return null;
  const ta = h('textarea', { class: 'field', id: 'my-code', readonly: true, 'aria-label': 'Your answer code' }); ta.value = myCode();
  const msg = h('span', { role: 'status' });
  const copy = () => { const done = () => { msg.textContent = 'Copied. Paste it in a message to the game owner.'; }; try { navigator.clipboard.writeText(ta.value).then(done, () => { ta.select(); msg.textContent = 'Select all and copy it.'; }); } catch (e) { ta.select(); msg.textContent = 'Select all and copy it.'; } };
  return h('div', { class: 'reveal' }, h('h3', null, 'Send my answers'), h('p', null, 'Your answers are not reaching the team from this device. Copy this code and send it to the game owner.'), h('div', { class: 'row' }, ta, h('button', { class: 'btn', type: 'button', onclick: copy }, 'Copy code'), msg));
}
function banner(t) { const b = $('banner'); b.textContent = t || ''; b.hidden = !t; try { fit(); } catch (e) {} }
function ingest(docs) {
  const team = {};
  for (const d of docs) { const x = d.data() || {}; team[d.id] = { name: typeof x.name === 'string' ? x.name.slice(0, 40) : '', a: (x.a && typeof x.a === 'object') ? x.a : {} }; }
  if (S.uid) {
    const srv = team[S.uid];
    if (srv && !S.gotMine) { S.mine = Object.assign({}, srv.a, S.mine); if (!S.name) S.name = srv.name; }
    S.gotMine = true;
    if (S.name || Object.keys(S.mine).length) team[S.uid] = { name: S.name, a: S.mine };
  }
  S.team = team;
}
async function boot() {
  const use = n => (window.claude && window.claude.use) ? window.claude.use(n).catch(() => null) : Promise.resolve(null);
  let db = null, user = null, uid = null;
  if (CFG) { try { const me = await deviceIdentity(); uid = me.uid; db = remoteDb(CFG, me.secret); } catch (e) {} }
  else [db, user] = await Promise.all([use('db'), use('user')]);
  if (user) { try { uid = await user.id(); S.isOwner = !!(await user.isOwner()); } catch (e) {} }
  const local = ls.get('tb-tune2');
  if (!db) {
    S.mode = 'local'; if (local) { S.name = local.name || ''; S.mine = local.a || {}; }
    S.uid = 'me'; syncMe();
    banner(LOCAL_MSG);
    loaded(); return;
  }
  S.db = db; S.uid = uid;
  if (!uid) { S.mode = 'local'; if (local) { S.name = local.name || ''; S.mine = local.a || {}; } banner(LOCAL_MSG); }
  const timer = setTimeout(() => { if (!S.first) { $('pulse').textContent = 'The team answers cannot be reached yet'; if (S.mode === 'loading') { S.mode = 'team'; loaded(); } } }, 10000);
  db.collection('votes').onSnapshot(snap => {
    ingest(snap.docs);
    if (!snap.metadata.fromCache) { clearTimeout(timer); S.first = true; }
    if (S.mode === 'loading') { S.mode = 'team'; loaded(); } else live();
  }, () => { clearTimeout(timer); if (S.mode === 'loading') { S.mode = 'local'; loaded(); } banner(LOCAL_MSG); });
}
function loaded() { if (S.phase === 'intro') intro(); live(); }
let liveT = 0;
function live() { clearTimeout(liveT); liveT = setTimeout(() => { pulse(); if (!$('v-results').hidden) results(); }, 150); }

/* ---------- stage art ---------- */
const MATS = ['241 228 234', '242 193 78', '247 215 116', '247 169 128', '240 155 184', '227 166 214'], ALPH = [.34, .5, .68, .84];
const rnd = (a, b) => a + Math.random() * (b - a);
const cards = [];
for (let i = 0; i < ROUND; i++) $('pips').append(h('i'));
document.querySelectorAll('.stack').forEach((st, si) => { for (let k = 0; k < 4; k++) { const c = h('i', { class: 'card' }); st.append(c); cards.push(c); setCard(c, (si + k) % 6); } });
const TEAM_MATS = [5, 4, 0, 5];
function scene(team) { document.body.classList.toggle('team', team); cards.forEach((c, i) => setCard(c, team ? TEAM_MATS[i % 4] : (i + Math.floor(i / 4)) % 6)); }
function setCard(c, m) { c.style.setProperty('--bg', `rgb(${MATS[m == null ? Math.floor(rnd(0, 6)) : m]} / ${ALPH[Math.floor(rnd(0, 4))]})`); c.style.setProperty('--x', rnd(-8, 8).toFixed(1) + '%'); c.style.setProperty('--y', rnd(-7, 7).toFixed(1) + '%'); c.style.setProperty('--r', rnd(-3, 3).toFixed(1) + 'deg'); }
function shuffle() { for (let i = 0; i < 4; i++) setCard(cards[Math.floor(rnd(0, cards.length))]); const f = cards[Math.floor(rnd(0, cards.length))]; f.classList.remove('flip'); void f.offsetWidth; f.classList.add('flip'); }
function progressLine(p) {
  if (!p.total) return 'Sleep Fit is 0% tuned. Be the first.';
  return p.pct >= 100 ? 'Sleep Fit is fully tuned' : `Sleep Fit is ${p.pct}% tuned`;
}
function introStats() {
  const box = $('intro-stats'); if (!box) return;
  const sc = scores(), p = S.mode === 'loading' ? null : progress(), lead = sc[0];
  const bn = $('back-names');
  if (bn) { const names = S.name && !S.nameTry ? [] : sc.map(x => x.name).filter(n => n && n !== 'Someone').slice(0, 14); bn.hidden = !names.length;
    bn.replaceChildren(h('span', null, 'Coming back? Tap your name'), h('div', { class: 'chips' }, names.map(n => h('button', { type: 'button', onclick: () => S.pickName(n) }, n)))); }
  const t = (label, big, sub, cls) => h('div', { class: 'tile istat ' + (cls || '') }, h('span', { class: 'lab' }, label), h('b', null, big), h('span', null, sub));
  box.replaceChildren(
    t('Current leader', lead ? lead.name : 'Nobody yet', lead ? `${lead.pts} points` : 'The top spot is open', 'leadt'),
    t('Sleep Fit tuned', p ? p.pct + '%' : '\u2013', p ? 'Goal: 100%, fully tuned' : 'Loading', ''),
    t('Players', String(sc.length), p ? `${p.total} answers so far` : '', ''));
}
function pulse() {
  introStats();
  const inRound = S.session % ROUND, full = S.session > 0 && inRound === 0 && S.phase !== 'q';
  $('cnt').firstChild.nodeValue = String(S.phase === 'intro' ? 0 : full ? ROUND : inRound + (S.phase === 'q' ? 1 : 0));
  const filled = S.phase === 'intro' ? 0 : full ? ROUND : inRound;
  [...$('pips').children].forEach((e, i) => e.classList.toggle('on', i < filled));
  const sc0 = scores(), me = S.uid && sc0.find(x => x.me);
  $('rnd').textContent = `Round ${Math.floor((S.session - (full ? 1 : 0)) / ROUND) + 1}${me ? ` · ${me.pts} points` : ''}${me && sc0.length > 1 ? ` · #${sc0.indexOf(me) + 1} of ${sc0.length}` : ''}`;
  if (S.mode === 'loading') return;
  const p = progress();
  $('m-a').style.width = pc(p.ans / p.N) + '%'; $('m-v').style.width = (p.tuned * 100).toFixed(1) + '%';
  $('meter').setAttribute('aria-label', `Sleep Fit is ${p.pct}% tuned`);
  $('pulse').textContent = progressLine(p);
  { const sc = scores(); $('side-board').replaceChildren(...(sc.length ? boardRows(8) : [h('li', null, h('b', null, 'Nobody yet'), h('em', null, 'Be the first'), h('strong', null, '0'))])); }
}

/* ---------- sound and touch ---------- */
let AC = null, muted = ls.get('tb-mute') === true, acStuck = 0, acSince = 0;
/* Phones pause the audio engine (screen lock, a call, switching apps) and sometimes never give it back.
   Every tap asks for it again, and after a few taps with no luck a fresh engine replaces the broken one. */
function audio() {
  const make = () => { AC = new (window.AudioContext || window.webkitAudioContext)(); MG = FG = null; acStuck = 0; if (musT) musWire(); };
  if (!AC || AC.state === 'closed') make();
  if (AC.state !== 'running') {
    if (!acStuck) acSince = Date.now();
    if (++acStuck > 5 && Date.now() - acSince > 2500) { try { AC.close(); } catch (e) {} make(); }
    const p = AC.resume(); if (p && p.catch) p.catch(() => {});
  } else acStuck = 0;
  return AC;
}
const tidy = (o, ...ns) => { o.onended = () => { try { o.disconnect(); ns.forEach(n => n.disconnect()); } catch (e) {} }; };
function sfx(name) {
  if (muted) return;
  try {
    audio();
    const t = AC.currentTime + 0.01;
    const note = (f, at, len, vol) => { [[f, vol], [f * 2, vol * .22]].forEach(([fr, v]) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = fr; g.gain.setValueAtTime(0.0001, t + at); g.gain.exponentialRampToValueAtTime(v, t + at + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + at + len); o.connect(g).connect(AC.destination); o.start(t + at); o.stop(t + at + len + 0.05); tidy(o, g); }); };
    ({ tap: () => note(494, 0, .09, .05), skip: () => note(294, 0, .1, .035),
      pick: () => { note(392, 0, .2, .07); note(587, .08, .3, .07); },
      first: () => { note(392, 0, .2, .07); note(523, .08, .22, .07); note(784, .16, .4, .07); },
      valid: () => { note(523, 0, .2, .07); note(659, .09, .2, .07); note(784, .18, .22, .07); note(1047, .27, .6, .08); },
      round: () => { [262, 392, 523, 659].forEach((f, i) => note(f, i * .07, 1.4, .06)); note(1047, .42, 1.2, .05); } })[name]();
  } catch (e) {}
}
function buzz(p) { try { if (!muted && navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
function setSnd() { const b = $('snd'); b.setAttribute('aria-label', muted ? 'Sound effects are off' : 'Sound effects are on'); b.setAttribute('aria-pressed', muted ? 'false' : 'true'); }
$('snd').onclick = () => { muted = !muted; ls.set('tb-mute', muted); setSnd(); sfx('tap'); };
setSnd();

/* ---------- music: an original looping tune in a light, bouncy puzzle-game mood (marimba, plucked chords, a hopping bass). No audio files. ---------- */
var musicOn = ls.get('tb-music') !== false, MG = null, FG = null, musT = 0, musStep = 0, musNext = 0;
const hz = m => 440 * Math.pow(2, (m - 69) / 12), EIGHTH = 0.21;
const CHORDS = [[48, 4], [45, 3], [41, 4], [43, 4], [48, 4], [40, 3], [41, 4], [43, 4]];   /* root, third (4 major, 3 minor), one bar each */
const TUNE = [[76, 1], [79, 1], [84, 2], [79, 1], [76, 1], [79, 2], [81, 1], [76, 1], [81, 2], [84, 1], [81, 1], [76, 2], [77, 1], [81, 1], [84, 2], [81, 1], [77, 1], [81, 2], [79, 1], [83, 1], [86, 2], [83, 2], [79, 2],
  [84, 1], [79, 1], [76, 2], [79, 1], [84, 1], [88, 2], [83, 1], [79, 1], [76, 2], [79, 1], [83, 1], [79, 2], [81, 1], [84, 1], [89, 2], [84, 1], [81, 1], [77, 2], [79, 1], [83, 1], [86, 1], [91, 1], [86, 2], [0, 2]];
const TUNE_AT = {}; { let at = 0; TUNE.forEach(([m, d]) => { if (m) TUNE_AT[at] = [m, d]; at += d; }); }
function voice(type, f, t, peak, attack, len, vib, dest) {
  const o = AC.createOscillator(), gn = AC.createGain(); o.type = type; o.frequency.value = f;
  if (vib) { const l = AC.createOscillator(), lg = AC.createGain(); l.frequency.value = 5.2; lg.gain.value = f * .006; l.connect(lg).connect(o.frequency); l.start(t + .15); l.stop(t + len + .3); tidy(l, lg); }
  gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(peak, t + attack);
  if (vib) { gn.gain.setValueAtTime(peak, t + Math.max(attack, len - .12)); gn.gain.exponentialRampToValueAtTime(0.0001, t + len + .18); } else gn.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(gn).connect(dest || MG); o.start(t); o.stop(t + len + .3); tidy(o, gn);
}
function musTick() {
  if (!musicOn || !AC || !MG || document.hidden || AC.state !== 'running') return;
  /* if the page was busy and the tune fell behind, skip the missed notes instead of playing them all at once */
  if (musNext < AC.currentTime + .02) { const miss = Math.ceil((AC.currentTime + .08 - musNext) / EIGHTH); musStep += miss; musNext += miss * EIGHTH; }
  while (musNext < AC.currentTime + 0.7) {
    const bar = Math.floor(musStep / 8) % 8, i = musStep % 8, [root, third] = CHORDS[bar], t = musNext;
    if (i === 0 || i === 4) voice('triangle', hz(root + (i ? 7 : 0)), t, .09, .006, .26);                       /* hopping bass */
    if (i === 2 || i === 6) { voice('sine', hz(root + 12 + third), t, .028, .004, .16); voice('sine', hz(root + 19), t, .028, .004, .16); }   /* off-beat pluck */
    const m = TUNE_AT[musStep % 64]; if (m) { const f = hz(m[0]); voice('sine', f, t, .075, .004, .22 + m[1] * .12); voice('sine', f * 4, t, .012, .002, .07); }   /* marimba */
    musStep++; musNext += EIGHTH;
  }
}
function musStart() {
  if (!musicOn) return;
  try {
    audio();
    if (!MG) { MG = AC.createGain(); MG.gain.value = 0.0001; MG.connect(AC.destination); }
    MG.gain.cancelScheduledValues(AC.currentTime); MG.gain.setTargetAtTime(.55, AC.currentTime, .4);
    if (!musT) { musNext = AC.currentTime + .15; musT = setInterval(musTick, 120); }
  } catch (e) {}
}
function musWire() { MG = AC.createGain(); MG.gain.value = .55; MG.connect(AC.destination); musNext = AC.currentTime + .15; }
/* the celebration at the end of a round: the loop steps aside for a short fanfare, then starts again from the top */
function celebrate() {
  if (!musicOn || !AC || !MG || !musT || AC.state !== 'running') return false;
  try {
    const t0 = AC.currentTime + .05, s = .13, LEN = 3.1;
    if (!FG) { FG = AC.createGain(); FG.gain.value = .6; FG.connect(AC.destination); }
    MG.gain.cancelScheduledValues(t0); MG.gain.setTargetAtTime(0.0001, AC.currentTime, .04); MG.gain.setTargetAtTime(.55, t0 + LEN, .25);
    musStep = 0; musNext = t0 + LEN;
    const mar = (m, at, len, pk) => { const f = hz(m); voice('sine', f, t0 + at, pk || .08, .004, len, false, FG); voice('sine', f * 4, t0 + at, .012, .002, .07, false, FG); };
    [72, 76, 79, 84, 79, 84, 88].forEach((m, i) => mar(m, i * s, .3));                 /* run up */
    [[81, 7], [84, 8], [89, 9]].forEach(([m, i]) => mar(m, i * s, .35));              /* lift */
    [[83, 11], [86, 12], [91, 13]].forEach(([m, i]) => mar(m, i * s, .35));
    const end = 15 * s; [84, 88, 91, 96].forEach(m => mar(m, end, 1.3, .06));         /* landing chord */
    [96, 100, 103, 108].forEach((m, i) => mar(m, end + .12 + i * .09, .5, .035));     /* sparkle */
    [[48, 0], [53, 7], [55, 11], [48, 15]].forEach(([m, i]) => voice('triangle', hz(m), t0 + i * s, .1, .006, i === 15 ? 1.2 : .4, false, FG));
    return true;
  } catch (e) { return false; }
}
function musStop() { clearInterval(musT); musT = 0; if (MG && AC) MG.gain.setTargetAtTime(0.0001, AC.currentTime, .15); }
function setMus() { const b = $('mus'); b.setAttribute('aria-label', musicOn ? 'Music is on' : 'Music is off'); b.setAttribute('aria-pressed', musicOn ? 'true' : 'false'); }
$('mus').onclick = () => { musicOn = !musicOn; ls.set('tb-music', musicOn); setMus(); musicOn ? musStart() : musStop(); };
setMus();
/* Only a finished tap (not the first touch) may start sound on phones, so every kind of tap or key wakes it.
   The phone's silent switch still mutes the game, like any other game. */
function wake() { if (!musicOn && muted) return; try { if (musicOn && !musT) musStart(); else if (AC && AC.state !== 'running') audio(); } catch (e) {} }
['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'].forEach(ev => addEventListener(ev, wake, { passive: true, capture: true }));
document.addEventListener('visibilitychange', () => { if (!AC || !musT || !MG) return; if (!document.hidden && AC.state !== 'running') { const p = AC.resume(); if (p && p.catch) p.catch(() => {}); } if (document.hidden) MG.gain.setTargetAtTime(0.0001, AC.currentTime, .1); else { musNext = Math.max(musNext, AC.currentTime + .1); MG.gain.setTargetAtTime(.55, AC.currentTime, .4); } });
/* the score pop-up floats just under the header bar, so it is never hidden by it, wherever the page is scrolled */
function pop(text) { const e = h('div', { class: 'pop', 'aria-hidden': 'true' }, text); const z = +document.documentElement.style.zoom || 1, bn = $('banner'), edge = Math.max(document.querySelector('.top').getBoundingClientRect().bottom, bn.hidden ? 0 : bn.getBoundingClientRect().bottom); e.style.top = (Math.max(0, edge) / z + 13) + 'px'; document.body.append(e); setTimeout(() => e.remove(), 1400); const c = $('cnt'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
function countUp(el, to) { const t0 = performance.now(), dur = 900; if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.firstChild.nodeValue = String(to); return; } (function f(now) { const k = Math.min(1, (now - t0) / dur); el.firstChild.nodeValue = String(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(f); })(t0); }

/* ---------- play views ---------- */
const panel = $('panel');
const WIDE = matchMedia('(min-width: 1080px)');
/* big screens: the whole game is drawn on one canvas (1440 by 860) and scaled to the window, so every screen fits without scrolling
   on a small laptop and fills a 32 inch display. Phones and tablets keep their natural size. */
function fit() {
  const R = document.documentElement, on = innerWidth >= 1080, z = on ? Math.max(.62, Math.min(2.4, innerWidth / 1440, innerHeight / 860)) : 1;
  R.style.zoom = on ? String(z) : ''; R.classList.toggle('fit', on);
  const top = document.querySelector('main').offsetTop, tabs = document.querySelector('.tabs'), th = tabs && getComputedStyle(tabs).display !== 'none' ? innerHeight - tabs.getBoundingClientRect().top + 6 : 0;
  R.style.setProperty('--P', Math.floor(innerHeight / z - top - th) + 'px');
}
addEventListener('resize', fit); fit(); setTimeout(fit, 300);
function who(el) { const w = $('stage-who'); if (el ? w.firstChild !== el : w.firstChild) w.replaceChildren(...(el ? [el] : [])); }
WIDE.addEventListener('change', () => { if (S.cur && (S.phase === 'q' || S.phase === 'reveal')) { show.keep = true; renderQ(); } });
function show(...kids) { if (!show.who) who(null); show.who = false; $('v-play').classList.toggle('is-round', S.phase === 'round'); panel.classList.toggle('still', !!show.keep); show.keep = false; panel.replaceChildren(...kids.flat(3).filter(Boolean)); }
/* start screen: a row of sample questions being answered, one tap after another */
const DEMO = [['Leila sleeps on the back.', ['Plush', 'Medium', 'Firm']], ['Arjun has arthritis in a shoulder.', ['Plush', 'Medium', 'Firm']], ['Kate sleeps on the side.', ['Medium', 'Firm', 'Extra Firm']], ['Nia sleeps on the stomach.', ['Plush', 'Medium', 'Firm']]];
function demoRun(root) {
  const cards = [...root.children], press = (c, k) => { const ch = [...c.querySelectorAll('.dchips span')]; ch.forEach((x, i) => x.classList.toggle('on', i === k % ch.length)); };
  cards.forEach((c, i) => press(c, i + 1));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let n = 0; clearInterval(demoRun.t);
  demoRun.t = setInterval(() => { if (!root.isConnected) return clearInterval(demoRun.t); if (document.hidden) return;
    const c = cards[n % cards.length], k = n + Math.floor(n / cards.length); n++;
    c.querySelectorAll('.on').forEach(x => x.classList.remove('on')); c.classList.remove('hit');
    setTimeout(() => { if (!root.isConnected) return; press(c, k); void c.offsetWidth; c.classList.add('hit'); }, 380); }, 1300);
}
function intro() {
  S.phase = 'intro';
  const LV = LIVE_R(), done = LV.filter(r => S.mine[r.rule_id]).length, old1 = PLAY.filter(r => r.archived && S.mine[r.rule_id]).length, back = !!S.name && (done > 0 || old1 > 0);
  const old = $('player-name'), typing = old && document.activeElement === old;
  const inp = h('input', { class: 'field', id: 'player-name', type: 'text', maxlength: '24', placeholder: 'Your first name', autocomplete: 'given-name', 'aria-label': 'Your first name', value: (old && old.value) || S.name || '' });
  const taken = v => Object.keys(S.team).some(uid => uid !== S.uid && norm(S.team[uid].name) === norm(v));
  /* a name can only be typed once. Coming back means tapping it in the list; a new player needs a name nobody has. */
  const go = fromList => { const v = inp.value.trim().slice(0, 24); if (!v) { inp.focus(); return; }
    if (fromList !== true && norm(v) !== norm(S.name) && taken(v)) { const m = $('name-msg'); m.textContent = `${v} is already playing. If that is you, tap your name below. If not, add something, like a last initial.`; m.hidden = false; S.nameTry = v; introStats(); inp.focus(); inp.select(); return; }
    S.name = v; adopt(); sfx('pick'); save(); next(); };
  S.pickName = n => { inp.value = n; go(true); };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  S.nameTry = null;
  const chip = t => h('span', null, t);
  $('v-play').classList.add('is-intro');
  const demo = h('div', { class: 'demo', 'aria-hidden': 'true' }, DEMO.map(([q, opts], i) => h('div', { class: 'dq', style: `--r:${[-2, 1.5, -1, 2][i]}deg` }, h('b', null, q), h('div', { class: 'dchips' }, opts.map(chip)), h('strong', { class: 'dplus' }, '+' + [15, 12, 10, 15][i]))));
  show(h('div', { class: 'intro' }, demo,
      h('div', { class: 'intro-copy' },
        h('div', { class: 'intro-title' }, h('p', { class: 'eyebrow' }, 'Sleep Fit Tune-Up · Round 2'),
          h('h1', { class: 'big xl' }, back ? `Welcome back, ${S.name}.` : 'Fit the bed to the sleeper.')),
        h('div', { class: 'intro-go' },
          h('p', { class: 'lead' }, back ? (done ? `Round 2: ${done} of ${LV.length} answered. Pick up where the team needs you.` : `Round 2 is new: 13 sleepers with their sleep stats. Your ${old1} round 1 answers are archived, not lost.`) : 'Meet a sleeper, see their sleep stats, build their bed. 20 screens a round.'),
          h('div', { class: 'row' }, inp, h('button', { class: 'btn', type: 'button', onclick: () => go() }, back ? 'Keep going' : 'Start')),
          h('p', { class: 'name-msg', id: 'name-msg', role: 'alert', hidden: true }),
          back ? h('button', { class: 'link q', type: 'button', onclick: () => myAnswers() }, 'Review or change my answers') : null,
          h('div', { class: 'back-names', id: 'back-names', hidden: true }),
          h('div', { class: 'intro-stats', id: 'intro-stats' }))),
      h('div', { class: 'lineup', 'aria-hidden': 'true' }, [['-6%', '-40%', 5, .5], ['30%', '-10%', 4, .5], ['62%', '-34%', 3, .5], ['84%', '6%', 2, .45]].map(([l, t, m, a], i) => h('i', { class: 'g', style: `left:${l};top:${t};--r:${[-3, 2, -2, 3][i]}deg;background-color:rgb(${MATS[m]} / ${a})` })),
        LINEUP.map(id => h('span', null, h('img', { src: `img/${id}.webp`, alt: '', style: `height:${(tallIn(id) / 75 * 100).toFixed(1)}%` }))))));
  demoRun(demo);
  if (typing) { panel.classList.add('still'); inp.focus(); }
  pulse();
}
function valuePhrase(r) {
  const v = r.current_value, u = r.unit, pct = x => Math.round(Math.abs(x) / r.step * 100);
  if (u === 'score points') return `${fmt(v)} score points, about ${pct(v)}% of one feel step`;
  if (u.startsWith('score points across')) return `${fmt(v)} score points from the narrowest to the widest sleeper, so about ${fmt(v / 2 / r.step)} feel steps from average to the far end`;
  if (u.startsWith('score points per BMI')) return `${fmt(v)} per BMI point, so about ${pct(v * 10)}% of a feel step for this sleeper`;
  if (u.startsWith('times')) return `${fmt(v)} times the load of back sleeping`;
  if (u.startsWith('share of body weight')) return `${fmt(v * 100)} points of body weight${u.includes('base') ? ' (' + u.split('(')[1] : ''}`;
  if (u.startsWith('penalty')) return `${fmt(v)} ${u}`;
  if (u.startsWith('allowed alignment')) return `${fmt(v)} allowed error. Lower is stricter${u.includes('normally') ? '; normal is 0.30' : ''}`;
  if (u.startsWith('meters')) return `${fmt(v * 1000)} mm across the full range`;
  if (u.startsWith('share of the default')) return `${v > 0 ? '+' : ''}${fmt(v * 100)}% of the default weight`;
  return `${fmt(v)} ${u}`;
}
const whole = r => ['All zones', 'Whole side', 'Whole bed'].includes(r.zone);
const careZone = r => r.zone === 'All zones' ? 'every zone' : `the ${(ZONE_NAME[r.zone] || r.zone).toLowerCase()} (${r.zone.toLowerCase()})`;
/* care questions are answered as a firmness level for one zone's block. The five levels map onto the same stored answers as softer / keep / firmer
   (a full step, half a step), so saved answers read the same. */
function careLevels(r) {
  const sup = r.layer === 'Support', L = sup ? ['Medium', 'Firm', 'Extra Firm'] : ['Plush', 'Medium', 'Firm'];
  return [[L[0], 'softer', 2], [`Between ${L[0]} and ${L[1]}`, 'softer', 1], [L[1], 'same', null], [`Between ${L[1]} and ${L[2]}`, 'firmer', 1], [L[2], 'firmer', 2]];
}
/* care and which-bed questions: the experts' build call, never medical advice */
const careNote = r => r.care ? h('p', { class: 'gen' }, h('b', null, r.rule_id.startsWith('BED') ? 'Which bed to suggest.' : `A care question for ${careZone(r)}.`), r.rule_id.startsWith('BED') ? ' Natural (natural latex foam, quilted wool top), Performance (memory foam) or Hybrid (' + HYB + '), all on the butterfly coil. Any block can still be swapped.' : ` Each zone is its own block, so only this zone changes. Pick the firmness you would build there. Your call as a bed builder, not medical advice. Assume ${r.who} sleeps in all positions.`) : null;
function placeWords(r) {
  const who = r.who + '\u2019s', support = r.layer === 'Support', both = r.layer.startsWith('Comfort and s');
  if (whole(r)) return both ? `${who} whole side of the bed` : `${support ? 'the support' : 'the top layer'} across ${who} whole side`;
  return `${both ? 'the bed' : support ? 'the support' : 'the top layer'} under ${who} ${r.zone.toLowerCase()}`;
}
const layerHint = r => r.layer === 'Support' ? 'The support is the coils or core underneath.' : r.layer.startsWith('Comfort and s') ? 'Top layer and support together.' : 'The top layer is the comfort layer you feel first.';
const lower1 = t => t.charAt(0).toLowerCase() + t.slice(1);
function next() {
  if (S.ptsAt == null) { const me0 = scores().find(x => x.me); S.ptsAt = me0 ? me0.pts : 0; }
  const p = pick();
  if (!p) return allDone();
  /* rapid fire, to keep it light (Patrick, 2 Dec): a body type in a sleeping position is asked as one bed, three zones on one screen,
     whenever none of its zones has been answered or skipped yet. Care needs are asked the same way: one need, a zone per row. */
  const fresh = list => list.every(x => !x.retired && !S.mine[x.rule_id] && !S.skipped.has(x.rule_id));
  if (p.r.kind === 'pair' && !p.again && !p.lap) { const sib = RULES.filter(x => x.pre === p.r.pre); if (fresh(sib)) { p.bed = sib; p.r = sib[0]; p.tag = 'Rapid fire · the whole bed'; } }
  if (p.r.care && p.r.kind === 'feel' && !p.again && !p.lap) { const g = CARE_GROUPS.find(g => g.ids.includes(p.r.rule_id)); if (g && fresh(g.rules)) { p.grp = g; p.r = g.rules[0]; p.tag = 'Rapid fire · zone by zone'; } }
  const seen = ls.get('tb-seen') || {}; p.va = seen[p.r.rule_id] || 0;
  S.phase = 'q'; S.cur = p; p.pend = null; $('v-play').classList.remove('is-intro');
  renderQ(); pulse(); window.scrollTo({ top: 0 });
}
function renderQ() {
  const { r, tag, pend } = S.cur, built = r.status === 'Built', generic = GENERIC.has(r.answer);
  const lock = S.phase === 'reveal', mineV = lock ? S.mine[r.rule_id] : null, picked = lock ? mineV.c : pend;
  const opt = (c, title, sub, fn, on) => h('button', { class: 'opt', type: 'button', 'aria-pressed': on ? 'true' : 'false', disabled: lock, onclick: fn }, h('b', null, title), sub ? h('span', null, sub) : null);
  const choose = c => () => { if (S.phase !== 'q') return; S.cur.pend = c; sfx('tap'); buzz(8); renderQ(); const f = panel.querySelector('.quad .opt, .sizes .opt'); if (f) f.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  const sizes = (list, cls) => h('div', { class: cls + ' sizes' }, list.map((z, i) => opt(i, z[0], z[1], () => answer(S.cur.pend, i), lock && mineV.s === i)));
  let top, ask, sub = null, body, mid = null;
  const va = S.cur.va || 0;
  if (S.cur.grp) {
    const g = S.cur.grp, rs = g.rules, find = (q, m) => careLevels(q).findIndex(x => x[1] === m.c && (x[2] == null || x[2] === m.s));
    const qg = lock ? rs.map(q => find(q, S.mine[q.rule_id])) : (S.cur.qg || (S.cur.qg = rs.map(() => null)));
    const n = qg.filter(x => x != null).length, set = (i, x) => e => { if (S.phase !== 'q') return; S.cur.qg[i] = x; sfx('tap'); buzz(8);
      const row = e && e.currentTarget && e.currentTarget.parentNode, done = $('bed-done'); if (!row || !done) return renderQ();
      [...row.children].forEach((b, k) => b.setAttribute('aria-pressed', k === x ? 'true' : 'false'));
      const k = S.cur.qg.filter(v => v != null).length; done.disabled = k < rs.length; done.textContent = k < rs.length ? `${k} of ${rs.length} picked` : 'Lock it in'; };
    top = [h('h1', { class: 'big sm' }, g.head(r.who)), h('p', { class: 'gen' }, h('b', null, 'Zone by zone.'), ` Each row is one place it could show up. Set the firmness of that zone’s block only; the rest of the bed stays as the answers built it. Your call as a bed builder, not medical advice.`)];
    ask = `Where it shows up, how would you set that zone?`;
    sub = 'Today that zone is Medium on top, Firm support.';
    body = [rs.map((q, i) => { const sup = q.layer === 'Support', lv = careLevels(q), zw = q.zone === 'All zones' ? 'Every zone' : (ZONE_NAME[q.zone] || q.zone);
        return h('div', { class: 'zone crow' }, h('h2', { class: 'zname' }, g.rows[i], h('span', null, `${zw}, ${sup ? 'support' : 'top layer'}`)),
          h('div', { class: 'quint' }, lv.map((x, k) => { const b = opt('g' + i + k, x[0].startsWith('Between') ? 'Between' : x[0], '', set(i, k), qg[i] === k); b.setAttribute('aria-label', x[0]); return b; }))); }),
      lock ? null : h('button', { class: 'btn', type: 'button', id: 'bed-done', disabled: n < rs.length, onclick: answerGroup }, n < rs.length ? `${n} of ${rs.length} picked` : 'Lock it in')];
  } else
  if (S.cur.bed) {
    const pre = r.pre, who = r.who, pos = r.pos.toLowerCase(), bed = S.cur.bed;
    const qb = lock ? bed.map(x => [+S.mine[x.rule_id].c[1], +S.mine[x.rule_id].c[2]]) : (S.cur.qb || (S.cur.qb = [[null, null], [null, null], [null, null]]));
    const n = qb.flat().filter(x => x != null).length, set = (z, L, x) => e => { if (S.phase !== 'q') return; sfx('tap'); buzz(8);
      /* the first pick in a layer fills all three zones, then any zone can be changed on its own */
      if (S.cur.qb.every(q => q[L] == null)) { S.cur.qb.forEach(q => { q[L] = x; }); return renderQ(); }
      S.cur.qb[z][L] = x;
      const row = e && e.currentTarget && e.currentTarget.parentNode, done = $('bed-done'); if (!row || !done) return renderQ();
      [...row.children].forEach((b, i) => b.setAttribute('aria-pressed', i === x ? 'true' : 'false'));
      const k = S.cur.qb.flat().filter(v => v != null).length; done.disabled = k < 6; done.textContent = k < 6 ? `${k} of 6 picked` : 'Lock it in'; };
    top = [h('h1', { class: 'big sm' }, `${who} sleeps on the ${pos}.`), pre.sits ? h('ul', { class: 'stats' },
      [['Height', pre.example_size.split(',')[0]], ['Weight', pre.weight + ' lb'], ['Weight sits', SITS[pre.sits] || pre.sits], ['Position', pre.usual_position === 'Yes' ? `${pre.sleep_position}, most nights` : `${pre.sleep_position} (usually ${(PRESETS2.find(x => x.body_type === pre.body_type && x.usual_position === 'Yes') || pre).sleep_position.toLowerCase()})`]]
        .map(([k, v]) => h('li', null, h('span', null, k), h('b', null, v)))) : null];
    ask = [`Build ${who}’s side of the bed`, `Set up the whole bed for ${who}`, `What would you put under ${who}?`][va % 3];
    sub = `Each zone is its own block. Your first pick fills all three zones; then change any zone that should differ.`;
    body = [[0, 1].map(L => h('div', { class: 'zone' }, h('h2', { class: 'zname' }, L ? 'Support' : 'Top layer', h('span', null, L ? 'the coils underneath' : 'the comfort layer you feel first')),
        ZONES.map((zn, z) => h('div', { class: 'bedrow' }, h('em', null, zn[3], h('small', null, zn[2])), h('div', { class: 'trio tight' }, LAYERS[L].map((f, x) => opt('b' + z + L + x, f, '', set(z, L, x), qb[z][L] === x))))))),
      lock ? null : h('button', { class: 'btn', type: 'button', id: 'bed-done', disabled: n < 6, onclick: answerBed }, n < 6 ? `${n} of 6 picked` : 'Lock it in')];
  } else
  if (r.kind === 'pair') {
    const pre = r.pre, who = r.who, pos = r.pos.toLowerCase(), size = pre.example_size, bt = pre.body_type, low = bt[0].toLowerCase() + bt.slice(1);
    const qc = lock ? +mineV.c[1] : S.cur.qc, qs = lock ? +mineV.c[2] : S.cur.qs;
    const set = (k, x) => () => { if (S.phase !== 'q') return; S.cur[k] = x; sfx('tap'); buzz(8); if (S.cur.qc != null && S.cur.qs != null) answer('p' + S.cur.qc + S.cur.qs); else renderQ(); };
    top = [[h('h1', { class: 'big sm' }, `${who} sleeps on the ${pos}.`)],
      [h('p', { class: 'eyebrow' }, `Meet ${who}`), h('h1', { class: 'big sm' }, `${who} is a ${pos} sleeper.`)],
      [h('h1', { class: 'big sm' }, `Tonight ${who} sleeps on the ${pos}.`)]][va % 3];
    ask = [`${zoneFull(r.zone)}: what goes there?`, `Build the ${zoneFull(r.zone).toLowerCase()}`, `What would you put in the ${zoneFull(r.zone).toLowerCase()}?`][(va + (va > 2 ? 1 : 0)) % 3];
    body = [h('h2', { class: 'ask solo' }, 'Top layer'), h('div', { class: 'trio tight' }, COMFORT.map((f, x) => opt('c' + x, f, '', set('qc', x), qc === x))),
      h('h2', { class: 'ask solo' }, 'Support'), h('div', { class: 'trio tight' }, SUPPORT.map((f, x) => opt('s' + x, f, '', set('qs', x), qs === x)))];
  } else
  if (r.kind === 'feel' || r.kind === 'pull') {
    const preset = r.p, sized = lock ? mineV.s != null : (pend && pend !== 'same' && pend !== 'no' && !r.fixed);
    /* the starting bed in one short line: what an average back sleeper gets (Medium on top, Firm underneath) */
    const zoneW = whole(r) ? 'Whole side' : zoneFull(r.zone), gen = () => r.general ? h('p', { class: 'gen' }, h('b', null, 'A general build question.'), ` Not about one sleep position: assume ${r.who} sleeps in all positions, side, back and stomach.`) : null,
      mk = () => r.kind === 'feel' ? [gen(), careNote(r), h('p', { class: 'fact' }, `${zoneW} now: Medium top layer on Firm support`)] : null, avg = [mk(), mk(), mk()];
    top = preset
      ? [[h('h1', { class: 'big sm' }, `${r.who} ${preset[1]}.`), avg[0]],
         [h('p', { class: 'eyebrow' }, `Meet ${r.who}`), h('h1', { class: 'big sm' }, `${r.who} ${preset[1]}.`), avg[1]],
         [h('h1', { class: 'big sm' }, `Picture this: ${r.who} ${preset[1]}.`), avg[2]]][va % 3]
      : r.al ? [h('p', { class: 'kicker' }, 'For every sleeper'), h('h1', { class: 'big sm' }, r.al.head)]
      : [h('p', { class: 'kicker' }, `We ask ${r.who}:`), h('h1', { class: 'big sm' }, r.question), h('p', { class: 'ansline' }, `${r.who} says: `, h('b', null, `\u201C${r.answer}\u201D`))];
    if (r.kind === 'feel' && r.care) {
      const sup = r.layer === 'Support', lv = careLevels(r), on = lock ? lv.findIndex(x => x[1] === mineV.c && (x[2] == null ? true : x[2] === mineV.s)) : -1;
      ask = `${r.zone === 'All zones' ? 'In every zone' : (ZONE_NAME[r.zone] || r.zone) + ' (' + r.zone.toLowerCase() + ')'}, the ${sup ? 'support' : 'top layer'} should be`;
      body = [h('div', { class: 'quad levels' }, lv.map((x, i) => opt('l' + i, x[0], x[1] === 'same' ? 'Keep it' : '', () => answer(x[1], x[2] == null ? undefined : x[2]), on === i)))];
    } else
    if (r.kind === 'feel') {
      const both = r.layer.startsWith('Comfort and s'), sup = r.layer === 'Support', base = sup ? 'Firm' : 'Medium', what = both ? 'The bed there' : sup ? 'The support' : 'The top layer';
      ask = [`${what} should be`, `${what}: what would you do?`, `Would you change ${what.toLowerCase()}?`][(va + (va > 2 ? 1 : 0)) % 3];
      sub = null;
      const keepLabel = both ? 'Keep both' : `Keep ${base}`;
      const d = c => r.fixed ? () => answer(c) : c === 'same' ? () => answer('same') : choose(c);
      body = [h('div', { class: 'trio' }, opt('softer', 'Softer', '', d('softer'), picked === 'softer'), opt('same', keepLabel, '', d('same'), picked === 'same'), opt('firmer', 'Firmer', '', d('firmer'), picked === 'firmer')),
        sized ? [h('h2', { class: 'ask solo' }, `How much ${picked}?`), sizes(feelSizes(picked, both, sup, lock && mineV.s === 3), lock && mineV.s === 3 ? 'quad' : 'quad three')] : null];
    } else {
      ask = r.al ? r.al.ask(r.who) : r.effect.startsWith('Adds weight toward ') ? `Should that push ${r.who}\u2019s bed toward ${r.effect.slice(19)}?` : `Because of that, should we: ${lower1(r.effect)}?`; sub = r.al ? r.al.sub : r.plain_explanation;
      body = [h('div', { class: 'duo' }, opt('yes', 'Yes', '', choose('yes'), picked === 'yes'), opt('no', 'No', '', () => answer('no'), picked === 'no')),
        sized ? [h('h2', { class: 'ask solo' }, r.al ? (r.al.how || 'How much?') : 'How hard?'), sizes(r.al ? ALIGN_SIZES : PULL_SIZES, 'trio')] : null];
    }
  } else {
    const rule = r.say || (generic ? `${r.question.replace(/^Applies to /, '').replace(/^./, c => c.toUpperCase())}: ${lower1(r.effect)}.` : `If someone answers \u201C${r.answer}\u201D to \u201C${r.question}\u201D: ${lower1(r.effect)}.`);
    const aq = AQ[r.rule_id];
    top = aq ? [h('h1', { class: 'big sm' }, aq[0](r.who)), careNote(r)] : [h('p', { class: 'kicker' }, built ? 'A rule in the bed today' : 'A proposed rule'), h('h1', { class: 'big sm' }, rule.replace(/\.\.$/, '.')), h('p', { class: 'reason' }, r.plain_explanation)];
    if (r.kind === 'tune') {
      const tol = r.unit.startsWith('allowed alignment');
      ask = 'Is that the right size?';
      body = h('div', { class: 'duo' }, opt('less', tol ? 'Stricter' : 'Turn it down', 'Toward ' + fmt(scaled(r, .5)), () => answer('less'), picked === 'less'), opt('more', tol ? 'Looser' : 'Turn it up', 'Toward ' + fmt(scaled(r, 1.5)), () => answer('more'), picked === 'more'));
      mid = h('button', { class: 'link', type: 'button', 'aria-pressed': picked === 'right' ? 'true' : 'false', disabled: lock, onclick: () => answer('right') }, `It\u2019s right at ${fmt(r.current_value)}`);
    } else {
      ask = aq ? aq[1] : built ? 'Do you agree with this rule?' : 'Should this become a rule?';
      body = h('div', { class: 'duo' }, opt('keep', 'Yes', aq ? '' : built ? 'Keep it' : 'Add it', () => answer('keep'), picked === 'keep'), opt('drop', 'No', aq ? '' : built ? 'Drop it' : 'Leave it out', () => answer('drop'), picked === 'drop'));
    }
  }
  show.keep = !!S.cur.drawn; S.cur.drawn = true;
  const art = artFor(r), onStage = WIDE.matches && !!art; who(onStage ? art : null); show.who = true;
  show(h('span', { class: 'why-tag' }, tag), h('div', { class: 'qhead' }, onStage ? null : art, h('div', { class: 'qcard' }, top, h('h2', { class: 'ask' }, ask), sub ? h('p', { class: 'kicker' }, sub) : null)), body,
    h('div', { class: 'mid' }, mid, lock ? null : h('button', { class: 'link q', type: 'button', onclick: skip }, 'Not sure, skip')),
    lock ? (S.cur.bed || S.cur.grp ? bedReveal() : revealBox(r)) : null);
  if (lock) { const b = $('next-btn'); if (b) { b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }
}
function revealBox(r) {
  const mineV = S.mine[r.rule_id], others = stat(r, S.uid), all = stat(r);
  const same = others.vs.filter(v => v.c === mineV.c).length;
  const head = S.cur.redo === 'fixed' ? 'Your answer is updated.' : S.cur.redo ? (S.cur.redo === 'same' ? (mineV.k ? 'Consistent with last time. +5' : 'Consistent with last time.') : 'You changed your mind. Your new answer counts.') : S.cur.justValid ? `Settled. You locked it in. +${S.cur.pts}` : !others.n ? 'First answer. +15' : same === others.n ? (others.n === 1 ? 'Your teammate said the same.' : `All ${others.n} teammates said the same.`) : same === 0 ? `You stand alone. None of ${others.n} agreed.` : `${same} of ${others.n} teammates said the same.`;
  const hasDraft = r.kind === 'feel' && r.status === 'Built' && !r.fixed;
  const now = all.keep != null ? `Team: ${breakdown(r, all)}` : `Team: ${teamText(r, all)}` + (hasDraft ? ` · draft: ${fmt(r.current_value)}` : '');
  const status = all.conf === 'valid' ? 'The team agrees. This one is settled.' : all.conf === 'split' ? 'The team is divided on this one, so it will keep coming up.' : 'More teammates need to weigh in before it is settled.';
  const note = h('input', { class: 'field', id: 'note-' + r.rule_id, type: 'text', maxlength: '200', placeholder: 'Your note for the team', 'aria-label': 'Note for the team', value: mineV.n || '', hidden: !mineV.n });
  const add = h('button', { class: 'link q', type: 'button', hidden: !!mineV.n, onclick: () => { note.hidden = false; add.hidden = true; note.focus(); } }, 'Add a note (+2)');
  const go = () => { const t = note.value.trim(); if (t !== (mineV.n || '')) { mineV.n = t; save(); } S.cur.back ? myAnswers() : (S.session % ROUND === 0 && S.session > 0) ? roundEnd() : next(); };
  const redo = h('button', { class: 'link q', type: 'button', onclick: () => { S.cur.fix = true; S.cur.pend = null; S.cur.qc = S.cur.qs = null; S.phase = 'q'; renderQ(); } }, 'Change my answer');
  note.addEventListener('keydown', e => { if (e.key === 'Enter') { e.stopPropagation(); go(); } });
  return h('div', { class: 'reveal', role: 'status' }, h('h3', null, head), h('p', null, status), h('div', { class: 'row' }, note, h('button', { class: 'btn', type: 'button', id: 'next-btn', onclick: go }, S.cur.back ? 'Back to my answers' : 'Next')), h('div', { class: 'row links' }, add, redo));
}
function answer(c, s, v) {
  if (S.phase !== 'q') return;
  const r = S.cur.r, rec = { c, t: Date.now() };
  if (s != null) rec.s = s;
  if (v) rec.v = v.slice();
  if (!cleanVote(r, rec)) return;
  if (S.cur.again) S.revisited.add(r.rule_id);
  if (S.cur.lap) S.relap.add(r.rule_id);
  const was = S.mine[r.rule_id], fix = !!S.cur.fix; S.cur.redo = fix && was ? 'fixed' : was ? (was.c === c && (was.s == null ? null : was.s) === (s == null ? null : s) && String(was.v || '') === String(v || '') ? 'same' : 'changed') : null;
  if (was && was.n) rec.n = was.n;
  { const seen = ls.get('tb-seen') || {}; seen[r.rule_id] = (seen[r.rule_id] || 0) + 1; ls.set('tb-seen', seen); }
  rec.k = fix && was ? (was.c === c ? was.k || 0 : 0) : S.cur.redo === 'same' ? Math.min(3, (was.k || 0) + 1) : 0;
  const before = stat(r, S.uid);
  S.mine[r.rule_id] = rec; if (!fix) S.session++; S.phase = 'reveal';
  const after = stat(r), pts = before.n === 0 ? 15 : before.n < 3 ? 12 : 10;
  S.cur.pts = pts; S.cur.justValid = !was && after.conf === 'valid' && before.n < 3;
  if (S.cur.justValid) { sfx('valid'); buzz([12, 50, 22]); } else if (before.n === 0) { sfx('first'); buzz(14); } else { sfx('pick'); buzz(12); }
  if (!was) pop('+' + pts);
  save(); shuffle(); renderQ(); pulse();
}
function mineLabel(r, m) {
  const sz = (list) => m.s != null && list[m.s] ? ', ' + list[m.s][0].toLowerCase() : '';
  if (r.kind === 'pair') return pairName(+m.c[1], +m.c[2]);
  if (r.kind === 'feel' && r.care) { const x = careLevels(r).find(x => x[1] === m.c && (x[2] == null || x[2] === m.s)); if (x) return x[0]; }
  if (r.kind === 'feel') return ({ softer: 'Softer', same: 'No change', firmer: 'Firmer' })[m.c] + (m.c === 'same' ? '' : sz(FEEL_SIZES));
  if (r.kind === 'pull') return m.c === 'yes' ? 'Yes' + sz(r.al ? ALIGN_SIZES : PULL_SIZES) : 'No';
  return m.c === 'keep' ? 'Yes' : 'No';
}
function mineTitle(r) {
  if (r.kind === 'pair') return [`${r.who} on the ${r.pos.toLowerCase()}`, `${zoneFull(r.zone)} · ${r.pre.body_type}`];
  const aq = AQ[r.rule_id]; if (aq) return [aq[0](r.who || 'A sleeper'), aq[1]];
  if (r.al && r.al.head) return [r.al.head, ''];
  if (r.p) return [`${r.who || 'A sleeper'} ${r.p[1]}`, r.kind === 'feel' ? `${r.layer === 'Support' ? 'Support' : r.layer.startsWith('Comfort and s') ? 'The bed' : 'Top layer'}, ${whole(r) ? 'whole side' : zoneFull(r.zone).toLowerCase()}` : 'Should it count?'];
  return [r.question, r.answer];
}
function myAnswers() {
  S.phase = 'mine'; $('v-play').classList.remove('is-intro');
  const old1 = PLAY.filter(r => r.archived && cleanVote(r, S.mine[r.rule_id])).length;
  const list = PLAY.filter(r => !r.archived && cleanVote(r, S.mine[r.rule_id])).sort((a, b) => (S.mine[b.rule_id].t || 0) - (S.mine[a.rule_id].t || 0)), n = S.mineN || 12;
  const change = r => { const seen = ls.get('tb-seen') || {}; S.cur = { r, tag: 'Your answer', pend: null, va: seen[r.rule_id] || 0, fix: true, back: true }; S.phase = 'q'; renderQ(); window.scrollTo({ top: 0 }); };
  const remove = r => { forget(r.rule_id); sfx('skip'); save(); myAnswers(); };
  let armed = 0;
  const wipe = h('button', { class: 'btn ghost danger', type: 'button', onclick: () => {
    if (Date.now() - armed > 5000) { armed = Date.now(); wipe.textContent = `Tap again to delete all ${list.length}`; return; }
    list.forEach(r => forget(r.rule_id)); S.session = 0; S.skipped.clear(); S.revisited.clear(); S.relap.clear(); ls.set('tb-seen', {}); save(); sfx('skip'); intro(); } }, 'Delete all my answers');
  show(h('div', { class: 'qcard' }, h('p', { class: 'eyebrow' }, S.name || 'You'), h('h1', { class: 'big sm' }, 'My answers'),
      h('p', { class: 'lead' }, (list.length ? `Round 2: ${list.length} so far. Change one if you have thought it over, or remove it and it will come back as a new question.` : 'Nothing here yet for round 2. Play a round first.') + (old1 ? ` Your ${old1} round 1 answers are archived and stay saved.` : ''))),
    list.length ? h('ul', { class: 'mine' }, list.slice(0, n).map(r => { const [a, b] = mineTitle(r);
      return h('li', null, h('div', null, h('b', null, a), b ? h('span', null, b) : null), h('strong', null, mineLabel(r, S.mine[r.rule_id])),
        h('div', { class: 'acts' }, h('button', { class: 'link', type: 'button', onclick: () => change(r) }, 'Change'), h('button', { class: 'link q', type: 'button', onclick: () => remove(r) }, 'Remove'))); })) : null,
    list.length > n ? h('button', { class: 'btn ghost', type: 'button', onclick: () => { S.mineN = n + 24; myAnswers(); } }, `Show more (${list.length - n} left)`) : null,
    h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => { sfx('tap'); next(); } }, 'Back to the game'), list.length ? wipe : null));
  pulse();
}
function answerBed() {
  if (S.phase !== 'q' || !S.cur.bed) return; const qb = S.cur.qb; if (!qb || qb.flat().some(x => x == null)) return;
  let pts = 0, valid = 0; const fix = !!S.cur.fix, seen = ls.get('tb-seen') || {};
  S.cur.bed.forEach((r, z) => { const rec = { c: 'p' + qb[z][0] + qb[z][1], t: Date.now() }, was = S.mine[r.rule_id], before = stat(r, S.uid);
    if (was && was.n) rec.n = was.n; rec.k = was && was.c === rec.c ? was.k || 0 : 0;
    S.mine[r.rule_id] = rec; seen[r.rule_id] = (seen[r.rule_id] || 0) + 1;
    if (!was) { pts += before.n === 0 ? 15 : before.n < 3 ? 12 : 10; if (stat(r).conf === 'valid' && before.n < 3) valid++; } });
  ls.set('tb-seen', seen); if (!fix) S.session++; S.phase = 'reveal'; S.cur.pts = pts;
  if (valid) { sfx('valid'); buzz([12, 50, 22]); } else { sfx('pick'); buzz(12); }
  if (pts) pop('+' + pts);
  save(); shuffle(); renderQ(); pulse();
}
function answerGroup() {
  if (S.phase !== 'q' || !S.cur.grp) return; const qg = S.cur.qg; if (!qg || qg.some(x => x == null)) return;
  let pts = 0, valid = 0; const fix = !!S.cur.fix, seen = ls.get('tb-seen') || {};
  S.cur.grp.rules.forEach((r, i) => { const x = careLevels(r)[qg[i]], rec = { c: x[1], t: Date.now() }, was = S.mine[r.rule_id], before = stat(r, S.uid);
    if (x[2] != null) rec.s = x[2]; if (!cleanVote(r, rec)) return;
    if (was && was.n) rec.n = was.n; rec.k = was && was.c === rec.c && was.s === rec.s ? was.k || 0 : 0;
    S.mine[r.rule_id] = rec; seen[r.rule_id] = (seen[r.rule_id] || 0) + 1;
    if (!was) { pts += before.n === 0 ? 15 : before.n < 3 ? 12 : 10; if (stat(r).conf === 'valid' && before.n < 3) valid++; } });
  ls.set('tb-seen', seen); if (!fix) S.session++; S.phase = 'reveal'; S.cur.pts = pts;
  if (valid) { sfx('valid'); buzz([12, 50, 22]); } else { sfx('pick'); buzz(12); }
  if (pts) pop('+' + pts);
  save(); shuffle(); renderQ(); pulse();
}
function bedReveal() {
  const set = S.cur.bed || S.cur.grp.rules, N = set.length, done = set.filter(r => stat(r).conf === 'valid').length;
  const go = () => { (S.session % ROUND === 0 && S.session > 0) ? roundEnd() : next(); };
  return h('div', { class: 'reveal', role: 'status' }, h('h3', null, S.cur.fix ? 'Your answers are updated.' : `${S.cur.bed ? 'Bed' : 'All ' + N} saved.${S.cur.pts ? ' +' + S.cur.pts : ''}`),
    h('p', null, done === N ? `The team agrees on all ${N}.` : done ? `The team has settled ${done} of ${N} so far.` : 'More teammates need to weigh in before it is settled.'),
    h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', id: 'next-btn', onclick: go }, 'Next')),
    h('div', { class: 'row links' }, h('button', { class: 'link q', type: 'button', onclick: () => { S.cur.fix = true; S.cur.qb = null; S.cur.qg = null; S.phase = 'q'; renderQ(); } }, 'Change my answer')));
}
function skip() { sfx('skip'); const id = S.cur.r.rule_id; (S.cur.bed || (S.cur.grp && S.cur.grp.rules) || []).forEach(x => S.skipped.add(x.rule_id)); S.skipped.add(id); if (S.cur.again) S.revisited.add(id); if (S.cur.lap) S.relap.add(id); next(); }
function myStats() {
  let seen = 0, match = 0, soft = 0, firm = 0, same = 0;
  for (const id in S.mine) { const r = BY_ID[id]; if (!r) continue; const m = cleanVote(r, S.mine[id]); if (!m) continue;
    if (r.kind === 'feel') { m.c === 'softer' ? soft++ : m.c === 'firmer' ? firm++ : same++; }
    const o = stat(r, S.uid); if (!o.n) continue; seen++; if (m.c === o.top) match++; }
  const n = soft + firm + same;
  const lean = n < 4 ? null : same / n > .45 ? ['Steady hand', 'You leave the bed alone more often than you change it.'] : soft > firm * 1.5 ? ['Soft touch', 'You reach for softer more often than firmer.'] : firm > soft * 1.5 ? ['Firm hand', 'You reach for firmer more often than softer.'] : ['Even hand', 'You go softer and firmer in about equal measure.'];
  return { seen, match, lean };
}
function tiles(list) { return h('div', { class: 'tiles' }, list.map(([b, s]) => h('div', { class: 'tile' }, h('b', null, b), h('span', null, s)))); }
function boardRows(limit) { return scores().slice(0, limit || 99).map(x => h('li', { class: x.me ? 'me' : null }, h('b', null, x.name + (x.me ? ' (you)' : '')), h('em', null, `${x.n} answers`), h('strong', null, x.pts))); }
function roundEnd() {
  S.phase = 'round';
  const m = myStats(), mine = PLAY.filter(r => S.mine[r.rule_id]).length, left = PLAY.length - mine, sc = scores(), rank = sc.findIndex(x => x.me), me = sc[rank] || { pts: 0 }, p = progress(), ahead = rank > 0 ? sc[rank - 1] : null;
  if (S.gainFor !== S.session) { S.gain = Math.max(0, me.pts - (S.ptsAt == null ? me.pts : S.ptsAt)); S.gainFor = S.session; S.ptsAt = me.pts; }
  const score = h('div', { class: 'scoreline' }, '0', h('small', null, 'points'));
  const place = rank < 0 ? 'Round done.' : sc.length === 1 ? 'You are first on the board.' : rank === 0 ? `You lead the board of ${sc.length}.` : `You are #${rank + 1} of ${sc.length}.`;
  const chase = ahead ? `${ahead.pts - me.pts + 1} points to pass ${ahead.name}.` : sc.length > 1 ? `${me.pts - sc[1].pts} points ahead of ${sc[1].name}.` : 'Invite the team to catch you.';
  const bar = (label, val, frac) => h('div', { class: 'pbar' }, h('span', null, label), h('b', null, val), h('div', { class: 'track' }, h('i', { style: `--w:${Math.max(0, Math.min(100, frac * 100)).toFixed(1)}%` })));
  const news = [m.lean ? ['Your style', m.lean[0]] : null, m.seen ? ['With the team', pc(m.match / m.seen) + '%'] : null, ['Still to go', left ? String(left) : 'Split ones']].filter(Boolean);
  const cols = ['247 169 128', '240 155 184', '242 193 78', '227 166 214', '142 47 94', '247 215 116'];
  const confetti = h('div', { class: 'confetti', 'aria-hidden': 'true' }, Array.from({ length: 26 }, (_, i) => h('i', { style: `left:${rnd(0, 100).toFixed(1)}%;--d:${rnd(0, .9).toFixed(2)}s;--t:${rnd(1.8, 3.2).toFixed(2)}s;--s:${rnd(10, 26).toFixed(0)}px;--r:${rnd(-200, 200).toFixed(0)}deg;background:rgb(${cols[i % 6]} / ${rnd(.55, .9).toFixed(2)})` })));
  show(h('div', { class: 'party' }, confetti,
    h('div', { class: 'party-main' },
      h('span', { class: 'why-tag' }, `Round ${S.session / ROUND} done`),
      h('h1', { class: 'big' }, place), h('p', { class: 'lead' }, chase),
      h('div', { class: 'party-score' }, score, S.gain ? h('strong', { class: 'gain' }, `+${S.gain} this round`) : null),
      h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', id: 'next-btn', onclick: () => { sfx('tap'); next(); } }, 'Keep going'), h('button', { class: 'btn ghost', type: 'button', onclick: () => go('results') }, 'See team results')),
      h('button', { class: 'link q', type: 'button', onclick: () => myAnswers() }, 'Review or change my answers')),
    h('div', { class: 'party-side' },
      h('div', { class: 'pcard' }, h('span', { class: 'eyebrow' }, 'Progress'),
        bar('Sleep Fit tuned', p.pct + '%', p.tuned), bar('Your answers', `${mine} of ${PLAY.length}`, mine / PLAY.length), bar('Settled by the team', `${p.val} of ${p.N}`, p.val / p.N),
        h('div', { class: 'news' }, news.map(([a, b]) => h('div', null, h('span', null, a), h('b', null, b))))),
      h('div', { class: 'pcard' }, h('span', { class: 'eyebrow' }, 'Leaderboard'), h('ol', { class: 'board' }, boardRows(5))),
      sendBox())));
  countUp(score, me.pts); if (!celebrate()) sfx('round'); buzz([20, 60, 20, 60, 40]);
  for (let i = 0; i < 4; i++) setTimeout(shuffle, i * 180);
  pulse(); window.scrollTo({ top: 0 });
}
function allDone() {
  S.phase = 'done'; $('v-play').classList.remove('is-intro');
  show(h('div', { class: 'qcard' }, h('h1', { class: 'big' }, 'All caught up.'), h('p', { class: 'lead' }, 'You have answered everything once. Each person counts once per rule, so the rest is up to your teammates. You can go through them again to check you are consistent. A second answer replaces your first and scores no extra points.')), sendBox(), h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => go('results') }, 'See team results'), h('button', { class: 'btn ghost', type: 'button', onclick: () => { S.skipped.clear(); S.relap.clear(); S.lap = true; next(); } }, 'Go through them again')));
  pulse();
}
document.addEventListener('keydown', e => {
  if ($('v-play').hidden || e.target.matches('input')) return;
  if (S.phase === 'q' && /^[1-4]$/.test(e.key)) { const g = panel.querySelector('.sizes') || panel.querySelector('.trio, .duo'); const b = g && g.querySelectorAll('.opt')[+e.key - 1]; if (b) { e.preventDefault(); b.click(); } }
  else if (e.key === 'Enter' && (S.phase === 'reveal' || S.phase === 'round')) { const b = $('next-btn'); if (b && document.activeElement !== b) { e.preventDefault(); b.click(); } }
});

/* ---------- results ---------- */
const FILTERS = { 'Round 2': r => !r.archived, Sleepers: r => !r.archived && r.kind === 'pair', Care: r => !r.archived && r.care, Validated: (r, s) => !r.archived && s.conf === 'valid', 'Not clear': (r, s) => !r.archived && s.conf === 'split', 'Needs answers': (r, s) => !r.archived && s.conf !== 'valid', 'Round 1 (archived)': r => r.archived };
function results() {
  const stats = RULES.map(r => [r, stat(r)]), p = progress(), sc = scores();
  const lead = sc[0], second = sc[1], need = Math.max(0, p.N * 3 - stats.reduce((t, x) => t + (x[0].tech || x[0].archived ? 0 : Math.min(3, x[1].n)), 0));
  $('d-lead').replaceChildren(h('span', { class: 'eyebrow' }, 'Current leader'),
    h('b', { class: 'lead-name' }, lead ? lead.name : 'Nobody yet'),
    h('p', { class: 'lead-pts' }, lead ? [h('strong', null, lead.pts), ' points \u00B7 ', `${lead.n} answers`] : 'Play a round to take the top spot.'),
    lead ? h('p', { class: 'lead-gap' }, !second ? 'Alone on the board so far.' : lead.pts === second.pts ? `Tied with ${second.name}.` : `${lead.pts - second.pts} points ahead of ${second.name}.`) : '',
    h('i', { class: 'orb a' }), h('i', { class: 'orb b' }));
  const leg = (cls, big, text) => h('li', null, h('u', { class: cls }), h('b', null, big), h('span', null, text));
  $('d-prog').replaceChildren(h('span', { class: 'eyebrow' }, 'Sleep Fit tuning'),
    h('div', { class: 'thead' }, h('b', { class: 'tpct' }, p.pct + '%'), h('span', null, p.pct >= 100 ? 'Fully tuned. Every question is settled by the team.' : 'tuned. The goal is 100%: every question settled by at least three teammates who agree.')),
    h('div', { class: 'thermo', role: 'img', 'aria-label': `Sleep Fit is ${p.pct}% tuned` }, h('i', { class: 'ans', style: `width:${pc(p.ans / p.N)}%` }), h('i', { class: 'val', style: `width:${Math.max(p.tuned * 100, p.total ? 3 : 0).toFixed(1)}%` }), h('u', { style: 'left:25%' }), h('u', { style: 'left:50%' }), h('u', { style: 'left:75%' })),
    h('div', { class: 'tscale' }, h('span', null, '0'), h('span', null, '25%'), h('span', null, '50%'), h('span', null, '75%'), h('span', null, 'Goal')),
    h('ul', { class: 'legend' }, leg('val', `${p.val} of ${p.N}`, 'questions settled by the team'), leg('ans', `${p.ans} of ${p.N}`, 'answered at least once'), leg('spl', String(p.split), 'where the team is divided'), leg('', String(need), 'more answers needed, at least')));
  const top = lead ? lead.pts : 1;
  $('board').replaceChildren(...(sc.length ? sc.map(x => h('li', { class: x.me ? 'me' : null, style: `--w:${(x.pts / top).toFixed(3)}` }, h('b', null, x.name + (x.me ? ' (you)' : '')), h('em', null, `${x.n} answers`), h('strong', null, x.pts))) : [h('li', { style: '--w:0' }, h('b', null, 'Nobody yet'), h('em', null, 'Play a round to get on the board'), h('strong', null, '0'))]));
  const chaps = []; stats.forEach(([r, s]) => { if (r.tech || r.archived) return; let c = chaps.find(x => x.name === r.chapter); if (!c) chaps.push(c = { name: r.chapter, n: 0, ans: 0, val: 0 }); c.n++; if (s.n) c.ans++; if (s.conf === 'valid') c.val++; });
  $('chap').replaceChildren(...chaps.map(c => h('div', { class: 'chrow' }, h('span', null, c.name), h('div', { class: 'chbar', role: 'img', 'aria-label': `${c.val} validated, ${c.ans} answered of ${c.n}` }, h('i', { class: 'ans', style: `width:${pc(c.ans / c.n)}%` }), h('i', { class: 'val', style: `width:${pc(c.val / c.n)}%` })), h('em', null, `${c.val}/${c.n}`))));
  $('sum').replaceChildren(...tiles([[String(sc.length), sc.length === 1 ? 'player' : 'players'], [String(p.total), 'answers']]).children);
  /* still to settle: questions where the answers contradict each other, with who said what, and a final call */
  const optsFor = (r, s) => r.kind === 'pair' ? [...new Set([...s.vs.map(v => v.c), 'p' + s.team.join(''), ...(s.final ? [s.final.c] : [])])].sort().map(c => [c, pairName(+c[1], +c[2])]) : r.kind === 'feel' ? [['softer', 'Softer'], ['same', 'No change'], ['firmer', 'Firmer']] : r.kind === 'pull' ? [['yes', 'Yes'], ['no', 'No']] : [['keep', 'Yes'], ['drop', 'No']];
  const open = stats.filter(([r, s]) => !r.tech && !r.archived && (s.raw === 'split' || s.final)).sort((a, b) => (a[1].final ? 1 : 0) - (b[1].final ? 1 : 0) || b[1].n - a[1].n);
  const todo = open.filter(x => !x[1].final).length;
  $('settle-sub').textContent = !open.length ? 'Nothing is contested yet. A question shows up here once three or more people have answered and no answer clearly wins.' : `${todo} ${todo === 1 ? 'question has' : 'questions have'} contradicting answers. More answers may settle them. If not, make the final call here. A final call counts as the team's answer and can be taken back.`;
  $('settle').replaceChildren(...open.slice(0, S.showS || 6).map(([r, s]) => { const [a, b] = mineTitle(r);
    return h('div', { class: 'dcard scard' + (s.final ? ' done' : '') }, h('b', { class: 'pname' }, a), b ? h('span', { class: 'psize' }, b) : null,
      h('ul', { class: 'who' }, optsFor(r, s).map(([c, label]) => { const vs = s.vs.filter(v => v.c === c); return vs.length ? h('li', null, h('b', null, `${label} (${vs.length})`), vs.map(v => v.name || 'Someone').join(', ')) : null; })),
      s.vs.filter(v => v.n).map(v => h('p', { class: 'snote' }, `${v.name || 'Someone'}: “${v.n}”`)),
      s.final ? h('div', { class: 'row' }, h('span', { class: 'pill strong' }, `Final call: ${optsFor(r, s).find(o => o[0] === s.final.c)[1]}, by ${s.final.by}`), h('button', { class: 'link q', type: 'button', onclick: () => setFinal(r, null) }, 'Take it back'))
        : h('div', { class: 'row' }, h('span', { class: 'flab' }, 'Final call'), optsFor(r, s).map(([c, label]) => h('button', { class: 'btn ghost sm', type: 'button', onclick: () => { if (!S.name) { $('settle-sub').textContent = 'Enter your name on the Play page first, so the final call carries your name.'; return; } setFinal(r, c); } }, label)))); }));
  $('settle-more').hidden = open.length <= (S.showS || 6);
  const pcards = BODY_TYPES.map(rows => { const usual = rows.find(p => p.usual_position === 'Yes') || rows[0];
    return h('div', { class: 'dcard pcard' }, h('b', { class: 'pname' }, usual.body_type), h('span', { class: 'psize' }, `${usual.example_size} · usually sleeps on the ${usual.sleep_position.toLowerCase()}`),
    rows.map(pre => { const zs = ZONES.map((zn, z) => [BY_ID[presetId(pre, z)], stat(BY_ID[presetId(pre, z)])]), ok = zs.filter(x => x[1].conf === 'valid').length, any = zs.some(x => x[1].n);
      return [h('b', { class: 'ppos' }, pre.sleep_position + ' sleeper'), ['Top layer', 'Support'].map((label, L) => h('div', { class: 'pline' }, h('em', null, label),
        h('div', { class: 'pchips' }, zs.map(([r, s]) => h('span', { class: s.n ? 'f' + (s.team[L] + L) : 'fx' }, h('i', null, ZONE_NAME[r.zone]), s.n ? LAYERS[L][s.team[L]] : r.draft[L] || '–'))),
        L ? null : h('span', { class: 'pill ' + (ok === 3 ? 'strong' : '') }, ok === 3 ? 'Confirmed' : any ? `${ok} of 3` : 'Draft')))]; })); });
  $('presets').replaceChildren(...(S.showP ? pcards : pcards.slice(0, 4)));
  $('presets-more').hidden = !!S.showP;
  $('chips').replaceChildren(...Object.keys(FILTERS).map(f => h('button', { type: 'button', 'aria-pressed': S.filter === f ? 'true' : 'false', onclick: () => { S.filter = f; S.showN = 5; results(); } }, f)));
  const rows = stats.filter(([r, s]) => FILTERS[S.filter](r, s)).map(([r, s]) => {
    const notes = s.vs.filter(v => v.n).map(v => `${v.name || 'Someone'}: ${v.n}`);
    return h('div', { class: 'r' },
      h('div', { class: 'id' }, r.rule_id, h('br'), r.status),
      h('div', { class: 't' }, h('b', null, GENERIC.has(r.answer) ? r.question : `${r.question} ${r.answer}`), h('span', null, `${r.zone} · ${r.layer} · ${r.effect}`)),
      h('div', { class: 'nums' }, h('div', null, h('em', null, 'Draft'), draftText(r)), h('div', { class: 'team' }, h('em', null, 'Team'), teamText(r, s)), h('div', null, h('em', null, 'Answers'), breakdown(r, s))),
      h('div', null, h('span', { class: 'bar', role: 'img', 'aria-label': `Agreement ${pc(s.agree)}%` }, h('i', { style: `width:${pc(s.agree)}%` })), h('span', { class: 'pill ' + (s.conf === 'valid' ? 'strong' : s.conf) }, r.tech && !s.n ? (ASSUMED.has(r.rule_id) ? 'Assumed, not asked' : 'Technical, not asked') : CONF[s.conf] + (s.n ? ` ${pc(s.agree)}%` : ''))),
      notes.length ? h('div', { class: 'notes' }, notes.join('  ·  ')) : null);
  });
  const shown = Math.min(S.showN || 5, rows.length), more = rows.length - shown;
  $('more').hidden = more <= 0; $('more-n').textContent = rows.length ? `Showing ${shown} of ${rows.length} rules` : '';
  $('more-btn').textContent = `Show ${Math.min(10, more)} more`; $('more-all').hidden = more <= 10;
  $('list').replaceChildren(...(rows.length ? rows.slice(0, shown) : [h('p', { class: 'empty' }, p.total ? 'No rules match this filter.' : 'No answers yet. Once the team starts playing, every rule shows its draft number, the team number and how much the team agrees.')]));
  $('owner').hidden = !(S.isOwner && S.mode === 'team');
}

/* ---------- export ---------- */
function exportRows() {
  return RULES.map(r => {
    const s = stat(r), row = COLS.map(c => { const v = r.raw && c in r.raw ? r.raw[c] : r[c]; return v == null ? '' : v; });
    if (s.n) {
      const flipped = r.kind === 'feel' && r.status === 'Built' && !r.fixed && s.team < 0;
      row[10] = s.team == null ? '' : r.kind === 'pair' ? teamText(r, s) : r.kind === 'tune' ? (s.net ? parseFloat(s.team.toFixed(4)) : '') : parseFloat(s.team.toFixed(r.status === 'Proposed' ? 1 : 3));
      const notes = s.vs.filter(v => v.n).map(v => `${v.name || 'Someone'}: ${v.n}`).join(' | ');
      const fin = s.final ? `FINAL CALL by ${s.final.by}. ` : '';
      const verdict = fin + (r.kind === 'pair' ? teamText(r, s) + '. ' : s.keep != null ? (s.keep ? 'Keep. ' : 'Drop. ') : r.kind === 'tune' && !s.net ? 'Keep current value. ' : flipped ? 'Team says the OPPOSITE direction (negative weight). ' : '');
      row[11] = `${verdict}Team game: ${CONF[s.conf].toLowerCase()}, ${s.n} answers (${breakdown(r, s)}), agreement ${pc(s.agree)}%.${notes ? ' Notes: ' + notes : ''}`;
    }
    return row;
  });
}
function voteRows() {
  const head = ['rule_id', 'status', 'question_type', 'answers', 'breakdown', 'agreement_pct', 'state', 'draft_value', 'team_value', 'unit'];
  const type = { pair: 'body type: top layer and support for one zone', feel: 'sleeper: softer, same or firmer', pull: 'sleeper: should it count', tune: 'turn down or up', agree: 'keep or drop' };
  return [head, ...RULES.map(r => { const s = stat(r); return [r.rule_id, r.status, type[r.kind], s.n, breakdown(r, s), s.n ? pc(s.agree) : '', CONF[s.conf], r.current_value == null ? '' : r.current_value, s.team == null ? (s.keep == null ? '' : s.keep ? 'keep' : 'drop') : r.kind === 'pair' ? teamText(r, s) : parseFloat(Number(s.team).toFixed(4)), r.status === 'Proposed' ? 'strength 0 to 3' : r.unit]; })];
}
function presetRows(list) {
  list = list || PRESETS;
  const parts = ['comfort', 'support'].flatMap(l => ZONES.map(z => `${l}_${z[2]}`));
  const cols = ['preset_id', 'body_type', 'sleep_position', 'usual_position', 'example_size', ...parts, 'pillow'];
  const out = [[...cols, ...parts.map(x => 'team_' + x), 'team_notes']];
  list.forEach(pre => { const zs = ZONES.map((zn, z) => stat(BY_ID[presetId(pre, z)]));
    out.push([...cols.map(c => pre[c] == null ? '' : pre[c]), ...[0, 1].flatMap(L => zs.map(s => s.n ? LAYERS[L][s.team[L]] : '')),
      `Team game: ${zs.reduce((t, s) => t + s.n, 0)} answers, ${zs.filter(s => s.conf === 'valid').length} of 3 zones confirmed.`]); });
  return out;
}
const csvSafe = v => { let t = String(v); if (typeof v !== 'number' && /^[=+\-@\t\r]/.test(t)) t = "'" + t; return /[",\n\r]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
function loadXlsx() { return new Promise((ok, no) => { if (window.XLSX) return ok(); const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; s.onload = ok; s.onerror = no; document.head.append(s); }); }
async function doExport(kind) {
  const msg = $('x-msg'); msg.textContent = '';
  const dl = CFG ? { save: async ({ filename, data }) => saveFile(filename, data) } : (window.claude && window.claude.use) ? await window.claude.use('downloads').catch(() => null) : null;
  if (!dl) { msg.textContent = 'Downloads are not available in this view. Open the page in a browser on a computer.'; return; }
  try {
    const stamp = new Date().toISOString().slice(0, 10);
    if (kind === 'csv') await dl.save({ filename: `sleep-fit-rule-table-team-${stamp}.csv`, data: '﻿' + [COLS, ...exportRows()].map(r => r.map(csvSafe).join(',')).join('\r\n') });
    else {
      await loadXlsx();
      const wb = XLSX.utils.book_new(), safe = rows => rows.map(r => r.map(v => typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v));
      const ws = XLSX.utils.aoa_to_sheet(safe([COLS, ...exportRows()])); ws['!cols'] = [14, 10, 20, 34, 26, 16, 20, 30, 12, 24, 12, 60, 60, 20].map(w => ({ wch: w }));
      XLSX.utils.book_append_sheet(wb, ws, 'Rules');
      XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(safe(presetRows(PRESETS2))), 'Sleepers round 2');
      XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(safe(presetRows())), 'Body type presets');
      XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(safe(voteRows())), 'Game votes');
      XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(safe([['player', 'points', 'answers'], ...scores().map(x => [x.name, x.pts, x.n])])), 'Leaderboard');
      await dl.save({ filename: `sleep-fit-rule-table-team-${stamp}.xlsx`, data: XLSX.write(wb, { type: 'array', bookType: 'xlsx' }) });
    }
    msg.textContent = 'Saved.';
  } catch (e) { msg.textContent = e && e.code === 'declined' ? '' : 'The file could not be saved here. Try again from a browser on a computer.'; }
}
$('x-xlsx').onclick = () => doExport('xlsx'); $('x-csv').onclick = () => doExport('csv');
$('import').onclick = async () => {
  const msg = $('import-msg'), raw = $('import-code').value.trim().replace(/^TB1:/, '').replace(/\s+/g, '');
  try {
    const x = JSON.parse(decodeURIComponent(escape(atob(raw))));
    const name = String(x.name || 'Someone').slice(0, 24), a = {};
    for (const id in (x.a || {})) { const r = BY_ID[id], v = r && cleanVote(r, x.a[id]); if (v) a[id] = { c: v.c, t: typeof v.t === 'number' ? v.t : Date.now(), ...(Number.isInteger(v.s) ? { s: v.s } : {}), ...(typeof v.n === 'string' && v.n ? { n: v.n.slice(0, 200) } : {}) }; }
    if (!Object.keys(a).length) throw 0;
    await S.db.doc('votes/imp-' + (name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'someone')).set({ name, a, u: Date.now() });
    $('import-code').value = ''; msg.textContent = `Added ${Object.keys(a).length} answers from ${name}.`;
  } catch (e) { msg.textContent = 'That code could not be read or saved. Ask for a fresh copy.'; }
};
const rs = on => { $('reset').hidden = on; $('reset2').hidden = !on; $('reset3').hidden = !on; };
$('presets-more').onclick = () => { S.showP = true; results(); };
$('settle-more').onclick = () => { S.showS = 999; results(); };
$('more-btn').onclick = () => { S.showN = (S.showN || 5) + 10; results(); }; $('more-all').onclick = () => { S.showN = 999; results(); };
$('reset').onclick = () => rs(true); $('reset3').onclick = () => rs(false);
$('reset2').onclick = async () => { rs(false); for (const id of Object.keys(S.team)) { try { await S.db.doc('votes/' + id).delete(); } catch (e) {} } S.mine = {}; S.team = {}; S.session = 0; S.skipped.clear(); S.revisited.clear(); results(); intro(); };

/* ---------- routing ---------- */
function go(v) { location.hash = v; }
function route() {
  const deep = location.hash === '#data', v = deep ? 'results' : ['play', 'results', 'how'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'play';
  $('deep').hidden = !deep;
  ['play', 'results', 'how'].forEach(k => { $('v-' + k).hidden = k !== v; });
  document.querySelectorAll('.nav button[data-go]').forEach(b => b.setAttribute('aria-current', b.dataset.go === v ? 'true' : 'false'));
  if (v === 'results') results();
  if (document.body.classList.contains('team') !== (v === 'results')) scene(v === 'results');
  window.scrollTo({ top: 0 });
}
document.querySelectorAll('.nav button[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
addEventListener('hashchange', route);
window.__test = { music: () => ({ on: musicOn, running: !!musT, step: musStep }), S, stat, RULES, exportRows, scores, progress, live };
intro(); route(); boot();
