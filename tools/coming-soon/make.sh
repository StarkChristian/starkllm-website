#!/usr/bin/env bash
# The "new video coming soon" clip of the home page, one set per language:
#   public/media/video/<lang>-v0-coming-soon.webm (AV1), .mp4 (H.264) and .jpg (poster), 1280x800, a seamless 8 s loop.
# Background: tools/coming-soon/background.html, drawn by code (navy, slow violet ribbons of light, soft particles, a glow
# behind the mark), one picture per frame from headless Chromium. On top, by ffmpeg: tools/coming-soon/overlay.html with
# the real StarkLLM mark (public/assets/logo-f-dark.svg) and one translated line (tools/coming-soon/texts.tsv, the same
# words as 'v0-coming-soon' in src/i18n/langs/<lang>/media.ts).
#
#   tools/coming-soon/make.sh                 all languages
#   LANGS="en fa" tools/coming-soon/make.sh   only these languages
#   tools/coming-soon/make.sh clip.mp4        another background instead of the drawn one (6 to 10 s, 16:10 or 16:9;
#                                             cut to fill 1280x800, sound dropped)
#
# Needs ffmpeg (libsvtav1, libx264) and a headless Chromium: CHROME=/path/to/chrome-headless-shell, or the newest one
# of Playwright in ~/.cache/ms-playwright. Chinese and Japanese use the fonts installed on the machine.
set -euo pipefail
export SVT_LOG=1
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
OUT="$ROOT/public/media/video"
TMP="$HERE/.tmp"
BG="${1:-}"
FPS=24; FRAMES=192
CHROME="${CHROME:-$(ls -d "$HOME"/.cache/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell 2>/dev/null | sort -V | tail -1)}"
[ -x "$CHROME" ] || { echo "no headless Chromium: set CHROME=" >&2; exit 2; }
mkdir -p "$TMP" "$OUT"

shot() { # shot <url> <png>
  "$CHROME" --headless --no-sandbox --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --force-device-scale-factor=1 --window-size=1280,800 --default-background-color=00000000 \
    --virtual-time-budget=2000 --screenshot="$2" "$1" >/dev/null 2>&1
  [ -s "$2" ] || { echo "no picture of $1" >&2; exit 3; }
}
page() { # page <lang> <dir> <text> <html>
  LANG_="$1" DIR_="$2" TEXT_="$3" ROOT_="$ROOT" python3 -I - "$HERE/overlay.html" "$4" <<'PY'
import os, sys, html
s = open(sys.argv[1], encoding='utf-8').read()
for k in ('LANG', 'DIR', 'ROOT'):
    s = s.replace(f'__{k}__', os.environ[k + '_'])
open(sys.argv[2], 'w', encoding='utf-8').write(s.replace('__TEXT__', html.escape(os.environ['TEXT_'])))
PY
}

if [ -n "$BG" ]; then
  [ -f "$BG" ] || { echo "no such background: $BG" >&2; exit 2; }
  echo "background: $BG"
  BGIN=(-t 10 -i "$BG")
  BGF="[0:v]fps=$FPS,scale=1280:800:force_original_aspect_ratio=increase,crop=1280:800,setsar=1[bg]"
else
  echo "background: drawn, $FRAMES frames"
  for i in $(seq 0 $((FRAMES - 1))); do
    shot "file://$HERE/background.html?f=$i&n=$FRAMES" "$TMP/bg-$(printf %03d "$i").png"
  done
  BGIN=(-framerate "$FPS" -i "$TMP/bg-%03d.png")
  BGF="[0:v]setsar=1[bg]"
fi

while IFS=$'\t' read -r lang dir text; do
  [ -n "$lang" ] || continue
  if [ -n "${LANGS:-}" ] && ! grep -qw "$lang" <<<"$LANGS"; then continue; fi
  page "$lang" "$dir" "$text" "$TMP/$lang.html"; shot "file://$TMP/$lang.html" "$TMP/$lang.png"
  base="$OUT/$lang-v0-coming-soon"
  ffmpeg -v error -y "${BGIN[@]}" -i "$TMP/$lang.png" -filter_complex "$BGF;[bg][1:v]overlay=0:0:format=auto,format=yuv420p[v]" \
    -map "[v]" -an -c:v libx264 -preset slow -crf 25 -movflags +faststart "$base.mp4" </dev/null
  ffmpeg -v error -y "${BGIN[@]}" -i "$TMP/$lang.png" -filter_complex "$BGF;[bg][1:v]overlay=0:0:format=auto,format=yuv420p[v]" \
    -map "[v]" -an -c:v libsvtav1 -preset 6 -crf 40 -g 192 "$base.webm" </dev/null
  ffmpeg -v error -y -i "$base.mp4" -frames:v 1 -q:v 4 "$base.jpg" </dev/null
  echo "$lang: $(du -k "$base.webm" "$base.mp4" "$base.jpg" | awk '{printf "%s kB ", $1}')"
done < "$HERE/texts.tsv"
rm -rf "$TMP"
