# Kepsek Digital SMP

Aplikasi web offline (PWA) untuk kepala sekolah SMP. Tanpa build: dapat dipasang ke layar utama dan berjalan tanpa internet.
Semua data tersimpan di `localStorage` perangkat pengguna (cadangkan lewat menu **Cadangan**).

## Fitur
- Beranda bergaya aplikasi guru: banner, kutipan harian, agenda hari ini, statistik, menu cepat
- Agenda, pembinaan guru, notulen, undangan, surat keluar/masuk, buku agenda, data guru
- Dokumen kerja (9 jenis): buat draft, simpan, edit ulang, salin dari dokumen terdahulu
- Riwayat dokumen, dikelompokkan per jenis
- Laporan bulanan (manajerial dan aktivitas), unduh PDF/Word/Excel
- Tombol Kembali (juga mengikuti tombol back browser), tombol X untuk menutup aplikasi
- Dokumen yang terakhir dikerjakan tersimpan otomatis dan muncul di Beranda
- Bisa dipasang (PWA) dan berjalan offline; font Nunito sudah dibundel
- Cadangan dan impor cadangan (berkas JSON)
- Tema terang/gelap, ukuran huruf, logo kop, tanda tangan dan stempel digital

## Struktur
```
index.html            kerangka halaman
manifest.webmanifest  data pemasangan PWA
sw.js                 service worker (cache offline)
assets/fonts/         font Nunito (woff2)
assets/icons/         ikon aplikasi
assets/css/style.css  seluruh tampilan
assets/js/app.js      seluruh logika (tanpa dependensi)
scripts/check.mjs     pemeriksaan sintaks dan rujukan berkas
.github/workflows/    CI + penerbitan GitHub Pages
```

## Menjalankan
```bash
npm start          # lalu buka http://localhost:8080
# atau buka index.html langsung di browser
npm run check      # pemeriksaan cepat (Node 18+)
```

## Menerbitkan ke GitHub Pages
1. Push ke cabang `main`.
2. Di repo: **Settings → Pages → Source: GitHub Actions**.
3. Workflow `Periksa dan terbitkan` akan memeriksa lalu menerbitkan situs.

## Catatan pengembangan
- `app.js` memakai fungsi global karena atribut `onclick` di templat HTML. Jika ingin dimodularisasi, pindahkan penanganan klik ke `addEventListener`.
- Data memakai kunci `ksd` di `localStorage`. Dokumen kerja ada di `S.dx`; sisa data versi lama dimigrasikan otomatis oleh `migr()`.
- Penyimpanan ke `localStorage` ditunda 400 ms (debounce) dan dipaksa tulis saat tab disembunyikan/ditutup.
- Service worker butuh `https` atau `localhost`. Setiap berkas aplikasi berubah, naikkan `VERSI` di `sw.js`.

## Membuat APK (GitHub Actions)
1. Push semua berkas ke GitHub (termasuk `package-lock.json`, `capacitor.config.json`, folder `android-res/` dan `.github/`).
2. Buka tab **Actions → Bangun APK → Run workflow**. Atau buat tag, misalnya `git tag v1.1.0 && git push --tags`, maka APK juga dilampirkan ke **Releases**.
3. Setelah hijau, unduh `kepsek-digital-smp-apk` di bagian **Artifacts** (zip berisi `kepsek-digital-smp.apk`), lalu pasang di HP.

Catatan:
- Proyek Android dibuat otomatis oleh Capacitor 6 di server (folder `android/` tidak perlu di-commit).
- APK ditandatangani dengan kunci tetap di `android-res/debug.keystore`, jadi APK baru bisa menimpa yang lama tanpa menghapus data. Ini kunci debug (publik); cukup untuk dipasang langsung, bukan untuk Play Store.
- Di APK, tombol unduh (Word/Excel/Cadangan) membuka menu **Bagikan/Simpan**, dan PDF memakai dialog cetak Android (pilih "Simpan sebagai PDF").
- Setiap build menaikkan `versionCode` mengikuti nomor run.
