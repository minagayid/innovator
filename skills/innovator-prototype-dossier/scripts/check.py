"""Run on trusted local dossier files. Does not execute product code."""
import csv,hashlib,json,math,pathlib,re,sys

def digest(path):
    """sha256 without hashlib.file_digest, which is 3.11+ only.

    On 3.10 the old call raised AttributeError, which the exit codes in SKILL.md
    describe as missing data, so a toolchain problem read as a bad dossier.
    """
    h = hashlib.sha256()
    with path.open('rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()

PLACEHOLDER_MATERIALS = {'unobtainium', 'unknown', 'tbd', 'n/a', 'na', 'none', 'material', '?'}
GEOMETRY = re.compile(r'<(path|line|polyline|polygon|circle|ellipse|rect)\b', re.I)
root=pathlib.Path(sys.argv[1]).resolve(strict=True)
errors=[]; files={}; seen=set()
for p in sorted(root.rglob('*')):
    if p.is_symlink():
        errors.append('symlink '+str(p));continue
    if p.is_file() and '__pycache__' not in p.parts:
        if not p.stat().st_size: errors.append('empty '+p.name)
        files[p.relative_to(root).as_posix()] = digest(p)
# A file with the right name is not the thing the name promises. These checks read
# the content, so a text file renamed .step, a drawing with no geometry and a BOM
# material that does not exist are reported instead of passing as STRUCTURE ONLY.
content_checked = []
for name in files:
    low = name.lower()
    if low.endswith(('.step', '.stp')):
        text = (root / name).read_text(encoding='utf-8', errors='replace')
        if 'ISO-10303-21' not in text:
            errors.append('not a CAD file: ' + name)
        else:
            content_checked.append(name)
    elif low.endswith('.svg'):
        text = (root / name).read_text(encoding='utf-8', errors='replace')
        if not GEOMETRY.search(text):
            errors.append('drawing has no geometry: ' + name)
        else:
            content_checked.append(name)
for key in ['BOM.csv','Spec.md']:
    if key not in files: errors.append('missing '+key)
for group in [('.step','.stp','.dxf','.scad'),('.svg','.pdf')]:
    if not any(f.lower().endswith(group) for f in files):errors.append('missing '+str(group))
if 'BOM.csv' in files:
    with (root/'BOM.csv').open(encoding='utf-8-sig',newline='') as f:
        for i,r in enumerate(csv.DictReader(f),2):
            if None in r or any(not (r.get(k) or '').strip() for k in 'id part qty material spec make_buy inspection'.split()):errors.append('fields '+str(i))
            key=(r.get('id') or '').strip().casefold()
            if key in seen:errors.append('duplicate '+key)
            seen.add(key)
            material = (r.get('material') or '').strip().casefold()
            if material in PLACEHOLDER_MATERIALS:
                errors.append('material ' + str(i))
            try:q=float(r['qty'])
            except (KeyError,ValueError,TypeError):q=0
            if not math.isfinite(q) or q<=0:errors.append('quantity '+str(i))
if not seen:errors.append('no parts')
print(json.dumps(dict(status='HOLD' if errors else 'STRUCTURE ONLY',issues=errors,parts=len(seen),content_checked=sorted(content_checked),sha256=files),indent=2))
sys.exit(int(bool(errors)))

