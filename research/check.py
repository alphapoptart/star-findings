"""Run python research/check.py from a checkout of star-findings. No network."""
import csv,json,statistics
from pathlib import Path
root=Path(__file__).resolve().parent.parent
def read(path):
    with (root/path).open(encoding='utf-8-sig',newline='') as f:
        return list(csv.DictReader(f))
def check(value):
    if not value: raise ValueError('Check failed')
manifest=json.loads((root/'research/counts.json').read_text())
for path,n in manifest.items():
    rows=read(path)
    check(len(rows)==n and all(None not in row for row in rows))
print(len(manifest),'tables,',sum(manifest.values()),'data rows')
for tic,n in [('462870995',32),('27651072',29),('302670750',7),('32263737',4)]:
    rows=[r for r in read('tic-'+tic+'/dips.csv') if r['telescope']=='TESS' and 'not in the fit' not in r['note']]
    check(len(rows)==n)
    print(tic,len(rows),'retained TESS rows')
times=read('toi-475/transit_times.csv')
offsets=[24*(float(r['bjd_tdb_mid'])-2458442.48656-8.2617663*int(r['transit_number'])) for r in times]
check(max(abs(x-float(r['hours_from_listed_time'])) for x,r in zip(offsets,times))<0.01)
for a,b in [(87,87),(98,98),(107,109)]:
    print(a,b,round(statistics.mean(x for x,r in zip(offsets,times) if a<=int(r['tess_sector'])<=b),3),'hours')
r=read('kepler/counts.csv')[0]
check(int(r['found'])==len(read('kepler/twelve_hosts.csv')))
check(round(int(r['found'])/float(r['expected']),2)==float(r['ratio']))
check(len({r['tic'] for r in read('seven-stars/seven_periods.csv')})==7)
print('Table checks passed. No raw photometry or orbital fits were rerun.')
