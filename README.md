# S41 Control Center – PLN UP3 Ciputat (v0.9.0)

Dashboard monitoring dan kendali ShunTrip 1 fasa (S01–S50): status listrik, antrean perintah SMS lewat gateway Android, pembayaran (hasil cek P2APST), foto pemasangan, dan WhatsApp pelanggan (Pingmoji).

Alamat: **https://skullranger.github.io/s41/**

## Cara kerja
| Bagian | Tempat |
|---|---|
| Tampilan dashboard (`index.html`) | GitHub Pages (repo ini) |
| Login, data, antrean perintah, WA | Google Apps Script (kode server tidak dipublikasikan di repo ini), data di Google Sheets |
| Kirim/terima SMS ke alat | Aplikasi Android gateway di tablet (repo terpisah, tidak di sini) |

Dashboard memanggil Apps Script lewat `POST /exec` berformat `{"s41_rpc":1,"fn":"…","args":[…]}`. Server hanya melayani fungsi dashboard yang terdaftar, dan setiap fungsi tetap memeriksa sesi login serta peran (ADMIN/OPERATOR).

## Isi folder
| File | Fungsi |
|---|---|
| index.html | Seluruh dashboard (tampilan + logika) |
| sw.js | Service worker: menyimpan file tampilan agar cepat dibuka. Data tidak pernah di-cache |
| manifest.json, icon-192.png, icon-512.png | Supaya bisa di-install di tablet/HP |

## Keamanan
- **Tidak ada data pelanggan, password, atau kunci API di repo ini.** Semua kunci (gateway Android, Pingmoji, dashboard) disimpan di Script Properties Apps Script.
- Jangan meng-upload ekspor spreadsheet, file Excel/CSV, APK, atau keystore ke repo publik ini (`.gitignore` sudah menolaknya).
- Gunakan sesuai persetujuan atasan/TI dan kebijakan keamanan informasi PLN serta UU PDP.

## Update tampilan
1. Ubah `index.html`, lalu naikkan versi `CACHE` di `sw.js` (mis. `s41-v2`) agar perangkat mengambil versi baru.
2. Commit ke branch `main`. GitHub Pages memperbarui situs dalam ±1 menit.

## Aturan teknis
- Dashboard yang sama juga bisa dipasang sebagai `Dashboard.html` di Apps Script (cadangan). Di sana Google membuang teks setelah `//` atau `/*`, jadi kode JavaScript tidak boleh memuat `//` selain baris komentar utuh. Tulis URL sebagai `'https:'+'/'+'/…'`.
