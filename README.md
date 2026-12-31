# Solat Imad-Duddeen

Aplikasi garis panduan waktu solat dan panel langit yang berjalan sepenuhnya pada peranti.

## Fungsi

- 99 preset koordinat bandar utama dan tiga preset masjid—Masjidil Haram, Masjidil Aqsa dan Masjid Nabawi—disimpan dalam `src/location.js`; label “Arab Saudi” telah dibuang daripada senarai.
- Lokasi lat/long sendiri boleh diberi nama, disimpan, dipilih semula dan dipadam melalui `localStorage` peranti.
- Tiada maps, GPS, API waktu solat, API langit, analytics atau upload.
- Timezone IANA digunakan untuk memaparkan hasil dalam zon bandar, bukan timezone peranti.
- Kiraan waktu solat menggunakan **Adhan JS 4.4.6**, disalin dalam `src/vendor/` dengan lesen MIT.
- `sw.js` menyediakan cache app shell untuk penggunaan offline selepas lawatan pertama melalui HTTP(S).

## Panel bintang: Baca dan Guna

Panel **Bintang & buruj** mempunyai dua mod:

- **Baca** — senarai 12 buruj/zodiak dengan nama tradisional Arab-Melayu, padanan moden, variasi ejaan dan bintang wakil. Ia secara eksplisit menerangkan bahawa 12 buruj bukan 12 bintang tetap dan Bintang 7 ialah kategori berasingan.
- **Guna** — pilih Matahari, Bulan, planet, 34 bintang tetap atau bintang wakil buruj; masukkan tarikh/masa tempatan; lihat azimuth, altitude, RA/Dec dan terbit/tenggelam seterusnya dalam 24 jam.

Butang **Guna bintang wakil** pada kad buruj terus membuka mod Guna untuk bintang tersebut. Kiraan menggunakan lokasi daripada borang app yang sama, termasuk lokasi tersimpan. Tiada GPS, peta, API atau upload diperlukan.

### Had dan penafian data

- Koordinat bintang tetap ialah **J2000** daripada subset HYG; posisi of-date dihitung dengan Astronomy Engine. Satu bintang wakil tidak mewakili sempadan atau “pusat” sebenar sesuatu buruj.
- Terbit/tenggelam ialah kejadian seterusnya dalam 24 jam selepas masa dipilih. `Tiada dalam 24 jam` tidak bermakna objek itu tidak akan terbit/tenggelam langsung; ia mungkin circumpolar, di bawah ufuk, atau sememangnya tiada kejadian dalam tetingkap itu.
- Kiraan menggunakan ufuk rata dan pembiasan atmosfera standard. Ia tidak mengambil kira terrain, cuaca, polusi cahaya atau ketepatan navigasi kapal.
- Nama tradisional dan attribusi *Tajul Muluk* dalam panel ialah rujukan sekunder, bukan transkripsi naskhah primer. Ejaan boleh berbeza mengikut naskhah.

## Sumber data dan lesen

- **Astronomy Engine 2.1.19** oleh Don Cross, lesen MIT. Fail ESM yang tidak diubah disalin ke `src/vendor/astronomy.esm.js`; notice terdapat dalam `src/vendor/ASTRONOMY-ENGINE-LICENSE.txt`. Projek: https://github.com/cosinekitty/astronomy
- **HYG Database v4.2 (2025)**, The Astronomy Nexus. Subset 34 bintang dalam `src/star-data.js` diterbitkan daripada data tersebut dengan perubahan dan atribusi dalam `src/HYG-LICENSE.txt`. Data turunan menggunakan **CC BY-SA 4.0**; teks lesen disertakan dalam `src/HYG-CC-BY-SA-4.0.txt`. Projek: https://www.astronexus.com/projects/hyg
- Kajian **Stellarium** dan **KStars** telah dilakukan sebagai calon, tetapi tiada kod atau katalog mereka disalin ke app ini. Lesen kod dan data mereka perlu dinilai berasingan; Stellarium menggunakan GPL dan mempunyai kredit data berbeza, manakala KStars juga mempunyai lesen/data catalog yang berbeza.
- Rujukan nama buruj/zodiak dan perbezaan Bintang 7 termasuk kajian JIMK, Muhamad Shafiq Mohd Ali (Mypolycc, 2023), Shaharir (AIJOSH) dan Wardani. Rujukan nama Melayu Belantik/Pari/Bintang Tiga Beradik juga disemak daripada sumber pendidikan/ensiklopedia Melayu; ia tidak digunakan sebagai bukti katalog koordinat *Tajul Muluk*.

## Jalankan dan uji

Hidangkan folder ini dengan pelayan statik, contohnya:

```sh
python3 -m http.server 8080
```

Buka melalui HTTP(S) untuk service worker/PWA; modul JavaScript juga memerlukan pelayan statik kerana sekatan modul `file://` pada sesetengah pelayar.

Jalankan ujian tanpa dependensi tambahan:

```sh
npm test
```

Ujian meliputi katalog, penukaran timezone/DST, 43 objek langit, fixture Sirius, kes kutub, format koordinat dan regression waktu solat London.

## Rujukan koordinat

Koordinat Masjidil Aqsa menggunakan rujukan bangunan solat utama: https://en.wikipedia.org/wiki/Al-Aqsa_Mosque . Semua koordinat preset tetap anggaran dan perlu disemak sebelum digunakan.

## Status release

Source working tree ini mengandungi panel Baca/Guna baharu. Artifact release **v1.2.0 masih kekal tidak diubah**; artifact baharu hanya boleh dihasilkan selepas ujian packaging dan signing dilakukan oleh pemilik keystore.

## Penafian

Hasil ialah hisab astronomi/anggaran, bukan jadual rasmi atau navigasi kapal. Semak dengan masjid tempatan sebelum digunakan. Koordinat preset ialah anggaran pusat bandar; timezone nearest-city untuk lat/long manual hanyalah anggaran offline.
