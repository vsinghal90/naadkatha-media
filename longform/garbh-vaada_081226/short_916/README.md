# 9:16 port of the womb storybook engine (v9), 13 Dec 2026
For the womb Shorts (W1 promise, W2 unborn refusal, W3 hospital bed).
- index916.html = v9 index_en.html with a 1080x1920 stage; the 1920x1080 SVG world is shown through viewBox "656 0 607.5 1080" (centre crop, zoom 1.78). Per-shot crop/zoom (window.__vb) still to add.
- Files gathered from v6 (timeline.js = long video's 297.44 s timeline, env.js, cast2.js, upgrade.js), v8 (cast.js, rig7.js), v9 (shots.js, en_labels.js, engine_en.js).
- Blender tunnel frames: ffmpeg -i ../blender/tunnel_6s_081226.mp4 -q:v 3 bl/b%04d.jpg (144 frames, used at BL0=193.8 in engine_en.js).
- Test frames: node shot916.js index916.html 1.5 150 175 196 215 (window.__frame(t)), contact sheet port_test_contact_131226.jpg.
- TODO per Short: own timeline.js from the new voice, own SHOTS list keyed to its lines, bigger caption box in the Shorts safe zone (bottom ~25% kept clear), per-shot crop.
