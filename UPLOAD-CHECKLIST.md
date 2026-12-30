# Muat naik repo v1.5.2 (manual, tanpa git push)

Kaedah: GitHub web → Add file → Upload files untuk fail baharu, dan Edit untuk fail sedia ada (salin-tampal kandungan dari fail tempatan). Jangan padam atau tulis ganti aset release v1.5.1.

## Fail sumber (SHA-256 tempatan)

| Fail | SHA-256 |
|---|---|
| `index.html` | `b1c01b1204939f38675869f775ec5188c4a6fd6fea268af725d031ec041d7972` |
| `sw.js` | `4e68e417b3f2ede714a4dc2e9263b4daee6de4993604022fa3763911d9268039` |
| `package.json` | `f7acf606aa3ee3b1cc9e385c58d2832394050e90ebdcdad324131de5d537ce1a` |
| `src/main.js` | `b7b5efba029955278fad8d00de849f676ecda7ceeaacfa9c86fcb23114975b00` |
| `src/styles.css` | `80244216cf5afb5c2e724cc66c76d76462be23cdaea818307ef5abe1034751ee` |
| `src/zodiac-zoom.js` | `3fc778533abeb6c8d7b19d9e1de34ccd4b0bf33206806f60bd96e2dc983d1c49` |
| `tests/zodiac-zoom.test.mjs` | `58b91712deb449386e1e931b3182d4a62fc1fb5ab0c2a992b1f6b1896bfa2427` |
| `public/icons/apple-touch-icon-180.png` | `8959c1c947e4e957813895dd426d4ccb5971078e12df6c1b16765f2b7cc2b9bd` |
| `android/AndroidManifest.xml` | `296a7b0dcd0e7613a01fb420fd65e34d61d70fb05f3d32770d207d65392ebdc0` |
| `android/java/com/solat/offline/MainActivity.java` | `e9cd1b02f1cda1e7816de15a6f91cea2d9071d31afb0885a6378a8c70094baad` |
| `android/res/values/strings.xml` | `df127b41ffdd85d5ef480eb6d051fa4042f3fb94311aab00a27e865dfa9e0f71` |
| `android/res/values/themes.xml` | `842b966030b63aaad9206f3e9847a51614162eaf166a4cc2c419ac85e547963b` |
| `android/res/mipmap-xxhdpi/ic_launcher.png` | `b3f32628bcd0b0a68062407ce420c2931b1a4da90b80434ffb03cc1443cc3978` |
| `android/res/mipmap-xxxhdpi/ic_launcher.png` | `ff941abbe6b2c89fefc1fe0edff5de1e205169fae41fb118066a15ba4e1f2fbf` |
| `scripts/build-pwa-zip.py` | `5c3033e1f6b53a021585eb65cbd1badec6052d0dfc35403801f75ccfe7e57b2a` |
| `scripts/build-android.sh` | `96a645e1bf33bdca04a8e1ea20399e21ad7d270d0a3b42b382e217489a0cb433` |

## Aset release v1.5.2

| Fail | SHA-256 |
|---|---|
| `solat-offline-1.5.2.apk` | `4ab3ff82fae6de38ca4139ee1b3555409a39fdacb98a48cd0b26b29a84635adc` |
| `solat-offline-pwa-v1.5.2.zip` | `a26bcae12d482ad4c0bb20b092100f1d3f4fd708d968237789b78f0a41d3c484` |

## Langkah

1. Muat naik fail sumber di atas ke main (ikut senarai).
2. Commit dengan mesej: v1.5.2: zum peta buruj, meta iOS, pengukuhan WebView.
3. Buat tag v1.5.2 pada commit itu. Tag v1.5.1 tidak diubah.
4. Dalam release baharu, muat naik solat-offline-1.5.2.apk, solat-offline-pwa-v1.5.2.zip dan SHA256SUMS.txt.
5. Semak checksum selepas muat turun sebelum mengumumkan release.
