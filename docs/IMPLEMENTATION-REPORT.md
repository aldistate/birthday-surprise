# Laporan Implementasi & Verifikasi

Tanggal: 21 Desember 2026 · Proyek: *A Little World Made for You* (ulang tahun 31 May 2027)

## Status

Website lengkap (7 chapter), sudah diuji otomatis dan diverifikasi di Microsoft Edge, siap
dijalankan lokal dan di-deploy manual ke Netlify. Belum ada commit, push, atau deployment
(sesuai instruksi).

## Hasil pengujian (dijalankan ulang setelah semua perbaikan)

| Perintah | Hasil |
|---|---|
| `npm test` (Vitest) | **15 file, 62 test lulus**, tanpa warning |
| `npm run build` | **berhasil** (exit 0); `dist/` berisi semua foto & musik |
| `npm run test:e2e` (Playwright, Microsoft Edge 159) | **16/16 lulus**: 8 skenario × `edge-mobile` 390×844 & `edge-desktop` 1440×900 |

Skenario browser (Edge, build produksi):

1. Perjalanan penuh: amplop → musik mulai saat klik pertama (tidak ada request musik sebelumnya)
   → permohonan → tiup lilin → confetti → ucapan → 6 foto galeri benar-benar termuat → lightbox
   (tombol, panah keyboard, swipe, wrap-around, Esc) → timeline → kartu dibalik → surat + skip →
   penutup → musik masih elemen yang sama & tetap berputar → *Revisit Our Memories* → pause/play.
   Tanpa error console, tanpa respons HTTP ≥ 400, tanpa scroll ke samping.
2. Refresh mempertahankan chapter; double-tap *Next* hanya maju satu chapter.
3. *Restart the Surprise* kembali ke undangan dan menghapus progres.
4. Layar 360 px: tidak ada chapter yang melebar, termasuk dengan nama & caption sangat panjang.
5. Kartu cinta dengan pesan panjang (≈170 karakter) tetap di dalam kartu pada 360 px.
6. Foto hilang → kotak bunga lembut; musik hilang → tombol musik hilang, situs tetap berjalan.
7. File chapter gagal dimuat → halaman lembut "didn't open as planned", navigasi tetap bisa,
   tombol *Start again*.
8. *Reduced motion*: tanpa confetti, surat langsung tampil penuh.

Screenshot tiap chapter (HP & desktop) ada di `test-results/screens/` dan sudah ditinjau
secara visual selama pengembangan.

## Skill Superpowers yang dipakai

`using-superpowers` (dimuat otomatis saat sesi dimulai), `brainstorming` (sesi tanya-jawab dilewati karena Anda memintanya;
desain ditulis di `docs/plans/2026-12-20-birthday-surprise-design.md`), `writing-plans`
(`docs/plans/2026-12-20-birthday-surprise-implementation.md`), `executing-plans`,
`test-driven-development` (setiap fitur: test gagal dulu, lalu lulus), `requesting-code-review`
(reviewer terpisah memeriksa seluruh proyek), `receiving-code-review`,
`verification-before-completion`.

Keterbatasan jujur:

- `systematic-debugging` **tidak dimuat sebagai skill**. Setiap bug ditelusuri ke akar
  masalah, diperbaiki, lalu diuji ulang, dan tercatat di bawah, tetapi tanpa skill tersebut.
- Skrip pelacak milik `executing-plans` membutuhkan repository git, sedangkan folder ini
  bukan repo git dan Anda melarang operasi git. Karena itu progres dicatat manual, tanpa
  worktree dan tanpa commit.

## Bug yang ditemukan & diperbaiki

| Bug | Akar masalah | Perbaikan |
|---|---|---|
| Kartu di dalam amplop terlihat sebelum tutup amplop terbuka | delay `zIndex` diabaikan oleh Framer Motion | pergantian z-index lewat CSS transition-delay |
| Label placeholder di lightbox jauh dari foto (desktop) | bingkai foto memenuhi area, bukan mengikuti gambar | bingkai mengikuti ukuran gambar |
| Nama aksesibel kartu cinta tanpa spasi ("Love note 1:[…]") | spasi di akhir teks sr-only terpangkas | spasi dipisah menjadi node sendiri |
| Lilin bisa ditiup sebelum membuat permohonan | tombol lilin aktif di tahap *wish* | tombol lilin hanya ada di tahap *blow* |
| Pesan panjang meluber keluar kartu cinta di HP kecil | sisi belakang kartu `absolute` dengan tinggi tetap | kedua sisi berbagi satu sel grid; kartu tumbuh mengikuti isi |
| Satu chapter gagal → seluruh situs kosong | tidak ada error boundary; prefetch tanpa `catch` | `ChapterErrorBoundary` per chapter + `catch` pada prefetch |
| Tes konten lolos untuk nama file dengan huruf besar/kecil salah (Windows) | `existsSync` tidak peka huruf di NTFS, Netlify peka | pengecekan nama per segmen path secara persis |
| Chapter 7 crash jika foto penutup dihapus | `finalMessage.image.src` tanpa pengecekan | foto penutup opsional |
| Fokus keyboard hilang setelah *Skip animation* | tombol hilang saat masih fokus | fokus dipindah ke surat |

## Keputusan yang saya ambil atas nama Anda

- Musik placeholder: melodi music-box **orisinal** yang saya sintesis (bukan unduhan).
  Gantilah dengan lagu Anda.
- Foto placeholder: 10 foto Unsplash gratis, hanya siluet tanpa wajah. Sumber dan fotografer
  tercatat di `docs/ASSET-GUIDE.md`.
- Teks yang belum Anda berikan ditulis dalam `[kurung siku]`. Hanya fakta yang pasti
  (bertemu, menikah, ulang tahun 31 May 2027) yang ditulis sebagai judul timeline.
- Tombol musik juga tampil di halaman undangan, agar musik bisa dimatikan sebelum amplop
  dibuka.
- `noindex` dipasang secara default (hadiah pribadi). Cara menghapusnya ada di README.
- Tidak ada redirect SPA di Netlify, karena situs hanya memakai satu URL.
- Kartu cinta berganti tanpa animasi balik bila *reduced motion* aktif.
- README dan panduan aset ditulis dalam Bahasa Indonesia, sedangkan teks situs tetap
  berbahasa Inggris sesuai brief.

## Belum dikerjakan / catatan kecil (ditunda)

- Header cache & keamanan di `netlify.toml` tidak berlaku untuk deploy drag-and-drop.
  Pindahkan ke `public/_headers` bila diperlukan. Situs tetap berjalan normal tanpanya.
- `<span>` garis timeline berada langsung di dalam `<ol>` (HTML tidak valid, tanpa efek
  yang terlihat).
- Belum diuji di iPhone/Safari asli, maupun di Netlify yang sesungguhnya (belum
  di-deploy). Pengujian hanya di Edge, ditambah emulasi ukuran HP.
