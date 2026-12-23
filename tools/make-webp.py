"""サンプルサイトの写真（JPEG）から、軽い形式（WebP）の写真を大きさ違いで作るスクリプト。

使い方（リポジトリのいちばん上の階層で実行）:
    pip install pillow
    python tools/make-webp.py works/sample-atelier/images
    python tools/make-webp.py works/sample-komuten/images

hero.jpg から hero-800.webp / hero-1200.webp / hero-1800.webp ができる（数字は横幅）。
元の JPEG は消さずに残す（WebP を表示できない古いブラウザ用）。
"""
import io
import sys
from pathlib import Path

from PIL import Image

WIDTHS = (800, 1200, 1800)


def encode(image, quality):
    buffer = io.BytesIO()
    image.save(buffer, 'WEBP', quality=quality, method=6)
    return buffer.getvalue()


def convert(path):
    original = Image.open(path).convert('RGB')
    for width in WIDTHS:
        if width > original.width:
            continue
        height = round(original.height * width / original.width)
        image = original if width == original.width else original.resize((width, height), Image.LANCZOS)
        quality = 80
        data = encode(image, quality)
        # 木の葉など細かい写真は WebP のほうが重くなることがあるので、元の JPEG より軽くなるまで画質を少しずつ下げる
        while len(data) > path.stat().st_size * 0.9 and quality > 64:
            quality -= 4
            data = encode(image, quality)
        output = path.with_name(f'{path.stem}-{width}.webp')
        output.write_bytes(data)
        print(f'{output.name}: {len(data) // 1024}KB（画質{quality}）')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    for jpeg in sorted(Path(sys.argv[1]).glob('*.jpg')):
        convert(jpeg)
