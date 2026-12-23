#!/bin/sh
# Cut a slot-sized crop from one of the master work visuals.
#   scripts/work-image.sh <master> <WxH>
#   -> public/images/work/<master>-<WxH>.jpg   (cover crop, centred)
# Masters live in public/images/work/*.jpg (2000x1500).
set -e
cd "$(dirname "$0")/.."
src="public/images/work/$1.jpg"
out="public/images/work/$1-$2.jpg"
[ -f "$src" ] || { echo "no such master: $1" >&2; exit 1; }
magick "$src" -resize "$2^" -gravity center -extent "$2" -quality 86 "$out"
echo "/images/work/$1-$2.jpg"
