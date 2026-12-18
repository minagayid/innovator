import json,os,csv
# ---------- disclosure records ----------
def rec(**kw):
    base={"source":"innovator-rev-a1f3 / disclosure draft 2026-12-17","mechanism":"radiative condensation on a corrugated foil","baseline":"unassisted foil, same area","units":"SI","stop":"stop if yield gain < 5% of baseline","next_test":"bench coupon at 30% RH","evidence":[]}
    base.update(kw); return base
ok=rec(evidence=[{"kind":"computed","value":"0.42 L/m2/day","reference":"eq. 4, h_fg 2.45 MJ/kg"}])
json.dump(ok,open('rec_ok.json','w'),indent=1)
json.dump(rec(evidence=[{"kind":"measured","value":"0.51 L/m2/day","reference":"run 3"}]),open('rec_measured_bad.json','w'),indent=1)
json.dump(rec(units="bananas",evidence=[{"kind":"assumed","value":"a lot"},{"kind":"assumed","value":"TBD","reference":"gut feel"}]),open('rec_all_assumed.json','w'),indent=1)
# realistic record: a real, boring invention
real={"source":"Innovator record IN-2026-041 rev 2, local repo path","mechanism":"passive radiative condenser: 0.9 m2 corrugated aluminium, 6 deg tilt, PE film cover",
 "baseline":"bare aluminium plate of equal projected area, same night","units":"SI (m, kg, s, K, J)",
 "stop":"stop if measured yield < 0.15 L/m2/night or if dew point margin < 1 K",
 "next_test":"one night, two coupons, alternating positions, dew point logger",
 "evidence":[
  {"kind":"computed","value":"0.31 L/m2/night","reference":"eq. 5, sky temp 15 K below ambient, h 8 W/m2K"},
  {"kind":"sourced","value":"sky depression 12-20 K","reference":"doi:10.1016/j.solener.2019.xx (abstract only)"},
  {"kind":"assumed","value":"aluminium emissivity 0.9","reference":"no coupon measurement yet"},
  {"kind":"measured","value":"0.29 L/m2/night","reference":"run 2, 2026-12-16","trace":"trace_2026-12-16.csv","instrument":"0.1 mL graduated cylinder, cal 2026-11-30"}]}
json.dump(real,open('rec_real.json','w'),indent=1)
# ---------- dossier ----------
root='/tmp/t/dos'
os.makedirs(root,exist_ok=True)
open(root+'/Spec.md','w').write("# Spec\n1. Field: passive water harvesting.\n2. Parts: 1 foil, 2 frame, 3 reservoir.\n")
open(root+'/drawing.svg','w').write("<svg xmlns='http://www.w3.org/2000/svg'><rect width='10' height='10'/></svg>\n")
open(root+'/model.step','w').write("ISO-10303-21;\nHEADER;\nENDSEC;\nDATA;\nENDSEC;\nEND-ISO-10303-21;\n")
with open(root+'/BOM.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(['id','part','qty','material','spec','make_buy','inspection'])
    w.writerow(['P-01','corrugated foil','1','aluminium 1050','0.2 mm, 0.9 m2','buy','thickness gauge'])
    w.writerow(['P-02','frame','2','extruded aluminium','20x20','buy','dimensional'])
    w.writerow(['P-03','reservoir','1','HDPE','2 L','buy','visual'])
