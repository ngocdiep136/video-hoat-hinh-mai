# Chia lại timing.json theo từng câu của kịch bản rồi xếp cảnh -> episode.json
import json,re,pathlib
P=pathlib.Path(__file__).parent; T=json.load(open(P/'timing.json',encoding='utf-8')); c=json.load(open(P/'cast.json',encoding='utf-8'))
W=[w for l in T for w in l['words']]; G=(P/'kich-ban.txt').read_text(encoding='utf-8')
S=[x for x in re.split(r'(?<=[.?!:])\s+',G.strip())]
W=W[:sum(len(x.split()) for x in S)] # bo chu may nghe tu bia o cuoi
assert sum(len(x.split()) for x in S)==len(W),(sum(len(x.split()) for x in S),len(W))
L=[];k=0
for i,x in enumerate(S):
    n=len(x.split()); ws=W[k:k+n]; k+=n
    l={'id':i+1,'start':ws[0]['s'],'end':ws[-1]['e'],'text':x,'words':ws}
    if i and S[i-1]=='Mai hỏi:': l['speaker']='mai'
    if i and S[i-1] in('Mẹ cười:','Mẹ nói:') or x.startswith('Mai mốt'): l['speaker']='me'
    L.append(l); print(l['id'],l['start'],l['end'],l.get('speaker',''),x)
json.dump(L,open(P/'timing.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
M=[('Cô gái','gio','','thud',.45),('Vì sao','visao','','ding'),('Mười năm','nam','','whoosh'),('Mười năm','phu','Mai','pop'),('Ngày đầu','run','','sad'),('Mẹ thấy','nghi','','ding',1.6),('Mỗi tháng','noi','','pop',.15),('Mai không','khongbiet','','sparkle'),('Ba năm','gao','','thud'),('Bảy năm','tu','','pop'),('Bảy năm','tu2','giật','thud'),('Đến năm','lao2','','whoosh'),('Mai đưa','chan2','','thud',.35),('Ai cũng','votay','','sparkle'),('Ai cũng','manhnhat','người','ding'),('Mai hỏi:','hoime','','pop'),('Mẹ cười:','mecuoi','','pop',.5),('Nói xong','ngontay','','thud',.95),('Thì ra','memanh','','ding'),('Mai hỏi:','hoi2','','pop'),('Mẹ nói:','gia','','sad'),('Mai mốt','giuquan','con','sparkle'),('Tối đó','rua','','sparkle'),('Còn bạn','hoiban','','ding')]
sh=[];last=0;used={}
for m in M:
    c0=[l for l in L if l['text'].startswith(m[0])]; l=c0[used.get(m[0],0)] if m[0]=='Mai hỏi:' else c0[0]
    if m[0]=='Mai hỏi:': used[m[0]]=used.get(m[0],0)+1
    s={'line':l['id'],'type':'custom','draw':m[1],'sfx':m[3]}
    if m[2]: s['at']=m[2]
    if len(m)>4: s['sfxAt']=m[4]
    sh.append(s)
json.dump({'title':'Cô gái bán phở chặn xe tải bằng một tay','lang':'vi','captions':False,'tail':1.6,'cast':c,'shots':sh},open(P/'episode.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
