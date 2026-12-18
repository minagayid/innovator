"""Validate the shape of a single review. No automatic authorization."""
import csv,sys
keys='id discipline owner reviewer challenge reply evidence disposition blocked_operation next_test'.split()
issues=[];ids=set();areas=set();holds=[]
with open(sys.argv[1],encoding='utf-8-sig',newline='') as f:
    for line,row in enumerate(csv.DictReader(f),2):
        if None in row or any(not (row.get(k) or '').strip() for k in keys):
            issues.append(str(line)+' missing fields');continue
        r={k:v.strip() for k,v in row.items() if k in keys}
        if r['id'] in ids or r['owner'].casefold()==r['reviewer'].casefold():issues.append(r['id']+' identity')
        ids.add(r['id']);areas.add(r['discipline'])
        if r['disposition'] not in ['OPEN','REVISED','WITHDRAWN','VERIFIED']:issues.append(r['id']+' disposition')
        if r['disposition'] in ['OPEN','REVISED'] and r['blocked_operation']=='NONE':issues.append(r['id']+' missing hold')
        # Only an objection that is still live can hold a release. A withdrawn or
        # verified one keeps its blocked_operation as history and must not block.
        if r['disposition'] in ['OPEN','REVISED'] and r['blocked_operation']!='NONE':
            holds.append((r['id'],r['blocked_operation']))
if areas!={'DFM','MEASUREMENT'}:issues.append('discipline coverage')
print('Records',len(ids),'Errors',issues,'Holds',holds,'NO RELEASE')
sys.exit(2 if issues else (1 if holds else 0))

