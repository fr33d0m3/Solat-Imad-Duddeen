# Solat Imad-Duddeen

Panduan waktu solat dan rujukan langit yang berjalan sepenuhnya luar talian. 99 bandar preset, hisab dikira di peranti, panel bintang/buruj (Baca & Guna) dan peta buruj skematik. Tiada GPS, peta lokasi atau API.

## Fail keluaran (v1.5.3)

- **APK Android:** `solat-offline-1.5.3.apk` (versionCode 10)
- **PWA (iOS dan web):** `solat-offline-pwa-v1.5.3.zip`
- **Checksum:** `SHA256SUMS.txt`

Sahkan checksum selepas muat turun:

| Fail | SHA-256 |
|---|---|
| `solat-offline-1.5.3.apk` | `e4c290abd5ba03e8dab9e4b128a58ca4afdd62896efd2e11a9080ba0d904b9dd` |
| `solat-offline-pwa-v1.5.3.zip` | `642e1ac158abfdd76fdbdf0c35d65b2a809b0ccd4945435cfa2a4713b0421cb0` |

APK ditandatangani dengan sijil yang sama seperti v1.3.0 hingga v1.5.1. Package `com.solat.offline`. Keizinan INTERNET tidak diperlukan.

## Android (APK)

1. Buka halaman release **v1.5.3** dan muat turun `solat-offline-1.5.3.apk`.
2. Sahkan checksum (pilihan, tetapi disyorkan).
3. Buka fail APK dari pemberitahuan muat turun atau app Fail.
4. Jika telefon minta, benarkan **Pasang aplikasi tidak diketahui** untuk app yang anda guna. Kebenaran ini hanya untuk app itu.
5. Tekan **Pasang**. Play Protect mungkin memberi amaran kerana app ini tidak datang dari Play Store.
6. Buka **Solat Imad-Duddeen**.

**Kemas kini dari versi lama:** pasang APK ini di atas app sedia ada. Jangan nyahpasang dahulu. Lokasi tersimpan dan data kekal.

## iPhone / iPad (PWA, bukan APK)

iOS tidak memasang APK. Anda perlu pasang versi web (PWA), dan ia mesti dihoskan di alamat HTTPS.

1. Muat turun `solat-offline-pwa-v1.5.3.zip` dari release v1.5.3.
2. Nyahzip di komputer. Pastikan `index.html` berada di aras paling atas folder.
3. Muat naik semua isi folder itu ke hosting statik HTTPS. Contohnya GitHub Pages atau hosting lain.
4. Di iPhone, buka alamat itu dalam **Safari** (bukan Chrome).
5. Tekan **Kongsi** > **Tambah ke Skrin Utama** > **Tambah**.
6. Buka app dari ikon di skrin utama.

**Nota iOS:**
- Selepas dibuka sekali dengan internet, app boleh berfungsi tanpa internet.
- iOS boleh memadam data laman yang lama tidak digunakan. Lokasi tersimpan mungkin hilang jika ini berlaku.
- Jika anda tidak mahu hosting sendiri, guna Android atau telefon yang boleh pasang APK.

## Apa yang berubah (v1.5.3)

- **Ikon baharu:** ikon app, ikon PWA dan ikon skrin utama iOS (180 px) kini menggunakan reka bentuk terkini.
- **Zum peta buruj:** butang −, 100% dan +. Ctrl+tatal atau cubit untuk zum. Seret untuk alih bila di-zum. Dwi-klik untuk zum ke 250%. Papan kekunci: `+`, `−`, `0`, anak panah.
- **Pembaikan PWA:** fail `app.bundle.js` kini diprecache, jadi app boleh dibuka luar talian selepas pemasangan.
- **Pembaikan iOS:** ikon skrin utama 180 px dan meta web app untuk mod skrin penuh.
- **Pengukuhan APK:** akses fail lain dari WebView dimatikan. Pautan luar dibuka dalam pelayar peranti. Butang Back kembali dalam app sebelum keluar.

Perubahan v1.5.2: zum peta buruj, pembaikan PWA dan iOS, pengukuhan WebView.

Perubahan v1.5.1: nama app ditukar kepada Solat Imad-Duddeen.

## Hasil ujian

- `node --test`: **15 ujian lulus**, 0 gagal.
- Ikon launcher APK disahkan sama piksel dengan ikon sumber.
- Chromium pada aset APK dan PWA, 390×844 dan 1280×900: tajuk betul, 12 kad, 12 ikon, peta 12 buruj dengan nombor, tiada overflow, tiada permintaan luar, tiada ralat.
- Ujian zum dalam Chromium: butang, Ctrl+tatal, seret, had, dwi-klik, papan kekunci dan set semula lulus.
- Ujian offline PWA dalam Chromium lulus.

**Belum diuji pada telefon Android sebenar, emulator Android, atau iPhone/Safari sebenar.**

## Nota tentang ketepatan

Waktu solat dan maklumat langit ialah hasil kiraan atau anggaran astronomi, bukan jadual rasmi atau alat navigasi. Sebelum digunakan untuk menentukan waktu solat, semak jadual yang berkredibiliti, adil dan amanah atau masjid setempat.

Peta buruj bersifat **skematik**. Bentuk buruj mengikut data rujukan, tetapi susunan kumpulan buruj dalam bulatan bukan kedudukan sebenar di langit.

## Lesen dan atribusi

- Data bintang daripada HYG Database v4.1 (CC BY-SA 4.0).
- Garisan buruj daripada Stellarium Skycultures (CC BY-SA).
