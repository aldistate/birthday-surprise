# Asset Guide — Foto & Musik

Semua foto dan musik diatur dari **satu file**: `src/data/birthday-content.js`.
Tidak perlu mengubah komponen React, styling, atau layout.

## Lokasi file

```
public/
├── images/
│   ├── placeholders/      ← foto sementara (cover-placeholder.jpg tetap dipakai untuk pratinjau link: ganti isinya, jangan dihapus)
│   └── memories/          ← taruh foto pribadi Anda di sini
└── music/
    └── placeholder-melody.wav   ← musik sementara; taruh lagu Anda di sini
```

Path di konfigurasi selalu diawali `/` dan **tanpa** kata `public`, contoh:
file `public/images/memories/foto-kami-01.jpg` → ditulis `"/images/memories/foto-kami-01.jpg"`.

## Daftar foto placeholder

Semua foto sementara diunduh dari **Unsplash** pada 21 Desember 2026, hanya foto
gratis (bukan Unsplash+), dan tidak menampilkan wajah yang bisa dikenali.
Lisensi: [Unsplash License](https://unsplash.com/license) — boleh dipakai gratis,
termasuk komersial, tanpa izin; atribusi tidak wajib tetapi dihargai. Larangan utamanya:
menjual foto tanpa modifikasi berarti, atau mengumpulkannya untuk membuat layanan
sejenis Unsplash. Silakan cek ulang halaman tiap foto bila ingin memastikan.

| File | Dipakai di | Isi foto | Fotografer | Sumber |
|---|---|---|---|---|
| `cover-placeholder.jpg` (1200×630) | gambar pratinjau saat link dibagikan (`og:image`) | peony pink | Nic Berlin | [Unsplash](https://unsplash.com/photos/a-close-up-of-a-bunch-of-pink-flowers-jPD9YpQ_31I) |
| `birthday-placeholder.jpg` | Chapter 2, kartu ucapan | kue ulang tahun dengan lilin | Diliara Garifullina | [Unsplash](https://unsplash.com/photos/white-and-pink-covered-cake-with-lightened-candle-gK297xpY6os) |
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
4. Jalankan `npm test`. Tes konten akan **gagal** dan menyebut nama file jika ada
   path yang salah ketik atau file yang belum disalin, sebelum istri Anda melihatnya.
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
- Usahakan tiap foto **di bawah ~400 KB** agar cepat dibuka di HP. Foto langsung dari
  kamera HP (3–8 MB) sebaiknya dikecilkan dulu, misalnya dengan [Squoosh](https://squoosh.app).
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
     volume mengikuti tombol volume perangkat.
- Format: **MP3** 128–192 kbps (paling kompatibel, termasuk iPhone); usahakan < 5 MB.
  Lagu diputar berulang (loop).
- Gunakan lagu yang memang boleh Anda pakai: rekaman milik sendiri, lagu berlisensi bebas,
  atau lagu yang sudah Anda beli/izinkan. Website yang dipublikasikan dapat diakses publik.
- Musik **tidak** pernah diputar otomatis sebelum ada interaksi: mulai saat amplop dibuka
  (atau saat sentuhan pertama setelah refresh). Jika istri menekan pause, pilihan itu diingat.
- Matikan musik sepenuhnya dengan `music: { src: '', volume: 0.35 }`; tombol musik akan hilang.
  Jika file tidak ditemukan, tombol musik juga hilang sendiri dan website tetap berjalan.
