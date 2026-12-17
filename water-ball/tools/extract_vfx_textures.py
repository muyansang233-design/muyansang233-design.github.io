#!/usr/bin/env python3
"""Read-only extraction of the WaterBall VFX textures, retaining source alpha.

Requires Pillow, NumPy and the locally installed Unreal Oodle SDK. The SDK is
loaded in place, never copied into the website. Source dimensions, source format,
settings and expected pixel ranges were recovered from each Texture2D export.
"""
from pathlib import Path
import argparse
import ctypes
import hashlib
import io
import json
import struct

import numpy as np
from PIL import Image


DEFAULT_PROJECT = Path('/Users/muyan/Downloads/WaterBall')
DEFAULT_OUTPUT = Path(__file__).resolve().parents[1] / 'assets'
DEFAULT_SDK = Path('/Users/Shared/Epic Games/UE_5.3/Engine/Source/Runtime/OodleDataCompression/Sdks/2.9.10/lib/Mac/liboo2coremac64.2.9.10.dylib')
MAGIC = bytes.fromhex('b7756362')
TEXTURES = [
    dict(name='T_Bubble', output='vfx-bubble.png', size=1024, format='TSF_G8',
         stripe_rows=32, srgb=True, address='clamp', lod_bias=2,
         extrema=((0, 235),), usage='WaterDrop opacity: RGB/R mask, not texture alpha'),
    dict(name='T_SplashAtlas', output='vfx-splash-atlas.png', size=1024, format='TSF_BGRA8',
         stripe_rows=32, srgb=True, address='wrap', lod_bias=0,
         extrema=((0, 255), (0, 255), (0, 255), (255, 255)),
         usage='Splash opacity: RGB/R mask; 2 by 2 atlas, 512 by 512 per cell'),
    dict(name='T_Sphere_EYE_NORMALS', output='vfx-sphere-normal.png', size=1024, format='TSF_BGRA8',
         stripe_rows=32, srgb=False, address='wrap', lod_bias=0,
         extrema=((0, 255), (3, 253), (140, 255), (255, 255)),
         usage='WaterDrop tangent-space normal; UV centered and divided by Scalar1=1.22'),
    dict(name='T_SmokeTile_N', output='vfx-smoke-normal.png', size=512, format='TSF_BGRA8',
         stripe_rows=64, srgb=False, address='wrap', lod_bias=0,
         extrema=((32, 233), (22, 212), (194, 254), (0, 124)),
         usage='Additional source normal texture; not referenced by the two VFX materials'),
]


def sha(data):
    return hashlib.sha256(data).hexdigest()


def decompress_source(blob, sdk_path):
    offset = blob.find(MAGIC)
    if offset < 0:
        raise ValueError('Missing embedded compressed source buffer')
    _, _, method, compressor, _, exponent, count, raw_size, compressed_size = struct.unpack(
        '>IIBBBBIQQ', blob[offset:offset + 32])
    if method == 0:
        raw = blob[offset + 64:offset + compressed_size]
    else:
        if method != 3:
            raise ValueError(f'Unsupported source compression method {method}')
        sdk = ctypes.CDLL(str(sdk_path))
        fn = sdk.OodleLZ_Decompress
        fn.restype = ctypes.c_ssize_t
        fn.argtypes = [ctypes.c_void_p, ctypes.c_ssize_t, ctypes.c_void_p, ctypes.c_ssize_t,
                       ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_void_p, ctypes.c_ssize_t,
                       ctypes.c_void_p, ctypes.c_void_p, ctypes.c_void_p, ctypes.c_ssize_t, ctypes.c_int]
        sizes = struct.unpack_from('>' + 'I' * count, blob, offset + 64)
        cursor = offset + 64 + count * 4
        chunks = []
        for i, size in enumerate(sizes):
            length = min(1 << exponent, raw_size - i * (1 << exponent))
            compressed = blob[cursor:cursor + size]
            if size == length:
                chunk = compressed
            else:
                src = ctypes.create_string_buffer(compressed)
                dst = ctypes.create_string_buffer(length)
                actual = fn(src, size, dst, length, 1, 0, 0, None, 0, None, None, None, 0, 3)
                if actual != length:
                    raise ValueError(f'Oodle block {i}: expected {length}, received {actual}')
                chunk = dst.raw
            chunks.append(chunk)
            cursor += size
        assert cursor == offset + compressed_size
        raw = b''.join(chunks)
    assert len(raw) == raw_size
    return raw, dict(source_buffer_offset=offset, source_bytes=raw_size,
                     compression_method=method, compressor=compressor, blocks=count,
                     source_sha256=sha(raw))


def extract(project, out, sdk_path, spec):
    asset = Path('Content/Texture') / (spec['name'] + '.uasset')
    blob = (project / asset).read_bytes()
    raw, record = decompress_source(blob, sdk_path)
    width = height = spec['size']
    channels = 1 if spec['format'] == 'TSF_G8' else 4
    assert len(raw) == width * height * channels
    assert b'TSCF_UEDELTA' in blob
    filtered = np.frombuffer(raw, dtype=np.uint8).reshape(height, width * channels)
    pixels = filtered.copy()
    stripe_rows = spec['stripe_rows']
    for row in range(0, height, stripe_rows):
        pixels[row:row + stripe_rows] = np.cumsum(pixels[row:row + stripe_rows], axis=0, dtype=np.uint8)
    # Re-encode every stripe to ensure the filter was applied reversibly.
    inverse = pixels.copy()
    for row in range(height - 1, 0, -1):
        if row % stripe_rows:
            inverse[row] -= pixels[row - 1]
    assert inverse.tobytes() == raw
    if channels == 1:
        image = Image.frombytes('L', (width, height), pixels.tobytes())
        ranges = (image.getextrema(),)
    else:
        image = Image.frombytes('RGBA', (width, height), pixels.tobytes(), 'raw', 'BGRA')
        ranges = image.getextrema()
    # These ranges match source LayerColorInfo after sRGB encoding where relevant;
    # unlike the old opaque-only extractor, this retains varying alpha unchanged.
    assert ranges == spec['extrema'], (spec['name'], ranges)
    destination = out / spec['output']
    image.save(destination, optimize=True)
    with Image.open(destination) as saved:
        assert saved.mode == image.mode and saved.size == image.size
        assert saved.tobytes() == image.tobytes()

    thumbnail_offset = blob.find(bytes.fromhex('ffd8ff'))
    thumbnail = Image.open(io.BytesIO(blob[thumbnail_offset:])).convert('RGB')
    thumbnail_rgb = np.asarray(thumbnail, dtype=float)[:, :, ::-1]
    preview = np.asarray(image.convert('RGB').resize(thumbnail.size, Image.Resampling.LANCZOS), dtype=float)
    correlation = [float(np.corrcoef(preview[:, :, i].ravel(), thumbnail_rgb[:, :, i].ravel())[0, 1])
                   for i in range(3)]
    assert min(correlation) > 0.8
    record.update(asset=str(asset), asset_sha256=sha(blob), output=spec['output'],
                  output_sha256=sha(destination.read_bytes()), decoded_pixel_sha256=sha(image.tobytes()),
                  width=width, height=height, mode=image.mode, source_format=spec['format'],
                  source_compression='TSCF_UEDELTA', delta_stripe_rows=stripe_rows,
                  source_alpha_preserved=channels == 4, channel_extrema=ranges,
                  sampling=dict(SRGB=spec['srgb'], address=spec['address'], LODBias=spec['lod_bias']),
                  usage=spec['usage'], resize='none', baked_texture_adjustments='none',
                  thumbnail_structure_correlation_rgb=correlation,
                  validation='Source dimensions and ranges match; delta round-trip and PNG pixel round-trip pass; thumbnail structure correlation > 0.8 on each channel.')
    print(f'{spec["output"]}: {width}x{height}, {image.mode}, ranges={ranges}')
    return record


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--project', type=Path, default=DEFAULT_PROJECT)
    parser.add_argument('--output', type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument('--oodle-sdk', type=Path, default=DEFAULT_SDK)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    records = [extract(args.project, args.output, args.oodle_sdk, spec) for spec in TEXTURES]
    manifest = dict(schemaVersion=1, project='WaterBall',
                    method='Read-only Oodle source decompression and reversible UEDELTA row reconstruction',
                    assets=records,
                    notes=[
                        'Original UAsset files and existing texture/provenance outputs are unchanged.',
                        'VFX masks use the R color channel. T_Bubble is G8; T_SplashAtlas source alpha is fully opaque.',
                        'Bubble and Splash use inherited SRGB=true. Decode their RGB from sRGB before the material Power operation.',
                        'Normal maps use SRGB=false. The supplied PNGs preserve source RGBA, including Smoke alpha 0..124.',
                        'T_SmokeTile_N is included for source inspection; it is not connected to M_VFX_WaterDrop or M_VFX_Splash.',
                        'Source art is full resolution. T_Bubble has native LODBias=2, which is recorded rather than destructively baked.',
                        'The local Unreal Oodle library is not distributed.',
                    ])
    (args.output / 'vfx-provenance.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')


if __name__ == '__main__':
    main()
