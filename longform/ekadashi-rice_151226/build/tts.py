# usage: python3 tts.py <voice> <key> <textfile>  -> key.wav ; rotates TTS models on 429
import json,sys,base64,urllib.request,subprocess,os
V,key,tf=sys.argv[1:4]; text=open(tf).read().strip()
MODELS=['gemini-2.5-pro-preview-tts','gemini-3.8-flash-tts','gemini-2.5-flash-preview-tts','gemini-3.1-flash-tts-preview','gemini-3.8-flash-lite-tts']
body={"contents":[{"parts":[{"text":text}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":V}}}}}
for M in MODELS:
    r=urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent",data=json.dumps(body).encode(),headers={"Content-Type":"application/json","x-goog-api-key":"dummy"})
    try: d=json.load(urllib.request.urlopen(r,timeout=300))
    except Exception as e: print('ERR',M,str(getattr(e,'code','')),getattr(e,'read',lambda:b'')()[:120]); continue
    try: p=d['candidates'][0]['content']['parts'][0]['inlineData']
    except Exception: print('NOAUDIO',M,str(d)[:200]); continue
    open(key+'.pcm','wb').write(base64.b64decode(p['data']))
    subprocess.run(f"ffmpeg -nostdin -v error -y -f s16le -ar 24000 -ac 1 -i {key}.pcm {key}.wav",shell=True,check=True); os.remove(key+'.pcm'); print('ok',key,M); break
else: sys.exit(1)
