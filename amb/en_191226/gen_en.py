import requests,os,time,base64,json,subprocess
exec(open('lines_en.py').read())
V={'N':'Yashraj','K':'Avinash'}
os.makedirs('raw',exist_ok=True)
def gemini(txt,fn):
    body={"contents":[{"parts":[{"text":"Say in a deep, calm, warm, divine voice: "+txt}]}],
          "generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":"Algieba"}}}}}
    for m in ['gemini-3.1-flash-tts-preview','gemini-3.8-flash-lite-tts','gemini-2.5-flash-preview-tts']:
        r=requests.post(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent',headers={'x-goog-api-key':'dummy'},json=body,timeout=180)
        j=r.json()
        try:
            d=base64.b64decode(j['candidates'][0]['content']['parts'][0]['inlineData']['data'])
            open(fn+'.pcm','wb').write(d)
            subprocess.run(['ffmpeg','-y','-v','error','-f','s16le','-ar','24000','-ac','1','-i',fn+'.pcm',fn],check=True); print('gemini',m); return
        except Exception as e: print(m,str(j)[:200])
for id_,who,txt in L:
    fn=f'raw/{id_}.wav'
    if os.path.exists(fn): continue
    if who=='V': gemini(txt,fn); continue
    for att in range(3):
        try:
            r=requests.post('https://node.curvet.in/api/v1/playground/audio',json={'model':'gnani-timbre-3','prompt':txt,'voice':V[who]},timeout=120)
            j=r.json(); d=j.get('data',j); url=d.get('audioUrl')
            if not url: print('noURL',id_,str(j)[:200]); time.sleep(3); continue
            tmp=fn+'.mp3'; open(tmp,'wb').write(requests.get(url,timeout=120).content)
            subprocess.run(['ffmpeg','-y','-v','error','-i',tmp,'-ar','48000','-ac','1',fn],check=True); print(id_,'ok'); break
        except Exception as e: print('err',id_,e); time.sleep(3)
