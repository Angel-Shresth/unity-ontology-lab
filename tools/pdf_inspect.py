import sys, re
sys.stdout.reconfigure(encoding='utf-8')
from pypdf import PdfReader
p=sys.argv[1]; r=PdfReader(p)
fonts=set(); txt=[]
for i,pg in enumerate(r.pages):
    res=pg.get('/Resources') or {}
    try:
        fd=res.get_object().get('/Font')
        if fd:
            for k,v in fd.get_object().items(): fonts.add(str(v.get_object().get('/BaseFont')))
    except Exception as e: pass
    try: t=pg.extract_text() or ''
    except Exception as e: t=''
    txt.append(t)
allt=''.join(txt)
dev=len(re.findall(r'[ऀ-ॿ]',allt)); lat=len(re.findall(r'[A-Za-z]',allt))
print('FILE',p); print('pages',len(r.pages),'chars',len(allt),'devanagari',dev,'latin',lat)
print('fonts',sorted(fonts)[:20])
print('empty pages',[i+1 for i,t in enumerate(txt) if len(t.strip())<20])
print('SAMPLE p1:',txt[0][:400].replace('\n',' / '))
if len(sys.argv)>2:
    out=open(sys.argv[2],'w',encoding='utf-8')
    for i,t in enumerate(txt): out.write(f'\n===== PAGE {i+1} =====\n{t}')
