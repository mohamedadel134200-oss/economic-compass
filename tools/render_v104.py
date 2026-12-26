#!/usr/bin/env python3
"""V104 previews, locally generated from engine numbers (not live shots).
Mirrors the implemented visual-first home: icons, big numbers, prob
bars, chart + Egypt impact card, four actions. Feb 2027 selected."""
import json, subprocess, os, math
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = """
const EC=require(%r+"/assets/app.js");const D=require(%r+"/data/data.json");
const u=EC.unifiedBoard89(D,"2027-02-01");
console.log(JSON.stringify({issue:u.issueDate,
 cards:u.cards.map(c=>({id:c.id,last:c.lastValue,point:c.next.point,
   pct:c.next.pctVsLast,lo:c.next.lo,hi:c.next.hi,
   future:c.future.map(f=>({point:f.point,lo:f.lo,hi:f.hi}))})),
 probs:EC.probabilities103(D,"2027-02-01").rows,
 impact:EC.egyptImpactLive103(D,"2027-02-01",{}),
 hist:EC._hist88(D,"brent").rows.slice(-24).map(r=>r[1])}));
""" % (ROOT, ROOT)
DATA = json.loads(subprocess.check_output(["node", "-e", JS], cwd=ROOT, text=True))
assert [round(c["point"], 2) for c in DATA["cards"]] == [106.19, 3861.05, 16.13, 50.30]
assert DATA["impact"]["live"]["residual"] == 0.31
FD = "/usr/share/fonts/truetype/noto/"
def F(n, s): return ImageFont.truetype(FD + n, s)
AR = lambda s: F("NotoSansArabic-Regular.ttf", s)
ARB = lambda s: F("NotoSansArabic-Bold.ttf", s)
NUM = lambda s: ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", s)
NAVY=(11,25,48);GOLD=(198,161,91);GOLDL=(231,206,154);WHITE=(255,255,255)
PAPER=(246,248,252);INK=(11,25,48);MUT=(76,90,112);LINE=(220,227,234)
UP=(4,120,87);DOWN=(178,58,72);TEAL=(8,126,131);BLUE=(37,99,235)
NAMES={"brent":"برنت","gold":"الذهب","lng_japan":"الغاز","usd_egp_monthly":"الدولار"}
BAR={"brent":NAVY,"gold":GOLD,"lng_japan":TEAL,"usd_egp_monthly":UP}
TINT={"brent":(234,240,248),"gold":(251,240,217),"lng_japan":(224,242,239),
      "usd_egp_monthly":(226,243,232)}
def tr(d,x,y,s,f,fill=INK): d.text((x,y),s,font=f,fill=fill,anchor="ra",direction="rtl",language="ar")
def tl(d,x,y,s,f,fill=INK): d.text((x,y),s,font=f,fill=fill,anchor="la")
def tc(d,x,y,s,f,fill=INK): d.text((x,y),s,font=f,fill=fill,anchor="ma",direction="rtl",language="ar")
def icon(d,cid,cx,cy,r):
    d.ellipse([cx-r,cy-r,cx+r,cy+r],fill=TINT[cid])
    col=BAR[cid]; s=r*0.62
    if cid=="brent":
        d.polygon([(cx,cy-s),(cx+s*0.72,cy+s*0.35),(cx+s*0.45,cy+s*0.8),
                   (cx-s*0.45,cy+s*0.8),(cx-s*0.72,cy+s*0.35)],fill=col)
        d.ellipse([cx-s*0.55,cy+s*0.15,cx+s*0.55,cy+s*0.95],fill=col)
    elif cid=="gold":
        for i,(dx,dy) in enumerate([(0,-0.55),(-0.55,0.05),(0.55,0.05),(0,0.62)]):
            x,y=cx+dx*s,cy+dy*s
            d.polygon([(x-s*0.42,y+s*0.22),(x-s*0.24,y-s*0.22),
                       (x+s*0.24,y-s*0.22),(x+s*0.42,y+s*0.22)],fill=col)
    elif cid=="lng_japan":
        d.polygon([(cx,cy-s),(cx+s*0.6,cy+s*0.1),(cx+s*0.35,cy+s*0.85),
                   (cx-s*0.35,cy+s*0.85),(cx-s*0.6,cy+s*0.1)],fill=col)
        d.ellipse([cx-s*0.3,cy+s*0.25,cx+s*0.3,cy+s*0.85],fill=GOLDL)
    else:
        d.ellipse([cx-s*0.85,cy-s*0.85,cx+s*0.85,cy+s*0.85],outline=col,width=3)
        d.text((cx,cy-s*0.62),"$",font=NUM(int(s*1.25)),fill=col,anchor="ma")
def card(d,x,y,w,h,c,p):
    d.rounded_rectangle([x,y,x+w,y+h],18,fill=WHITE,outline=LINE,width=2)
    d.rounded_rectangle([x,y,x+w,y+7],3,fill=GOLD)
    icon(d,c["id"],x+w-42,y+46,27)
    tr(d,x+w-80,y+24,NAMES[c["id"]],ARB(27))
    tr(d,x+w-80,y+58,"فبراير 2027",AR(17),MUT)
    tl(d,x+18,y+82,f"{c['point']:,.2f}",NUM(44 if w>300 else 38))
    pu=p["probUpPct"]
    tr(d,x+w-18,y+140,"صعود",ARB(21),BAR[c["id"]])
    tl(d,x+18,y+140,f"{pu:.0f}%",NUM(21),BAR[c["id"]])
    bx0,bx1,by=x+18,x+w-18,y+176
    d.rounded_rectangle([bx0,by,bx1,by+9],5,fill=(230,235,242))
    fw=int((bx1-bx0)*pu/100)
    d.rounded_rectangle([bx1-fw,by,bx1,by+9],5,fill=BAR[c["id"]])
    tr(d,x+w-18,y+h-46,f"الآن {c['last']:,.2f}",AR(20),MUT)
    col=UP if c["pct"]>0 else DOWN if c["pct"]<0 else MUT
    chip=f"{c['pct']:+.2f}%"
    tw=d.textlength(chip,font=NUM(20))
    d.rounded_rectangle([x+14,y+h-50,x+34+tw+22,y+h-12],10,
                        fill=(224,242,239) if c["pct"]>0 else (251,231,233) if c["pct"]<0 else (238,242,247))
    cx,cy=x+30,y+h-31
    if c["pct"]>0: d.polygon([(cx,cy-7),(cx-8,cy+6),(cx+8,cy+6)],fill=col)
    elif c["pct"]<0: d.polygon([(cx,cy+7),(cx-8,cy-6),(cx+8,cy-6)],fill=col)
    else: d.rounded_rectangle([cx-8,cy-2,cx+8,cy+2],2,fill=col)
    tl(d,x+44,y+h-44,chip,NUM(20),col)
def chart(d,x,y,w,h):
    c=DATA["cards"][0]
    d.rounded_rectangle([x,y,x+w,y+h],18,fill=WHITE,outline=LINE,width=2)
    icon(d,"brent",x+w-40,y+42,24)
    tr(d,x+w-74,y+24,"برنت",ARB(26))
    tl(d,x+20,y+16,f"{c['point']:,.2f}",NUM(36))
    hist=DATA["hist"]; fut=c["future"]
    vals=hist+[f["point"] for f in fut]
    lo=min(vals+[f["lo"] for f in fut]); hi=max(vals+[f["hi"] for f in fut])
    px0,px1,py0,py1=x+36,x+w-36,y+96,y+h-52
    for i in range(4):
        gy=py0+(py1-py0)*i/3
        d.line([px0,gy,px1,gy],fill=(232,237,244),width=1)
    n=len(vals)
    X=lambda i: px1-(px1-px0)*i/(n-1)  # RTL: history right -> future left? keep time LTR inside chart
    X=lambda i: px0+(px1-px0)*i/(n-1)
    Y=lambda v: py1-(py1-py0)*(v-lo)/(hi-lo)
    band=[(X(len(hist)-1),Y(hist[-1]))]+[(X(len(hist)+i),Y(f["hi"])) for i,f in enumerate(fut)]
    band+=[(X(len(hist)+i),Y(f["lo"])) for i,f in reversed(list(enumerate(fut)))]
    d.polygon(band,fill=(219,234,254))
    pts=[(X(i),Y(v)) for i,v in enumerate(hist)]
    d.line(pts,fill=NAVY,width=3,joint="curve")
    fpts=[pts[-1]]+[(X(len(hist)+i),Y(f["point"])) for i,f in enumerate(fut)]
    for a,b in zip(fpts,fpts[1:]):
        steps=14
        for k in range(0,steps,2):
            t0,t1=k/steps,min(1,(k+1)/steps)
            d.line([a[0]+(b[0]-a[0])*t0,a[1]+(b[1]-a[1])*t0,
                    a[0]+(b[0]-a[0])*t1,a[1]+(b[1]-a[1])*t1],fill=BLUE,width=3)
    for q in fpts: d.ellipse([q[0]-5,q[1]-5,q[0]+5,q[1]+5],fill=BLUE)
    d.ellipse([pts[-1][0]-6,pts[-1][1]-6,pts[-1][0]+6,pts[-1][1]+6],fill=GOLD)
    tl(d,px0,y+h-40,"التاريخ",AR(17),MUT)
    tr(d,px1,y+h-40,"التوقع",ARB(17),BLUE)
def impact(d,x,y,w,h):
    im=DATA["impact"]["live"]
    d.rounded_rectangle([x,y,x+w,y+h],18,fill=NAVY)
    d.polygon([(x+w-58,y+30),(x+w-30,y+66),(x+w-86,y+66)],fill=GOLD)
    d.ellipse([x+w-34,y+24,x+w-20,y+38],fill=GOLDL)
    tr(d,x+w-96,y+34,"أثر مصر",ARB(27),WHITE)
    tl(d,x+22,y+78,f"{im['residual']:.3f}",NUM(62),GOLDL)
    tr(d,x+w-22,y+152,"مليار دولار متبق افتراضي",AR(19),(215,222,236))
    bx0,bx1,by=x+22,x+w-22,y+190
    d.rounded_rectangle([bx0,by,bx1,by+10],5,fill=(52,70,102))
    fw=int((bx1-bx0)*max(0.04,min(1,im["residual"]/im["gap"])))
    d.rounded_rectangle([bx1-fw,by,bx1,by+10],5,fill=GOLD)
    tl(d,x+22,by+14,f"{im['gap']:.3f}",NUM(24),WHITE)
    pu=DATA["probs"][0]["probUpPct"]
    d.polygon([(x+w-44,y+h-58),(x+w-24,y+h-22),(x+w-64,y+h-22)],fill=(245,179,1))
    d.rectangle([x+w-46,y+h-44,x+w-42,y+h-32],fill=NAVY)
    tr(d,x+w-74,y+h-52,"تنبيه مبكر",ARB(23),WHITE)
    tl(d,x+22,y+h-50,f"{pu:.0f}%",NUM(23),GOLDL)
def actions(d,x,y,w,h):
    labels=["التقرير","أثر مصر","لماذا؟","ارفع بيانات"]
    bw=(w-3*14)//4
    for i,lab in enumerate(labels):
        bx=x+w-(i+1)*bw-i*14
        main=(i==0)
        d.rounded_rectangle([bx,y,bx+bw,y+h],14,fill=NAVY if main else WHITE,
                            outline=NAVY if main else LINE,width=2)
        tc(d,bx+bw//2,y+h//2-17,lab,ARB(23),WHITE if main else INK)
def render(w,h,path,mobile=False):
    img=Image.new("RGB",(w,h),PAPER);d=ImageDraw.Draw(img)
    d.rectangle([0,0,w,104],fill=NAVY)
    # compass mark
    cx,cy=w-58,52
    d.ellipse([cx-34,cy-34,cx+34,cy+34],outline=GOLD,width=3)
    d.polygon([(cx,cy-26),(cx+7,cy),(cx,cy+26),(cx-7,cy)],fill=GOLDL)
    d.polygon([(cx-26,cy),(cx,cy-7),(cx+26,cy),(cx,cy+7)],fill=WHITE)
    tr(d,w-108,20,"بوصلة الاقتصاد",ARB(32),WHITE)
    tr(d,w-108,62,"نتوقّع التغيّر، نقيس الأثر، وندعم القرار",AR(18),GOLDL)
    if not mobile:
        for i,lab in enumerate(["يناير","فبراير","مارس"]):
            bx=28+i*118
            sel=(lab=="فبراير")
            d.rounded_rectangle([bx,28,bx+104,76],24,fill=GOLD if sel else (27,46,84))
            tc(d,bx+52,40,lab,ARB(21),NAVY if sel else WHITE)
    y=128
    tr(d,w-28,y,"أين تتجه الأسعار؟",ARB(38))
    tr(d,w-28,y+52,"فبراير 2027",ARB(21),GOLD)
    # zero badge
    bw2=250
    d.rounded_rectangle([28,y+6,28+bw2,y+56],25,fill=(251,231,233))
    tl(d,48,y+14,"0",NUM(30),DOWN)
    tr(d,28+bw2-18,y+18,"توقعات معتمدة",ARB(21),DOWN)
    y+=92
    if mobile:
        for i,lab in enumerate(["مارس","فبراير 2027","يناير"]):
            bw3=(w-56-28)//3; bx=28+i*(bw3+14); sel=("فبراير" in lab)
            d.rounded_rectangle([bx,y,bx+bw3,y+52],26,fill=GOLD if sel else WHITE,
                                outline=LINE,width=2)
            tc(d,bx+bw3//2,y+12,lab,ARB(20),NAVY if sel else MUT)
        y+=70
    cols=2 if mobile else 4
    cw=(w-56-(cols-1)*16)//cols; ch=238
    for i,c in enumerate(DATA["cards"]):
        cx=w-28-(i%cols+1)*cw-(i%cols)*16
        cy=y+(i//cols)*(ch+16)
        card(d,cx,cy,cw,ch,c,DATA["probs"][i])
    y+= (2*(ch+16)+8) if mobile else (ch+24)
    if mobile:
        chart(d,28,y,w-56,300); y+=316
        impact(d,28,y,w-56,310); y+=326
    else:
        iw=int((w-56)*0.30); chw=w-56-iw-16
        chart(d,28+iw+16,y,chw,320)
        impact(d,28,y,iw,320)
        y+=336
    actions(d,28,y,w-56,68); y+=84
    tr(d,w-28,h-40,"معاينة مولدة محليا من أرقام المحرك، صفر توقعات معتمدة",AR(16),MUT)
    img.save(path);print(path,img.size)
out=os.path.expanduser("~/workspace/your_files")
render(1600,1000,f"{out}/economic-compass-v104-preview-desktop.png")
render(860,1740,f"{out}/economic-compass-v104-preview-mobile.png",mobile=True)
