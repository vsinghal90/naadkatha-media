import json,urllib.request,subprocess,concurrent.futures as cf
def tts(model,voice,text,out):
    for a in range(3):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request('https://node.curvet.in/api/v1/playground/audio',data=json.dumps({"model":model,"prompt":text,"voice":voice}).encode(),headers={'Content-Type':'application/json'}),timeout=180)); break
        except Exception as e: print('err',voice,e); r=None
    u=r.get('audioUrl') or r.get('data',{}).get('audioUrl'); urllib.request.urlretrieve(u,out+'.mp3')
    subprocess.run(f'ffmpeg -v error -y -i {out}.mp3 -ar 48000 -ac 1 {out}.wav',shell=True,check=True); return out
V='आज से... हर पाप का काम... मैं छोड़ता हूँ।'
G='जागो प्रभु... सब जीवों के लिए सच का रास्ता खोलो!'
jobs=[('gnani-timbre-3','Jalaj',V,'raw/v_jalaj'),('gnani-timbre-3','Vikrant',V,'raw/v_vikrant'),('gnani-timbre-3','Avinash',V,'raw/v_avinash'),
      ('gnani-timbre-3','Vikrant',G,'raw/g_vikrant'),('gnani-timbre-3','Avinash',G,'raw/g_avinash'),('gnani-timbre-3','Pranav',G,'raw/g_pranav'),('gnani-timbre-3','Jalaj',G,'raw/g_jalaj')]
with cf.ThreadPoolExecutor(4) as ex:
    for o in ex.map(lambda j: (lambda: tts(*j))() if True else None, jobs): print('ok',o)
