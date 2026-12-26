#!/usr/bin/env python3
"""V101 previews (desktop 1363x936 + mobile), locally generated.

Numbers come from the platform's own engine (node EC.unifiedBoard89 /
EC.sparkline94), never hand-typed. These are PIL renderings mirroring
the V101 layout, NOT live browser screenshots. Triangles are drawn,
no emoji/tofu glyphs."""
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = """
const EC=require(%r+"/assets/app.js");
const D=require(%r+"/data/data.json");
const out={months:{},cards:{}};
for(const t of ["2027-01-01","2027-02-01","2027-03-01"]){
  const u=EC.unifiedBoard89(D,t);
  out.months[t]=u.cards.map(c=>c.next.point);
  out.issue=u.issueDate;
  for(const c of u.cards) out.cards[c.id]={
    ar:c.ar,en:c.en,unit:c.unit,last:c.lastValue,lastPeriod:c.lastPeriod,
    point:c.next.point,pct:c.next.pctVsLast,lo:c.next.lo,hi:c.next.hi,
    spark:EC.sparkline94(D,c.id,24).points.map(p=>p.value)};
}
console.log(JSON.stringify(out));
""" % (ROOT, ROOT)
DATA = json.loads(subprocess.check_output(
    ["node", "-e", JS], cwd=ROOT, text=True))
IDS = ["brent", "gold", "lng_japan", "usd_egp_monthly"]
# March 2027 selected, as in the browser-back regression
assert [round(x, 2) for x in DATA["months"]["2027-03-01"]] == \
    [96.76, 3736.27, 16.66, 50.30], DATA["months"]

FD = "/usr/share/fonts/truetype/noto/"
def F(name, size): return ImageFont.truetype(FD + name, size)
AR = lambda s: F("NotoSansArabic-Regular.ttf", s)
ARB = lambda s: F("NotoSansArabic-Bold.ttf", s)
NUM = lambda s: ImageFont.truetype(
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", s)
NUMR = lambda s: ImageFont.truetype(
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", s)

NAVY = (11, 25, 48); NAVY2 = (18, 38, 74); GOLD = (198, 161, 91)
GOLDL = (231, 206, 154); WHITE = (255, 255, 255); PAPER = (245, 242, 234)
CARD = (255, 255, 255); INK = (20, 33, 59); MUT = (76, 90, 112)
LINE = (221, 214, 196); UP = (14, 124, 107); DOWN = (178, 58, 72)
UPBG = (224, 242, 239); DOWNBG = (251, 231, 233); FLATBG = (237, 241, 245)

def rr(d, box, r, **kw): d.rounded_rectangle(box, radius=r, **kw)
def tr(d, x, y, s, font, fill=INK):
    d.text((x, y), s, font=font, fill=fill, anchor="ra",
           direction="rtl", language="ar")
def tl(d, x, y, s, font, fill=INK):
    d.text((x, y), s, font=font, fill=fill, anchor="la")
def tc(d, x, y, s, font, fill=INK):
    d.text((x, y), s, font=font, fill=fill, anchor="ma",
           direction="rtl", language="ar")
def wlen(d, s, font):
    return d.textlength(s, font=font, direction="rtl", language="ar")

def slogan(d, x_right, y, size):
    words = [("نتوقّع", WHITE), ("التغيّر،", GOLDL), ("نقيس", WHITE),
             ("الأثر،", GOLDL), ("وندعم", WHITE), ("القرار", GOLDL)]
    f = ARB(size); x = x_right
    for word, color in words:
        tr(d, x, y, word, f, color)
        x -= wlen(d, word, f) + size * 0.32
    return x

def spark(d, x, y, w, h, vals, color):
    mn, mx = min(vals), max(vals); rg = (mx - mn) or 1
    pts = [(x + i / (len(vals) - 1) * w,
            y + h - (v - mn) / rg * (h - 6) - 3)
           for i, v in enumerate(vals)]
    d.polygon(pts + [(x + w, y + h), (x, y + h)],
              fill=tuple(int(c * .12 + 255 * .88) for c in color))
    d.line(pts, fill=color, width=3, joint="curve")

def pct_pill(d, x_right, y, pct):
    cls = "flat" if abs(pct) < .005 else ("up" if pct > 0 else "down")
    bg, fg = {"up": (UPBG, UP), "down": (DOWNBG, DOWN),
              "flat": (FLATBG, MUT)}[cls]
    s = f"{pct:+.2f}%" if cls != "flat" else "0.00%"
    f = NUM(17); w = d.textlength(s, font=f) + (40 if cls != "flat" else 24)
    rr(d, [x_right - w, y, x_right, y + 32], 16, fill=bg)
    tx = x_right - 12
    if cls != "flat":
        cx, cy = tx - 6, y + 16
        if cls == "up":
            d.polygon([(cx, cy - 6), (cx - 7, cy + 5), (cx + 7, cy + 5)], fill=fg)
        else:
            d.polygon([(cx, cy + 6), (cx - 7, cy - 5), (cx + 7, cy - 5)], fill=fg)
        tx -= 22
    d.text((tx, y + 5), s, font=f, fill=fg, anchor="ra")

UNITS = {"brent": "دولار للبرميل", "gold": "دولار للأونصة",
         "lng_japan": "دولار لمليون وحدة حرارية",
         "usd_egp_monthly": "جنيه للدولار شهريًا"}
NAMES = {"brent": "نفط برنت", "gold": "الذهب العالمي",
         "lng_japan": "الغاز المسال الياباني",
         "usd_egp_monthly": "الدولار مقابل الجنيه"}
MONTHS_AR = {"01":"يناير","02":"فبراير","03":"مارس","04":"أبريل",
 "05":"مايو","06":"يونيو","07":"يوليو","08":"أغسطس","09":"سبتمبر",
 "10":"أكتوبر","11":"نوفمبر","12":"ديسمبر"}
def period_ar(p):
    y, m = p[:4], p[5:7]
    return MONTHS_AR[m] + " " + y

def card(d, x, y, w, h, cid):
    c = DATA["cards"][cid]
    rr(d, [x, y, x + w, y + h], 18, fill=CARD, outline=LINE, width=2)
    d.rectangle([x + 14, y, x + w - 14, y + 4], fill=GOLD)
    px = x + w - 18
    tr(d, px, y + 14, NAMES[cid], ARB(20 if w > 220 else 17))
    tr(d, px, y + 48, "آخر سعر متاح - " + period_ar(c["lastPeriod"]), AR(15 if w > 220 else 13), MUT)
    d.text((px, y + 72), f"{c['last']:,.2f}", font=NUM(19),
           fill=MUT, anchor="ra")
    tr(d, px, y + 104, "توقع مارس 2027", AR(16), MUT)
    d.text((px, y + 128), f"{c['point']:,.2f}", font=NUM(min(34, int(w / 6.0))),
           fill=NAVY2, anchor="ra")
    tr(d, px, y + 172, UNITS[cid], AR(14), MUT)
    pct_pill(d, px, y + 198, c["pct"])
    spark(d, x + 18, y + 242, w - 36, 44, c["spark"],
          UP if c["pct"] >= 0 else DOWN)
    tr(d, px, y + h - 56, "النطاق التقديري", AR(13), MUT)
    tl(d, x + 18, y + h - 32, f"{c['lo']:,.2f} - {c['hi']:,.2f}",
       NUMR(14), MUT)

def months(d, x, y, w, h=48):
    labels = ["يناير 2027", "فبراير 2027", "مارس 2027"]
    bw = (w - 16) / 3
    for i, lab in enumerate(labels):
        # RTL: January rightmost, March leftmost and selected
        bx = x + w - (i + 1) * bw - i * 8
        sel = i == 2
        rr(d, [bx, y, bx + bw, y + h], h // 2,
           fill=NAVY2 if sel else (237, 241, 245),
           outline=GOLD if sel else LINE, width=2)
        tc(d, bx + bw / 2, y + h / 2 - 14, lab, ARB(19),
           WHITE if sel else INK)

def header(d, W, compact=False):
    d.rectangle([0, 0, W, 58], fill=NAVY)
    d.rectangle([0, 58, W, 61], fill=GOLD)
    rr(d, [W - 58, 8, W - 16, 50], 10, outline=GOLD, width=2)
    tc(d, W - 37, 14, "ب", ARB(24), GOLDL)
    tr(d, W - 70, 6, "بوصلة الاقتصاد", ARB(21), WHITE)
    tr(d, W - 70, 34, "فريق بوصلة القرار", AR(14), GOLDL)
    if not compact:
        bx = 24
        for i, lab in enumerate(["بحث شامل", "جولة موجهة", "EN",
                                 "الوضع الليلي", "التنزيلات"]):
            bw = 118 if i < 2 else 92
            rr(d, [bx, 10, bx + bw, 48], 12,
               outline=(120, 140, 170), width=1)
            if lab == "EN":
                d.text((bx + bw / 2, 17), lab, font=NUMR(15),
                       fill=WHITE, anchor="ma")
            else:
                tc(d, bx + bw / 2, 17, lab, AR(15), WHITE)
            bx += bw + 10

def topnav(d, x, y, w):
    labels = ["الرئيسية", "التوقعات", "تحليل الأسواق", "ماذا لو؟",
              "غرفة القرار", "التقارير والبيانات"]
    levels = ["مواطن", "باحث", "صانع قرار"]
    bw = (w - 8 * 7) / 9
    for i, lab in enumerate(labels + levels):
        bx = x + w - (i + 1) * bw - i * 8
        cur = i == 0
        rr(d, [bx, y, bx + bw, y + 44], 22,
           fill=NAVY if cur else CARD,
           outline=GOLD if cur else LINE, width=2)
        tc(d, bx + bw / 2, y + 9, lab, ARB(16) if cur else AR(16),
           (245, 242, 234) if cur else INK)

def hero(d, x, y, w, h, size=34):
    rr(d, [x, y, x + w, y + h], 20, fill=NAVY)
    d.rectangle([x, y + h - 3, x + w, y + h], fill=GOLD)
    tr(d, x + w - 28, y + 16,
       "منصة عربية لذكاء الأسواق ودعم القرار", ARB(16), GOLDL)
    slogan(d, x + w - 28, y + 44, size)
    if w < 560:
        tr(d, x + w - 28, y + 44 + size + 14,
           "أربعة أسواق وشهر مستقبلي تختاره،", AR(16), (215, 222, 236))
        tr(d, x + w - 28, y + 44 + size + 42,
           "نطاق عدم يقين معلن - صفر توقعات معتمدة.", AR(16),
           (215, 222, 236))
    else:
        tr(d, x + w - 28, y + 44 + size + 16,
           "أربعة أسواق، شهر مستقبلي تختاره، نطاق عدم يقين معلن - "
           "بحثي ومرجعي، صفر توقعات معتمدة.", AR(17), (215, 222, 236))
    tr(d, x + w - 28, y + h - 36,
       "إصدار التوقع " + period_ar(DATA["issue"]) + " - الهدف مارس 2027",
       AR(15), (195, 203, 218))
    if w < 560:
        return
    # compass, left side
    cx, cy, r = x + 105, y + h / 2, min(62, h / 2 - 18)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=GOLDL, width=2)
    d.ellipse([cx - r * .62, cy - r * .62, cx + r * .62, cy + r * .62],
              outline=(120, 140, 170), width=1)
    d.polygon([(cx, cy - r + 8), (cx + 9, cy), (cx, cy - 8), (cx - 9, cy)],
              fill=GOLDL)
    d.polygon([(cx, cy + r - 8), (cx + 9, cy), (cx, cy + 8), (cx - 9, cy)],
              fill=(143, 163, 196))
    d.ellipse([cx - 8, cy - 8, cx + 8, cy + 8], fill=NAVY, outline=GOLDL, width=2)

def footer_note(d, W, y):
    tc(d, W / 2, y,
       "معاينة مولّدة محليًا من الأرقام الفعلية - ليست لقطة متصفح حية"
       " - الإصدار 101 غير منشور - صفر توقعات معتمدة",
       AR(15), MUT)

def desktop():
    W, H = 1363, 936
    img = Image.new("RGB", (W, H), PAPER); d = ImageDraw.Draw(img)
    header(d, W)
    x, w = 82, W - 164
    topnav(d, x, 74, w)
    hero(d, x, 130, w, 168, 36)
    # home head strip
    y = 310
    rr(d, [x, y, x + w, y + 52], 14, fill=NAVY2)
    tr(d, x + w - 22, y + 10,
       "الأسواق الأربعة - نتوقّع التغيّر، نقيس الأثر، وندعم القرار",
       ARB(20), WHITE)
    tl(d, x + 22, y + 14, "إصدار " + period_ar(DATA["issue"]), AR(15), (215, 222, 236))
    months(d, x, y + 64, w)
    cy = y + 128; cw = (w - 24) / 4
    for i, cid in enumerate(IDS):
        card(d, x + w - (i + 1) * cw - i * 8, cy, cw, 330, cid)
    footer_note(d, W, cy + 348)
    return img

def mobile():
    W, H = 390, 844
    img = Image.new("RGB", (W, H), PAPER); d = ImageDraw.Draw(img)
    header(d, W, compact=True)
    x, w = 14, W - 28
    labels = ["الرئيسية", "التوقعات", "الأسواق", "ماذا لو؟"]
    bw = (w - 24) / 4
    for i, lab in enumerate(labels):
        bx = x + w - (i + 1) * bw - i * 8
        cur = i == 0
        rr(d, [bx, 72, bx + bw, 114], 21,
           fill=NAVY if cur else CARD, outline=GOLD if cur else LINE, width=2)
        tc(d, bx + bw / 2, 81, lab, AR(15),
           (245, 242, 234) if cur else INK)
    hero(d, x, 126, w, 190, 18)
    months(d, x, 330, w, 46)
    cw = (w - 10) / 2
    for i, cid in enumerate(IDS[:2]):
        card(d, x + w - (i + 1) * cw - i * 10, 390, cw, 330, cid)
    # bottom nav
    d.rectangle([0, H - 64, W, H], fill=NAVY)
    d.rectangle([0, H - 64, W, H - 61], fill=GOLD)
    for i, lab in enumerate(["الرئيسية", "الأسواق", "صدمة", "تقرير", "القرار"]):
        bx = W - (i + 1) * (W / 5)
        if i == 0:
            rr(d, [bx + 6, H - 54, bx + W / 5 - 6, H - 10], 12, fill=GOLD)
        tc(d, bx + W / 10, H - 44, lab, ARB(15),
           NAVY if i == 0 else (245, 242, 234))
    tc(d, W / 2, 732, "معاينة مولّدة محليًا - ليست لقطة حية",
       AR(14), MUT)
    return img

if __name__ == "__main__":
    out = os.path.expanduser("~/workspace/your_files")
    os.makedirs(out, exist_ok=True)
    for name, img in [("desktop", desktop()), ("mobile", mobile())]:
        p = os.path.join(out, f"economic-compass-v101-preview-{name}.png")
        img.save(p)
        img.save(os.path.join(ROOT, "preview",
                              f"economic-compass-v101-preview-{name}.png"))
        print(p, img.size)
