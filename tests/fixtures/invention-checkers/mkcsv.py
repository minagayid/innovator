import csv
H='id discipline owner reviewer challenge reply evidence disposition blocked_operation next_test'.split()
def w(name,rows):
    with open(name,'w',newline='') as f:
        c=csv.writer(f); c.writerow(H); [c.writerow(r) for r in rows]
w('rv_clean.csv',[
 ['C-01','DFM','design owner','mfg reviewer','stock 0.2 mm runs 0.18-0.22','tolerance stack redone','drawing D-02 coord 12','VERIFIED','NONE','none'],
 ['C-02','MEASUREMENT','design owner','metrology reviewer','cylinder resolution 0.1 mL too coarse at 30 mL','switched to gravimetric','scale cal 2026-11-30','VERIFIED','NONE','none']])
w('rv_hold.csv',[
 ['C-01','DFM','design owner','mfg reviewer','foil crease at frame clip','frame revised to 4 mm radius','D-03 section B','REVISED','first-article order','bend coupon'],
 ['C-02','MEASUREMENT','design owner','metrology reviewer','dew point logger uncalibrated','calibration booked','cal cert pending','OPEN','bench night 1','calibrated logger']])
w('rv_withdrawn.csv',[
 ['C-01','DFM','design owner','mfg reviewer','objection that was wrong','withdrawn after recalculation','calc sheet 4','WITHDRAWN','first-article order','none'],
 ['C-02','MEASUREMENT','design owner','metrology reviewer','also withdrawn','withdrawn','calc sheet 5','WITHDRAWN','first-article order','none']])
w('rv_onedisc.csv',[
 ['C-01','DFM','design owner','mfg reviewer','x','y','z','VERIFIED','NONE','none']])
