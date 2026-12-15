import sys,json,base64,urllib.request,subprocess
for f in sys.argv[1:]:
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-ar','16000','-ac','1','/tmp/s.mp3'])
    b=base64.b64encode(open('/tmp/s.mp3','rb').read()).decode()
    body={"contents":[{"parts":[{"inline_data":{"mime_type":"audio/mpeg","data":b}},{"text":"Transcribe this Hindi speech exactly in Devanagari, every word, nothing else. Also mark pauses longer than 0.5s with '...'."}]}]}
    for M in ['gemini-3.8-flash','gemini-3.5-flash','gemini-3.5-flash-lite']:
        try:
            d=json.load(urllib.request.urlopen(urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent",data=json.dumps(body).encode(),headers={"Content-Type":"application/json","x-goog-api-key":"dummy"}),timeout=60))
            print(f, d['candidates'][0]['content']['parts'][0]['text'].strip().replace('\n',' ')); break
        except Exception as e: print('ERR',M,getattr(e,'code',e))
