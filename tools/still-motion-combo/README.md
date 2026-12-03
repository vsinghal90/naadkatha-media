# Combo motion for stills (layers + fill + DepthFlow)

Default for a still with one clear figure (owner pick, 3 Dec 2026). The figure becomes its own layer, the background behind it is filled in with a free AI model (LaMa), and DepthFlow moves both layers with one shared depth map, so the figure lifts off the background with no stretched edges.

Needs: `pip install depthflow onnxruntime opencv-python-headless numpy`; on a headless Linux box also `apt-get install libegl1 libegl-mesa0 libgl1-mesa-dri`. Models: the depth model from ../depth-camera/README.md and LaMa ONNX (208 MB) from https://huggingface.co/Carve/LaMa-ONNX/resolve/main/lama_fp32.onnx into `models/lama.onnx`.

Folder layout the scripts expect (run from the work folder): `web/<name>_hd.jpg` (1080x1920 still), `web/<name>_dfull.png` (depth map at 1080x1920, near = white).

1. `python layers.py <name>`: writes the figure cut-out (`_mask.png`, holes filled, stray hair kept on the figure), the filled background (`_bg.jpg`) and its depth (`_bgd.png`). Look at all three before rendering.
2. `python combo.py <name> push|pull out.mp4`: three DepthFlow passes (background, figure, cut-out) stacked by ffmpeg. About 2.5 minutes per 5 s clip on 4 CPUs.
3. `df_render.py` holds the camera moves (edit `update()` for new moves) and the optional blur/vignette (`1` as the 5th argument).

Check: crop the hair and edges at the start, middle and end of each clip; a double outline or a background patch showing through the figure is a fail. Keep the crown or head clear of the top edge (push-ins move toward the top).
