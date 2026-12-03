# Website Undangan Pernikahan 🐱🌸

## Isi folder
| File | Fungsi |
|---|---|
| `index.html` | Website undangannya |
| `buat-link.html` | Alat untuk membuat link pribadi per tamu + pesan WhatsApp |
| `google-apps-script.gs` | Kode penyimpan RSVP & ucapan di Google Sheets |
| `musik.mp3` | *(tambahkan sendiri)* musik latar |
| `foto/` | *(tambahkan sendiri)* foto mempelai & galeri |

## 1. Ubah data undangan
Buka `index.html` dengan Notepad / VS Code. Di bagian paling atas ada `const CONFIG = { ... }`.
Ganti nama, orang tua, tanggal & jam acara, alamat, link Google Maps, rekening, dan alamat kado.

- **Tanggal** ditulis seperti `"2027-02-14T08:00:00+07:00"` (tahun-bulan-tanggal T jam, +07:00 = WIB).
  Hari dan tanggal dalam bahasa Indonesia dibuat otomatis.
- **Link Google Maps**: buka lokasi di Google Maps → Bagikan → Salin link → tempel di `maps`.
- **Foto mempelai**: simpan di folder `foto/`, lalu isi `foto: "foto/arga.jpg"`.
- **Galeri**: `galeri: ["foto/1.jpg", "foto/2.jpg", ...]` (foto ke-1, 6, 11… tampil besar).
- **Musik**: taruh file `musik.mp3` di folder ini. Musik mulai saat tamu menekan "Buka Undangan".

## 2. Menghubungkan RSVP ke Google Sheets (agar ucapan terlihat semua tamu)
Tanpa langkah ini, ucapan hanya tersimpan di HP masing-masing tamu (mode contoh).

1. Buat Google Sheets baru → menu **Ekstensi → Apps Script**.
2. Hapus isi editor, tempel seluruh isi `google-apps-script.gs`, lalu simpan.
3. Klik **Terapkan → Deployment baru** → jenis **Aplikasi web**.
   - Jalankan sebagai: **Saya**
   - Yang memiliki akses: **Siapa saja**
4. Klik Terapkan, izinkan akses, lalu salin **URL aplikasi web** (berakhiran `/exec`).
5. Tempel URL itu di `rsvpEndpoint: "..."` pada `index.html`.

Semua konfirmasi kehadiran masuk ke sheet **Ucapan** — bisa dihapus dari sana jika ada ucapan yang tidak pantas.

## 3. Meng-online-kan website (gratis)
**Cara termudah – Netlify Drop:** buka https://app.netlify.com/drop lalu seret folder ini ke halaman tersebut.
Kamu akan mendapat alamat seperti `https://nama-acak.netlify.app` (bisa diganti di pengaturan situs).

Alternatif: GitHub Pages, Vercel, atau Cloudflare Pages.

## 4. Membagikan ke tamu
Buka `buat-link.html` (di komputer atau di alamat website + `/buat-link.html`), isi alamat website dan daftar
nama tamu. Setiap tamu mendapat link seperti:

```
https://undangan-kalian.netlify.app/?to=Bapak%20Budi%20%26%20Keluarga
```

Nama tamu otomatis tampil di sampul undangan dan terisi di formulir RSVP.
