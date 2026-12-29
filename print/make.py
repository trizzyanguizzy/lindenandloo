"""Makes every print file. python3 print/make.py --name "Your Name" --phone "(402) 555-0100" --couple "Ana & Will"
Needs: pip install playwright qrcode fonttools brotli, plus node. Output goes to print/out (not published)."""
import re,argparse,subprocess,json,pathlib,io,shutil
import qrcode, qrcode.image.svg
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from playwright.sync_api import sync_playwright
a=argparse.ArgumentParser();a.add_argument('--name',default='Tristan');a.add_argument('--phone',default='(402) 555-0100');a.add_argument('--email',default='hello@lindenandloo.com');a.add_argument('--web',default='lindenandloo.com');a.add_argument('--couple',default='Ana & Will');a=a.parse_args()
R=pathlib.Path(__file__).resolve().parent.parent;O=R/'print/out';shutil.rmtree(O,ignore_errors=True);O.mkdir(parents=True)
art=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import * as a from './src/art.mjs';import c from './site.config.mjs';console.log(JSON.stringify({night:a.paper(a.PAL.night),day:a.paper(a.PAL.day),leaf:a.LEAF,veins:a.VEINS,t:a.trailer(c.trailers[1])}))"],cwd=R))
import base64;uri=lambda s:'data:image/svg+xml;base64,'+base64.b64encode(s.encode()).decode()
q=qrcode.QRCode(border=0,error_correction=qrcode.constants.ERROR_CORRECT_M);q.add_data('https://'+a.web);q.make();m=q.get_matrix();n=len(m)
qr=f'<svg class="qr" viewBox="0 0 {n} {n}" shape-rendering="crispEdges"><path fill="#14291F" d="'+''.join(f'M{x},{y}h1v1h-1z' for y,r in enumerate(m) for x,v in enumerate(r) if v)+'"/></svg>'
leaf=lambda c='#2F6B50',v='#fff',cls='lf':f'<svg class="{cls}" viewBox="-46 -50 92 110"><path d="{art["leaf"]}" fill="{c}"/><path d="{art["veins"]}" fill="none" stroke="{v}" stroke-width="3.2" stroke-linecap="round"/></svg>'
arrow=lambda f:f'<svg class="arr" viewBox="0 0 200 90" style="transform:scaleX({f})"><path d="M10,45H178M138,10L180,45L138,80" fill="none" stroke="#C39A45" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/></svg>'
fonts=f"@font-face{{font-family:Y;src:url({(R/'src/assets/young-serif.woff2').as_uri()})}}@font-face{{font-family:H;src:url({(R/'src/assets/hanken.woff2').as_uri()});font-weight:100 900}}"
base=fonts+f"*{{box-sizing:border-box;margin:0}}body{{-webkit-print-color-adjust:exact;print-color-adjust:exact}}.pg{{position:relative;overflow:hidden;color:#14291F;font-family:H;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;break-after:page;background:#FDFEFC}}.pg:last-child{{break-after:auto}}.wp{{position:absolute;inset:0}}.pg>:not(.wp){{position:relative}}h1{{white-space:nowrap}}h1{{font-family:Y;font-weight:400;line-height:1.05}}.oval{{background:#FDFEFC;border:solid #C39A45;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center}}svg{{display:block}}"
W=a.web
def paper(kind,w,h,tile,unit='in'):
    inner=art[kind];inner=inner[inner.index('>')+1:-6];th=tile*340/300;ox=(w%tile)/2-tile;oy=(h%th)/2-th;u=''
    y=oy
    while y<h:
        x=ox
        while x<w: u+=f'<use href="#t{kind}" x="{x/tile*300:.2f}" y="{y/tile*300:.2f}" width="300.6" height="340.6"/>';x+=tile
        y+=th
    return f'<svg class="wp" viewBox="0 0 {w/tile*300:.2f} {h/tile*300:.2f}" style="width:{w}{unit};height:{h}{unit}"><defs><symbol id="t{kind}" viewBox="0 0 300 340">{inner}</symbol></defs>{u}</svg>'
def lay(html,w,h,unit='in'):
    return re.sub(r'<div class="pg (night|day)" style="background-size:([\d.]+)(?:in|px)([^"]*)">',lambda m:f'<div class="pg" style="{m[3].strip(";")}">'+paper(m[1],w,h,float(m[2]),unit),html)
P={ # name:(trim w,h,[pages html],css). Units in inches, bleed .125 added
'business-card':(3.5,2,[f'<div class="pg night" style="background-size:.95in"><div class="oval" style="width:2.7in;height:1.3in;border-width:.045in"><h1 style="font-size:.31in">Linden &amp; Loo</h1><p style="font-size:.105in;margin-top:.06in">The nicest room at your party</p></div></div>',
 f'<div class="pg bk"><div class="l"><h1 style="font-size:.215in">{a.name}</h1><p>Owner, driver, cleaner</p><p class="c"><b>{a.phone}</b><br>{a.email}<br>{W}</p></div><div class="r">{qr}<p>See your price</p></div></div>'],
 '.bk{flex-direction:row;justify-content:space-between;align-items:stretch;text-align:left;padding:.33in;border-left:.3in solid #1D4A38}.bk .l{display:flex;flex-direction:column;font-size:.105in;line-height:1.45}.c{margin-top:auto}.r{width:.86in;text-align:center;font-size:.095in;align-self:flex-end}.r p{margin-top:.05in}'),
'yard-sign':(24,18,[f'<div class="pg" style="border:.9in solid #1D4A38">{leaf(cls="y")}<h1 style="font-size:2.95in">Linden &amp; Loo</h1><p style="font-size:1.25in;margin:.35in 0 .55in">Private restroom trailers</p><p style="font:600 2in/1 H">{a.phone}</p><p style="font-size:1.35in;margin-top:.45in;font-weight:600">{W}</p></div>'],'.y{width:2.3in;margin-bottom:.3in}'),
'arrow-sign':(18,24,[f'<div class="pg night" style="background-size:6in"><div class="oval" style="width:15.6in;height:20.6in;border-width:.4in">{leaf(cls="z")}<h1 style="font-size:2.75in">The<br>powder<br>rooms</h1>{arrow(f)}</div></div>' for f in(1,-1)],'.z{width:2in;margin-bottom:.5in}.arr{width:6.4in;margin-top:1in}'),
'trailer-sign':(24,12,[f'<div class="pg">{"<div class=row>"+leaf(cls="t")+"<h1 style=font-size:2.55in>Linden &amp; Loo</h1></div>"}<p style="font-size:1.55in;margin-top:.7in;font-weight:600">{a.phone}</p><p style="font-size:1.35in;margin-top:.1in">{W}</p></div>'],'.row{display:flex;align-items:center;gap:.4in}.t{width:2.1in}'),
'room-card':(5,7,[f'<div class="pg day" style="background-size:1.7in"><div class="oval" style="width:4.5in;height:6.45in;border-width:.09in;padding:.5in">{leaf(cls="k")}<h1 style="font-size:.42in">Make yourself<br>at home</h1><p style="font-size:.185in;line-height:1.45;margin:.2in 0;width:2.9in">Please flush only toilet paper. Everything else goes in the bin.</p><p style="font-size:.185in;line-height:1.45;width:2.9in">The basket is for you. Take what you need.</p><p style="font-size:.165in;line-height:1.45;margin-top:.28in;width:2.8in">Something not right? Text me and I’ll sort it out.<br><b>Tristan, {a.phone}</b></p></div></div>'],'.k{width:.55in;margin-bottom:.16in}'),
'welcome-sign':(8,10,[f'<div class="pg night" style="background-size:2.7in"><div class="oval" style="width:7in;height:9in;border-width:.15in"><p style="font-size:.33in">So glad you’re here for</p><h1 style="font-size:.98in;margin:.3in 0;width:5.6in;white-space:normal">{a.couple.replace("&","&amp;")}</h1><p style="font-size:.3in;line-height:1.4;width:4.4in">Fix your hair. Take a mint.<br>Go back and dance.</p></div></div>'],''),
'banner':(72,36,[f'<div class="pg night" style="background-size:13in"><div class="oval" style="width:61in;height:30in;border-width:.9in"><h1 style="font-size:7.1in">Linden &amp; Loo</h1><p style="font-size:2.7in;margin:1.1in 0 .9in">The nicest room at your party</p><p style="font-size:2.3in;font-weight:600">{W}</p></div></div>'],''),
}
S={ # social images in px
'ad-1-nicest-room':(1080,1350,f'<div class="pg night" style="background-size:300px"><div class="oval" style="width:940px;height:1130px;border-width:18px"><h1 style="font-size:118px;width:760px;white-space:normal">The nicest room at your party</h1><p style="font-size:42px;line-height:1.4;margin:44px 0;width:640px">Private restroom trailers around Omaha. See your full price in under a minute.</p><p style="font:400 46px Y;color:#2F6B50">Linden &amp; Loo</p></div></div>'),
'ad-2-eighty-people':(1080,1350,f'<div class="pg" style="background:#EAF1E4;justify-content:flex-start"><div style="background:#FDFEFC;width:100%;padding:90px 80px 70px;text-align:left"><h1 style="font-size:97px">80 people.<br>One powder room.</h1><p style="font-size:44px;line-height:1.4;margin-top:34px">Graduation party at the house? Keep the line out of your hallway.</p></div><div class="tr">{art["t"]}</div><div style="background:#1D4A38;color:#fff;width:100%;padding:46px 80px;margin-top:auto;display:flex;justify-content:space-between;align-items:center"><span style="font:400 54px Y">Linden &amp; Loo</span><span style="font-size:42px">From $1,295 in Omaha</span></div></div><style>.tr{{width:920px;margin:auto}}</style>'),
'profile-picture':(1080,1080,f'<div class="pg" style="background:#1D4A38">{leaf("#F3DE8E","#1D4A38","pp")}</div><style>.pp{{width:560px;margin-top:40px}}</style>'),
'facebook-cover':(1640,624,f'<div class="pg night" style="background-size:290px"><div class="oval" style="width:900px;height:480px;border-width:14px"><h1 style="font-size:98px">Linden &amp; Loo</h1><p style="font-size:36px;margin-top:18px">The nicest room at your party</p></div></div>'),
}
B=.125
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();tmp=O/'_t.html'
    for k,(w,h,pp,css) in P.items():
        fw,fh=w+2*B,h+2*B;tmp.write_text(f'<!doctype html><meta charset=utf-8><style>{base}@page{{size:{fw}in {fh}in;margin:0}}.pg{{width:{fw}in;height:{fh}in}}{css}</style>'+''.join(lay(x,fw,fh) for x in pp))
        g.goto(tmp.as_uri());g.evaluate('document.fonts.ready');g.pdf(path=str(O/f'{k}.pdf'),width=f'{fw}in',height=f'{fh}in',print_background=True)
    g.close();c=b.new_context(viewport={'width':1080,'height':1350});g=c.new_page()
    for k,(w,h,x) in S.items():
        tmp.write_text(f'<!doctype html><meta charset=utf-8><style>{base}.pg{{width:{w}px;height:{h}px}}</style>'+lay(x,w,h,'px'));g.set_viewport_size({'width':w,'height':h});g.goto(tmp.as_uri());g.evaluate('document.fonts.ready');g.screenshot(path=str(O/f'{k}.png'))
    b.close();tmp.unlink()
for i,s in((1,'front'),(2,'back')): subprocess.run(['pdftoppm','-png','-r','600','-f',str(i),'-l',str(i),'-singlefile',O/'business-card.pdf',O/f'business-card-{s}'],check=True)
# logo as pure shapes, so no font is needed
f=TTFont(R/'src/assets/young-serif.woff2');gs=f.getGlyphSet();cm=f.getBestCmap();u=f['head'].unitsPerEm;x=0;d=''
for ch in 'Linden & Loo':
    pen=SVGPathPen(gs);gn=cm[ord(ch)];gs[gn].draw(pen);d+=f'<path transform="translate({x} 0)" d="{pen.getCommands()}"/>';x+=gs[gn].width
sc=100/u;tw=x*sc
for nme,ink,lf,vn in(('logo','#14291F','#2F6B50','#FFFFFF'),('logo-white','#FFFFFF','#F3DE8E','#1D4A38')):
    (O/f'{nme}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {tw+130:.0f} 130"><g transform="translate(52 58)"><path d="{art["leaf"]}" fill="{lf}"/><path d="{art["veins"]}" fill="none" stroke="{vn}" stroke-width="3.2" stroke-linecap="round"/></g><g fill="{ink}" transform="translate(115 98) scale({sc} -{sc})">{d}</g></svg>')
    subprocess.run(['rsvg-convert','-w','2400',O/f'{nme}.svg','-o',O/f'{nme}.png'],check=True)
print(*sorted(x.name for x in O.iterdir()),sep='\n')
