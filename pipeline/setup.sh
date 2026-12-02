#!/usr/bin/env bash
# Installs dependencies and downloads the free Kokoro voice model (needs huggingface.co + us.aws.cdn.hf.co allowed).
set -e
cd "$(dirname "$0")"
npm install
pip install -q kokoro-onnx soundfile numpy
mkdir -p models
[ -f models/kokoro.onnx ] || curl -sL -o models/kokoro.onnx https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/onnx/model_quantized.onnx
if [ ! -f models/kokoro-voices.bin ]; then
  tmp=$(mktemp -d)
  for v in am_michael am_fenrir am_adam am_onyx bm_george bm_lewis; do
    curl -sL -o "$tmp/$v.bin" "https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/voices/$v.bin"
  done
  python3 -I -c "
import numpy as np, glob, os, sys
d=sys.argv[1]; v={os.path.basename(f)[:-4]: np.fromfile(f, dtype=np.float32).reshape(510,1,256) for f in glob.glob(d+'/*.bin')}
np.savez(sys.argv[2], **v); os.replace(sys.argv[2]+'.npz', sys.argv[2])" "$tmp" models/kokoro-voices.bin
fi
echo "setup ok"
