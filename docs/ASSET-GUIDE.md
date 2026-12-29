# Asset Guide — Foto & Musik

Semua foto dan musik diatur dari **satu file**: `src/data/birthday-content.js`.
Tidak perlu mengubah komponen React, styling, atau layout.

## Lokasi file

```
public/
├── images/
│   ├── placeholders/      ← foto sementara (cover-placeholder.jpg tetap dipakai untuk pratinjau link: ganti isinya, jangan dihapus)
│   ├── birthday/          ← foto kue Chapter 2 (romantic-birthday-cake.jpg)
│   ├── fromme/            ← foto pribadi yang sekarang dipakai
│   ├── memories/          ← tempat lain untuk foto pribadi
│   └── optimized/         ← salinan kecil untuk HP, dibuat otomatis; jangan diedit manual
└── music/
    └── placeholder-melody.wav   ← musik sementara; taruh lagu Anda di sini
```

Path di konfigurasi selalu diawali `/` dan **tanpa** kata `public`, contoh:
file `public/images/memories/foto-kami-01.jpg` → ditulis `"/images/memories/foto-kami-01.jpg"`.

## Daftar foto placeholder

Saat ini website hanya memakai `cover-placeholder.jpg` (pratinjau link). Yang lain sudah diganti foto pribadi
dan disimpan sebagai cadangan; kolom "Dipakai di" menunjukkan tempat asalnya.

Semua foto sementara diunduh dari **Unsplash** pada 21 Desember 2026, hanya foto
gratis (bukan Unsplash+), dan tidak menampilkan wajah yang bisa dikenali.
Lisensi: [Unsplash License](https://unsplash.com/license) — boleh dipakai gratis,
termasuk komersial, tanpa izin; atribusi tidak wajib tetapi dihargai. Larangan utamanya:
menjual foto tanpa modifikasi berarti, atau mengumpulkannya untuk membuat layanan
sejenis Unsplash. Silakan cek ulang halaman tiap foto bila ingin memastikan.

| File | Dipakai di | Isi foto | Fotografer | Sumber |
|---|---|---|---|---|
| `cover-placeholder.jpg` (1200×630) | gambar pratinjau saat link dibagikan (`og:image`) | peony pink | Nic Berlin | [Unsplash](https://unsplash.com/photos/a-close-up-of-a-bunch-of-pink-flowers-jPD9YpQ_31I) |
| `birthday-placeholder.jpg` | tidak dipakai lagi (dulu Chapter 2), disimpan sebagai cadangan | kue ulang tahun dengan lilin | Diliara Garifullina | [Unsplash](https://unsplash.com/photos/white-and-pink-covered-cake-with-lightened-candle-gK297xpY6os) |
| `memory-placeholder-01.jpg` | Chapter 3, galeri | peony dalam vas kaca | Patrick Langwallner | [Unsplash](https://unsplash.com/photos/pink-flowers-in-clear-glass-vase-ti4M507Rac0) |
| `memory-placeholder-02.jpg` | Chapter 3, galeri | amplop berisi bunga kering | Jess moe | [Unsplash](https://unsplash.com/photos/white-flowers-on-brown-clay-pot-PbUzvmAmXmk) |
| `memory-placeholder-03.jpg` | Chapter 3, galeri | foto-foto instan (polaroid) | Rirri | [Unsplash](https://unsplash.com/photos/white-picture-frame-on-white-table-p_swqcXUc1k) |
| `memory-placeholder-04.jpg` | Chapter 3 + Chapter 4 | senja pink di atas laut | Visar Neziri | [Unsplash](https://unsplash.com/photos/brown-rock-formations-beside-body-of-water-mlXMKvQ1CYU) |
| `memory-placeholder-05.jpg` | Chapter 3, galeri | siluet pasangan berdansa saat senja | Vows on the Move | [Unsplash](https://unsplash.com/photos/silhouette-of-two-people-dancing-p0vZplFhKYI) |
| `memory-placeholder-06.jpg` | Chapter 3, galeri | surat-surat lama dan lilin | Mrika Selimi | [Unsplash](https://unsplash.com/photos/a-table-topped-with-lots-of-papers-and-a-candle-kWNQy01CXCI) |
| `wedding-placeholder.jpg` | Chapter 4, "Our Wedding Day" | cincin di atas buket mawar | Ivonne Adame | [Unsplash](https://unsplash.com/photos/silver-ring-on-white-and-pink-roses-bouquet-R5Ep7Z5leIU) |
| `closing-placeholder.jpg` | Chapter 7, foto penutup | siluet pasangan berpelukan | Jonathan Borba | [Unsplash](https://unsplash.com/photos/silhouette-of-two-people-embracing-VX2nrLhq4h4) |

Foto placeholder otomatis diberi label kecil **"Placeholder photo"**. Label itu hilang
sendiri begitu `isPlaceholder` diubah menjadi `false`.

## Foto kue Chapter 2

`public/images/birthday/romantic-birthday-cake.jpg` (512×640) dibuat khusus untuk website ini pada
29 Desember 2026, bukan foto stok dan bukan foto kue sungguhan. Gambar ini dihasilkan oleh model AI
terbuka **LCM Dreamshaper v7** (versi OpenVINO, lisensi MIT) yang berjalan di komputer sendiri, tanpa
layanan online dan tanpa memakai foto pribadi. Langkahnya: model membuat beberapa kandidat, satu dipilih,
latarnya dicerahkan dan lilinnya disketsa, lalu model melukis ulang semuanya agar menyatu.

Keterbatasan: ukurannya cukup tajam untuk polaroid selebar 210 px di iPhone, tetapi terlalu kecil untuk
dipakai sebagai gambar layar penuh. Jika nanti ada foto kue sungguhan untuk istri Anda, foto itu bisa
menggantikannya lewat langkah di bawah.

## Cara mengganti foto

1. Salin foto Anda ke `public/images/memories/`, misalnya `foto-kami-01.jpg`.
   Gunakan huruf kecil dan tanda hubung, tanpa spasi.
2. Buka `src/data/birthday-content.js` dan ubah item yang sesuai:

   ```js
   {
     id: 'memory-01',
     image: '/images/memories/foto-kami-01.jpg',
     alt: 'Kami berdua di pantai saat senja',   // deskripsi singkat untuk pembaca layar
     caption: 'Our first trip together',
     date: 'June 2021',                          // atau null jika tidak ingin menampilkan tanggal
     isPlaceholder: false,
   },
   ```

3. Untuk foto di Chapter 2, 4, dan 7, bentuknya sedikit berbeda (`src` di dalam objek `image`):

   ```js
   image: { src: '/images/memories/kita-menikah.jpg', alt: 'Hari pernikahan kami', isPlaceholder: false },
   ```

   Di timeline (Chapter 4), `image: null` berarti item tersebut tanpa foto.
4. Jalankan `npm run images`. Perintah ini membuat salinan WebP kecil (480, 1080, dan 1600 px) di
   `public/images/optimized/` dan daftarnya di `src/data/image-manifest.json`. Semuanya berjalan di
   komputer Anda; foto asli hanya dibaca, tidak diubah, dan tidak dikirim ke mana pun.
   Foto iPhone berformat `.HEIC` harus diekspor dulu menjadi JPG.
   Ulangi setiap kali menambah atau mengganti foto, termasuk jika nama filenya tetap sama.
5. Jalankan `npm test`. Tes konten akan **gagal** dan menyebut nama file jika ada
   path yang salah ketik, file yang belum disalin, atau salinan kecil yang belum diperbarui, sebelum istri Anda melihatnya.
   (Jika terlewat pun, website menampilkan kotak bunga lembut, bukan ikon gambar rusak.)

Menambah atau menghapus foto galeri dan kartu "Things I Love About You" cukup dengan
menambah/menghapus item di array-nya; layout menyesuaikan sendiri. Pastikan setiap `id` unik.

## Format & ukuran yang direkomendasikan

| Tempat | Bentuk tampilan | Saran ukuran |
|---|---|---|
| Galeri (Chapter 3) | polaroid potret 4:5; utuh di lightbox | sisi terpanjang 1200–1600 px |
| Kartu ucapan (Chapter 2) | potret 4:5 | 800–1200 px |
| Timeline (Chapter 4) | lanskap 4:3 | 1000–1400 px |
| Foto penutup (Chapter 7) | potret 3:4 dalam bingkai lengkung | 900–1200 px |
| Pratinjau link (`cover-placeholder.jpg`) | 1200×630 | tepat 1200×630 |

- Format: **JPG** (kualitas 70–80%) untuk foto; WebP juga bisa.
- Foto langsung dari kamera HP (3–12 MB) boleh dipakai apa adanya: `npm run images` membuat salinan
  kecilnya, dan HP hanya mengunduh salinan itu. Foto asli hanya dipakai jika salinannya gagal dimuat.
- Wajah sebaiknya berada di tengah/atas foto, karena polaroid dan bingkai lengkung
  memotong bagian pinggir.
- Gambar pratinjau link diatur di `index.html` (`og:image`). Jika ingin memakai foto lain,
  ganti file `public/images/placeholders/cover-placeholder.jpg` dengan foto 1200×630
  bernama sama, atau ubah path di `index.html`.

## Musik

- File saat ini: `public/music/placeholder-melody.wav`, melodi music-box **orisinal**
  (34 detik, berulang mulus) yang disintesis khusus untuk proyek ini. Tidak memakai
  sampel atau lagu siapa pun, jadi tidak ada hak pihak ketiga. Ini hanya placeholder.
- Mengganti lagu:
  1. Salin lagu Anda ke `public/music/`, misalnya `lagu-kita.mp3`.
  2. Ubah `music.src` di konfigurasi menjadi `'/music/lagu-kita.mp3'`.
  3. Atur `music.volume` (0–1). Default 0.35 agar lembut. Di iPhone/iPad nilai ini diabaikan oleh iOS;
     volume mengikuti tombol volume perangkat. Karena itu pilih rekaman yang memang lembut,
     atau kecilkan volumenya di aplikasi audio sebelum disalin.
- Format: **MP3** 128–192 kbps (paling kompatibel, termasuk iPhone); usahakan < 5 MB.
  Lagu diputar berulang (loop).
- Gunakan lagu yang memang boleh Anda pakai: rekaman milik sendiri, lagu berlisensi bebas,
  atau lagu yang sudah Anda beli/izinkan. Website yang dipublikasikan dapat diakses publik.
- Musik **tidak** pernah diputar otomatis sebelum ada interaksi: mulai saat amplop dibuka
  (atau saat sentuhan pertama setelah refresh). Jika istri menekan pause, pilihan itu diingat.
- Musik berhenti sementara saat Safari ditutup atau berpindah aplikasi, lalu lanjut saat halaman dibuka lagi.
- Matikan musik sepenuhnya dengan `music: { src: '', volume: 0.35 }`; tombol musik akan hilang.
  Jika file tidak ditemukan, tombol musik juga hilang sendiri dan website tetap berjalan.
