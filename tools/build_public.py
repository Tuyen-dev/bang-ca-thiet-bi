"""Build the public view-only page and data.json from the app page and db exports.
Usage: python3 -I build_public.py APP_HTML EQUIP_DB_FILE SHIFT_DB_FILE OUT_DIR"""
import json, sys, datetime, os, re
app, eqf, shf, out = sys.argv[1:5]
here = os.path.dirname(os.path.abspath(__file__))
def rows(path):
    res = []
    for line in open(path, encoding='utf-8'):
        line = line.strip()
        if line.startswith('{'):
            o = json.loads(line)
            if isinstance(o.get('data'), dict): res.append((o['id'], o['data']))
    return res
eqs = []
for i, d in rows(eqf):
    d = dict(d); d['id'] = i
    eqs.append(d)
eqs.sort(key=lambda e: (e.get('order', 0), str(e.get('name', ''))))
eqs = [{k: v for k, v in e.items() if k != 'order'} for e in eqs]
shifts = {}
for i, d in rows(shf):
    if '~' not in i: continue
    d = dict(d); d.pop('key', None)
    shifts[i.replace('~', '|', 1)] = d
data = {'updatedAt': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'), 'equipments': eqs, 'shifts': shifts}
s = open(app, encoding='utf-8').read()
a = s.index('  <script>\n    /*************************************************************************\n     * 9. LƯU TRỮ ONLINE')
b = s.index('</script>', a) + len('</script>\n')
s = s[:a] + open(os.path.join(here, 'static_loader.js'), encoding='utf-8').read() + s[b:]
s = re.sub(r'<title>(.*?)</title>', r'<title>Lịch xe (chỉ xem) • \1</title>', s, count=1)
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(s)
open(os.path.join(out, 'data.json'), 'w', encoding='utf-8').write(json.dumps(data, ensure_ascii=False, indent=1))
print('equipments', len(eqs), 'shifts', len(shifts))
