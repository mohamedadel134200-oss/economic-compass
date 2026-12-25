#!/usr/bin/env python3
"""V100 independent prototype: design system from scratch + previews.
Real history only (forecast-core.json + licensed Japan LNG). Numbers preserved."""
import json, csv, os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
fc=json.load(open(f"{ROOT}/data/forecast-core.json"))
def hist(key,n=36): return [[h[0][:7],h[1]] for h in fc['series'][key]['history'][-n:]]
rows=list(csv.DictReader(open(f"{ROOT}/data/licensed-history-embedded.csv")))
japan=[[r['period_start'][:7],float(r['value'])] for r in rows if 'lng_japan' in r['series_id']][-36:]
DATA={
 "brent":{"ar":"البترول: برنت","en":"BRENT CRUDE","unit":"دولار لكل برميل","last":95.30,"lastDate":"نوفمبر 2026","status":"توقع بحثي","hist":hist("brent"),
   "fc":{"2027-01":95.30,"2027-02":106.19,"2027-03":96.76}},
 "gold":{"ar":"الذهب العالمي","en":"GOLD","unit":"دولار لكل أونصة","last":3821.00,"lastDate":"نوفمبر 2026","status":"توقع بحثي","hist":hist("gold"),
   "fc":{"2027-01":3821.00,"2027-02":3861.05,"2027-03":3736.27}},
 "gas":{"ar":"الغاز المسال: اليابان","en":"JAPAN LNG","unit":"دولار لكل مليون وحدة حرارية","last":16.66,"lastDate":"نوفمبر 2026","status":"توقع مرجعي","hist":japan,
   "fc":{"2027-01":16.66,"2027-02":16.13,"2027-03":16.66}},
 "usd":{"ar":"الدولار مقابل الجنيه","en":"USD / EGP","unit":"جنيه لكل دولار - شهري","last":50.30,"lastDate":"أغسطس 2026","status":"بيانات قديمة - ليست سعر اليوم","hist":hist("usd_egp_monthly"),
   "fc":{"2027-01":50.30,"2027-02":50.30,"2027-03":50.30}},
}
json.dump(DATA,open("/tmp/v100-data.json","w"),ensure_ascii=False)
print({k:(len(v['hist']),v['hist'][-1]) for k,v in DATA.items()})
