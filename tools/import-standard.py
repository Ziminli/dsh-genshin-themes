"""Convert the two numbered local wallpapers per region to offline WebP pairs."""
import json
import sys
from pathlib import Path

from PIL import Image, ImageOps, ImageStat

ROOT = Path(__file__).resolve().parents[1]


def export(source, destination, region):
    with Image.open(source) as im:
        # Preserve the entire composition. The client crops to the actual window.
        im.thumbnail((3840, 2160), Image.Resampling.LANCZOS)
        light = ImageOps.exif_transpose(im).convert('RGB')
    # Night scenes need less dimming than daylight. Keep shadow detail and
    # let highlights retain more of their original brightness than midtones.
    mean = ImageStat.Stat(light.convert('L')).mean[0]
    strength = min(.56, max(.10, 1 - 66 / max(1, mean)))
    curve = [round(v * (1 - strength * (1.15 - .4 * (v / 255)**2))) for v in range(256)]
    dark = light.point(curve * 3)
    destination.mkdir(parents=True, exist_ok=True)
    for scheme, image in [('light', light), ('dark', dark)]:
        path = destination / f'{region}-{scheme}.webp'
        image.save(path, quality=90, method=5)
    print(source.name, destination.name, light.size, flush=True)


def main(folder):
    files = {}
    for path in folder.iterdir():
        if path.is_file() and path.suffix.lower() in {'.png', '.jpg', '.jpeg', '.webp'}:
            key = path.stem.lower().replace('nodkrai_', 'nod-krai_')
            if key in files:
                raise ValueError(f'Ambiguous source for {key}')
            files[key] = path
    regions = json.loads((ROOT / 'palettes.json').read_text(encoding='utf-8'))
    jobs = [(files[f'{region["id"]}_{i}'], ROOT / 'assets' / 'backgrounds' / f'standard{i}', region['id'])
            for region in regions for i in (1, 2)]
    for job in jobs:
        export(*job)


if __name__ == '__main__':
    main(Path(sys.argv[1]))
