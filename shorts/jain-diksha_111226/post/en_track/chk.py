import base64,json,urllib.request,glob,concurrent.futures as cf
L=json.load(open('lines.json'))
def go(n):
    f=f'proc/l{n:02d}.wav';b=base64.b64encode(open(f,'rb').read()).decode()
    body={"contents":[{"parts":[{"inline_data":{"mime_type":"audio/wav","data":b}},{"text":"Transcribe this audio exactly. Then on a last line write OK if it is clear natural English speech with no missing, extra or garbled words, else BAD and why."}]}]}
    for m in ['gemini-3-flash-preview','gemini-3.5-flash']:
        try:
            r=urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent",json.dumps(body).encode(),{'Content-Type':'application/json','x-goog-api-key':'x'})
            o=json.load(urllib.request.urlopen(r,timeout=120));t=o['candidates'][0]['content']['parts'][0]['text'].strip();return n,t.replace('\n',' | ')[:260]
        except Exception as e: err=str(e)
    return n,'ERR '+err
with cf.ThreadPoolExecutor(5) as ex:
    for n,t in ex.map(go,range(1,22)):print(n,t)
