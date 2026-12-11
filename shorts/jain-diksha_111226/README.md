# Jain diksha "then and now" Short (11 Dec 2026), fully code-built
- web/engine.js: canvas engine, window.__frame(t). Font Hind-Bold.ttf (copy from naad-katha-builds/kabir-pothi_071226/tools/fonts/).
- Render: `node rec.js web fr 30 <start> <end>` in 4 parallel chunks, then ffmpeg with aud/mix_final.wav.
- Voice: vo/gen.py lines.txt (Yashraj), vo/chars.py (gods chorus + Vardhamana Jalaj), TEMPO=1.17 python3 vo/proc.py.
- Music: aud/score.py then aud/mix.sh (needs ../vo/voice_full.wav; regenerate from vo/).
