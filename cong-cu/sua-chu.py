import json,re,sys,difflib,pathlib
P=pathlib.Path(sys.argv[1]); f=P/"timing.json"; T=json.load(open(f,encoding="utf-8")); G=(P/"kich-ban.txt").read_text(encoding="utf-8").split()
n=lambda s:re.sub(r"\W","",s.lower()).replace("10","mười").replace("3","ba"); W=[w for l in T for w in l["words"]]
for o,i,j,k,l in difflib.SequenceMatcher(None,[n(w["w"]) for w in W],[n(g) for g in G]).get_opcodes():
    if j-i==l-k:
        for d in range(j-i): W[i+d]["w"]=G[k+d]
    else: print("lech:",[w["w"] for w in W[i:j]],G[k:l])
for l in T: l["text"]=" ".join(w["w"] for w in l["words"])
json.dump(T,open(f,"w",encoding="utf-8"),ensure_ascii=False,indent=1)
for l in T: print(l["id"],l["start"],l["end"],l["text"])
