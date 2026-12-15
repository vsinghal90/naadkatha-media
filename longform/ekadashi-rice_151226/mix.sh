# mix.sh <voice_norm.wav> <out>
ffmpeg -v error -y -i $1 -i sc_n.wav -i sfx.wav -filter_complex "[0:a]aformat=channel_layouts=stereo[v];[2:a]aformat=channel_layouts=stereo,volume=0.7[s];[v][1:a][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-2:LRA=9,lowpass=f=16500,alimiter=limit=0.56:level=false[o]" -map "[o]" -ar 48000 $2
