import re,sys,pathlib,difflib,subprocess,numpy as np
from faster_whisper import WhisperModel
goc=pathlib.Path(sys.argv[1]).read_text(encoding="utf-8"); f=sys.argv[2]
n=lambda s:re.sub(r"[^\w\s]","",s.lower().replace("10","mười").replace("3","ba")).split()
x=np.frombuffer(subprocess.check_output(["ffmpeg","-nostdin","-v","error","-i",f,"-ac","1","-ar","16000","-f","s16le","-"]),"<i2").astype(np.float32)/32768
m=WhisperModel("large-v3-turbo",device="cpu",compute_type="int8",cpu_threads=4)
h=" ".join(s.text for s in m.transcribe(x,language="vi",vad_filter=True)[0]); a,b=n(goc),n(h); q=difflib.SequenceMatcher(None,a,b)
print(pathlib.Path(f).name,round(len(x)/16000,1),"s",round(q.ratio(),3),[" ".join(a[i:j])+" -> "+" ".join(b[k:l]) for o,i,j,k,l in q.get_opcodes() if o!="equal"])
