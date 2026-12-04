#!/usr/bin/env bash
# Re-encode the hero/beach film. Usage: scripts/encode_video.sh path/to/source.mp4
set -euo pipefail
SRC="$1"; OUT=public/media/video; mkdir -p "$OUT"
ffmpeg -y -i "$SRC" -an -c:v libx264 -preset veryfast -crf 24 -pix_fmt yuv420p -movflags +faststart "$OUT/beach-dusk-1080.mp4"
ffmpeg -y -i "$SRC" -an -vf scale=720:-2 -c:v libx264 -preset veryfast -crf 25 -pix_fmt yuv420p -movflags +faststart "$OUT/beach-dusk-720.mp4"
ffmpeg -y -i "$SRC" -an -vf scale=720:-2 -c:v libvpx-vp9 -b:v 1100k -maxrate 1400k -row-mt 1 -deadline good -cpu-used 4 "$OUT/beach-dusk-720.webm"
ffmpeg -y -ss 2 -i "$SRC" -frames:v 1 -vf scale=720:-2 -c:v libwebp -quality 78 "$OUT/beach-dusk-poster.webp"
ffmpeg -y -ss 2 -i "$SRC" -frames:v 1 -vf scale=720:-2 -q:v 4 "$OUT/beach-dusk-poster.jpg"
