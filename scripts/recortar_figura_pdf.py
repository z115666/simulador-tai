#!/usr/bin/env python3
"""Recorta una figura de una página de un PDF (coordenadas en puntos) y la guarda como PNG optimizado.
Uso: recortar_figura_pdf.py PDF PAGINA x0 top x1 bottom SALIDA.png"""
import subprocess
import sys
import tempfile
from pathlib import Path
from PIL import Image

pdf, page, x0, top, x1, bottom, out = sys.argv[1], int(sys.argv[2]), *map(float, sys.argv[3:7]), sys.argv[7]
DPI = 170
with tempfile.TemporaryDirectory() as d:
    subprocess.run(['pdftoppm', '-r', str(DPI), '-f', str(page), '-l', str(page), '-png', pdf, f'{d}/p'], check=True)
    img = Image.open(next(Path(d).glob('p*.png')))
    k = DPI / 72
    crop = img.crop((int(x0 * k), int(top * k), int(x1 * k), int(bottom * k))).convert('RGB')
    crop = crop.quantize(colors=64, method=Image.Quantize.MEDIANCUT)
    crop.save(out, optimize=True)
print(out, crop.size, Path(out).stat().st_size // 1024, 'KiB')
