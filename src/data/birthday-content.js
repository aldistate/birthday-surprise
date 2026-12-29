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
      alt: "Pink peonies in a glass vase",
      caption:
        "Ini kita pertama kali ke jakarta, dan kamu pingin banget ke ragunan. Aku seneng banget bisa nemenin kamu kesana, dan aku seneng banget bisa liat kamu senyum-senyum sendiri waktu kita liat hewan-hewan lucu disana.",
      date: "09 Desember 2023",
      isPlaceholder: false,
    },
    {
      id: "memory-02",
      image: "/images/placeholders/memory-placeholder-02.jpg",
      alt: "An envelope holding a bunch of dried flowers",
      caption: "[Caption — a note you kept]",
      date: "[Month Year]",
      isPlaceholder: true,
    },
    {
      id: "memory-03",
      image: "/images/placeholders/memory-placeholder-03.jpg",
      alt: "Instant photos scattered on a table",
      caption: "[Caption — a day you never want to forget]",
      date: null,
      isPlaceholder: true,
    },
    {
      id: "memory-04",
      image: "/images/placeholders/memory-placeholder-04.jpg",
      alt: "A pink sunset over calm water",
      caption: "[Caption — your favourite evening together]",
      date: "[Month Year]",
      isPlaceholder: true,
    },
    {
      id: "memory-05",
      image: "/images/placeholders/memory-placeholder-05.jpg",
      alt: "Silhouette of a couple dancing on a beach at sunset",
      caption: "[Caption — the moment you knew]",
      date: null,
      isPlaceholder: true,
    },
    {
      id: "memory-06",
      image: "/images/placeholders/memory-placeholder-06.jpg",
      alt: "Old handwritten letters beside a candle",
      caption: "[Caption — a little thing that made her smile]",
      date: null,
      isPlaceholder: true,
    },
  ],

  // Chapter 4 — Our Story. Only what is certain is filled in; replace every [bracket].
  timeline: [
    {
      id: "met",
      date: "[Date]",
      title: "The Day We Met",
      description:
        "[A few lines about how you met — where, and what you noticed first.]",
      image: null,
    },
    {
      id: "moment",
      date: "[Date]",
      title: "[A moment that changed everything]",
      description: "[What happened, and why it mattered to you both.]",
      image: {
        src: "/images/placeholders/memory-placeholder-04.jpg",
        alt: "A pink sunset over calm water",
        isPlaceholder: true,
      },
    },
    {
      id: "wedding",
      date: "[Date]",
      title: "Our Wedding Day",
      description: "[What you remember most about that day.]",
      image: {
        src: "/images/placeholders/wedding-placeholder.jpg",
        alt: "A wedding ring resting on a bouquet of white and pink roses",
        isPlaceholder: true,
      },
    },
    {
      id: "treasure",
      date: "[Date]",
      title: "[Another memory you treasure]",
      description:
        "[A trip, a home, a quiet ordinary day — anything that is yours.]",
      image: null,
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
      src: "/images/placeholders/closing-placeholder.jpg",
      alt: "Silhouette of a couple embracing against a bright sunset",
      isPlaceholder: true,
    },
  },

  // Background music. Placeholder: an original music-box loop made for this project.
  // Set src to '' to turn music off entirely.
  music: {
    src: "/music/placeholder-melody.wav",
    volume: 0.35,
  },
};
