#!/usr/bin/env bash
set -euo pipefail
mkdir -p media
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
failed=0
while IFS=$'\t' read -r name id; do
 [[ "$name" =~ ^[a-z]+$ && "$id" =~ ^[0-9]+$ ]] || { failed=1; continue; }
 if [[ -s "media/$name.mp4" && -s "media/$name.jpg" ]] && ffprobe -v error "media/$name.mp4"; then continue; fi
 ok=0
 for url in "https://www.pexels.com/download/video/$id/" "https://videos.pexels.com/video-files/$id/$id-hd_1280_720_30fps.mp4" "https://videos.pexels.com/video-files/$id/$id-hd_1920_1080_30fps.mp4" "https://videos.pexels.com/video-files/$id/$id-hd_1280_720_25fps.mp4"; do
  if curl --fail --location --retry 2 --max-time 150 -A 'Mozilla/5.0' "$url" -o "$tmp/$name.input" && ffprobe -v error "$tmp/$name.input"; then ok=1; break; fi
 done
 if [[ "$ok" = 1 ]] && ffmpeg -nostdin -hide_banner -loglevel error -y -i "$tmp/$name.input" -t 15 -vf "scale='min(1280,iw)':-2" -c:v libx264 -preset fast -crf 24 -pix_fmt yuv420p -an -movflags +faststart "$tmp/$name.mp4" && ffmpeg -nostdin -hide_banner -loglevel error -y -i "$tmp/$name.mp4" -frames:v 1 -q:v 3 "$tmp/$name.jpg"; then
  mv "$tmp/$name.mp4" "$tmp/$name.jpg" media/
 else
  echo "::error::Download or conversion failed for $name ($id)"
  failed=1
 fi
done < media/sources.tsv
exit "$failed"
