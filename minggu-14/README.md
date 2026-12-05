# Praktikum Minggu 14 — Integrasi Komponen, Bootstrap 5 & jQuery Legacy

Pemrograman Web I (INF2511) · Sub-CPMK10.1.1 · Proyek UMKM "Kopi Nusantara"

## Cara menjalankan

Seluruh pustaka ada di `vendor/` sehingga praktikum berjalan tanpa internet:

```bash
cd minggu-14
python3 -m http.server 8014
# halaman integrasi: http://localhost:8014
# halaman pembanding: http://localhost:8014/jquery-legacy.html
```

## Struktur

```
minggu-14/
├── index.html          struktur + <template> + daftar statik
├── jquery-legacy.html  halaman pembanding + tabel enam operasi
├── css/style.css       identitas visual tambahan (tidak menimpa Bootstrap)
├── js/  api.js  ui.js  app.js  jquery-legacy.js  tandai-modern.js
├── data/  produk.json  produk-kosong.json
└── vendor/  bootstrap.min.css  bootstrap.bundle.min.js  jquery-3.7.1.min.js
```

`js/api.js` disalin dari praktikum Minggu 13 (`ambilJSON`, dengan pemeriksaan `respons.ok`).

## Pembagian peran lapisan

| Lapisan | Tanggung jawab | Bukti |
|---|---|---|
| HTML | Struktur, heading, label, atribut ARIA, daftar statik, `<template>` | `index.html` |
| CSS | Identitas visual, `:focus-visible`; tanpa inline style dan `!important` | `css/style.css` |
| JavaScript | Data, event, perubahan status (`addEventListener`, bukan `onclick`) | `js/app.js`, `js/ui.js` |
| Bootstrap | Utilitas dan komponen | `vendor/` + atribut `class` |

## Bootstrap yang dipakai (selektif)

- **Utilitas (10, syarat ≥ 3):** `container`, `row`, `g-3`, `d-flex`, `flex-wrap`, `gap-2`, `my-3`, `py-4`, `h-100`, `shadow-sm`.
- **Komponen (5, syarat ≥ 2):** `btn`, `card`, `badge`, `alert` (empat state), `collapse` + `data-bs-toggle` (panel petunjuk — tanpa JS buatan sendiri).
- `index.html` memuat `bootstrap.min.css` **sebelum** `style.css`, dan `bootstrap.bundle.min.js` setelah modul aplikasi.

## Progressive enhancement dan empat state

Daftar dua produk di `#daftar-statik` ditulis langsung di HTML. JavaScript menyembunyikannya (`classList.add("d-none")`) hanya setelah data berhasil dimuat, dan menampilkannya kembali pada state empty. Jika JavaScript mati, daftar tetap terbaca.

| State | Pemicu | Kelas Bootstrap | `aria-live` | Bukti |
|---|---|---|---|---|
| loading | awal setiap pemuatan | `alert-info` (+ `aria-busy` pada grid) | `polite` | `3-loading.png` |
| success | `data/produk.json` | `alert-success` | `polite` | `1-success.png` |
| empty | `data/produk-kosong.json` | `alert-secondary` | `polite` | `4-empty.png` |
| error | `data/tidak-ada.json` | `alert-danger` | `assertive` | `5-error.png` |

Setiap state menulis `data-state` pada `#status-galeri` (dibaca oleh pengujian).

## Tabel perbandingan: enam operasi DOM modern vs jQuery legacy

| No | Operasi | DOM modern | jQuery legacy | Catatan |
|---|---|---|---|---|
| 1 | Seleksi | `document.querySelector("#id")` | `$("#id")` | jQuery lebih ringkas pada browser lama |
| 2 | Kelas | `el.classList.add("aktif")` | `$el.addClass("aktif")` | `className =` mengganti seluruh kelas |
| 3 | Event | `el.addEventListener("click", fn)` | `$el.on("click", fn)` | Keduanya dipasang sekali saat inisialisasi |
| 4 | Data | `await fetch(url)` + `res.json()` | `$.getJSON(url, fn)` | `fetch` tidak melempar error untuk 404 |
| 5 | Teks | `el.textContent = teks` | `$el.text(teks)` | Hindari `innerHTML` dari data pengguna |
| 6 | Kosongkan | `el.replaceChildren()` | `$el.empty()` | Lebih aman dan lebih jelas |

Tabel yang sama tampil di `jquery-legacy.html` (screenshot: `bukti/minggu-14/8-tabel-perbandingan.png`).

## Lembar observasi

Diisi dari pengujian di Chrome (`bukti/minggu-14/output.txt`). Kolom output ditulis apa adanya.

| No | Langkah / state | Input atau aksi | Output aktual | Sesuai? | Catatan |
|---|---|---|---|---|---|
| 1 | 1.5 Integrasi | Muat halaman | `state=success`, "6 produk berhasil dimuat.", 6 kartu dalam 3 baris (`col-md-6 col-xl-4`), daftar statik tersembunyi | Ya | Console kosong saat dimuat |
| 2 | 1.5 Integrasi | Klik Lihat detail | `#detail-produk`: "Kopi Robusta 250 g — Rp35.000", `data-state=pilih`. Via keyboard (Tab+Enter, kartu 3): "Teh Melati 100 g — Rp22.000" | Ya | |
| 3 | 1.6 Audit | Cek id dan onclick | 11 elemen ber-id, id ganda: tidak ada; `onclick`: 0; inline style: 0. Klik "Muat ulang" 1× → 1 permintaan, 6 kartu | Ya | Listener dipasang sekali |
| 4 | 2.1 Dasar | JS dimatikan | `#daftar-statik` terlihat: "Kopi Robusta 250 g — Rp35.000", "Roti Bakar Cokelat — Rp18.000"; judul tetap tampil | Ya | Status tetap "Menunggu data…" karena JS mati |
| 5 | 2.2 success | Klik Muat ulang | `state=success`, "6 produk berhasil dimuat.", 6 kartu | Ya | |
| 6 | 2.2 empty | Klik Uji data kosong | `state=empty`, "Belum ada produk untuk ditampilkan.", 0 kartu, daftar statik muncul kembali | Ya | |
| 7 | 2.2 error | Berkas tidak ada (`data/tidak-ada.json`) | `state=error`, "Gagal memuat data: HTTP 404 File not found. Periksa koneksi lalu coba lagi.", `aria-live=assertive` | Ya | Teks "File not found" dari server Python (modul: "Not Found") |
| 8 | 2.3 Legacy | Klik Muat dengan jQuery | Console: `jQuery versi: 3.7.1`; status "6 produk berhasil dimuat (jQuery).", 6 kartu | Ya | |

Tambahan: panel **Collapse** terbuka tanpa JS buatan sendiri (`aria-expanded=true`); `state=loading` tertangkap saat respons ditunda 1,5 dtk (kelas `alert-info`, `aria-busy=true`).

## Console

- `index.html` saat dimuat: **kosong** (favicon ditangani lewat `<link rel="icon" href="data:,">` agar tidak ada 404 `favicon.ico`).
- `jquery-legacy.html` saat dimuat: `jQuery versi: 3.7.1` (satu-satunya baris).
- Selama pengujian hanya satu `console.error`: 404 dari tombol "Uji error 404" yang disengaja.

Bukti: `bukti/minggu-14/console.txt` dan `console.png`.

## Jawaban refleksi

**1. Mengapa daftar statik tetap ditulis di HTML padahal JavaScript akan menyembunyikannya?** Itu lapisan dasar progressive enhancement. HTML adalah satu-satunya lapisan yang pasti sampai ke pengguna: JavaScript bisa mati, gagal dimuat, diblokir, atau data gagal diambil. Dengan daftar di HTML, halaman tetap bermakna pada semua kondisi itu (terbukti pada uji "JS dimatikan" dan pada state empty). Mesin pencari dan pembaca layar juga langsung membaca isinya. JavaScript hanya *menambah* (kartu, tombol detail), bukan menjadi syarat agar konten ada.

**2. Satu kasus ketika Bootstrap perlu ditimpa CSS sendiri.** Warna dasar halaman. Bootstrap menetapkan `body` berlatar putih dengan teks `#212529`, sedangkan identitas Kopi Nusantara memakai latar `#f7f9fc` dan teks `#1b2430` (`css/style.css:9-12`). Karena `style.css` dimuat **setelah** `bootstrap.min.css` dan selektornya sama (`body`), aturan yang belakangan menang. Terukur di browser: `background-color: rgb(247, 249, 252)` dan `color: rgb(27, 36, 48)`. Alasannya: berkas `vendor/` tidak boleh diedit (perubahan hilang saat pustaka diperbarui), dan urutan `<link>` yang benar sudah cukup, tanpa `!important`. Catatan: aturan `:focus-visible` amber di `style.css` tidak mengalahkan tombol `.btn`, karena Bootstrap memakai selektor lebih spesifik (`.btn:focus-visible`). Pada tombol, fokus tetap terlihat lewat cincin Bootstrap (box-shadow 4px, terukur).

**3. `textContent` vs `innerHTML`.** `textContent` memperlakukan nilai sebagai teks biasa, sehingga markup di dalamnya tidak dieksekusi; ia aman untuk data apa pun, termasuk input pengguna. `innerHTML` mem-*parse* string sebagai HTML, sehingga data seperti `<img src=x onerror=...>` dapat dijalankan (XSS). `innerHTML` aman hanya bila string sepenuhnya dibuat oleh kita (konstanta tepercaya, tanpa data pengguna atau data dari luar yang belum disanitasi). Proyek ini memakai `textContent` untuk semua data produk (`ui.js:11, 30-33`) dan `<template>` untuk struktur.

**4. Mengapa `fetch` tidak melempar error untuk 404, dan bagaimana kode menanganinya?** Promise `fetch` hanya ditolak bila permintaan tidak bisa diselesaikan (jaringan putus, CORS, DNS). Respons 404 atau 500 tetap respons HTTP yang valid, sehingga `fetch` menganggapnya berhasil. Penanganannya di `js/api.js:4-6`: `if (!respons.ok) throw new Error(\`HTTP ${respons.status} …\`)`, lalu `catch` di `app.js` memanggil `aturStatus(status, …, "error")` dan `bersihkanGrid(grid)`.

**5. Pengayaan: satu fungsi jQuery diubah ke DOM modern (dikerjakan dan diuji).** Handler `#btn-klasik` pada `jquery-legacy.js` (`$(".legacy").addClass("border-primary").toggleClass("shadow")`) dipadankan di `js/tandai-modern.js` dengan `querySelectorAll(".legacy").forEach(...)`, `classList.add`, dan `classList.toggle`; tombolnya "Tandai kartu (DOM modern)". Uji ulang (`output.txt`, [9]): halaman dimuat ulang lalu tombol modern diklik → kelas kartu `card h-100 shadow-sm legacy border-primary shadow`, **identik** dengan hasil versi jQuery untuk keenam kartu.

**Alasan memilih DOM modern untuk proyek baru (Langkah 2.5).** DOM modern didukung langsung oleh browser sehingga tidak menambah pustaka 87 KB (jQuery 3.7.1) yang harus diunduh, diperbarui, dan diaudit keamanannya. Pustaka yang lebih sedikit berarti pemeliharaan lebih mudah dan pengujian lebih sederhana. jQuery masih relevan hanya untuk memelihara proyek lama yang bergantung padanya, sehingga padanannya perlu dipahami (tabel di atas).
