/*
 * ───────────────────────────────────────────────────────────────────────────
 *  A Little World Made for You — every personal word, photo and song lives here.
 *  This is the only file you need to edit. No component or style has to change.
 *
 *  • Not finished with a line yet? Leave it in [square brackets]: npm test lists it.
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
      "Happy birthday, sweetheart. This is the first one I get to celebrate as your husband, and I can't think of a greater privilege.",
      "I thank God for the day you were born, and for every day He has let me spend with you. You mean more to me than I know how to say.",
      "I pray this next year of your life is gentle with you: that you stay healthy, that your heart feels light, and that the things you have quietly been hoping for find their way to you. Whatever comes, I'll be right here, loving you and cheering you on.",
    ],
    signature: `With all my love, your husband, ${husbandName}`,
    image: {
      src: "/images/birthday/romantic-birthday-cake.jpg",
      alt: "A small ivory birthday cake crowned with soft pink and ivory roses, with one pink candle lit for you",
      isPlaceholder: false,
    },
  },

  // Chapter 3 — Our Beautiful Memories (add or remove items freely)
  gallery: [
    {
      id: "memory-01",
      image: "/images/fromme/ragunan.jpeg",
      alt: "The two of us arm in arm at the zoo, you holding up a peace sign, with a giraffe behind us",
      caption:
        "Our first trip to Jakarta, and all you wanted was Ragunan Zoo. You smiled at the animals. I smiled at you.",
      date: "9 December 2023",
      isPlaceholder: false,
    },
    {
      id: "memory-02",
      image: "/images/fromme/gunung 2.jpeg",
      alt: "The two of us in hiking clothes, looking at each other across a wooden welcome sign at Pondok Saladah",
      caption:
        "Our first mountain together. Tired legs, no signal, and a sign promising a better connection. I was already looking at mine.",
      date: "15 June 2023",
      isPlaceholder: false,
    },
    {
      id: "memory-03",
      image: "/images/fromme/photobooth.jpeg",
      alt: "Two photobooth strips held up together, with me in a toothy green hat and you smiling next to me",
      caption:
        "Our first photobooth together. I wore the silly hat, you smiled at every print, and I still think I got the better deal.",
      date: "24 December 2023",
      isPlaceholder: false,
    },
    {
      id: "memory-04",
      image: "/images/fromme/foto pas lamaran.jpeg",
      alt: "You in a blush pink dress with a bouquet, standing with me in a batik shirt in front of red and green leaves",
      caption:
        "The day we got engaged. Flowers in your hands, a ring on your finger, and a happiness neither of us could hide.",
      date: "31 May 2025",
      isPlaceholder: false,
    },
    {
      id: "memory-05",
      image: "/images/fromme/istri bersama orang tua.jpeg",
      alt: "You in your engagement dress, holding a birthday cake between your father and mother",
      caption:
        "It was your birthday too. A cake in your hands, your mother and father beside you, and so much joy for a single day.",
      date: "31 May 2025",
      isPlaceholder: false,
    },
    {
      id: "memory-06",
      image: "/images/fromme/couple outfit.jpeg",
      alt: "Our reflection in an arched wooden mirror, both of us in sage green shirts, as you take the photo",
      caption:
        "Our first matching outfits. You looked so beautiful that I was just happy to be the other half of the set.",
      date: "29 July 2023",
      isPlaceholder: false,
    },
  ],

  // Chapter 4 — Our Story. A moment without a known date can keep date: null.
  timeline: [
    {
      id: "met",
      date: "7 August 2014",
      title: "The Day I Met You",
      description:
        "We were in our first year of high school, two students among so many. I didn't know it yet, but I had just met my wife.",
      image: null,
    },
    {
      id: "moment",
      date: "19 August 2015",
      title: "Our Very First Photo",
      description:
        "Our school's 17 August celebration, a wall full of paper boats, and the two of us side by side. It was a simple day, and sharing it with you was my favorite part. Every photo of us since then began with this one.",
      image: {
        src: "/images/fromme/19 Agustus 2015.jpg",
        alt: "The two of us as students in front of a colorful wall of paper boats, a small red and white flag on your cheek",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "3 December 2017",
      title: "The Best Part of My Birthday",
      description:
        "Dinner together on my birthday, and this photo under the lights. People always ask what you want for your birthday. That night, what I wanted was already standing next to me.",
      image: {
        src: "/images/fromme/03 Desember 2017.jpg",
        alt: "My arm around your shoulders at night, with warm lights glowing in the trees above us",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "3 October 2020",
      title: "You, Me, and Pandan Beach",
      description:
        "We went to the beach, and somehow the sea didn't make it into the photo. There are woven lamps, a surfboard, even a cactus, and the two of us in the middle of it all. I wouldn't change a thing.",
      image: {
        src: "/images/fromme/03 Oktober 2020.jpg",
        alt: "The two of us sitting close together at a white-tiled counter, under woven lamps, with a surfboard nearby",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "12 July 2021",
      title: "The Road to Tanjung Lesung",
      description:
        "A road trip to Bugel Beach, a cloudy sky, and a tree without a single leaf. Then you held my arm and smiled, and the whole place looked warmer. I would take any road with you.",
      image: {
        src: "/images/fromme/12 Juli 2021.jpg",
        alt: "The two of us on a rocky beach beside a bare tree, your hand on my arm and the sea behind us",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "22 June 2022",
      title: "So Proud of You",
      description:
        "Your name on the sash, your degree beside it, and the calm smile of someone who earned every bit of it. I was so proud of you that day. I still am.",
      image: {
        src: "/images/fromme/22 Juni 2022 2.jpeg",
        alt: "You in your graduation sash, smiling softly in front of a red brick wall",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "22 June 2022",
      title: "The People Who Loved You First",
      description:
        "The same day, with your family around you. They loved you long before I did, and they raised the woman I love. I will always be grateful to them for that.",
      image: {
        src: "/images/fromme/22 Juni 2022.jpeg",
        alt: "You and your family standing together in front of the graduation banner",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "31 May 2025",
      title: "A Promise on Your Birthday",
      description:
        "We got engaged on your birthday, so now the date holds two reasons to be thankful. Our faces are blurred in this photo and only the rings are clear. I like it that way. The promise was the part that mattered.",
      image: {
        src: "/images/fromme/lamaran.jpeg",
        alt: "Our hands side by side showing our engagement rings, our faces softly blurred behind them",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "25 March 2026",
      title: "The Not-So-Official Photo",
      description:
        "We were having our photos taken for the marriage papers: white shirts, blue backdrop, everything very official. Then came this one, with your arms around me and your chin on my head. No form has a box for how happy that felt.",
      image: {
        src: "/images/fromme/foto lucu.jpg",
        alt: "You hugging me from behind with your chin on my head, both of us in white shirts against a blue backdrop",
        isPlaceholder: false,
      },
    },
    {
      id: "moment",
      date: "25 April 2026",
      title: "Almost Husband and Wife",
      description:
        "Our prewedding photos, with six weeks left to go. I look very serious here. I think I was still taking in the fact that the woman in that chair was about to become my wife.",
      image: {
        src: "/images/fromme/prewed.jpeg",
        alt: "You seated with a bouquet and me standing at your side, both of us in black, a warm light glowing behind us",
        isPlaceholder: false,
      },
    },
    {
      id: "wedding",
      date: "6 June 2026",
      title: "The Day You Became My Wife",
      description:
        "You, all in white, holding up our marriage books. Me, caught mid-laugh. I could write pages about that day, and my face in this photo would still say it better.",
      image: {
        src: "/images/fromme/nikah.JPG",
        alt: "The two of us in white wedding clothes, me laughing and you smiling at me as you hold up our green marriage books",
        isPlaceholder: false,
      },
    },
    {
      id: "treasure",
      date: null,
      title: "Side by Side in Worship",
      description:
        "Of everything we share, this is what I treasure most: worshipping together, and thanking God for the same blessings. The rest is as simple as this photo. Your head on my shoulder, and nowhere else I need to be.",
      image: {
        src: "/images/fromme/bersama.jpeg",
        alt: "A close-up selfie of the two of us, your head resting on my shoulder",
        isPlaceholder: false,
      },
    },
    {
      id: "today",
      date: "31 May 2027",
      title: "Today, We Celebrate You",
      description:
        "Every date above led here, to you. I hope the year ahead is full of laughter, good surprises, and days worthy of a place in this story. I want to be there for every one of them.",
      image: null,
    },
  ],

  // Chapter 5 — Things I Love About You (add or remove cards freely)
  // The first short sentence of each note is its title.
  loveReasons: [
    {
      id: "reason-01",
      message:
        "That quiet smile. Something small delights you, you smile to yourself, and I forget what I was about to say.",
    },
    {
      id: "reason-02",
      message:
        "Your kindness. I have been on the receiving end of it for years, and I still don't take it for granted.",
    },
    {
      id: "reason-03",
      message:
        "Your laughter. I will gladly look ridiculous for the rest of my life if that is what it takes to hear it.",
    },
    {
      id: "reason-04",
      message:
        "The calm of being with you. We don't have to go anywhere or say a word. Having you near is already enough.",
    },
    {
      id: "reason-05",
      message:
        "Coming home to you. Whatever kind of day it has been, the best part is knowing you are at the end of it.",
    },
    {
      id: "reason-06",
      message:
        "Calling you my wife. I have known your name since high school, and nothing I have ever called you sounds better than this.",
    },
  ],

  // Chapter 6 — A Letter from My Heart
  letter: {
    greeting: `My dearest ${wifeName},`,
    paragraphs: [
      "Some things are easier to write than to say out loud, so I'm putting them here, where you can read them slowly and come back to them whenever you like. The first one is simple. I love you, and I am grateful for you every day.",
      "We were teenagers when we met. Since then I have watched you grow from the girl I knew at school into the woman I married. I've stood with you on a beach, on a mountain, and at our wedding, and what made me happy was the same each time. It was having you there.",
      "Thank you for sharing your life with me. I don't only mean the big days. I mean the ordinary ones too, the ones nobody takes photos of. Those have become some of my favorites, because they are ours.",
      "I am still learning how to be a good husband, and I won't always get it right. But I promise to keep learning. To listen better, to be patient, to say sorry when I should, and to take good care of the heart you trusted me with.",
      "There will be hard days for both of us. When they come, lean on me, and let me lean on you. I think that is how two people grow stronger, by never having to carry things alone. And when the days are good, let's go somewhere new, take too many photos, and keep adding to this little world I made for you.",
      "Happy birthday, my love. Two years ago today we made each other a promise, and now we get to keep it every day. I pray that God keeps you safe, gives you more joy than you ask for, and lets me celebrate every birthday still to come with you.",
      "On this day, the world got you. Years later, somehow, so did I. I will never stop being thankful for that.",
    ],
    closing: "Forever yours,",
    signature: husbandName,
  },

  // Chapter 7 — Forever and Always
  finalMessage: {
    quote:
      "If I could choose again, I would still choose you. Every single time. And I can't wait for the years we haven't lived yet.",
    heading: "Happy Birthday, My Wife.",
    signature: "The boy you met in high school",
    image: {
      src: "/images/fromme/2.jpeg",
      alt: "Four playful selfies of you, each one decorated with the words “you are loved and you’re worth it”",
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
