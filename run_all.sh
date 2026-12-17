#!/bin/bash
cd /home/sk/kemel/kz-english-video
for n in 01 02 03 04 05; do
  echo "=== lesson$n ==="
  if [ "$n" != "01" ]; then .venv/bin/python tools/make_voice.py lesson$n | tail -1 || exit 1; fi
  npx remotion render src/index.ts Lesson$n "out/Урок $n.mp4" 2>&1 | tail -4 || exit 1
  npx remotion ffmpeg -y -i "out/Урок $n.mp4" -vf scale=-2:720 -c:v libx264 -preset veryfast -crf 30 -c:a aac -b:a 64k -movflags +faststart out/lesson$n.mp4 2>&1 | tail -2
  echo "done $n"
done
echo ALLDONE
