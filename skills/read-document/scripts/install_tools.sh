#!/bin/sh
# Install doc2md.py's tools without root, for a container such as Hermes Agent's, where apt packages are lost on update.
# Elsewhere use: apt install poppler-utils tesseract-ocr tesseract-ocr-spa; uv tool install 'markitdown[pdf,pptx,docx,xlsx]'
# Needs curl and uv. Everything goes under $BASE/.local; run it again to repair or update.
set -eu
BASE=${HERMES_HOME:-$HOME}
BIN=$BASE/.local/bin
DEST=$BASE/.local/share/uv/document-tools   # next to uv's tools, which backups of Hermes already skip
MAMBA=2.3.3-0
case $(uname -m) in aarch64) arch=linux-aarch64 ;; x86_64) arch=linux-64 ;; *) echo "unsupported: $(uname -m)"; exit 1 ;; esac
PATH=$PATH:$BASE/bin:$BIN

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
url=https://github.com/mamba-org/micromamba-releases/releases/download/$MAMBA/micromamba-$arch
curl -fsSL -o "$tmp/micromamba" "$url"
curl -fsSL -o "$tmp/sum" "$url.sha256"
echo "$(cut -d' ' -f1 "$tmp/sum")  $tmp/micromamba" | sha256sum -c - >/dev/null
chmod +x "$tmp/micromamba"
"$tmp/micromamba" create -y -q --no-rc -r "$tmp/root" -p "$DEST" --override-channels -c conda-forge poppler tesseract
for lang in eng spa osd; do
  [ -s "$DEST/share/tessdata/$lang.traineddata" ] || curl -fsSL -o "$DEST/share/tessdata/$lang.traineddata" \
    "https://github.com/tesseract-ocr/tessdata_fast/raw/4.1.0/$lang.traineddata"
done
find "$DEST/share/tessdata" -name '*.traineddata' ! -name eng.traineddata ! -name spa.traineddata ! -name osd.traineddata -delete
mkdir -p "$BIN"
for name in pdfinfo pdftotext pdftoppm pdfimages tesseract; do ln -sfn "$DEST/bin/$name" "$BIN/$name"; done
UV_TOOL_DIR=$BASE/.local/share/uv/tools UV_TOOL_BIN_DIR=$BIN UV_CACHE_DIR=$tmp/uv \
  uv tool install -q --force 'markitdown[pdf,pptx,docx,xlsx]'
"$BIN/pdftotext" -v 2>&1 | head -1
"$BIN/tesseract" --list-langs
"$BIN/markitdown" --version
