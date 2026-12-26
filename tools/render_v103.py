#!/usr/bin/env python3
"""V103 previews, locally generated from engine numbers (not live shots)."""
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = """
const EC=require(%r+"/assets/app.js");const D=require(%r+"/data/data.json");
const u=EC.unifiedBoard89(D,"2027-02-01");
console.log(JSON.stringify({issue:u.issueDate,
 cards:u.cards.map(c=>({ar:c.ar,last:c.lastValue,point:c.next.point,pct:c.next.pctVsLast})),
 probs:EC.probabilities103(D,"2027-02-01").rows,
 impact:EC.egyptImpactLive103(D,"2027-02-01",{}),
 warn:EC.earlyWarning103(D,"2027-02-01")}));
""" % (ROOT, ROOT)
DATA = json.loads(subprocess.check_output(["node", "-e", JS], cwd=ROOT, text=True))
assert [round(c["point"], 2) for c in DATA["cards"]] == [106.19, 3861.05, 16.13, 50.30]
FD = "/usr/share/fonts/truetype/noto/"
def F(n, s): return ImageFont.truetype(FD + n, s)
AR = lambda s: F("NotoSansArabic-Regular.ttf", s)
ARB = lambda s: F("NotoSansArabic-Bold.ttf", s)
NUM = lambda s: ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", s)
NAVY=(11,25,48);GOLD=(198,161,91);WHITE=(255,255,255);PAPER=(245,242,234)
INK=(20,33,59);MUT=(76,90,112);LINE=(221,214,196);UP=(14,124,107);DOWN=(178,58,72)
def tr(d,x,y,s,f,fill=INK): d.text((x,y),s,font=f,fill=fill,anchor="ra",direction="rtl",language="ar")
def tl(d,x,y,s,f,fill=INK): d.text((x,y),s,font=f,fill=fill,anchor="la")
def tri(d,cx,cy,up,col):
    pts=[(cx,cy-7),(cx-8,cy+6),(cx+8,cy+6)] if up else [(cx,cy+7),(cx-8,cy-6),(cx+8,cy-6)]
    d.polygon(pts,fill=col)
def render(w,h,path,mobile=False):
    img=Image.new("RGB",(w,h),PAPER);d=ImageDraw.Draw(img)
    d.rectangle([0,0,w,120 if not mobile else 150],fill=NAVY)
    tr(d,w-28,22,"بوصلة الاقتصاد: حي الآن إصدار ١٠٣",ARB(30 if not mobile else 34),WHITE)
    tr(d,w-28,68,"نتوقّع التغيّر، نقيس الأثر، وندعم القرار - فبراير 2027 - صفر توقعات معتمدة",AR(19 if not mobile else 21),GOLD)
    cols=2 if mobile else 4;cw=(w-56-(cols-1)*16)//cols;ch=170
    for i,c in enumerate(DATA["cards"]):
        x=w-28-(i%cols+1)*cw-(i%cols)*16;y=145+(i//cols)*(ch+16) if not mobile else 175+(i//cols)*(ch+16)
        d.rounded_rectangle([x,y,x+cw,y+ch],14,fill=WHITE,outline=LINE,width=2)
        d.rectangle([x,y,x+cw,y+6],fill=GOLD)
        tr(d,x+cw-16,y+18,{"البترول (برنت)":"البترول برنت","الغاز المسال (اليابان)":"الغاز المسال اليابان","الدولار مقابل الجنيه — شهري IMF":"الدولار مقابل الجنيه شهري"}.get(c["ar"],c["ar"]),ARB(20))
        tl(d,x+16,y+52,f"{c['last']:,.2f}",NUM(22),MUT)
        tl(d,x+16,y+92,f"{c['point']:,.2f}",NUM(32))
        col=UP if c["pct"]>0 else DOWN if c["pct"]<0 else MUT
        tri(d,x+24,y+142,c["pct"]>=0,col)
        tl(d,x+40,y+130,f"{c['pct']:+.2f}%",NUM(20),col)
        p=DATA["probs"][i]
        tr(d,x+cw-16,y+128,f"احتمال الصعود {p['probUpPct']:.0f}٪",AR(18),MUT)
    y=(145+ch+36) if not mobile else (175+2*(ch+16)+20)
    d.rounded_rectangle([28,y,w-28,y+250],14,fill=WHITE,outline=LINE,width=2)
    tr(d,w-48,y+18,"احتمالات ونطاقات - أثر مصر حي - إنذار مبكر - رفع بيانات",ARB(24))
    im=DATA["impact"]
    tr(d,w-48,y+66,f"أثر حي افتراضي: فجوة {im['live']['gap']:.3f} ومتبق {im['live']['residual']:.3f} مليار دولار",AR(21))
    tr(d,w-48,y+106,f"الأساس الثابت: فجوة {im['baseFixed']['gap']:.3f} ومتبق {im['baseFixed']['residual']:.3f}",AR(21),MUT)
    tr(d,w-48,y+146,"الإنذار المبكر بعتبات معلنة وليست حدودا رسمية",AR(21))
    tr(d,w-48,y+186,"ارفع ملف بيانات موثق المصدر والترخيص فتتغير الأرقام تلقائيا والأساس ثابت",AR(21),UP)
    tr(d,w-28,h-44,"معاينة مولدة محليا من أرقام المحرك وليست لقطة متصفح حية",AR(17),MUT)
    img.save(path);print(path,img.size)
out=os.path.expanduser("~/workspace/your_files")
render(1363,936,f"{out}/economic-compass-v103-preview-desktop.png")
render(780,1400,f"{out}/economic-compass-v103-preview-mobile.png",mobile=True)
