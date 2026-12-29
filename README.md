# A Little World Made for You

> *A little surprise, made with all my love.*

Website kejutan ulang tahun untuk **31 May 2027**: tujuh chapter yang dibuka satu per satu,
seperti membuka surat.

| # | Chapter | Isi |
|---|---|---|
| 1 | The Invitation | amplop dengan pita pink & segel lilin emas; tombol **Open Your Surprise** membuka amplop dan memulai musik |
| 2 | Happy Birthday, My Love | nama, tanggal, kue interaktif: buat permohonan → tiup (ketuk) lilin → confetti → ucapan |
| 3 | Our Beautiful Memories | galeri polaroid/scrapbook, lightbox dengan tombol, panah keyboard, dan swipe |
| 4 | Our Story | timeline hubungan (tanggal, judul, cerita, foto opsional) |
| 5 | Things I Love About You | kartu yang dibalik untuk membaca pesan |
| 6 | A Letter from My Heart | surat di atas kertas krem dengan efek mesin tik + tombol *Skip animation* |
| 7 | Forever and Always | penutup, tombol **Revisit Our Memories** dan **Restart the Surprise** |

Navigasi Previous/Next dan progres chapter ada di bawah layar. Posisi chapter disimpan di
browser, jadi refresh tidak mengulang dari awal. Tombol musik selalu ada di kanan atas.

## Menjalankan di komputer

Butuh [Node.js](https://nodejs.org) **22.22 atau lebih baru** (dikembangkan dengan Node 24.15). Node 20 tidak cukup untuk menjalankan tes.

```bash
npm install
npm run dev
```

Buka alamat yang muncul (biasanya http://localhost:5173).
Untuk melihat versi produksi: `npm run build` lalu `npm run preview`.

> Tip: untuk mengulang dari Chapter 1 saat mencoba, buka Chapter 7 → **Restart the Surprise**,
> atau hapus data situs di browser.

## Mengisi konten pribadi

**Semua teks, foto, dan musik ada di satu file: `src/data/birthday-content.js`.**
Semua teks sudah terisi dan bisa Anda ubah kapan saja:

- `wifeName`, `husbandName` (dipakai otomatis di ucapan, surat, dan tanda tangan)
- `birthday.message` — ucapan setelah lilin ditiup
- `gallery` — foto, caption, tanggal (opsional)
- `timeline` — tanggal (`null` jika tidak diketahui), judul, cerita, foto opsional
- `loveReasons` — isi kartu Chapter 5 (kalimat pendek pertama menjadi judulnya)
- `letter.paragraphs` — isi surat Chapter 6
- `music.src` — lagu latar

Teks tetap yang Anda minta (mis. *"If I could choose again, I would still choose you. Every single
time."*) sudah terpasang, dan juga bisa diubah di file yang sama.

Panduan foto & musik (lokasi, ukuran, lisensi placeholder, cara mengganti):
**[docs/ASSET-GUIDE.md](docs/ASSET-GUIDE.md)**.

Setelah menambah atau mengganti foto, jalankan `npm run images` (membuat salinan kecil untuk HP; foto asli
tidak diubah). Setelah mengedit apa pun, jalankan `npm test`: tes akan memberi tahu jika ada path foto/musik yang
salah atau teks `[kurung siku]` yang belum selesai.

## Pengujian

```bash
npm test            # 71 unit/component test (Vitest + Testing Library)
npm run test:e2e    # 40 browser test (Playwright): 8 skenario × HP & desktop di Edge, 12 skenario iPhone di Edge & WebKit
```

Tes browser memakai Microsoft Edge yang terpasang di komputer (`channel: 'msedge'`) dan WebKit, mesin
yang juga dipakai Safari (sekali saja: `npx playwright install webkit`), dan membangun versi produksi
terlebih dahulu. WebKit di Windows bukan Safari di iPhone sungguhan, jadi tetap coba sekali di iPhone. Tes ini menelusuri seluruh perjalanan
(amplop → lilin → galeri & lightbox → timeline → kartu → surat → penutup), refresh,
double-tap, ukuran layar iPhone (320–430 px, tegak dan miring), layar 360 px (nama/caption/kartu yang panjang), foto/musik yang hilang, chapter yang
gagal dimuat, dan mode *reduced motion*.
Screenshot tiap chapter tersimpan di `test-results/screens/`.

## Deploy ke Netlify (manual)

Konfigurasi sudah ada di `netlify.toml` (build `npm run build`, folder `dist`, Node 22).
Tidak perlu redirect SPA karena website hanya punya satu alamat.

**Cara A — drag & drop (tanpa Git)**

1. Isi konten dan foto, lalu jalankan `npm test`.
2. Build dengan alamat situs Anda, agar gambar pratinjau link (WhatsApp, dll.) berfungsi:
   - PowerShell: `$env:VITE_SITE_URL="https://nama-situs.netlify.app"; npm run build`
   - Bash/macOS: `VITE_SITE_URL=https://nama-situs.netlify.app npm run build`
   (Tanpa langkah ini website tetap berjalan; hanya gambar pratinjau link yang mungkin tidak muncul.)
3. Buka https://app.netlify.com/drop dan seret folder **`dist`** ke halaman itu.
4. Atur nama situs di *Site configuration → Change site name*. Jika nama berubah, ulangi langkah 2–3.

**Cara B — dari repository Git (GitHub/GitLab)**

1. Push proyek ini ke repository Anda.
2. Di Netlify: *Add new site → Import an existing project* → pilih repository.
3. Pengaturan build terbaca otomatis dari `netlify.toml`; klik **Deploy**.
   Alamat situs untuk gambar pratinjau diisi otomatis oleh Netlify.

**Privasi**

- Website ini diberi `noindex, nofollow` agar tidak muncul di Google. Untuk mengizinkan
  pengindeksan, hapus baris `robots` di `index.html`.
- Siapa pun yang punya link tetap bisa membukanya. Jika ingin memakai kata sandi, cek opsi
  proteksi situs di paket Netlify Anda.

## Struktur proyek

```
src/
  data/birthday-content.js   ← satu-satunya file yang perlu Anda edit
  chapters/                  7 chapter (Invitation … Forever)
  components/                Photo, Lightbox, Cake, Confetti, ChapterNav, MusicToggle, ornamen
  context/                   state chapter (localStorage) & musik (satu <audio> untuk seluruh kunjungan)
  hooks/useTypewriter.js     efek mesin tik
  lib/                       penyimpanan progres, helper animasi
public/images/placeholders/  foto sementara
public/images/fromme/        foto pribadi Anda
public/images/birthday/      foto kue Chapter 2
public/images/optimized/     salinan kecil untuk HP (dibuat oleh npm run images)
public/music/                musik
scripts/optimize-images.mjs  pembuat salinan kecil foto
e2e/                         tes browser (Edge dan WebKit)
docs/                        desain, rencana implementasi, panduan aset
```

Teknologi: React 19, Vite 8, Tailwind CSS 4, Framer Motion, Lucide React; font Cormorant
Garamond & DM Sans di-host sendiri (tanpa Google Fonts). Statis penuh: tanpa backend,
database, atau login. Menghormati pengaturan *reduce motion* (confetti dan efek mesin tik
dimatikan, transisi menjadi lembut).
