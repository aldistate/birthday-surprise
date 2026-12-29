/*
 * ───────────────────────────────────────────────────────────────────────────
 *  A Little World Made for You — every personal word, photo and song lives here.
 *  This is the only file you need to edit. No component or style has to change.
 *
 *  • Text in [square brackets] is a placeholder: replace it with your own words.
 *  • Photos: copy your files into  public/images/memories/  and point `image`/`src`
 *    to "/images/memories/<file>.jpg", then set isPlaceholder: false
 *    (the small "Placeholder photo" label disappears by itself).
 *  • Music: copy your song into  public/music/  and change music.src.
 *  • Details, sizes and formats: docs/ASSET-GUIDE.md
 * ───────────────────────────────────────────────────────────────────────────
 */

const wifeName = "Eliza Alya Safira";
const husbandName = "Aldi Putra Nawasta";

export const birthdayContent = {
  wifeName,
  husbandName,
  birthdayDate: "31 May 2027",
  tagline: "A little surprise, made with all my love.",

  // Chapter 1 — The Invitation
  opening: {
    title: "For My Dearest Love",
    message: "I have something special prepared just for you.",
    buttonLabel: "Open Your Surprise",
  },

  // Chapter 2 — Happy Birthday, My Love
  birthday: {
    heading: "Happy Birthday, My Love",
    wishPrompt: "Close your eyes and make a wish.",
    wishButton: "I've made my wish",
    blowPrompt: "Now, blow out the candle.",
    message: [
      "[Your birthday message — what you wish for her on this day.]",
      "[A second line if you like, or delete this one.]",
    ],
    signature: `With all my love, ${husbandName}, your husband.`,
    image: {
      src: "/images/placeholders/birthday-placeholder.jpg",
      alt: "A white and pink birthday cake with a single lit candle",
      isPlaceholder: false,
    },
  },

  // Chapter 3 — Our Beautiful Memories (add or remove items freely)
  gallery: [
    {
      id: "memory-01",
      image: "/images/fromme/ragunan.jpeg",
      alt: "A couple holding hands while walking through a zoo",
      caption:
        "Ini kita pertama kali ke jakarta, dan kamu pingin banget ke ragunan. Aku seneng banget bisa nemenin kamu kesana, dan aku seneng banget bisa liat kamu senyum-senyum sendiri waktu kita liat hewan-hewan lucu disana.",
      date: "09 Desember 2023",
      isPlaceholder: false,
    },
    {
      id: "memory-02",
      image: "/images/fromme/gunung 2.jpeg",
      alt: "A mountain landscape at sunrise",
      caption:
        "Ini kita pertama kali naik gunung bareng, dan kamu seneng banget. Aku seneng banget bisa nemenin kamu kesana walaupun kita sempat kecapean, tapi semua terbayarkan ketika kita sampai di atas.",
      date: "15 Juni 2023",
      isPlaceholder: false,
    },
    {
      id: "memory-03",
      image: "/images/fromme/photobooth.jpeg",
      alt: "A couple posing in a photobooth with silly props",
      caption:
        "Ini kita pertama kali foto bareng di photobooth, dan kamu seneng banget. Aku seneng banget bisa liat kamu senyum-senyum sendiri waktu kita liat hasil fotonya.",
      date: "24 Desember 2023",
      isPlaceholder: false,
    },
    {
      id: "memory-04",
      image: "/images/fromme/foto pas lamaran.jpeg",
      alt: "engaged couple holding hands in a romantic setting",
      caption:
        "Foto ini diambil pas kita lamaran, dan kamu seneng banget. Aku seneng banget bisa liat kamu senyum-senyum sendiri waktu kita liat hasil fotonya.",
      date: "31 Mei 2025",
      isPlaceholder: false,
    },
    {
      id: "memory-05",
      image: "/images/fromme/istri bersama orang tua.jpeg",
      alt: "A couple posing with family members in a cozy living room",
      caption:
        "Foto ini diambil pas kita lamaran sekaligus mengucapkan selamat ulang tahun buat kamu.",
      date: "31 Mei 2025",
      isPlaceholder: false,
    },
    {
      id: "memory-06",
      image: "/images/fromme/couple outfit.jpeg",
      alt: "A couple in matching outfits standing together",
      caption:
        "Ini kita pertama kali pakai couple outfit, dan kamu terlihat cantik banget. Aku seneng banget bisa liat kamu senyum-senyum sendiri waktu kita liat hasil fotonya.",
      date: "29 Juli 2023",
      isPlaceholder: false,
    },
  ],

  // Chapter 4 — Our Story. Only what is certain is filled in; replace every [bracket].
  timeline: [
    {
      id: "met",
      date: "07 Agustus 2014",
      title: "The Day We Met",
      description:
        "Tolong dong bantu saya untuk menulis deskripsi ini, bahwasanya saya dan istri pertama bertemu pada kelas 1 SMA di sekolah",
      image: null,
    },
    {
      id: "moment",
      date: "19 Agustus 2015",
      title: "Foto pertama kita foto ketika acara 17 agustus di sekolah",
      description:
        "Tolong bantu saya untuk mengisi deskripsi ini, bahwasanya ini adalah foto pertama kita berdua ketika acara 17 agustus di sekolah",
      image: {
        src: "/images/fromme/19 Agustus 2015.jpg",
        alt: "Foto pertama kita foto ketika acara 17 agustus di sekolah",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "03 Desember 2017",
      title: "Foto ketika aku ulang tahun dan kita makan malam bareng",
      description:
        "Tolong bantu saya untuk mengisi deskripsi ini, bahwasanya ini adalah foto ketika aku ulang tahun dan kita makan malam bareng",
      image: {
        src: "/images/fromme/03 Desember 2017.jpg",
        alt: "Foto ketika aku ulang tahun dan kita makan malam bareng",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "03 Oktober 2020",
      title: "Foto ketika kita ke pantai pandan",
      description:
        "Tolong bantu saya untuk mengisi deskripsi ini, bahwasanya ini adalah foto ketika kita ke pantai pandan",
      image: {
        src: "/images/fromme/03 Oktober 2020.jpg",
        alt: "Foto ketika kita ke pantai pandan",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "12 Juli 2021",
      title: "Foto ketika kita touring ke pantai bugel di tanjung lesung",
      description:
        "Tolong bantu saya untuk mengisi deskripsi ini, bahwasanya ini adalah foto ketika kita touring ke pantai bugel di tanjung lesung",
      image: {
        src: "/images/fromme/12 Juli 2021.jpg",
        alt: "Foto ketika kita touring ke pantai bugel di tanjung lesung",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "22 Juni 2022",
      title: "foto ketika kamu wisuda",
      description:
        "Tolong bantu saya untuk mengisi deskripsi ini, bahwasanya ini adalah foto ketika kamu wisuda",
      image: {
        src: "/images/fromme/22 Juni 2022 2.jpeg",
        alt: "Foto ketika kamu wisuda",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "22 Juni 2022",
      title: "foto ketika kamu wisuda dan foto bersama keluarga",
      description:
        "Tolong bantu saya untuk mengisi deskripsi ini, bahwasanya ini adalah foto ketika kamu wisuda dan foto bersama keluarga",
      image: {
        src: "/images/fromme/22 Juni 2022.jpeg",
        alt: "Foto ketika kamu wisuda dan foto bersama keluarga",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "31 Mei 2025",
      title: "Foto ketika kita lamaran",
      description:
        "Tolong bantu saya untuk mengisi deskripsi ini, bahwasanya ini adalah foto ketika kita lamaran",
      image: {
        src: "/images/fromme/lamaran.jpeg",
        alt: "Foto ketika kita lamaran",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "25 Maret 2026",
      title: "Foto ketika kita pas foto bareng untuk berkas nikah",
      description:
        "Tolong bantu saya untuk mengisi deskripsi ini, bahwasanya ini adalah foto ketika kita pas foto bareng untuk berkas nikah",
      image: {
        src: "/images/fromme/foto lucu.jpg",
        alt: "Foto ketika kita pas foto bareng untuk berkas nikah",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "25 April 2026",
      title: "Foto Prewedding kita",
      description:
        "Tolong bantu saya untuk mengisi deskripsi ini, bahwasanya ini adalah foto prewedding kita",
      image: {
        src: "/images/fromme/prewed.jpeg",
        alt: "Foto Prewedding kita",
        isPlaceholder: false,
      },
    },
    {
      id: "wedding",
      date: "06 Juni 2026",
      title: "Our Wedding Day",
      description:
        "Tolong bantu saya untuk mengisi deskripsi ini, bahwasanya ini adalah foto ketika kita menikah",
      image: {
        src: "/images/fromme/nikah.JPG",
        alt: "A wedding ring resting on a bouquet of white and pink roses",
        isPlaceholder: false,
      },
    },
    {
      id: "treasure",
      date: null,
      title: "Menikmati Ibadah Bersama",
      description:
        "[A trip, a home, a quiet ordinary day — anything that is yours.]",
      image: {
        src: "/images/fromme/bersama.jpeg",
        alt: "Menikmati Ibadah Bersama",
        isPlaceholder: false,
      },
    },
    {
      id: "today",
      date: "31 May 2027",
      title: "Your Birthday",
      description: "[What you hope the year ahead holds for her.]",
      image: null,
    },
  ],

  // Chapter 5 — Things I Love About You (add or remove cards freely)
  loveReasons: [
    { id: "reason-01", message: "[Something about her smile]" },
    { id: "reason-02", message: "[A habit of hers you secretly adore]" },
    { id: "reason-03", message: "[How she makes ordinary days feel special]" },
    {
      id: "reason-04",
      message: "[Something she does that no one else notices]",
    },
    { id: "reason-05", message: "[What you admire most about her]" },
    { id: "reason-06", message: "[The reason you would choose her again]" },
  ],

  // Chapter 6 — A Letter from My Heart
  letter: {
    greeting: `My dearest ${wifeName},`,
    paragraphs: [
      "[Begin your letter here — perhaps with what this day means to you.]",
      "[Share a memory only the two of you know, in your own words.]",
      "[Tell her what you hope for her, and for the two of you, in the year ahead.]",
    ],
    closing: "Forever yours,",
    signature: husbandName,
  },

  // Chapter 7 — Forever and Always
  finalMessage: {
    quote:
      "If I could choose again, I would still choose you. Every single time.",
    heading: "Happy Birthday, My Wife.",
    // signature: husbandName,
    image: {
      src: "/images/fromme/2.jpeg",
      alt: "Silhouette of a couple embracing against a bright sunset",
      isPlaceholder: false,
    },
  },

  // Background music. Placeholder: an original music-box loop made for this project.
  // Set src to '' to turn music off entirely.
  music: {
    src: "/music/placeholder-melody.wav",
    volume: 0.35,
  },
};
