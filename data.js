/*
  ─────────────────────────────────────────────────────────────
  YOUR FAVORITES LIVE HERE.
  To add something, copy one { ... } block, paste it at the end
  of the list, and change the fields. That's it.

  Fields
    id         short unique name, no spaces (used in the page URL)
    title      the name shown on the card
    category   "game" | "tv" | "movie" | "anime"
    year       release year (number or text like "1996–1998")
    made_by    studio / developer / creator
    platform   where you played or watched it (optional)
    kicker     small text on the generated cover art
    mark       big text on the generated cover art
    colors     two colors for the cover gradient
    cover      OPTIONAL path to your own image, e.g. "images/bof3.jpg"
               (if set, it replaces the generated art)
    summary    one or two sentences about what it is
    highlights a few things that stand out
    my_take    YOUR words: why you love it. Leave "" to hide it.
    rating     OPTIONAL number 1–10. Leave null to hide it.
    music      OPTIONAL song that plays when you click the cover in the
               popup: { title, by, note, youtube: "<YouTube video id>" }
               (the id is the part after watch?v= in the YouTube link)
  ─────────────────────────────────────────────────────────────
*/

window.FAVORITES = [
  {
    id: "breath-of-fire-3",
    title: "Breath of Fire III",
    category: "game",
    year: 1997,
    made_by: "Capcom",
    platform: "PlayStation",
    kicker: "Breath of Fire",
    mark: "III",
    colors: ["#1f6f5c", "#0b2a3a"],
    cover: "https://upload.wikimedia.org/wikipedia/en/4/47/Breath_of_Fire_III_cover.png",
    summary:
      "A young boy named Ryu, the last of a hunted dragon clan, grows up across two halves of a story: a childhood adventure and a journey as an adult to find out what happened to his kind.",
    highlights: [
      "The jump from childhood to adulthood partway through",
      "Learning skills by apprenticing under Masters",
      "Dragon Gene splicing for transformations",
      "Fishing, the Faerie Village and Peco"
    ],
    my_take: "",
    rating: null,
    music: { title: "To a Distant Place", note: "Overworld theme", youtube: "8O7OY3M0Ftc" }
  },
  {
    id: "breath-of-fire-4",
    title: "Breath of Fire IV",
    category: "game",
    year: 2000,
    made_by: "Capcom",
    platform: "PlayStation",
    kicker: "Breath of Fire",
    mark: "IV",
    colors: ["#b24a2a", "#2a1030"],
    cover: "https://upload.wikimedia.org/wikipedia/en/1/17/BoFIVBox.png",
    summary:
      "Two dragons, Ryu and the ancient emperor Fou-Lu, wake into a world split by war, and the story cuts between them as their paths close in on each other.",
    highlights: [
      "Dual protagonists, with Fou-Lu's chapters as the darker mirror",
      "Hand-drawn sprites on 3D backgrounds",
      "The combo system in battle",
      "Building up the faerie colony again"
    ],
    my_take: "",
    rating: null,
    music: { title: "It's An Easy Win", note: "Battle theme", youtube: "k1yW9qGqnks" }
  },
  {
    id: "final-fantasy-7",
    title: "Final Fantasy VII",
    category: "game",
    year: 1997,
    made_by: "Square",
    platform: "PlayStation",
    kicker: "Final Fantasy",
    mark: "VII",
    colors: ["#3c6e8f", "#0d1117"],
    cover: "https://upload.wikimedia.org/wikipedia/en/c/c2/Final_Fantasy_VII_Box_Art.jpg",
    summary:
      "Ex-SOLDIER Cloud Strife signs on with the eco-rebels of AVALANCHE against the Shinra corporation in Midgar, and ends up chasing Sephiroth across the planet.",
    highlights: [
      "Midgar and the first disc",
      "Materia: mix and match abilities on any character",
      "Nobuo Uematsu's soundtrack, One-Winged Angel above all",
      "Cloud, Tifa, Aerith, Barret, Red XIII and the rest"
    ],
    my_take: "",
    rating: null,
    music: { title: "Crazy Motorcycle", note: "Midgar bike chase", youtube: "8FYsl5sQj4I" }
  },
  {
    id: "rival-schools",
    title: "Rival Schools: United by Fate",
    category: "game",
    year: 1998,
    made_by: "Capcom",
    platform: "PlayStation",
    kicker: "私立ジャスティス学園",
    mark: "RS",
    colors: ["#c8322d", "#141a3a"],
    cover: "https://upload.wikimedia.org/wikipedia/en/c/cd/Rival_Schools_PS_JP_Cover.jpg",
    summary:
      "A 3D fighting game where students from rival high schools team up in pairs to find out who is behind a wave of student kidnappings and attacks on their schools.",
    highlights: [
      "Two-on-two teams and flashy Team-Up attacks",
      "Batsu, Hinata, Kyosuke and the rest of the cast",
      "Sakura from Street Fighter as a guest",
      "A second disc full of extra modes on PlayStation"
    ],
    my_take: "",
    rating: null
  },
  {
    id: "rurouni-kenshin",
    title: "Rurouni Kenshin",
    category: "anime",
    year: "1996–1998",
    made_by: "Studio Gallop / Studio Deen, from Nobuhiro Watsuki's manga",
    platform: "TV anime",
    kicker: "るろうに剣心",
    mark: "剣",
    colors: ["#9b2335", "#1a1a2e"],
    cover: "https://upload.wikimedia.org/wikipedia/en/c/cc/Rurouni_Kenshin_28.png",
    summary:
      "In early Meiji-era Japan, a legendary assassin from the revolution wanders as Himura Kenshin, carrying a reverse-blade sword and a vow never to kill again.",
    highlights: [
      "The reverse-blade sword and what it stands for",
      "The Kyoto arc against Shishio Makoto",
      "Kaoru, Sanosuke, Yahiko, Megumi and Saitō",
      "Trust & Betrayal, the OVA prequel"
    ],
    my_take: "",
    rating: null,
    music: { title: "Sobakasu", by: "Judy and Mary", note: "Opening 1", youtube: "YvvlGma6COM" }
  },
  {
    id: "sakura-wars",
    title: "Sakura Wars",
    category: "anime",
    year: 2000,
    made_by: "Madhouse, from Sega's game series",
    platform: "TV anime",
    kicker: "サクラ大戦",
    mark: "桜",
    colors: ["#d65a8a", "#2b1640"],
    cover: "https://upload.wikimedia.org/wikipedia/en/0/0c/SW_SF_complete_DVD.jpeg",
    summary:
      "In a steampunk Taishō-era Tokyo, Sakura Shinguji arrives in the capital to join the Flower Division, a theater troupe that secretly pilots steam-powered armor against the demons threatening the city.",
    highlights: [
      "Sakura finding her place in the troupe",
      "Life at the Imperial Theater between battles",
      "Steam-powered Kobu armor fights",
      "Kohei Tanaka's score and the Geki! Teikoku Kagekidan opening"
    ],
    my_take: "",
    rating: null,
    music: { title: "Geki! Teikoku Kagekidan", by: "Chisa Yokoyama & Teikoku Kagekidan", note: "Opening", youtube: "_F8AMZhYxhU" }
  },
  {
    id: "shadow-skill",
    title: "Shadow Skill",
    category: "anime",
    year: "1995–1998",
    made_by: "From Megumu Okada's manga",
    platform: "OVA & TV anime",
    kicker: "影技",
    mark: "影",
    colors: ["#5a3d8a", "#0e0c18"],
    cover: "https://upload.wikimedia.org/wikipedia/en/3/38/Shadow_Skill_1.png",
    summary:
      "A martial-arts fantasy following Elle Ragu, a top-ranked warrior of the nation of Kuruda, and her adopted younger brother Gau Ban as he trains to follow in her footsteps.",
    highlights: [
      "Hard-hitting, technique-driven fights",
      "The sibling bond between Elle and Gau",
      "A fantasy world built around fighting arts"
    ],
    my_take: "",
    rating: null,
    music: { title: "Born Legend", by: "Kasumi", note: "TV opening", youtube: "sDc-wjzdle4" }
  },
  {
    id: "ninku",
    title: "Ninku",
    category: "anime",
    year: "1995–1996",
    made_by: "Studio Pierrot, from Kōji Kiriyama's manga",
    platform: "TV anime",
    kicker: "忍空",
    mark: "空",
    colors: ["#2f8fbf", "#132238"],
    cover: "https://upload.wikimedia.org/wikipedia/en/0/07/Ninku_vol._1.png",
    summary:
      "Years after a war, Fūsuke, a cheerful kid who is secretly a captain of the disbanded Ninku corps, wanders with his penguin Hiroyuki and gets pulled back into the fight.",
    highlights: [
      "Fūsuke's wind-based Ninku techniques",
      "Hiroyuki the penguin",
      "Goofy humor that turns serious when it counts"
    ],
    my_take: "",
    rating: null,
    music: { title: "Kagayaki wa Kimi no Naka ni", by: "Yume Suzuki", note: "Opening", youtube: "8oJZkgkIiFM" }
  },
  {
    id: "gate-keepers",
    title: "Gate Keepers",
    category: "anime",
    year: 2000,
    made_by: "Gonzo",
    platform: "TV anime",
    kicker: "Gate Keepers",
    mark: "GK",
    colors: ["#d98b2b", "#1c1630"],
    cover: "https://upload.wikimedia.org/wikipedia/en/5/5f/Gate_Keepers_vol_1.jpg",
    summary:
      "In 1969 Japan, high schooler Shun Ukiya discovers he can open a Gate to supernatural power and joins the secret organization AEGIS to fight alien Invaders.",
    highlights: [
      "Retro 1960s setting with a tokusatsu feel",
      "Each member's Gate gives a different power",
      "Shun and Ruriko leading the AEGIS team"
    ],
    my_take: "",
    rating: null,
    music: { title: "Asu no Egao no Tame ni", by: "Yumi Matsuzawa", note: "Opening", youtube: "3diXPdD_TAc" }
  },
  {
    id: "chobits",
    title: "Chobits",
    category: "anime",
    year: 2002,
    made_by: "Madhouse, from Clamp's manga",
    platform: "TV anime",
    kicker: "ちょびっツ",
    mark: "ち",
    colors: ["#e7a9b8", "#2a2440"],
    cover: "https://upload.wikimedia.org/wikipedia/en/0/0c/Chobits_volume_1_cover.jpg",
    summary:
      "Hideki, a country boy cramming for college in Tokyo, finds a discarded persocom, a humanlike computer, in the trash and names her Chi after the only word she can say.",
    highlights: [
      "Chi learning words and the world one day at a time",
      "The mystery of the legendary Chobits",
      "Sumomo, the tiny mobile persocom",
      "Clamp's character designs"
    ],
    my_take: "",
    rating: null,
    music: { title: "Let Me Be with You", by: "Round Table feat. Nino", note: "Opening", youtube: "cDILVWma8Sk" }
  },
  {
    id: "flame-of-recca",
    title: "Flame of Recca",
    category: "anime",
    year: "1997–1998",
    made_by: "Studio Pierrot, from Nobuyuki Anzai's manga",
    platform: "TV anime",
    kicker: "烈火の炎",
    mark: "炎",
    colors: ["#e2572b", "#1b0f14"],
    cover: "https://upload.wikimedia.org/wikipedia/en/b/b3/Flame_of_Recca_01.png",
    summary:
      "Recca Hanabishi, a ninja-obsessed teen who can summon fire from his arms, swears to protect Yanagi, a girl with the power to heal, and gets pulled into a deadly underground fighting tournament.",
    highlights: [
      "The eight fire dragons sealed in Recca's arm",
      "Madōgu, the magic tools everyone fights with",
      "The Ura Butō Satsujin tournament",
      "Domon, Fūko, Tokiya and Kaoru on Team Hokage"
    ],
    my_take: "",
    rating: null,
    music: { title: "Nanka Shiawase", by: "The Oystars", note: "Opening", youtube: "NIerp3beDrs" }
  },
  {
    id: "kekkaishi",
    title: "Kekkaishi",
    category: "anime",
    year: "2006–2008",
    made_by: "Sunrise, from Yellow Tanabe's manga",
    platform: "TV anime",
    kicker: "結界師",
    mark: "結",
    colors: ["#3b6fb6", "#0f1424"],
    cover: "https://upload.wikimedia.org/wikipedia/en/8/83/Kekkaishi_manga_vol._1.png",
    summary:
      "Yoshimori Sumimura, a teen who'd rather be baking cakes, spends his nights guarding the grounds of his school from demons with barrier magic, alongside his neighbor and rival heir Tokine Yukimura.",
    highlights: [
      "Box barriers used to trap and destroy demons",
      "Yoshimori and Tokine's rival families",
      "Madarao and Hakubi, the dog spirits",
      "Taku Iwasaki's score"
    ],
    my_take: "",
    rating: null,
    music: { title: "Sha la la: Ayakashi Night", by: "Saeko Ura", note: "Opening", youtube: "xht0MY1Tjnk" }
  },
  {
    id: "gensomaden-saiyuki",
    title: "Gensomaden Saiyuki",
    category: "anime",
    year: "2000–2001",
    made_by: "Studio Pierrot, from Kazuya Minekura's manga",
    platform: "TV anime",
    kicker: "幻想魔伝 最遊記",
    mark: "遊",
    colors: ["#b8862b", "#1d1410"],
    cover: "https://upload.wikimedia.org/wikipedia/en/b/b6/Saiyuki_DVD_Complete_Collection.jpg",
    summary:
      "A loose retelling of Journey to the West: the foul-mouthed monk Genjo Sanzo drags Goku, Gojyo and Hakkai west to stop the experiment reviving the demon king Gyumaoh, which has driven the demons of the land mad.",
    highlights: [
      "Sanzo, Goku, Gojyo and Hakkai bickering the whole way",
      "Hakuryu, the little dragon who turns into their jeep",
      "Kougaiji's party as the rivals on the road",
      "Sanzo's gun and his paper fan"
    ],
    my_take: "",
    rating: null,
    music: { title: "For Real", by: "Hidenori Tokuyama", note: "Opening", youtube: "VxMxA2N4cqo" }
  },
  {
    id: "vandread",
    title: "Vandread",
    category: "anime",
    year: "2000–2002",
    made_by: "Gonzo",
    platform: "TV anime",
    kicker: "ヴァンドレッド",
    mark: "V",
    colors: ["#2b7bbf", "#120f22"],
    cover: "https://upload.wikimedia.org/wikipedia/en/8/87/Vandread_key_visual.png",
    summary:
      "Hibiki, a laborer from an all-male planet, stows away on a warship and ends up stuck with a crew of female pirates from the rival all-female planet, flying home together through a galaxy under attack.",
    highlights: [
      "Hibiki's mech combining with Dita's, Meia's or Jura's into a Vandread",
      "The culture clash between the two planets",
      "The Nirvana, their patched-together ship",
      "Two seasons: Vandread and Vandread: The Second Stage"
    ],
    my_take: "",
    rating: null,
    music: { title: "Trust", by: "Salia", note: "Opening", youtube: "SbzFK3D_QvE" }
  },
  {
    id: "fushigi-yugi",
    title: "Fushigi Yûgi",
    category: "anime",
    year: "1995–1996",
    made_by: "Studio Pierrot, from Yuu Watase's manga",
    platform: "TV anime",
    kicker: "ふしぎ遊戯",
    mark: "朱",
    colors: ["#c23b3b", "#1e1020"],
    cover: "https://upload.wikimedia.org/wikipedia/en/0/0b/Fushigi_Yugi,_Japanese_Volume_1.jpg",
    summary:
      "Schoolgirl Miaka is pulled into an ancient book, The Universe of the Four Gods, where she becomes the Priestess of Suzaku and must gather seven celestial warriors, while her best friend Yui becomes the rival Priestess of Seiryu.",
    highlights: [
      "Miaka and Tamahome",
      "Miaka and Yui turned against each other",
      "Hotohori, Nuriko, Tasuki, Chichiri and the rest of the Suzaku Seven",
      "Moving between the book and the real world"
    ],
    my_take: "",
    rating: null,
    music: { title: "Itooshii Hito no Tame ni", by: "Akemi Satō", note: "Opening", youtube: "PaiTvB9S5Q0" }
  },
  {
    id: "ghost-fighter",
    title: "Ghost Fighter (Yu Yu Hakusho)",
    category: "anime",
    year: "1992–1995",
    made_by: "Studio Pierrot, from Yoshihiro Togashi's manga",
    platform: "TV anime, Filipino dub",
    kicker: "幽☆遊☆白書",
    mark: "霊",
    colors: ["#2f9e6a", "#0f1a18"],
    cover: "https://upload.wikimedia.org/wikipedia/en/b/b7/YuYu_Hakusho_1.png",
    summary:
      "Street-fighting delinquent Eugene (Yusuke Urameshi) dies saving a kid, earns a second chance at life and becomes a Spirit Detective hunting demons. Known in the Philippines as Ghost Fighter.",
    highlights: [
      "Eugene's Spirit Gun",
      "Eugene, Alfred, Dennis and Vincent",
      "The Dark Tournament",
      "The Filipino dub's renamed cast"
    ],
    my_take: "",
    rating: null,
    music: { title: "Hohoemi no Bakudan", by: "Matsuko Mawatari", note: "Ghost Fighter opening", youtube: "b7c_0qwvTi8" }
  }
];
