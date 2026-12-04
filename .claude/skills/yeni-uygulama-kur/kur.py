#!/usr/bin/env python3
"""Yeni uygulama iskeleti kurar.
Kullanım: python3 kur.py <hedef_klasor> --ad "Uygulama Adı" --kisa "Kısa" --renk "#0f5257" --aciklama "Bir cümle" --repo "kullanici/repo" [--beceri-kaynak /home/claude/kuran-lab]
- sablon/ içeriğini hedefe kopyalar ({{AD}} {{KISA}} {{RENK}} {{ACIKLAMA}} {{REPO}} {{SURUM}} {{TARIH}} yerleşir); var olan dosyanın üstüne yazmaz.
- Simgeleri (icon.svg, icon-192.png, icon-512.png) addaki ilk harf ve renkle üretir.
- .claude/skills: impeccable, clone-site, dom-clone, shader-extract, remix-site becerilerini --beceri-kaynak repodan kopyalar, proje-notlari'yı yazar."""
import argparse,os,shutil,datetime,json
B=os.path.dirname(os.path.abspath(__file__))
a=argparse.ArgumentParser();a.add_argument('hedef');a.add_argument('--ad',required=True);a.add_argument('--kisa');a.add_argument('--renk',default='#0f5257')
a.add_argument('--aciklama',default='');a.add_argument('--repo',default='');a.add_argument('--beceri-kaynak',default='')
o=a.parse_args();os.makedirs(o.hedef,exist_ok=True)
bugun=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3))).strftime('%Y-%m-%d')
R={'{{AD}}':o.ad,'{{KISA}}':o.kisa or o.ad[:12],'{{RENK}}':o.renk,'{{ACIKLAMA}}':o.aciklama,'{{REPO}}':o.repo,'{{SURUM}}':bugun.replace('-','.')+'-1','{{TARIH}}':bugun}
yaz=[]
for kok,_,dosyalar in os.walk(B+'/sablon'):
  for f in dosyalar:
    k=os.path.join(kok,f);rel=os.path.relpath(k,B+'/sablon');h=os.path.join(o.hedef,rel)
    if os.path.exists(h): print('var, atlandı:',rel);continue
    os.makedirs(os.path.dirname(h),exist_ok=True);s=open(k,encoding='utf-8').read()
    for x,y in R.items(): s=s.replace(x,y)
    open(h,'w',encoding='utf-8').write(s);yaz.append(rel)
# simgeler
harf=o.ad.strip()[0].upper()
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="{o.renk}"/><text x="256" y="340" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" font-size="280" font-weight="800" text-anchor="middle" fill="#fff">{harf}</text></svg>'
if not os.path.exists(o.hedef+'/icon.svg'): open(o.hedef+'/icon.svg','w').write(svg);yaz.append('icon.svg')
try:
  from PIL import Image,ImageDraw,ImageFont
  for n in (192,512):
    p=f'{o.hedef}/icon-{n}.png'
    if os.path.exists(p): continue
    im=Image.new('RGB',(n,n),o.renk);d=ImageDraw.Draw(im)
    fnt=None
    for f in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','/System/Library/Fonts/Supplemental/Arial Bold.ttf','C:/Windows/Fonts/arialbd.ttf'):
      if os.path.exists(f): fnt=ImageFont.truetype(f,int(n*.55));break
    d.text((n/2,n/2),harf,fill='white',font=fnt,anchor='mm') if fnt else d.text((n*.4,n*.35),harf,fill='white')
    im.save(p);yaz.append(os.path.basename(p))
except ImportError: print('PIL yok: PNG simgeler üretilmedi (icon.svg var)')
# beceriler
sk=o.hedef+'/.claude/skills';os.makedirs(sk,exist_ok=True)
if o.beceri_kaynak:
  for ad in ('impeccable','clone-site','dom-clone','shader-extract','remix-site'):
    k=os.path.join(o.beceri_kaynak,'.claude/skills',ad)
    if os.path.isdir(k) and not os.path.exists(sk+'/'+ad): shutil.copytree(k,sk+'/'+ad);yaz.append('.claude/skills/'+ad+'/')
pn=sk+'/proje-notlari/SKILL.md'
if not os.path.exists(pn):
  os.makedirs(os.path.dirname(pn));open(pn,'w').write(open(B+'/proje-notlari.md').read());yaz.append('.claude/skills/proje-notlari/')
print('kuruldu:',o.hedef);[print('  +',y) for y in yaz]
