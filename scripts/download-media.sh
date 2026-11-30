#!/usr/bin/env bash
set -euo pipefail
mkdir -p media
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
failed=0
while IFS=$'\t' read -r name id; do
 if [[ -s "media/$name.mp4" && -s "media/$name.jpg" ]] && ffprobe -v error "media/$name.mp4"; then continue; fi
 if curl --fail --location --retry 3 --max-time 180 -A 'Mozilla/5.0' "https://www.pexels.com/download/video/$id/" -o "$tmp/$name.input" && ffprobe -v error "$tmp/$name.input" && ffmpeg -hide_banner -loglevel error -y -i "$tmp/$name.input" -t 20 -vf "scale='min(1280,iw)':-2" -c:v libx264 -preset fast -crf 24 -pix_fmt yuv420p -an -movflags +faststart "$tmp/$name.mp4" && ffmpeg -hide_banner -loglevel error -y -i "$tmp/$name.mp4" -frames:v 1 -q:v 3 "$tmp/$name.jpg"; then
 mv "$tmp/$name.mp4" "$tmp/$name.jpg" media/
 else
 echo "::error::Download failed for $name"
 failed=1
 fi
done < media/sources.tsv
exit "$failed"
