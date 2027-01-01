import sys,json,re,time,subprocess,pathlib,difflib,threading,queue,numpy as np,urllib.request as u
from faster_whisper import WhisperModel
P=pathlib.Path(sys.argv[1]);S=pathlib.Path(sys.argv[2])/"v2";B="http://127.0.0.1:8011";R=48000
for i in range(80):
    try:
        if json.load(u.urlopen(B+"/health",timeout=3)).get("status")=="ok":break
    except Exception:pass
    time.sleep(1)
C=[]  # (cau, nghi sau)
for para in (P/"kich-ban.txt").read_text(encoding="utf-8").strip().split("\n\n"):
    ss=re.split(r"(?<=[.?!]) (?=[A-ZĐ])",para.replace("\n"," "));g=[]
    for s in ss:
        if g and (len(g[-1].split())<8 or (len(s.split())<7 and len(g[-1].split())<14)) and not s.startswith("Mẹ "):g[-1]+=" "+s
        else:g.append(s)
    C+=[[x,.3] for x in g];C[-1][1]=.55
def dec(f,r):return np.frombuffer(subprocess.check_output(["ffmpeg","-nostdin","-v","error","-i",str(f),"-ac","1","-ar",str(r),"-f","s16le","-"]),"<i2").astype(np.float32)/32768
n=lambda s:re.sub(r"[^\w\s]","",s.lower().replace("10","mười").replace("3","ba").replace("7","bảy")).split()
t0=time.time();best={}
m=WhisperModel("large-v3-turbo",device="cpu",compute_type="int8",cpu_threads=12)
for te in (.8,.6,.7,.9):
    todo=[i for i in range(len(C)) if best.get(i,(0,))[0]<1]
    if not todo:break
    seg=[];pos=0;au=[]
    for i in todo:
        f=S/f"{i}_{te}.wav"
        if not(f.exists() and f.stat().st_size>9999):
            r=u.Request(B+"/api/tts/generate",json.dumps({"text":C[i][0],"voice_id":"Thục Đoan","temperature":te}).encode(),{"Content-Type":"application/json"});f.write_bytes(u.urlopen(r,timeout=60).read())
        a=dec(f,16000);seg.append((i,f,pos,pos+len(a)/16000+.35));au+=[a,np.zeros(11200,np.float32)];pos+=len(a)/16000+.7
    ws=[w for s in m.transcribe(np.concatenate(au),language="vi",beam_size=3,word_timestamps=True,condition_on_previous_text=False)[0] for w in s.words]
    for i,f,a,b in seg:
        h="".join(w.word for w in ws if a-.35<=(w.start+w.end)/2<b);r=difflib.SequenceMatcher(None,n(C[i][0]),n(h)).ratio()
        if i not in best or r>best[i][0]:best[i]=(r,f,h)
    print("luot",te,len(todo),"doan",round(time.time()-t0),"s",flush=True)
out=[]
for i,(c,gap) in enumerate(C):
    r,f,h=best[i];y=dec(f,R);k=np.where(np.abs(y)>.012)[0];y=y[max(0,k[0]-1500):k[-1]+3500]
    y=y*min(.1/np.sqrt((y[np.abs(y)>.01]**2).mean()),.95/np.abs(y).max());out+=[y,np.zeros(int(gap*R),np.float32)]
    print(i,round(r,2),c,"" if r==1 else "  << NGHE: "+h)
z=np.concatenate(out[:-1]);subprocess.run(["ffmpeg","-y","-v","error","-f","f32le","-ar",str(R),"-ac","1","-i","-","-metadata","comment=AI-generated speech (text-to-speech), CIT Voice Studio",str(P/"giong.wav")],input=z.astype("<f4").tobytes(),check=True);print("dai",len(z)/R)
