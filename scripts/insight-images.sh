#!/bin/sh
# Branded cover images for the insight articles, one per slot size.
#   scripts/insight-images.sh
#   -> public/images/insights/<slug>-<WxH>.jpg
set -e
cd "$(dirname "$0")/.."
out=public/images/insights
logo=public/images/logo/white-logo.png
font=/System/Library/Fonts/Menlo.ttc
mkdir -p "$out"
make() { # slug headline
  for size in 424x405 370x334 384x280 1024x683; do
    w=${size%x*}; h=${size#*x}
    pad=$((w / 12)); lw=$((w / 4))
    magick -size "${h}x${w}" gradient:'#7a45b8'-'#42206f' -rotate -90 \
      \( -size "$((w - 2 * pad))x$((h * 55 / 100))" -background none -fill '#F5D94A' \
         -font "$font" -gravity southwest caption:"$2" \) \
      -gravity southwest -geometry "+${pad}+${pad}" -composite \
      \( "$logo" -resize "${lw}x" \) -gravity northwest -geometry "+${pad}+${pad}" -composite \
      -quality 88 "$out/$1-$size.jpg"
  done
}
make still-no-website "IT'S ALMOST 2027 AND YOU STILL DON'T HAVE A WEBSITE?"
make 30-posts-zero-impact "30 POSTS. ZERO IMPACT?"
make better-product-fewer-customers "BETTER PRODUCT. FEWER CUSTOMERS?"
ls "$out" | wc -l
