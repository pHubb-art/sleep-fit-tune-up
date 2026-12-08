# Builds tune-up.html from tune-up.src.html: embeds the rule table (Rules sheet) and the logo.
import json, re, openpyxl, pathlib
root = pathlib.Path('/mnt/project-files')
wb = openpyxl.load_workbook(root/'sleep-fit-rules/sleep-fit-rule-table.xlsx')
ws = wb['Rules']
prows = list(wb['Body type presets'].iter_rows(values_only=True))
presets = [dict(zip(prows[0], r)) for r in prows[1:] if r[0] and str(r[0]).startswith('PRE-')]
rows = list(ws.iter_rows(values_only=True)); cols = rows[0]
rules = [dict(zip(cols, r)) for r in rows[1:] if r[0]]
for r in rules: r['team_weight'] = None; r['team_notes'] = None
# rows the game asks before they reach the shared rule table; skipped automatically once the table has them
EXTRA = [{'rule_id': 'CARE-07', 'status': 'Proposed', 'chapter': 'Your body', 'question': 'Anything your bed should go easy on?', 'answer': 'A past injury or surgery', 'zone': 'Any zone', 'layer': 'Comfort and support',
  'effect': 'Add a default bed change', 'current_value': None, 'unit': 'rule', 'team_weight': None, 'team_notes': None,
  'plain_explanation': 'Today the fitting changes nothing for a past injury or surgery and sends the person to a store fitting. The team votes on whether there should also be a default change.',
  'source': 'Concept site fitting, 2 December 2026 (store-fitting referral). Added to the Tune-Up game first.', 'review_flag': 'Not yet in the rule table file.'}]
# Patrick, 2 Dec: individual needs asked per zone (how would you set the shoulder zone for arthritis in a shoulder?)
for rid, ans, zone, why in [
    ('CARE-07S', 'A past injury or surgery at a shoulder', 'Shoulders', 'A past injury or surgery at a shoulder'),
    ('CARE-07H', 'A past injury or surgery at a hip or the lower back', 'Hips', 'A past injury or surgery at a hip or the lower back'),
    ('CARE-07K', 'A past injury or surgery at a knee', 'Legs', 'A past injury or surgery at a knee'),
    ('CARE-08S', 'Arthritis in a shoulder', 'Shoulders', 'Arthritis in a shoulder'),
    ('CARE-08H', 'Arthritis in a hip', 'Hips', 'Arthritis in a hip'),
    ('CARE-08K', 'Arthritis in the knees', 'Legs', 'Arthritis in the knees')]:
    EXTRA.append({'rule_id': rid, 'status': 'Proposed', 'chapter': 'Your body', 'question': 'Anything your bed should go easy on?', 'answer': ans, 'zone': zone, 'layer': 'Comfort',
      'effect': 'One step softer', 'current_value': 1, 'unit': 'feel steps', 'team_weight': None, 'team_notes': None,
      'plain_explanation': why + ': the team sets the firmness of that one zone\'s top layer. Expert build advice, not medical advice.',
      'source': 'Patrick, 2 December 2026 (zone-by-zone care questions). Added to the Tune-Up game first.', 'review_flag': 'Not yet in the rule table file.'})
# ROUND 2 (2026-12-08): the sleepers of the new Sleep Fit (13 body types, from pHubb-art/togetherbed-v2 v2/data/fit-presets.json at 14533ea,
# snapshot in round2-presets.json). Same row shape as the presets sheet, plus the sleep stats the game shows.
fp = json.loads((root/'sleep-fit-game/round2-presets.json').read_text())
inch = lambda n: f"{n // 12} ft {n % 12} in"
presets2 = []
for b in fp['bodies']:
    for pos, L in [('side', 'S'), ('back', 'B'), ('stomach', 'T')]:
        lv = b['levels'][pos]
        row = {'preset_id': f"PR2-{b['id']:02d}-{L}", 'body_type': b['type'], 'sleep_position': pos.capitalize(), 'usual_position': 'Yes' if b['usual'] == pos else None,
               'example_size': f"{inch(b['height'])}, {b['weight']} lb", 'height': b['height'], 'weight': b['weight'], 'sits': b['sits'], 'src': b['source'][pos], 'pillow': (b.get('pillow') or {}).get(pos)}
        for z, zn in enumerate(['shoulders', 'hips', 'legs']): row['comfort_' + zn], row['support_' + zn] = lv[z]
        presets2.append(row)
have = {r['rule_id'] for r in rules}
rules += [dict(zip(cols, [x.get(c) for c in cols])) for x in EXTRA if x['rule_id'] not in have]
logo = (root/'design-system/logo/lockup-together-bed.svg').read_text()
logo = re.sub(r'\s+xmlns:c2pa="[^"]*"', '', logo).replace('fill="#231f20"', 'fill="currentColor"')
logo = re.sub(r'<\?xml[^>]*\?>', '', logo).strip()
src = (root/'sleep-fit-game/tune-up.src.html').read_text()
src = src.replace('__HOW__', (root/'sleep-fit-game/how.html').read_text()).replace('__JS__', (root/'sleep-fit-game/game.js').read_text())
out = src.replace('__LOGO__', logo).replace('__PRESETS__', json.dumps(presets, ensure_ascii=False).replace('<', '\\u003c')).replace('__PRESETS2__', json.dumps(presets2, ensure_ascii=False).replace('<', '\\u003c')).replace('__RULES__', json.dumps(rules, ensure_ascii=False).replace('<', '\\u003c'))
(root/'sleep-fit-game/tune-up.html').write_text(out)
print(len(rules), 'rules', len(presets), 'presets', len(presets2), 'round 2 sleepers', len(out), 'bytes')

# Standalone page for hosting outside Claude (GitHub Pages). Reads the database address from standalone-config.json if present.
cfg = root/'sleep-fit-game/standalone-config.json'
conf = json.loads(cfg.read_text()) if cfg.exists() else {'url': '', 'key': ''}
head = ('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
        '<meta name="robots" content="noindex"><meta name="theme-color" content="#f3e8df"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="Sleep Fit"><link rel="manifest" href="manifest.json"><link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-192.png"><style>:root{padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}html{background:#f3e8df}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>'
        '<script>window.TB_CONFIG=' + json.dumps(conf) + '</script></head><body>')
(root/'sleep-fit-game/standalone').mkdir(exist_ok=True)
(root/'sleep-fit-game/standalone/index.html').write_text(head + out + '</body></html>')
print('standalone built, database', 'set' if conf.get('url') else 'NOT set')
