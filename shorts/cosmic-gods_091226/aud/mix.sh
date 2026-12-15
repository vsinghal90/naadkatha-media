#!/bin/bash
# v7 mix: voice EQ (HPF 110, -5 dB @180 Hz wide, -2.5 dB @320, +2.5 dB @3.2k, de-ess, ~5% hall), music 11 dB under voice, static gain, peaks at -1.5 dBTP
set -e
ffmpeg -y -v error -i ../vo/voice_full.wav -af "highpass=f=110,equalizer=f=180:t=q:w=0.9:g=-5,equalizer=f=320:t=q:w=1.2:g=-2.5,equalizer=f=3200:t=q:w=1:g=2.5,equalizer=f=200:t=q:w=3:g=-2,deesser=i=0.7:m=0.6:f=0.35,aecho=0.8:0.6:60|110:0.05|0.03,aresample=48000" -ac 2 voice_eq.wav
VL=$(ffmpeg -hide_banner -i voice_eq.wav -af ebur128 -f null - 2>&1 | awk '/^ +I:/{v=$2} END{print v}')
ML=$(ffmpeg -hide_banner -i score.wav -af ebur128 -f null - 2>&1 | awk '/^ +I:/{v=$2} END{print v}')
G=$(python3 -c "print(round(($VL-9.5)-($ML),2))")
echo "voice $VL music $ML music gain $G dB"
ffmpeg -y -v error -i voice_eq.wav -i score.wav -filter_complex "[1:a]volume=${G}dB[m];[0:a][m]amix=inputs=2:normalize=0:duration=longest" mix.wav
ML2=$(ffmpeg -hide_banner -i mix.wav -af ebur128 -f null - 2>&1 | awk '/^ +I:/{v=$2} END{print v}')
G2=$(python3 -c "print(round(-14.5-($ML2),2))")
ffmpeg -y -v error -i mix.wav -af "volume=${G2}dB,alimiter=limit=0.84:attack=3:release=80:level=false" mix_final.wav
ffmpeg -hide_banner -i mix_final.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|LRA|Peak):"
