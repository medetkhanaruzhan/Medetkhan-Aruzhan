"""Inspect an owner-approved local image without uploading it."""
import argparse
import json
from pathlib import Path
from PIL import Image

parser=argparse.ArgumentParser()
parser.add_argument("path",type=Path)
args=parser.parse_args()
path=args.path.resolve()
if path.suffix.lower() not in (".jpg",".jpeg",".png",".webp",".avif"):
    raise SystemExit("Unsupported image extension")
if not 0 < path.stat().st_size <= 10000000:
    raise SystemExit("Image exceeds byte limit")
with Image.open(path) as image:
    image.verify()
with Image.open(path) as image:
    if image.format not in ("JPEG","PNG","WEBP","AVIF") or max(image.size)>8000:
        raise SystemExit("Invalid image format/dimensions")
    print(json.dumps({"mime":Image.MIME[image.format],"bytes":path.stat().st_size,"width":image.width,"height":image.height}))
