#!/usr/bin/env python3
"""Render V100 previews (desktop+mobile) mirroring prototype/v100.html design.
Real history, preserved numbers, no tofu glyphs (triangles drawn)."""
import json
from PIL import Image, ImageDraw, ImageFont
DATA=json.load(open("/tmp/v100-data.json"))
FD="/usr/share/fonts/truetype/noto/"
def F(name,size): return ImageFont.truetype(FD+name,size)
AR=lambda s:F("NotoSansArabic-Regular.ttf",s)
ARB=lambda s:F("NotoSansArabic-Bold.ttf",s)
ARM=lambda s:F("NotoSansArabic-Medium.ttf",s)
NUM=lambda s:ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",s)
NUMR=lambda s:ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",s)
INK=(10,22,40);INK2=(67,83,107);INK3=(124,138,160);PAPER=(247,245,240)
SURF=(255,255,255);LINE=(228,224,213);LINE2=(238,233,221);NAVY=(11,25,48)
GOLD=(184,145,47);UP=(6,118,71);UPBG=(230,244,236);DOWN=(180,35,42);DOWNBG=(251,234,233)
FLAT=(102,112,133);FLATBG=(238,240,243)
MONTH="2027-03"
def rr(d,box,r,**kw): d.rounded_rectangle(box,radius=r,**kw)
def text_r(d,x,y,s,font,fill=INK):  # right-aligned (RTL start)
    d.text((x,y),s,font=font,fill=fill,anchor="ra",direction="rtl",language="ar")
def text_l(d,x,y,s,font,fill=INK):
    d.text((x,y),s,font=font,fill=fill,anchor="la")
def spark(d,x,y,w,h,hist,color):
    vs=[p[1] for p in hist];mn,mx=min(vs),max(vs);rg=(mx-mn) or 1
    pts=[(x+i/(len(vs)-1)*w, y+h-(v-mn)/rg*(h-6)-3) for i,v in enumerate(vs)]
    d.polygon(pts+[(x+w,y+h),(x,y+h)],fill=tuple(int(c*.12+255*.88) for c in color))
    d.line(pts,fill=color,width=3,joint="curve")
def pill(d,x_right,y,ch):
    cls="flat" if abs(ch)<.005 else ("up" if ch>0 else "down")
    bg,fg={"up":(UPBG,UP),"down":(DOWNBG,DOWN),"flat":(FLATBG,FLAT)}[cls]
    s=f"{ch:+.2f}%" if cls!="flat" else "0.00%"
    f=NUM(26);tw=d.textlength(s,font=f);w=tw+ (52 if cls!="flat" else 36)
    rr(d,[x_right-w,y,x_right,y+44],22,fill=bg)
    tx=x_right-18
    if cls!="flat":
        cx=tx-8;cy=y+22
        if cls=="up": d.polygon([(cx,cy-8),(cx-9,cy+7),(cx+9,cy+7)],fill=fg)
        else: d.polygon([(cx,cy+8),(cx-9,cy-7),(cx+9,cy-7)],fill=fg)
        tx-=30
    d.text((tx,y+8),s,font=f,fill=fg,anchor="ra")
    return cls
def card(d,x,y,w,h,key,sel=False):
    m=DATA[key];f=m["fc"][MONTH];ch=(f/m["last"]-1)*100
    rr(d,[x,y,x+w,y+h],28,fill=SURF,outline=NAVY if sel else LINE,width=3 if sel else 2)
    px=x+w-36
    text_l(d,x+36,y+30,m["en"],NUM(20),INK3)
    text_r(d,px,y+58,m["ar"],ARB(31))
    text_r(d,px,y+112,"آخر سعر متاح - "+m["lastDate"],AR(24),INK3)
    s=f"{m['last']:,.2f}";d.text((px,y+146),s,font=NUM(30),fill=INK2,anchor="ra")
    s=f"{f:,.2f}";d.text((px,y+188),s,font=NUM(min(62,int(w/5.4))),fill=INK,anchor="ra")
    text_r(d,px,y+262,m["unit"],AR(23),INK3)
    cls=pill(d,px,y+300,ch)
    spark(d,x+36,y+372,w-72,72,m["hist"],UP if ch>=0 else DOWN)
    d.line([x+36,y+h-76,x+w-36,y+h-76],fill=LINE2,width=2)
    dotc=DOWN if key=="usd" else GOLD
    st=m["status"] if w>420 else m["status"].split(" - ")[0];tw=d.textlength(st,font=AR(23))
    d.ellipse([px-14,y+h-52,px,y+h-38],fill=dotc)
    text_r(d,px-24,y+h-62,st,AR(23),INK3)
    text_l(d,x+36,y+h-62,"التفاصيل",ARM(23),INK2)
def chart(d,x,y,w,h,key="brent"):
    m=DATA[key];hist=m["hist"];fcs=[m["fc"][k] for k in sorted(m["fc"])]
    allv=[p[1] for p in hist]+fcs;mn,mx=min(allv),max(allv);pad=(mx-mn)*.14 or 1;mn-=pad;mx+=pad
    L,R,T,B=x+16,x+w-118,y+26,y+h-58;n=len(hist)+len(fcs)-1
    X=lambda i:L+i/n*(R-L);Y=lambda v:T+(mx-v)/(mx-mn)*(B-T)
    for g in range(5):
        v=mn+(mx-mn)*g/4;yy=Y(v)
        d.line([L,yy,R,yy],fill=LINE2,width=2)
        d.text((R+14,yy),f"{v:,.0f}",font=NUMR(22),fill=INK3,anchor="lm")
    for i in range(0,len(hist),6 if w>900 else 12):
        d.text((X(i),B+14),hist[i][0],font=NUMR(20),fill=INK3,anchor="ma")
    li=len(hist)-1;lv=hist[-1][1]
    band=[(X(li),Y(lv))]+[(X(li+i+1),Y(v*1.14)) for i,v in enumerate(fcs)]+\
         [(X(li+len(fcs)-i),Y(v*.86)) for i,v in enumerate(reversed(fcs))]
    d.polygon(band,fill=(243,234,211))
    d.line([(X(i),Y(p[1])) for i,p in enumerate(hist)],fill=NAVY,width=5,joint="curve")
    pts=[(X(li),Y(lv))]+[(X(li+i+1),Y(v)) for i,v in enumerate(fcs)]
    for a,b in zip(pts,pts[1:]):
        seg=14;dx,dy=b[0]-a[0],b[1]-a[1];ln=(dx*dx+dy*dy)**.5;t=0
        while t<ln:
            t2=min(t+seg,ln)
            d.line([a[0]+dx*t/ln,a[1]+dy*t/ln,a[0]+dx*t2/ln,a[1]+dy*t2/ln],fill=GOLD,width=5)
            t+=seg*1.8
    ex,ey=pts[-1]
    d.ellipse([ex-11,ey-11,ex+11,ey+11],fill=GOLD,outline=SURF,width=4)
    d.text((ex-20,ey-52),f"{fcs[-1]:,.2f}",font=NUM(30),fill=INK,anchor="ra")
def mark(d,cx,cy,r):
    d.ellipse([cx-r,cy-r,cx+r,cy+r],outline=GOLD,width=3)
    d.ellipse([cx-r*.62,cy-r*.62,cx+r*.62,cy+r*.62],outline=(184,145,47),width=2)
    d.polygon([(cx,cy-r*.82),(cx-r*.16,cy),(cx+r*.16,cy)],fill=GOLD)
    d.polygon([(cx,cy+r*.82),(cx-r*.16,cy),(cx+r*.16,cy)],fill=(150,165,190))
    d.ellipse([cx-6,cy-6,cx+6,cy+6],fill=NAVY,outline=GOLD,width=2)

# ---------- DESKTOP 2560x1600 ----------
W,H=2560,1700;img=Image.new("RGB",(W,H),PAPER);d=ImageDraw.Draw(img)
d.rectangle([0,0,W,118],fill=NAVY)
mark(d,W-110,59,34)
text_r(d,W-168,34,"بوصلة الاقتصاد",ARB(36),(255,255,255))
nav=["الرئيسية","التوقعات","الأسواق","ماذا لو؟","غرفة القرار","التقارير"];nx=W-560
for i,t in enumerate(nav):
    text_r(d,nx,42,t,ARB(27) if i==0 else ARM(27),(255,255,255) if i==0 else (198,208,224))
    if i==0: d.line([nx-d.textlength(t,font=ARB(27)),92,nx,92],fill=GOLD,width=4)
    nx-=d.textlength(t,font=ARM(27))+64
rr(d,[64,32,560,86],27,outline=(90,110,140),width=2)
text_l(d,92,46,"إصدار التوقع 21 ديسمبر 2026 - بحثي",ARM(24),(232,237,245))
# headline
text_r(d,W-64,168,"نتوقّع التغيّر - نقيس الأثر - ندعم القرار",ARB(24),GOLD)
text_r(d,W-64,208,"أين تتجه الأسعار المؤثرة على مصر؟",ARB(66))
text_r(d,W-64,300,"أربعة أسواق، توقع واحد واضح لكل سوق، ونطاق عدم يقين معلن - بلا أرقام مخترعة.",AR(30),INK2)
# segmented
sx,sy,sw=64,196,640
text_l(d,sx,sy-44,"شهر التوقع المستهدف",AR(24),INK3)
rr(d,[sx,sy,sx+sw,sy+84],22,fill=(236,232,220))
labels=["مارس 2027","فبراير 2027","يناير 2027"]
for i,t in enumerate(labels):
    bx=sx+8+i*((sw-16)//3);bw=(sw-16)//3
    if i==0: rr(d,[bx,sy+8,bx+bw,sy+76],16,fill=NAVY)
    tw=d.textlength(t,font=ARB(28))
    d.text((bx+bw/2,sy+24),t,font=ARB(28),fill=(255,255,255) if i==0 else INK2,anchor="ma",direction="rtl",language="ar")
# cards RTL order: brent rightmost
keys=["brent","gold","gas","usd"];cw=(W-128-3*28)//4;cy=392;chh=560
for i,k in enumerate(keys):
    x=W-64-cw-i*(cw+28);card(d,x,cy,cw,chh,k,sel=(k=="brent"))
# chart + rail
py=cy+chh+28;ph=560
rr(d,[64,py,W-64-660,py+ph],28,fill=SURF,outline=LINE,width=2)
text_r(d,W-64-660-40,py+34,"البترول - برنت: تاريخ وتوقع",ARB(34))
text_r(d,W-64-660-40,py+88,"آخر 36 شهرًا من البيانات المرخصة، ثم التوقع المتقطع حتى مارس 2027",AR(25),INK3)
chart(d,110,py+140,W-64-660-110-40,ph-190)
rx=W-64-632
rr(d,[rx,py,W-64,py+ph],28,fill=SURF,outline=LINE,width=2)
text_r(d,W-104,py+34,"قراءة سريعة - مارس 2027",ARB(30))
reads=[("برنت 96.76","ارتفاع بحثي محدود بنسبة 1.53٪ عن آخر سعر 95.30."),
("الذهب 3,736.27","تراجع بحثي بنسبة 2.22٪ عن 3,821.00."),
("الغاز والدولار ثابتان","عند آخر قيمة؛ الدولار من أغسطس 2026 وليس سعر اليوم."),
("صفر توقعات معتمدة","لا نموذج أثبت تفوقًا مستقرًا على آخر قيمة بكل الآفاق.")]
ry=py+96
for t,s in reads:
    d.line([rx+36,ry-14,W-100,ry-14],fill=LINE2,width=2)
    text_r(d,W-104,ry,t,ARB(27))
    # wrap manually by words to width 540
    words=s.split();lines=[];cur=""
    for wd in words:
        if d.textlength(cur+" "+wd,font=AR(25))>540: lines.append(cur);cur=wd
        else: cur=(cur+" "+wd).strip()
    lines.append(cur)
    for j,ln in enumerate(lines): text_r(d,W-104,ry+42+j*38,ln,AR(25),INK2)
    ry+=40+len(lines)*36+20
img.save("/home/hatch/workspace/your_files/economic-compass-v100-preview-desktop.png")
print("desktop",img.size)

# ---------- MOBILE 780x1688 ----------
W,H=780,2140;img=Image.new("RGB",(W,H),PAPER);d=ImageDraw.Draw(img)
d.rectangle([0,0,W,104],fill=NAVY)
mark(d,W-62,52,30);text_r(d,W-112,30,"بوصلة الاقتصاد",ARB(33),(255,255,255))
rr(d,[28,28,300,76],24,outline=(90,110,140),width=2)
text_l(d,48,40,"بحثي - صفر معتمد",ARM(22),(232,237,245))
text_r(d,W-36,140,"نتوقّع التغيّر - نقيس الأثر - ندعم القرار",ARB(22),GOLD)
text_r(d,W-36,178,"أين تتجه الأسعار",ARB(52))
text_r(d,W-36,244,"المؤثرة على مصر؟",ARB(52))
text_r(d,W-36,322,"أربعة أسواق، توقع واضح لكل سوق،",AR(27),INK2)
text_r(d,W-36,362,"ونطاق عدم يقين معلن.",AR(27),INK2)
sy=428;rr(d,[36,sy,W-36,sy+80],20,fill=(236,232,220))
for i,t in enumerate(labels):
    bw=(W-88)//3;bx=44+i*bw
    if i==0: rr(d,[bx,sy+8,bx+bw,sy+72],14,fill=NAVY)
    d.text((bx+bw/2,sy+22),t,font=ARB(26),fill=(255,255,255) if i==0 else INK2,anchor="ma",direction="rtl",language="ar")
cw=(W-72-20)//2;cy=540;chh=520
for i,k in enumerate(keys):
    col=i%2;row=i//2
    x=W-36-cw-col*(cw+20);y=cy+row*(chh+20)
    # compact card: reuse card() with scaled expectations (h=520)
    card(d,x,y,cw,chh,k,sel=(k=="brent"))
py=cy+2*chh+56
rr(d,[36,py,W-36,H-150],28,fill=SURF,outline=LINE,width=2)
text_r(d,W-72,py+28,"برنت: تاريخ وتوقع",ARB(30))
chart(d,64,py+92,W-128,H-150-py-130)
d.rectangle([0,H-104,W,H],fill=NAVY)
items=["الرئيسية","التوقعات","القرار","التقارير","المزيد"]
for i,t in enumerate(items):
    cx=W-(i+.5)*W/5
    d.text((cx,H-70),t,font=ARB(24) if i==0 else ARM(24),
           fill=(255,255,255) if i==0 else (174,189,210),anchor="ma",direction="rtl",language="ar")
    if i==0: d.ellipse([cx-5,H-92,cx+5,H-82],fill=GOLD)
img.save("/home/hatch/workspace/your_files/economic-compass-v100-preview-mobile.png")
print("mobile",img.size)
