#!/usr/bin/env bash
# Bina APK release (v1.5.2) dari sumber dalam repo.
# Keperluan: JDK 17, Android SDK platform-34 + build-tools 34.0.0, esbuild 0.24.0.
# Pembolehubah (wajib / pilihan):
#   TOOLS     folder alat (JDK 17 jdk-17*, sdk/, esb/node_modules/.bin/esbuild)
#   SIGN_DIR  folder keystore sedia ada (BUKAN dalam repo). Lalai: /home/user/solat-release-signing
set -euo pipefail
APP="$(cd "$(dirname "$0")/.." && pwd)"
TOOLS="${TOOLS:?set TOOLS ke folder alat}"
SIGN_DIR="${SIGN_DIR:-/home/user/solat-release-signing}"
VERSION=1.5.3; VERSION_CODE=10
JAVA_HOME="$(ls -d "$TOOLS"/jdk-17* | head -1)"; export JAVA_HOME; export PATH="$JAVA_HOME/bin:$PATH"
SDK="$TOOLS/sdk"; BT="$SDK/build-tools/34.0.0"; JAR="$SDK/platforms/android-34/android.jar"
ESB="$TOOLS/esb/node_modules/.bin/esbuild"
WORK="$(mktemp -d /var/tmp/solat-apk-XXXX)"; trap 'rm -rf "$WORK"' EXIT
OUT="$APP/release/v$VERSION"; mkdir -p "$OUT"

# 1) ZIP PWA dan aset (sama dengan yang dipasang ke APK)
python3 "$APP/scripts/build-pwa-zip.py" "$VERSION" "$ESB"
rm -rf "$WORK/assets"; mkdir -p "$WORK/assets"
(cd "$WORK/assets" && unzip -q "$OUT/solat-offline-pwa-v$VERSION.zip")
# CSP hanya untuk PWA (http/https). Dalam APK, halaman dimuat dari file:///android_asset dan
# APK tiada permission INTERNET. Meta CSP dibuang dari salinan APK sahaja supaya WebView tidak disekat.
python3 -c "import re,sys;p=sys.argv[1];s=open(p,encoding='utf-8').read();open(p,'w',encoding='utf-8').write(re.sub(r'\s*<meta http-equiv=\"Content-Security-Policy\"[^>]*/>','',s))" "$WORK/assets/index.html"
grep -q "Content-Security-Policy" "$WORK/assets/index.html" && { echo "CSP masih ada dalam aset APK"; exit 1; } || true

# 2) sumber Android
mkdir -p "$WORK/gen" "$WORK/classes" "$WORK/compiled"
"$BT/aapt2" compile --dir "$APP/android/res" -o "$WORK/compiled/res.zip"
"$BT/aapt2" link -I "$JAR" --manifest "$APP/android/AndroidManifest.xml" -o "$WORK/base.apk" \
  --java "$WORK/gen" --min-sdk-version 23 --target-sdk-version 34 \
  --version-code $VERSION_CODE --version-name $VERSION -A "$WORK/assets" "$WORK/compiled/res.zip"
javac --release 8 -Xlint:-options -cp "$JAR" -d "$WORK/classes" \
  $(find "$WORK/gen" "$APP/android/java" -name '*.java')
find "$WORK/classes" -name '*.class' > "$WORK/classlist.txt"
"$BT/d8" --release --min-api 23 --lib "$JAR" --output "$WORK/dex.zip" $(cat "$WORK/classlist.txt")
python3 -c "import zipfile,sys;zipfile.ZipFile(sys.argv[1]).extract('classes.dex',sys.argv[2])" "$WORK/dex.zip" "$WORK"
python3 - "$WORK/base.apk" "$WORK/classes.dex" "$WORK/unsigned.apk" <<'PY'
import sys, zipfile
src, dex, dst = sys.argv[1:4]
with zipfile.ZipFile(src) as zin, zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as zout:
    for item in zin.infolist():
        zout.writestr(item, zin.read(item.filename))
    zout.write(dex, 'classes.dex')
PY
"$BT/zipalign" -p -f 4 "$WORK/unsigned.apk" "$WORK/aligned.apk"

# 3) tandatangan dengan keystore sedia ada (v1+v2+v3)
KS="$SIGN_DIR/solat-release-v1.3.0.p12"
"$BT/apksigner" sign --ks "$KS" --ks-type PKCS12 --ks-key-alias solat-release \
  --ks-pass "file:$SIGN_DIR/keystore-password.txt" --key-pass "file:$SIGN_DIR/key-password.txt" \
  --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true --v4-signing-enabled false \
  --out "$OUT/solat-offline-$VERSION.apk" "$WORK/aligned.apk"
"$BT/apksigner" verify --verbose --print-certs "$OUT/solat-offline-$VERSION.apk" | grep -E "Verifies|scheme|SHA-256"
"$BT/aapt2" dump badging "$OUT/solat-offline-$VERSION.apk" | grep -E "^package|application-label:|sdkVersion"

# 4) checksum
(cd "$OUT" && sha256sum "solat-offline-$VERSION.apk" "solat-offline-pwa-v$VERSION.zip" > SHA256SUMS.txt)
echo BUILD_OK; cat "$OUT/SHA256SUMS.txt"
