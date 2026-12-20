#!/bin/bash
set -e
ffmpeg -y -v error -i ../vo/voice_full.wav -af "highpass=f=110,equalizer=f=180:t=q:w=0.9:g=-5,equalizer=f=320:t=q:w=1.2:g=-2.5,equalizer=f=3200:t=q:w=1:g=2.5,deesser=i=0.7:m=0.6:f=0.35,aecho=0.8:0.6:60|110:0.05|0.03,aresample=48000" -ac 2 voice_eq.wav
lu(){ ffmpeg -hide_banner -i $1 -af ebur128 -f null - 2>&1 | awk '/^ +I:/{v=$2} END{print v}'; }
VL=$(lu voice_eq.wav); ML=$(lu music.wav); FL=$(lu fx.wav)
G=$(python3 -c "print(round(($VL-11)-($ML),2))"); GF=$(python3 -c "print(round(($VL-7)-($FL),2))")
ffmpeg -y -v error -i voice_eq.wav -i music.wav -i fx.wav -filter_complex "[1:a]volume=${G}dB[m];[2:a]volume=${GF}dB[f];[0:a][m][f]amix=inputs=3:normalize=0:duration=longest" mix.wav
ML2=$(lu mix.wav); G2=$(python3 -c "print(round(-14.5-($ML2),2))")
ffmpeg -y -v error -i mix.wav -af "volume=${G2}dB,alimiter=limit=0.84:attack=3:release=80:level=false" mix_final.wav
echo "voice $VL music $ML gain $G fx gain $GF"; ffmpeg -hide_banner -i mix_final.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):"
