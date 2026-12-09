import json,urllib.request,subprocess,sys,os,re
def tts(model,voice,text,out):
    r=None
    for a in range(3):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request('https://node.curvet.in/api/v1/playground/audio',data=json.dumps({"model":model,"prompt":text,"voice":voice}).encode(),headers={'Content-Type':'application/json'}),timeout=180)); break
        except Exception as e: print('err',e)
    md=r.get('outputMetadata',r.get('data',{}).get('outputMetadata',{}))
    u=r.get('audioUrl') or r.get('data',{}).get('audioUrl'); urllib.request.urlretrieve(u,out+'.mp3')
    subprocess.run(f'ffmpeg -v error -y -i {out}.mp3 -ar 48000 -ac 1 {out}.wav',shell=True,check=True)
    return md.get('voice')
N=('gnani-timbre-3','Yashraj'); SH=('gnani-timbre-3','Avinash'); DA=('gnani-timbre','Vikrant'); VA=('gnani-timbre','Jalaj'); JY=('gnani-timbre','Pranav')
L={}
src=open(sys.argv[1]).read().splitlines()
for l in src:
    m=re.match(r'(\d+)\. (.*)',l)
    if m: L[int(m.group(1))]=[(N,m.group(2))]
L[5]=[(N,'ज्योतिषियों ने अयोध्या के राजा दशरथ को बताया...'),(JY,'शनि देव रोहिणी तारों के घेरे को चीरकर आगे निकले... तो धरती पर बारह साल का अकाल पड़ेगा!')]
L[6]=[(N,'राजा दशरथ ने अपने गुरु... ऋषि वसिष्ठ से उपाय पूछा... वसिष्ठ जी बोले...'),(VA,'इसका उपाय तो देवताओं के पास भी नहीं है।')]
L[9]=[(N,'शनि देव मुस्कुराए और बोले...'),(SH,'राजन... बड़े बड़े देवता भी मेरे सामने आने से डरते हैं... तुम्हारे साहस से मैं प्रसन्न हूँ... वर माँगो!')]
L[10]=[(N,'राजा दशरथ ने अपने लिए कुछ नहीं माँगा... वे बोले...'),(DA,'जब तक नदियाँ और सागर हैं... आप रोहिणी के घेरे को कभी मत चीरना... धरती पर बारह साल का अकाल कभी मत आने देना!')]
json.dump({k:[[m,v,t] for (m,v),t in s] for k,s in L.items()},open('plan.json','w'),ensure_ascii=False,indent=0)
only=set(map(int,sys.argv[2].split(','))) if len(sys.argv)>2 else None
for i,segs in L.items():
    if only and i not in only: continue
    for j,((m,v),t) in enumerate(segs):
        print(i,j,v,tts(m,v,t,f'raw/{i:02d}_{j}'),flush=True)
