# Proyek UMKM "Kopi Nusantara" — Praktikum Minggu 14

Pemrograman Web I (INF2511) · Sub-CPMK10.1.1 · Integrasi komponen, Bootstrap 5, dan jQuery legacy

| Folder | Isi |
|---|---|
| `minggu-14/` | Kode praktikum + `README.md` (tabel perbandingan, lembar observasi, refleksi) |
| `bukti/minggu-14/` | Screenshot state, log Console, output pengujian |

## Menjalankan

```bash
cd minggu-14
python3 -m http.server 8014
# http://localhost:8014                    (halaman integrasi)
# http://localhost:8014/jquery-legacy.html (halaman pembanding)
```

Jangan membuka `index.html` lewat `file://` (modul ES6 akan diblokir CORS/MIME). Semua pustaka ada di `minggu-14/vendor/`, jadi tidak butuh internet.

## Pemetaan tugas → bukti

| Ketentuan tugas | Dipenuhi oleh |
|---|---|
| Integrasi modul JS ke satu halaman Bootstrap 5 tanpa konflik | `minggu-14/index.html`, `minggu-14/js/` |
| ≥ 3 utilitas dan ≥ 2 komponen Bootstrap | 10 utilitas dan 5 komponen (`minggu-14/README.md`) |
| Konten dasar terbaca saat JavaScript dimatikan | `#daftar-statik` — `bukti/minggu-14/6-tanpa-js.png` |
| Empat state dengan `data-state` dan `aria-live` | `minggu-14/js/ui.js` — `3-loading`, `1-success`, `4-empty`, `5-error` |
| Tabel perbandingan enam operasi DOM modern vs jQuery | `minggu-14/README.md`, `minggu-14/jquery-legacy.html`, `8-tabel-perbandingan.png` |
| Screenshot tiga state | `bukti/minggu-14/1-success.png`, `4-empty.png`, `5-error.png` |
| Cuplikan Console (termasuk jQuery) | `bukti/minggu-14/console.png`, `console.txt` |
| Refleksi + pengayaan | `minggu-14/README.md` |

## Catatan keterbatasan

- Pengujian dijalankan otomatis di Chrome (Playwright). Pembaca layar (NVDA/VoiceOver) **tidak** diuji; yang terverifikasi adalah atribut ARIA dan navigasi keyboard.
- `console.png` dirender dari log yang dicatat Chrome, bukan tangkapan panel DevTools.
