#!/usr/bin/env python3
"""Bina ZIP PWA statik dan sw.js yang precache SEMUA fail dalam ZIP.

Penggunaan (dari folder apps/solat-offline):
    python3 scripts/build-pwa-zip.py <versi> <esbuild_bin>
Contoh:
    python3 scripts/build-pwa-zip.py 1.5.2 $TOOLS/esb/node_modules/.bin/esbuild

Semakan: gagal jika mana-mana fail dalam ZIP tidak ada dalam APP_ASSETS,
atau jika APP_ASSETS merujuk fail yang tiada.

Nota: menjalankan skrip ini menulis ganti release/v<versi>/solat-offline-pwa-v<versi>.zip.
Kod bundle sama dengan build yang diterbitkan, tetapi peletakan komen lesen
dan komen laluan berbeza, jadi hash ZIP berubah. Selepas dibina semula,
hash baharu mesti disemak dan APK, SHA256SUMS serta README dikemas kini.
"""
import hashlib, os, re, shutil, subprocess, sys, tempfile, zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(HERE)
SHIP = ['index.html', 'manifest.webmanifest', 'sw.js', 'public', 'src']
FIXED_TIME = (2026, 12, 29, 0, 0, 0)  # zip boleh diulang: timestamp tetap


def files_under(root):
    out = []
    for r, _, fs in os.walk(root):
        for f in fs:
            out.append(os.path.relpath(os.path.join(r, f), root).replace(os.sep, '/'))
    return sorted(out)


def main():
    version, esbuild = sys.argv[1], sys.argv[2]
    stage = tempfile.mkdtemp(prefix='solat-pwa-')
    for item in SHIP:
        src = os.path.join(APP, item)
        dst = os.path.join(stage, item)
        if os.path.isdir(src):
            shutil.copytree(src, dst, ignore=shutil.ignore_patterns('*.test.*'))
        else:
            shutil.copy2(src, dst)

    # 1) bundle: index.html memuat app.bundle.js sebagai skrip klasik
    # cwd=APP dan laluan relatif supaya komen dalam bundle tidak mengandungi
    # nama folder sementara (menjadikan bundle boleh diulang).
    subprocess.run([esbuild, 'src/main.js', '--bundle', '--format=iife',
                    '--target=es2019', '--legal-comments=eof',
                    '--outfile=' + os.path.join(stage, 'app.bundle.js')],
                   check=True, cwd=APP)
    idx = os.path.join(stage, 'index.html')
    html = open(idx, encoding='utf-8').read()
    old = '<script type="module" src="./src/main.js"></script>'
    assert html.count(old) == 1, 'tag skrip modul tidak dijumpai'
    open(idx, 'w', encoding='utf-8').write(html.replace(old, '<script src="./app.bundle.js"></script>'))

    # 2) sw.js: precache semua fail (kecuali sw.js), versi cache dinaikkan
    files = [f for f in files_under(stage) if f != 'sw.js']
    sw_path = os.path.join(stage, 'sw.js')
    sw = open(sw_path, encoding='utf-8').read()
    block_re = re.compile(r'const APP_ASSETS = \[.*?\n\]', re.S)
    assert len(block_re.findall(sw)) == 1, 'blok APP_ASSETS tidak dijumpai'
    listing = 'const APP_ASSETS = [\n' + ',\n'.join("  './%s'" % f for f in files) + '\n]'
    sw = block_re.sub(lambda _m: listing, sw)
    sw = re.sub(r"const CACHE_NAME = 'solat-offline-v\d+'",
                "const CACHE_NAME = 'solat-offline-v%s'" % version.replace('.', ''), sw)
    open(sw_path, 'w', encoding='utf-8').write(sw)

    # 3) semakan integriti precache
    listed = re.findall(r"'\./([^']+)'", listing)
    everything = [f for f in files_under(stage) if f != 'sw.js']
    assert sorted(listed) == sorted(everything), 'precache tidak sepadan dengan fail ZIP'
    for f in listed:
        assert os.path.exists(os.path.join(stage, f)), 'fail precache hilang: ' + f

    # 4) zip deterministik
    out_dir = os.path.join(APP, 'release', 'v' + version)
    os.makedirs(out_dir, exist_ok=True)
    out = os.path.join(out_dir, 'solat-offline-pwa-v%s.zip' % version)
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        for f in sorted(files_under(stage)):
            info = zipfile.ZipInfo(f, FIXED_TIME)
            info.compress_type = zipfile.ZIP_DEFLATED
            with open(os.path.join(stage, f), 'rb') as fh:
                z.writestr(info, fh.read())
    shutil.rmtree(stage)
    digest = hashlib.sha256(open(out, 'rb').read()).hexdigest()
    print('PWA_ZIP_OK', out, digest, len(everything), 'fail diprecache')


if __name__ == '__main__':
    main()
