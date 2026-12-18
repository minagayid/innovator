import json,re,sys
d=json.load(open(sys.argv[1],encoding="utf8"))
def require(ok,msg):
    if not ok: raise SystemExit("HOLD "+msg)
def full(x):return isinstance(x,str) and bool(x.strip())
# A unit has to be a unit. Anything else is a word that happens to sit in the field.
UNITS={'m','mm','cm','um','nm','kg','g','mg','s','ms','min','h','K','C','%','J','kJ','W','kW','MW','Wh','kWh','Pa','kPa','bar','L','mL','m2','m3','N','Nm','V','A','Hz','rpm','mol','ppm','dB','lm','lx','m/s','kg/m3','W/m2','J/kg','W/mK','m2K/W','kg/s','m3/s','Pa s'}
JUNK={'a lot','unknown','n/a','na','tbd','none','-','?','some','many','lots'}
def real_value(v):
    if isinstance(v,(int,float)):return True
    return full(v) and str(v).strip().casefold() not in JUNK
# A reference has to point at something a reader can go and open: a URL, a DOI, a
# file path, a dated run, or a numbered place in a document (eq. 4, sheet 4, table 2).
RESOLVES=re.compile(r'(https?://|doi:|10\.\d{4,9}/|[/\\]|\b(eq|equation|fig|figure|sheet|section|table|run|lot|batch|trace|test|appendix)\b\.?\s*\d|\b(19|20)\d{2}-\d{2}-\d{2}\b)',re.I)
def resolves(ref):
    if not full(ref):return False
    t=ref.strip()
    return t.casefold() not in JUNK and len(t)>=4 and bool(RESOLVES.search(t))
for k in "source mechanism baseline units stop next_test".split():
    require(full(d.get(k)),k)
rows=d.get("evidence")
require(isinstance(rows,list) and rows,"evidence")
for r in rows:
    require(isinstance(r,dict) and r.get("kind") in ("assumed","sourced","computed","measured"),"kind")
    require(resolves(r.get("reference")),"reference")
    require(real_value(r.get("value")),"value")
    if r["kind"]=="measured":
        require(full(r.get("trace")) and full(r.get("instrument")),"trace/instrument")
# An assumption is not evidence. A record made only of assumptions has nothing to
# check, so it cannot pass as a draft structure.
require(any(r.get("kind") in ("sourced","computed","measured") for r in rows),"no sourced, computed or measured evidence")
def units_ok(text):
    """The field names a unit system or units, not a word.

    "SI" and "SI (m, kg, s, K, J)" pass. "bananas" does not, and neither does a
    value with no unit anywhere in it.
    """
    t = str(text or "").strip()
    if not t:
        return False
    if t.upper().startswith(("SI", "IMPERIAL", "US CUSTOMARY", "CGS")):
        return True
    tokens = [x for x in t.replace(",", " ").replace("(", " ").replace(")", " ").split() if x]
    # N*m, N m and Nm are the same unit written three ways; all of them are right.
    norm = {u.replace(" ", "").replace("*", "").replace("\u00b7", "") for u in UNITS}
    return any(tok in UNITS or tok.replace("*", "").replace("\u00b7", "") in norm for tok in tokens)

require(units_ok(d.get("units")),"units")
print("DRAFT STRUCTURE OK / NO RELEASE")

