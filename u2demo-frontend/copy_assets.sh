#!/bin/bash

UPLOADS="/mnt/c/Users/jdcro/AppData/Roaming/Claude/local-agent-mode-sessions/211580db-caae-4c83-8fb1-aaa4318b9da6/680f17bb-9e06-4549-9d73-dfed0413d06c/local_a7a971cd-cb80-471c-80b8-7cc4568cd490/uploads"
DEST="$(dirname "$0")/src/assets"

mkdir -p "$DEST"

cp "$UPLOADS/individual_illustration.svg" "$DEST/individual_illustration.svg"
cp "$UPLOADS/community_illustration.svg"  "$DEST/community_illustration.svg"
cp "$UPLOADS/temporary_tip_illustration_1.png" "$DEST/tip_pie.png"
cp "$UPLOADS/temporary_tip_illustration_2.png" "$DEST/tip_globe.png"
cp "$UPLOADS/temporary_tip_illustration_3.png" "$DEST/tip_house.png"

echo "Assets copiados para $DEST"
