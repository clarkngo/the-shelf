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
    spine      OPTIONAL short title for the book spine in Shelf view
               (otherwise the title up to any ":" or "(" is used)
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
    rating: null,
    music: { title: "Selecting Students", note: "Character select", youtube: "Wiv6V4ZCOSk" }
  },
  {
    id: "suikoden-2",
    title: "Suikoden II",
    category: "game",
    year: 1998,
    made_by: "Konami",
    platform: "PlayStation",
    kicker: "幻想水滸伝II",
    mark: "II",
    colors: ["#3f6b3a", "#14180f"],
    cover: "https://upload.wikimedia.org/wikipedia/en/c/cc/Suikoden2_NA.jpg",
    summary:
      "A young soldier and his best friend Jowy are betrayed by their own Highland army, and the war that follows pulls the two friends onto opposite sides.",
    highlights: [
      "Recruiting all 108 Stars of Destiny",
      "Building up your own castle headquarters",
      "Luca Blight, one of the most frightening villains in RPGs",
      "Six-person battles, army battles and one-on-one duels"
    ],
    my_take: "",
    rating: null,
    music: { title: "The Desire to Triumph", by: "Miki Higashino & Keiko Fukami", note: "Battle theme", youtube: "WhwSJS_ZjT0" }
  },
  {
    id: "star-ocean-2",
    title: "Star Ocean: The Second Story",
    category: "game",
    year: 1998,
    made_by: "tri-Ace / Enix",
    platform: "PlayStation",
    kicker: "Star Ocean",
    mark: "SO2",
    colors: ["#2b5fa8", "#0d1226"],
    cover: "https://upload.wikimedia.org/wikipedia/en/7/71/Star_Ocean_Second_Story.jpg",
    summary:
      "Claude, the son of an Earth Federation admiral, is beamed to the planet Expel and mistaken for a legendary hero, joining Rena on a journey to find out what the mysterious Sorcery Globe has done to her world.",
    highlights: [
      "Choosing Claude or Rena as the lead",
      "Private Actions that shape everyone's relationships",
      "Real-time battles",
      "Dozens of different endings",
      "Motoi Sakuraba's score"
    ],
    my_take: "",
    rating: null,
    music: { title: "Stab the Sword of Justice", by: "Motoi Sakuraba", note: "Battle theme", youtube: "icR3VBLxXWY" }
  },
  {
    id: "pokemon-yellow",
    title: "Pokémon Yellow",
    category: "game",
    year: 1998,
    made_by: "Game Freak / Nintendo",
    platform: "Game Boy",
    kicker: "Special Pikachu Edition",
    mark: "Y",
    colors: ["#f2c21b", "#3b2a06"],
    cover: null,
    summary:
      "A take on Red and Blue that follows the anime: Professor Oak hands you a Pikachu that won't stay in its Poké Ball, and the two of you set out across Kanto to become the Pokémon League champion.",
    highlights: [
      "Pikachu walking behind you and reacting when you talk to it",
      "Jessie, James and Meowth from the anime",
      "Getting Bulbasaur, Charmander and Squirtle along the way",
      "Eight gyms and the Elite Four"
    ],
    my_take: "",
    rating: null,
    music: { title: "Opening", by: "Junichi Masuda", note: "Intro", youtube: "-lNtNaoFVxw" }
  },
  {
    id: "castlevania-sotn",
    title: "Castlevania: Symphony of the Night",
    spine: "Symphony of the Night",
    category: "game",
    year: 1997,
    made_by: "Konami",
    platform: "PlayStation",
    kicker: "悪魔城ドラキュラX 月下の夜想曲",
    mark: "月",
    colors: ["#5a1f2e", "#0e0a14"],
    cover: "https://upload.wikimedia.org/wikipedia/en/c/cf/Castlevania_SOTN_PAL.jpg",
    summary:
      "Alucard, Dracula's son, wakes when his father's castle rises again and explores it room by room to find out who brought it back.",
    highlights: [
      "A huge castle that keeps opening up as you gain new powers",
      "The inverted castle",
      "Michiru Yamane's soundtrack and Ayami Kojima's art",
      "Weapons, spells and familiars to collect"
    ],
    my_take: "",
    rating: null,
    music: { title: "Dracula's Castle", by: "Michiru Yamane", note: "Castle theme", youtube: "cyWTgLf-piE" }
  },
  {
    id: "castlevania-cotm",
    title: "Castlevania: Circle of the Moon",
    spine: "Circle of the Moon",
    category: "game",
    year: 2001,
    made_by: "Konami",
    platform: "Game Boy Advance",
    kicker: "Circle of the Moon",
    mark: "CotM",
    colors: ["#3a3f8f", "#0c0d1c"],
    cover: "https://upload.wikimedia.org/wikipedia/en/c/c5/Castlevania_CotM_boxart.jpg",
    summary:
      "Vampire hunter Nathan Graves fights his way through Dracula's castle to rescue his mentor Morris Baldwin, with Morris's jealous son Hugh racing him to it.",
    highlights: [
      "The Dual Set-Up System: mixing magic cards dropped by enemies",
      "Hugh Baldwin as Nathan's rival",
      "A launch game for the Game Boy Advance"
    ],
    my_take: "",
    rating: null,
    music: { title: "Awake", note: "Music", youtube: "bgI58RrZbt8" }
  },
  {
    id: "wario-land",
    title: "Wario Land: Super Mario Land 3",
    spine: "Wario Land",
    category: "game",
    year: 1994,
    made_by: "Nintendo",
    platform: "Game Boy",
    kicker: "Wario Land",
    mark: "W",
    colors: ["#e3b521", "#3a1f4a"],
    cover: "https://upload.wikimedia.org/wikipedia/en/b/b8/Wario_Land_Super_Mario_Land_3_cover.png",
    summary:
      "Fresh from losing Mario's castle, Wario raids Kitchen Island to steal a golden statue of Princess Peach from Captain Syrup's Brown Sugar Pirates, so he can buy a castle of his own.",
    highlights: [
      "Wario's shoulder bash",
      "The Bull, Jet and Dragon hats",
      "Hunting coins and hidden treasures in every level",
      "Endings that change with how rich you finish"
    ],
    my_take: "",
    rating: null,
    music: { title: "Original soundtrack", note: "Soundtrack", youtube: "UPs1ei4oDSE" }
  },
  {
    id: "yoshis-island",
    title: "Super Mario World 2: Yoshi's Island",
    spine: "Yoshi's Island",
    category: "game",
    year: 1995,
    made_by: "Nintendo",
    platform: "Super Nintendo",
    kicker: "ヨッシーアイランド",
    mark: "YI",
    colors: ["#5fb84a", "#173016"],
    cover: "https://upload.wikimedia.org/wikipedia/en/9/9a/Yoshi%27s_Island_%28Super_Mario_World_2%29_box_art.jpg",
    summary:
      "Kamek ambushes the stork delivering newborn twins Mario and Luigi, and Baby Mario falls onto Yoshi's Island. A relay of Yoshis carries him across the island to rescue his brother.",
    highlights: [
      "The hand-drawn, crayon-and-pastel look",
      "Aiming and bouncing eggs off walls",
      "Racing to catch a crying Baby Mario before Kamek's minions grab him",
      "Koji Kondo's music"
    ],
    my_take: "",
    rating: null,
    music: { title: "Flower Garden", by: "Koji Kondo", note: "First stage", youtube: "DTpksvCC-hg" }
  },
  {
    id: "balloon-fight",
    title: "Balloon Fight",
    category: "game",
    year: 1985,
    made_by: "Nintendo",
    platform: "Famicom",
    kicker: "バルーンファイト",
    mark: "BF",
    colors: ["#2f8fd8", "#0e1a33"],
    cover: "https://upload.wikimedia.org/wikipedia/en/a/a8/BalloonFightnesboxart.jpg",
    summary:
      "Flap through the sky on a pair of balloons and pop the enemies' balloons by landing on them, while keeping clear of the giant fish waiting in the water below.",
    highlights: [
      "Balloon Trip, the endless scrolling mode",
      "Two players at once, helping or popping each other",
      "The fish that leaps up and swallows you",
      "Floaty flapping controls that take practice"
    ],
    my_take: "",
    rating: null,
    music: { title: "Original soundtrack", by: "Hirokazu Tanaka", note: "Soundtrack", youtube: "s4K8zkm4rGg" }
  },
  {
    id: "phantasy-star-online",
    title: "Phantasy Star Online",
    category: "game",
    year: 2000,
    made_by: "Sonic Team / Sega",
    platform: "Dreamcast",
    kicker: "ファンタシースターオンライン",
    mark: "PSO",
    colors: ["#2a8fb8", "#0c1a2a"],
    cover: "https://upload.wikimedia.org/wikipedia/en/d/d3/Phantasy_Star_Online_cover_art_jp.png",
    summary:
      "Colonists from a dying world arrive at the planet Ragol on the ship Pioneer 2, just as the base built by the first colony ship is wiped out by a huge explosion. You go down as a Hunter to find out what happened.",
    highlights: [
      "Online co-op on a console, years ahead of its time",
      "Hunting rare drops and feeding your Mag",
      "Forest, Caves, Mines and Ruins",
      "Chatting across languages with Word Select"
    ],
    my_take: "",
    rating: null,
    music: { title: "Pioneer 2", note: "HQ theme", youtube: "n8Q_m_H9hWk" }
  },
  {
    id: "sonic-adventure-2",
    title: "Sonic Adventure 2",
    category: "game",
    year: 2001,
    made_by: "Sonic Team USA / Sega",
    platform: "Dreamcast",
    kicker: "Sonic Adventure",
    mark: "SA2",
    colors: ["#2b59c3", "#120d22"],
    cover: "https://upload.wikimedia.org/wikipedia/en/9/99/Sonic_Adventure_2_cover.png",
    summary:
      "Dr. Eggman wakes Shadow the Hedgehog, and the story splits in two: Sonic, Tails and Knuckles on the Hero side, Shadow, Eggman and Rouge on the Dark side, until both meet for the final story.",
    highlights: [
      "City Escape and the runaway truck",
      "Sonic against Shadow",
      "Raising Chao in the Chao Garden",
      "Hero and Dark stories that tell both sides"
    ],
    my_take: "",
    rating: null,
    music: { title: "Escape from the City", by: "Ted Poley & Tony Harnell", note: "First stage", youtube: "Mn0AT9ZNBa8" }
  },
  {
    id: "marvel-vs-capcom",
    title: "Marvel vs. Capcom: Clash of Super Heroes",
    spine: "Marvel vs. Capcom",
    category: "game",
    year: 1999,
    made_by: "Capcom",
    platform: "PlayStation",
    kicker: "Clash of Super Heroes",
    mark: "MvC",
    colors: ["#c8262b", "#13204a"],
    cover: null,
    summary:
      "Capcom's fighters team up in pairs with Marvel's heroes and villains to stop Onslaught, a giant villain bent on remaking the world.",
    highlights: [
      "Two-on-two teams and the Variable Cross",
      "Mega Man, Strider Hiryu and Morrigan alongside Spider-Man, Wolverine and Venom",
      "Assist characters from all over Capcom and Marvel",
      "Onslaught, the screen-filling final boss"
    ],
    my_take: "",
    rating: null,
    music: { title: "Player Select", note: "Character select", youtube: "-IoMbRuszEg" }
  },
  {
    id: "pocket-fighter",
    title: "Pocket Fighter",
    category: "game",
    year: 1998,
    made_by: "Capcom",
    platform: "PlayStation",
    kicker: "ポケットファイター",
    mark: "PF",
    colors: ["#e0569a", "#2a1438"],
    cover: null,
    summary:
      "Pint-sized versions of Street Fighter and Darkstalkers characters brawl to collect the gems that power up their special moves.",
    highlights: [
      "Tiny Ryu, Chun-Li, Sakura, Morrigan, Felicia and friends",
      "Collecting gems to level up your moves",
      "Flash Combos that put fighters in silly costumes",
      "Cameos from all over Capcom's games"
    ],
    my_take: "",
    rating: null,
    music: { title: "Player Select", note: "Character select", youtube: "CJepKAvoPrI" }
  },
  {
    id: "resident-evil-2",
    title: "Resident Evil 2",
    category: "game",
    year: 1998,
    made_by: "Capcom",
    platform: "PlayStation",
    kicker: "バイオハザード2",
    mark: "RE2",
    colors: ["#8a1c1c", "#120c0c"],
    cover: "https://upload.wikimedia.org/wikipedia/en/4/40/NTSC_Resident_Evil_2_Cover.png",
    summary:
      "Rookie cop Leon S. Kennedy and Claire Redfield, searching for her brother, arrive in Raccoon City as zombies overrun it, and have to escape through the police station and the Umbrella lab beneath it.",
    highlights: [
      "Two discs, Leon and Claire, each with A and B scenarios",
      "The Raccoon City police station",
      "Mr. X stalking you in the B scenario",
      "William Birkin's mutations"
    ],
    my_take: "",
    rating: null,
    music: { title: "Secure Place", note: "Save room theme", youtube: "53aDI5K49F4" }
  },
  {
    id: "silent-hill",
    title: "Silent Hill",
    category: "game",
    year: 1999,
    made_by: "Team Silent / Konami",
    platform: "PlayStation",
    kicker: "サイレントヒル",
    mark: "SH",
    colors: ["#6b6b66", "#141413"],
    cover: "https://upload.wikimedia.org/wikipedia/en/9/96/Silent_Hill_video_game_cover.png",
    summary:
      "After a car crash, Harry Mason searches the fog-bound town of Silent Hill for his daughter Cheryl, while the town keeps sliding into a nightmarish Otherworld.",
    highlights: [
      "Fog and darkness that hide what's coming",
      "The radio that crackles when monsters are near",
      "Akira Yamaoka's soundtrack",
      "Several endings depending on what you do"
    ],
    my_take: "",
    rating: null,
    music: { title: "Silent Hill", by: "Akira Yamaoka", note: "Main theme", youtube: "mdqNshgDwtQ" }
  },
  {
    id: "mega-man-x",
    title: "Mega Man X",
    category: "game",
    year: 1993,
    made_by: "Capcom",
    platform: "Super Nintendo",
    kicker: "ロックマンX",
    mark: "X",
    colors: ["#2f6fe0", "#0e1630"],
    cover: "https://upload.wikimedia.org/wikipedia/en/f/f1/Mega_Man_X_Coverart.png",
    summary:
      "A century after the original Mega Man, the android X and his partner Zero fight Sigma, a commander whose Mavericks have turned against humanity.",
    highlights: [
      "The opening highway stage and the fight with Vile",
      "Dashing and wall-jumping",
      "Armor upgrades hidden in capsules across the stages",
      "Picking the order of eight Maverick bosses"
    ],
    my_take: "",
    rating: null,
    music: { title: "Central Highway", note: "Opening stage", youtube: "8F2jf0NRl2Y" }
  },
  {
    id: "mega-man-x4",
    title: "Mega Man X4",
    category: "game",
    year: 1997,
    made_by: "Capcom",
    platform: "PlayStation",
    kicker: "ロックマンX4",
    mark: "X4",
    colors: ["#3d7bd9", "#2a0f14"],
    cover: "https://upload.wikimedia.org/wikipedia/en/b/bf/Mega_Man_X4_PSX.jpg",
    summary:
      "The Maverick Hunters clash with the Repliforce army after a floating city is destroyed, and the story can be played from X's or Zero's side.",
    highlights: [
      "Playing as Zero with his saber for the first time",
      "Anime cutscenes",
      "Zero and Iris's story",
      "The Sky Lagoon opening stage"
    ],
    my_take: "",
    rating: null,
    music: { title: "Intro Stage (X)", by: "Toshihiko Horiyama", note: "Opening stage", youtube: "vblaTqrLEdI" }
  },
  {
    id: "mega-man-x5",
    title: "Mega Man X5",
    category: "game",
    year: 2000,
    made_by: "Capcom",
    platform: "PlayStation",
    kicker: "ロックマンX5",
    mark: "X5",
    colors: ["#c23a3a", "#101a33"],
    cover: "https://upload.wikimedia.org/wikipedia/en/8/8d/Mmx5box.jpg",
    summary:
      "Sigma spreads a virus and sends the space colony Eurasia falling toward Earth, giving X and Zero a few hours to stop the crash.",
    highlights: [
      "A countdown to the colony crash",
      "Choosing X or Zero at the start",
      "The showdown between X and Zero",
      "Endings that change with how the crisis goes"
    ],
    my_take: "",
    rating: null,
    music: { title: "X vs Zero", note: "Boss theme", youtube: "C3qYAvmiKRs" }
  },
  {
    id: "mega-man-legends",
    title: "Mega Man Legends",
    category: "game",
    year: 1997,
    made_by: "Capcom",
    platform: "PlayStation",
    kicker: "ロックマンDASH",
    mark: "MML",
    colors: ["#3a8fd6", "#1e2b1a"],
    cover: "https://upload.wikimedia.org/wikipedia/en/3/3d/MMLegendsBox.jpg",
    summary:
      "Digger Mega Man Volnutt and his friends crash-land on Kattelox Island, where they explore underground ruins while the Bonne family of sky pirates hunts the same treasure.",
    highlights: [
      "Mega Man in full 3D for the first time",
      "Exploring the ruins under Kattelox Island",
      "Tron Bonne and her Servbots",
      "Building new weapons with Roll"
    ],
    my_take: "",
    rating: null,
    music: { title: "Apple Market", by: "Makoto Tomozawa", note: "Town theme", youtube: "8ldcIXS-MHo" }
  },
  {
    id: "mega-man-legends-2",
    title: "Mega Man Legends 2",
    spine: "MM Legends 2",
    category: "game",
    year: 2000,
    made_by: "Capcom",
    platform: "PlayStation",
    kicker: "ロックマンDASH2",
    mark: "ML2",
    colors: ["#2f7fc9", "#2a1a10"],
    cover: "https://upload.wikimedia.org/wikipedia/en/d/d9/MMLegends2Box.jpg",
    summary:
      "Mega Man Volnutt sets out on Roll's grandfather's airship to find the Mother Lode, a legendary treasure everyone in the world is chasing.",
    highlights: [
      "Flying to new islands on the Sulphur-Bottom airship",
      "Searching for Roll's missing parents",
      "The Bonnes back as rivals and reluctant allies",
      "Bigger ruins and tougher Reaverbots"
    ],
    my_take: "",
    rating: null,
    music: { title: "Title Theme", by: "Makoto Tomozawa", note: "Title screen", youtube: "tqx5JVJ5J7M" }
  },
  {
    id: "tron-bonne",
    title: "The Misadventures of Tron Bonne",
    spine: "Tron Bonne",
    category: "game",
    year: 1999,
    made_by: "Capcom",
    platform: "PlayStation",
    kicker: "トロンにコブン",
    mark: "TB",
    colors: ["#e0569a", "#2b1d14"],
    cover: "https://upload.wikimedia.org/wikipedia/en/c/c3/Misadvbox.jpg",
    summary:
      "Before Mega Man Legends 2, Tron Bonne leads her Servbots on heists and puzzle jobs to pay off her family's debt and rescue her brother Teisel.",
    highlights: [
      "Tron Bonne as the star",
      "Ordering around 40 Servbots, each with its own name",
      "Robbing banks and towns in her Gustaff mech",
      "Training and punishing Servbots between missions"
    ],
    my_take: "",
    rating: null,
    music: { title: "Tron's Room", by: "Toshihiko Horiyama", note: "Home base theme", youtube: "O_RR36j-0fI" }
  },
  {
    id: "super-mario-rpg",
    title: "Super Mario RPG: Legend of the Seven Stars",
    category: "game",
    year: 1996,
    made_by: "Square / Nintendo",
    platform: "Super Nintendo",
    kicker: "スーパーマリオRPG",
    mark: "RPG",
    colors: ["#d8392b", "#1d2a5c"],
    cover: "https://upload.wikimedia.org/wikipedia/en/8/89/SuperMarioRPGSNESCoverArtUS.jpg",
    summary:
      "When a giant sword crashes into Bowser's Keep, Mario teams up with Mallow, Geno, Peach and even Bowser to recover the seven Star Pieces.",
    highlights: [
      "Timed button presses in battle",
      "Geno and Mallow",
      "Bowser joining the party",
      "Yoko Shimomura's soundtrack"
    ],
    my_take: "",
    rating: null,
    music: { title: "Forest Maze", by: "Yoko Shimomura", note: "Dungeon theme", youtube: "vkailb3xcTI" }
  },
  {
    id: "xenogears",
    title: "Xenogears",
    category: "game",
    year: 1998,
    made_by: "Square, directed by Tetsuya Takahashi",
    platform: "PlayStation",
    kicker: "ゼノギアス",
    mark: "XG",
    colors: ["#6e4a2e", "#121823"],
    cover: "https://upload.wikimedia.org/wikipedia/en/6/6f/Xenogears_box.jpg",
    summary:
      "After his village is destroyed in a mech battle, Fei Fong Wong is pulled into a war between nations, a church and a hidden ruler, and into the mystery of his own past.",
    highlights: [
      "Piloting giant Gears in battle",
      "Combo-based martial arts fighting",
      "A story about memory, faith and identity",
      "Yasunori Mitsuda's soundtrack"
    ],
    my_take: "",
    rating: null,
    music: { title: "Small Two of Pieces", by: "Joanne Hogg, music by Yasunori Mitsuda", note: "Ending song", youtube: "W59lppC_kXY" }
  },
  {
    id: "legend-of-legaia",
    title: "Legend of Legaia",
    category: "game",
    year: 1998,
    made_by: "Prokion / Sony Computer Entertainment",
    platform: "PlayStation",
    kicker: "レガイア伝説",
    mark: "LL",
    colors: ["#3f8f5a", "#20152e"],
    cover: "https://upload.wikimedia.org/wikipedia/en/3/3f/Legend_of_Legaia_cover.jpg",
    summary:
      "A deadly Mist has turned the world's Seru against humanity, and Vahn of Rim Elm sets out to revive the Genesis Trees that can push it back.",
    highlights: [
      "The Tactical Arts system of entering button combos",
      "Learning Arts and Super Arts",
      "Absorbing Seru to cast magic",
      "Fishing and the Muscle Dome"
    ],
    my_take: "",
    rating: null,
    music: { title: "Rim Elm", by: "Michiru Ōshima", note: "Hometown theme", youtube: "nQ74nG-SWqc" }
  },
  {
    id: "chrono-trigger",
    title: "Chrono Trigger",
    category: "game",
    year: 1995,
    made_by: "Square",
    platform: "Super Nintendo",
    kicker: "クロノ・トリガー",
    mark: "CT",
    colors: ["#2f5fc4", "#2a1408"],
    cover: "https://upload.wikimedia.org/wikipedia/en/a/a7/Chrono_Trigger.jpg",
    summary:
      "A science-fair teleporter sends Crono and his friends through time, where they learn the world will be destroyed in 1999 by Lavos and set out to change history.",
    highlights: [
      "Traveling between prehistory, the Middle Ages and the far future",
      "Combo Techs that join two or three characters' attacks",
      "Akira Toriyama's character designs",
      "Many endings, and New Game+"
    ],
    my_take: "",
    rating: null,
    music: { title: "Chrono Trigger", by: "Yasunori Mitsuda", note: "Main theme", youtube: "-1LDIPBWjtU" }
  },
  {
    id: "chrono-cross",
    title: "Chrono Cross",
    category: "game",
    year: 1999,
    made_by: "Square, directed by Masato Kato",
    platform: "PlayStation",
    kicker: "クロノ・クロス",
    mark: "CC",
    colors: ["#2a9aa8", "#2b0f24"],
    cover: "https://upload.wikimedia.org/wikipedia/en/9/9a/Chronocrossbox.jpg",
    summary:
      "Serge, a teenager from the island of El Nido, slips into a parallel world where he drowned ten years earlier, and is drawn into a mystery tied to the events of Chrono Trigger.",
    highlights: [
      "Moving between two parallel worlds",
      "More than 40 recruitable characters",
      "Kid and the Frozen Flame",
      "Yasunori Mitsuda's soundtrack"
    ],
    my_take: "",
    rating: null,
    music: { title: "Scars of Time", by: "Yasunori Mitsuda", note: "Opening theme", youtube: "40BZyMdDG4s" }
  },
  {
    id: "final-fantasy-9",
    title: "Final Fantasy IX",
    category: "game",
    year: 2000,
    made_by: "Square",
    platform: "PlayStation",
    kicker: "ファイナルファンタジーIX",
    mark: "IX",
    colors: ["#c9a24a", "#1b2140"],
    cover: "https://upload.wikimedia.org/wikipedia/en/5/51/Ffixbox.jpg",
    summary:
      "Zidane, a thief in a theater troupe, sets out to kidnap Princess Garnet of Alexandria, only to find she wants to escape, and the two are pulled into a war across the Mist Continent.",
    highlights: [
      "Vivi the black mage and his questions about being alive",
      "A return to the series' medieval fantasy roots",
      "Active Time Events showing what others are doing",
      "Tetra Master and the Chocobo Hot and Cold side games"
    ],
    my_take: "",
    rating: null,
    music: { title: "Melodies of Life", by: "Emiko Shiratori, music by Nobuo Uematsu", note: "Theme song", youtube: "DW4C4RVmN9s" }
  },
  {
    id: "final-fantasy-tactics",
    title: "Final Fantasy Tactics",
    spine: "FF Tactics",
    category: "game",
    year: 1997,
    made_by: "Square, directed by Yasumi Matsuno",
    platform: "PlayStation",
    kicker: "ファイナルファンタジータクティクス",
    mark: "FFT",
    colors: ["#9a7b4f", "#24140e"],
    cover: "https://upload.wikimedia.org/wikipedia/en/4/4b/Fftbox.jpg",
    summary:
      "During a war of succession in the kingdom of Ivalice, young noble Ramza Beoulve uncovers a conspiracy between the nobility and the church, and history forgets him for fighting it.",
    highlights: [
      "Grid-based tactical battles on isometric maps",
      "The job system, mixing abilities from different classes",
      "Ramza and Delita's friendship turned rivalry",
      "Hitoshi Sakimoto and Masaharu Iwata's soundtrack"
    ],
    my_take: "",
    rating: null,
    music: { title: "Antipyretic", by: "Hitoshi Sakimoto", note: "Battle theme", youtube: "pZXW8haxNoM" }
  },
  {
    id: "final-fantasy-8",
    title: "Final Fantasy VIII",
    category: "game",
    year: 1999,
    made_by: "Square, directed by Yoshinori Kitase",
    platform: "PlayStation",
    kicker: "ファイナルファンタジーVIII",
    mark: "VIII",
    colors: ["#3c5a8a", "#140f1c"],
    cover: "https://upload.wikimedia.org/wikipedia/en/5/5d/Final_Fantasy_8_ntsc-front.jpg",
    summary:
      "Squall Leonhart, a cadet at the mercenary academy Balamb Garden, is drawn into a war against the sorceress Edea, while falling for the resistance fighter Rinoa.",
    highlights: [
      "Squall and Rinoa's love story",
      "Junctioning magic and Guardian Forces to your stats",
      "The card game Triple Triad",
      "Laguna's dream sequences"
    ],
    my_take: "",
    rating: null,
    music: { title: "Eyes on Me", by: "Faye Wong, music by Nobuo Uematsu", note: "Theme song", youtube: "KDGMU6sdVBE" }
  },
  {
    id: "final-fantasy-6",
    title: "Final Fantasy VI",
    category: "game",
    year: 1994,
    made_by: "Square",
    platform: "Super Nintendo",
    kicker: "ファイナルファンタジーVI",
    mark: "VI",
    colors: ["#8a2f3a", "#16131f"],
    cover: "https://upload.wikimedia.org/wikipedia/en/0/05/Final_Fantasy_VI.jpg",
    summary:
      "Terra, a young woman born with the power of magic, escapes the Gestahlian Empire and joins the Returners, a rebellion trying to stop the Empire and the jester Kefka. It first came out in North America as Final Fantasy III.",
    highlights: [
      "A large cast where everyone gets a turn as the lead",
      "Kefka, one of the great RPG villains",
      "The opera scene with Celes",
      "The World of Ruin in the second half"
    ],
    my_take: "",
    rating: null,
    music: { title: "Terra's Theme", by: "Nobuo Uematsu", note: "Overworld theme", youtube: "PiI7rDqv9FQ" }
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
  },
  {
    id: "power-stone",
    title: "Power Stone",
    category: "anime",
    year: 1999,
    made_by: "Studio Pierrot, from Capcom's game",
    platform: "TV anime",
    kicker: "パワーストーン",
    mark: "PS",
    colors: ["#d9452b", "#1a1430"],
    cover: "https://upload.wikimedia.org/wikipedia/en/9/9a/PS_ADV_Films_DVD_cover_V1.jpg",
    summary:
      "In the 19th century, the pilot Edward Falcon sets out to find the magical Power Stones and his missing father, with the fate of the world riding on who gathers the stones first.",
    highlights: [
      "Power Fusion transformations when a fighter holds the stones",
      "Falcon, Ryoma and Rouge from Capcom's fighting game",
      "A globe-trotting 19th-century adventure"
    ],
    my_take: "",
    rating: null,
    music: { title: "Rise in My Heart", by: "Aya & Chika from D&D", note: "Opening", youtube: "WB_ZU1T57JQ" }
  },
  {
    id: "grander-musashi",
    title: "Grander Musashi",
    category: "anime",
    year: "1997–1998",
    made_by: "Nippon Animation",
    platform: "TV anime",
    kicker: "グランダー武蔵",
    mark: "武",
    colors: ["#2f7fb0", "#0c1b28"],
    cover: null,
    summary:
      "Musashi Hokuto, a boy who lives for lure fishing, takes on rival anglers in high-stakes fishing battles while chasing a legendary giant fish called a Grander.",
    highlights: [
      "Fishing duels staged like fighting-anime showdowns",
      "Musashi's lures and casting techniques",
      "Two seasons: Grander Musashi and Grander Musashi RV"
    ],
    my_take: "",
    rating: null,
    music: { title: "Chase the Wind", by: "COA", note: "RV opening", youtube: "MTxloDT4jKg" }
  },
  {
    id: "cooking-master-boy",
    title: "Cooking Master Boy",
    category: "anime",
    year: "1997–1998",
    made_by: "Nippon Animation, from Etsushi Ogawa's manga",
    platform: "TV anime",
    kicker: "中華一番!",
    mark: "中",
    colors: ["#d23a2a", "#2a120c"],
    cover: "https://upload.wikimedia.org/wikipedia/en/2/27/Ch%C5%ABka_Ichiban%21_japanese_manga_vol_1_cover.jpg",
    summary:
      "Mao, a gifted young cook in 19th-century China, travels the country to become a Special Grade Chef, winning over rivals and judges one over-the-top dish at a time.",
    highlights: [
      "Cooking battles judged like duels",
      "Dishes that glow, explode and make judges see visions",
      "Mao with Mei Li and Shirō on the road"
    ],
    my_take: "",
    rating: null,
    music: { title: "Sora", by: "Maki Ohguro", note: "Opening 1", youtube: "z3HKox9Ai0Q" }
  },
  {
    id: "youre-under-arrest",
    title: "You're Under Arrest",
    category: "anime",
    year: "1996–1997",
    made_by: "Studio Deen, from Kōsuke Fujishima's manga",
    platform: "TV anime",
    kicker: "逮捕しちゃうぞ",
    mark: "逮",
    colors: ["#2a5fb0", "#10162a"],
    cover: "https://upload.wikimedia.org/wikipedia/en/c/c9/You%27re_Under_Arrest_%28manga%29_vol_1.png",
    summary:
      "Natsumi Tsujimoto and Miyuki Kobayakawa are partner traffic officers at Tokyo's Bokuto police station, dealing with speeders, oddballs and each other in a mostly episodic police comedy.",
    highlights: [
      "Miyuki's souped-up mini patrol car",
      "Natsumi's brute strength against Miyuki's driving skill",
      "The rest of the Bokuto station crew"
    ],
    my_take: "",
    rating: null,
    music: { title: "Boku de Aru Tame ni", note: "Opening 1", youtube: "zb2j_PQYM6c" }
  },
  {
    id: "ah-my-goddess",
    title: "Ah! My Goddess",
    category: "anime",
    year: 2005,
    made_by: "AIC, from Kōsuke Fujishima's manga",
    platform: "TV anime",
    kicker: "ああっ女神さまっ",
    mark: "女",
    colors: ["#5b8fd6", "#161a33"],
    cover: "https://upload.wikimedia.org/wikipedia/en/5/5c/Oh_My_Goddess_Manga_cover.jpg",
    summary:
      "College student Keiichi Morisato dials a wrong number and reaches the Goddess Help Line. The goddess Belldandy appears to grant him one wish, and he wishes she would stay with him forever.",
    highlights: [
      "Belldandy and her sisters Urd and Skuld",
      "Keiichi and the Motor Club",
      "Gentle romantic comedy with a little divine chaos"
    ],
    my_take: "",
    rating: null,
    music: { title: "Open Your Mind", by: "Yoko Ishida", note: "Opening", youtube: "TZjCVufmctQ" }
  },
  {
    id: "yaiba",
    title: "Yaiba",
    category: "anime",
    year: "1993–1994",
    made_by: "Pastel, from Gosho Aoyama's manga",
    platform: "TV anime",
    kicker: "剣勇伝説YAIBA",
    mark: "刃",
    colors: ["#c9a227", "#1a1712"],
    cover: "https://upload.wikimedia.org/wikipedia/en/9/90/Yaiba.jpg",
    summary:
      "Yaiba Kurogane, a wild kid raised in the jungle by his samurai father, arrives in Japan and gets pulled into a sword-fighting feud with Onimaru, a rival who turns into a demon with a legendary blade.",
    highlights: [
      "Gosho Aoyama's big hit before Detective Conan",
      "The Raijin and Fūjin swords",
      "Yaiba against Onimaru",
      "Goofy energy with real sword fights"
    ],
    my_take: "",
    rating: null,
    music: { title: "Yūki ga Areba", by: "Kabuki Rocks", note: "Opening", youtube: "0klpVJZiyOI" }
  },
  {
    id: "time-travel-tondekeman",
    title: "Time Travel Tondekeman",
    category: "anime",
    year: "1989–1990",
    made_by: "Ashi Productions",
    platform: "TV anime",
    kicker: "トンデケマン",
    mark: "時",
    colors: ["#2fa58f", "#13202a"],
    cover: "https://upload.wikimedia.org/wikipedia/en/6/69/TimeQuestDVDCover.jpg",
    summary:
      "Soccer fan Hayato and his friend Yumi visit Dr. Leonard's lab and accidentally switch on Tondekeman, a wisecracking kettle-shaped time machine that flings them centuries into the past.",
    highlights: [
      "Tondekeman, the talking kettle",
      "A different stop in history every episode",
      "Hayato and Yumi trying to get home"
    ],
    my_take: "",
    rating: null,
    music: { title: "Yume Mireba Time Machine", by: "Jag-Toy", note: "Opening", youtube: "N_l3rXdL_0g" }
  },
  {
    id: "bubu-chacha",
    title: "Bubu Chacha",
    category: "anime",
    year: 1999,
    made_by: "Daume",
    platform: "TV anime",
    kicker: "ぶぶチャチャ",
    mark: "ぶ",
    colors: ["#e8b923", "#2a2210"],
    cover: null,
    summary:
      "When Randy's dog Chacha dies saving him from a car, Chacha's spirit comes back inside a yellow toy car, and the two keep having small adventures around Greenhill Town.",
    highlights: [
      "Chacha the talking yellow car",
      "Randy and his friends growing up a little each episode",
      "Gentle stories with a lesson at the end"
    ],
    my_take: "",
    rating: null,
    music: { title: "Bubu Chacha Shikatanai?", by: "Makorin & Pythagoras", note: "Opening", youtube: "p26yH6gs8-U" }
  },
  {
    id: "akazukin-chacha",
    title: "Akazukin Chacha",
    category: "anime",
    year: "1994–1995",
    made_by: "Studio Gallop, from Min Ayahana's manga",
    platform: "TV anime",
    kicker: "赤ずきんチャチャ",
    mark: "赤",
    colors: ["#d6405a", "#241226"],
    cover: "https://upload.wikimedia.org/wikipedia/en/6/68/Akazukin_vol1.jpg",
    summary:
      "Chacha, a clumsy apprentice witch in a red hood, lives on Mochi-mochi Mountain with her teacher Seravy, and her spells usually go hilariously wrong until her friends really need them.",
    highlights: [
      "Spells that backfire on Japanese wordplay",
      "Riiya the werewolf boy and Shiine the wizard",
      "Chacha transforming into the Magical Princess"
    ],
    my_take: "",
    rating: null,
    music: { title: "Kimi-iro Omoi", note: "Opening", youtube: "nNpBmoUBUHY" }
  },
  {
    id: "voltes-v",
    title: "Voltes V",
    category: "anime",
    year: "1977–1978",
    made_by: "Nippon Sunrise and Toei",
    platform: "TV anime",
    kicker: "超電磁マシーン ボルテスV",
    mark: "V",
    colors: ["#2b5fc2", "#1a1020"],
    cover: "https://upload.wikimedia.org/wikipedia/en/e/ee/Voltus_title.png",
    summary:
      "Three brothers and two friends pilot five machines that combine into the giant robot Voltes V to defend Earth from the horned Boazanian Empire, while the brothers search for their lost father.",
    highlights: [
      "\"Let's volt in!\" and the five-machine combination",
      "Prince Heinel and the Boazanian Empire",
      "The Tenkūken sword and its V-shaped finishing slash",
      "A big part of growing up in the Philippines"
    ],
    my_take: "",
    rating: null,
    music: { title: "Voltes V no Uta", by: "Mitsuko Horie, Koorogi '73 & Columbia Yurikago-kai", note: "Opening", youtube: "mr-yL98IlVY" }
  },
  {
    id: "mazinger-z",
    title: "Mazinger Z",
    category: "anime",
    year: "1972–1974",
    made_by: "Toei Animation, from Go Nagai's manga",
    platform: "TV anime",
    kicker: "マジンガーZ",
    mark: "Z",
    colors: ["#2d3e8f", "#120f1a"],
    cover: "https://upload.wikimedia.org/wikipedia/en/0/06/Mazinger_Z_manga_vol_1.png",
    summary:
      "Kōji Kabuto inherits Mazinger Z, a giant robot his grandfather built from the super-alloy Japanium, and pilots it against Dr. Hell's army of mechanical beasts.",
    highlights: [
      "Rocket Punch and Breast Fire",
      "Baron Ashura and Dr. Hell",
      "Sayaka and her robot Aphrodite A",
      "The show that started the piloted giant robot genre"
    ],
    my_take: "",
    rating: null,
    music: { title: "Mazinger Z", by: "Ichiro Mizuki", note: "Opening", youtube: "SsRbI5uDGYE" }
  },
  {
    id: "daimos",
    title: "Daimos",
    category: "anime",
    year: "1978–1979",
    made_by: "Nippon Sunrise and Toei",
    platform: "TV anime",
    kicker: "闘将ダイモス",
    mark: "闘",
    colors: ["#c4302b", "#14121f"],
    cover: "https://upload.wikimedia.org/wikipedia/en/e/e0/Daimos_title.png",
    summary:
      "Kazuya Ryūzaki pilots Daimos, a giant robot that fights with martial arts, against the Baam aliens who blame Earth for their leader's murder, and falls for Erika, a woman from the enemy side.",
    highlights: [
      "Kazuya and Erika, a romance across the war",
      "A robot that fights with karate",
      "Richter, Erika's brother and Baam's commander",
      "The last of Tadao Nagahama's romance robot trilogy"
    ],
    my_take: "",
    rating: null,
    music: { title: "Tate! Tōshō Daimos", by: "Isao Sasaki", note: "Opening", youtube: "zQgVxUCO4RA" }
  },
  {
    id: "dragon-ball-z",
    title: "Dragon Ball Z",
    category: "anime",
    year: "1989–1996",
    made_by: "Toei Animation, from Akira Toriyama's manga",
    platform: "TV anime",
    kicker: "ドラゴンボールZ",
    mark: "Z",
    colors: ["#f08a24", "#1a1230"],
    cover: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Dragon_Ball_Z_logo.svg",
    summary:
      "Goku learns he is a Saiyan, an alien warrior, and he, his son Gohan and their friends face ever-stronger threats, from Vegeta and Frieza to Cell and Majin Buu.",
    highlights: [
      "Goku going Super Saiyan on Namek",
      "Vegeta, from villain to rival to ally",
      "The Cell Games and Gohan's moment",
      "Episodes-long power-ups and beam clashes"
    ],
    my_take: "",
    rating: null,
    music: { title: "Cha-La Head-Cha-La", by: "Hironobu Kageyama", note: "Opening", youtube: "qQmTdijhjD4" }
  },
  {
    id: "mighty-morphin-power-rangers",
    title: "Mighty Morphin Power Rangers",
    category: "tv",
    year: "1993–1996",
    made_by: "Saban Entertainment, adapted from Toei's Super Sentai",
    platform: "Live-action TV",
    kicker: "Power Rangers",
    mark: "MM",
    colors: ["#d62f2f", "#141422"],
    cover: "https://upload.wikimedia.org/wikipedia/en/c/cc/Mighty_Morphin_Power_Rangers_logo.png",
    summary:
      "The wise Zordon recruits five teenagers with attitude to become the Power Rangers and defend Angel Grove from the space witch Rita Repulsa and her monsters.",
    highlights: [
      "\"It's morphin' time!\"",
      "Zordon and Alpha 5 in the Command Center",
      "Tommy, the Green Ranger",
      "Zords combining into the Megazord"
    ],
    my_take: "",
    rating: null,
    music: { title: "Go Go Power Rangers", by: "Ron Wasserman", note: "Theme song", youtube: "nHalaFUqnTI" }
  },
  {
    id: "freaky-friday",
    title: "Freaky Friday",
    category: "movie",
    year: 2003,
    made_by: "Walt Disney Pictures, directed by Mark Waters",
    platform: "Film",
    kicker: "Freaky Friday",
    mark: "FF",
    colors: ["#e0457b", "#1c1230"],
    cover: "https://upload.wikimedia.org/wikipedia/en/9/98/Freaky_Friday_%282003_film%29.png",
    summary:
      "Overworked therapist Tess Coleman and her rebellious teenage daughter Anna wake up in each other's bodies after a fortune-cookie curse, days before Tess's wedding.",
    highlights: [
      "Jamie Lee Curtis playing a teenager stuck in her mom's body",
      "Lindsay Lohan as Anna",
      "Anna's band Pink Slip and the big gig",
      "Chad Michael Murray as Jake"
    ],
    my_take: "",
    rating: null,
    music: { title: "Ultimate", by: "Lindsay Lohan", note: "Soundtrack", youtube: "VCq15AK0_rg" }
  },
  {
    id: "click",
    title: "Click",
    category: "movie",
    year: 2006,
    made_by: "Columbia Pictures and Happy Madison, directed by Frank Coraci",
    platform: "Film",
    kicker: "Adam Sandler",
    mark: "C",
    colors: ["#2b6fd1", "#0f1524"],
    cover: "https://upload.wikimedia.org/wikipedia/en/b/bd/Click_film.jpg",
    summary:
      "Overworked architect Michael Newman gets a universal remote that lets him pause, mute and fast-forward his own life, until it starts skipping ahead on its own.",
    highlights: [
      "Adam Sandler as Michael",
      "Christopher Walken as Morty, the strange inventor",
      "Henry Winkler as Michael's dad",
      "A comedy that turns into a story about family"
    ],
    my_take: "",
    rating: null,
    music: { title: "The Hospital", by: "Rupert Gregson-Williams", note: "Score", youtube: "-vhibYrSI-I" }
  },
  {
    id: "breaking-bad",
    title: "Breaking Bad",
    category: "tv",
    year: "2008–2013",
    made_by: "Created by Vince Gilligan",
    platform: "AMC",
    kicker: "Vince Gilligan",
    mark: "BrBa",
    colors: ["#3f8a3a", "#13180f"],
    cover: "https://upload.wikimedia.org/wikipedia/en/6/61/BreakingBadS1DVD.jpg",
    summary:
      "Walter White, a high-school chemistry teacher with terminal cancer, starts cooking meth with his former student Jesse Pinkman to provide for his family, and slowly becomes the drug lord Heisenberg.",
    highlights: [
      "Bryan Cranston as Walter White",
      "Aaron Paul as Jesse Pinkman",
      "Gus Fring and Los Pollos Hermanos",
      "Hank's hunt for Heisenberg"
    ],
    my_take: "",
    rating: null,
    music: { title: "Main Title Theme", by: "Dave Porter", note: "Theme song", youtube: "ilfYnhXD-bE" }
  },
  {
    id: "game-of-thrones",
    title: "Game of Thrones",
    category: "tv",
    year: "2011–2019",
    made_by: "David Benioff and D. B. Weiss, from George R. R. Martin's novels",
    platform: "HBO",
    kicker: "A Song of Ice and Fire",
    mark: "GoT",
    colors: ["#8a6a2e", "#101216"],
    cover: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Game_of_thrones_HBO_logo.png",
    summary:
      "Noble houses fight for the Iron Throne of the Seven Kingdoms, while in the far north an ancient threat rises beyond the Wall and in the east Daenerys Targaryen raises dragons.",
    highlights: [
      "The Starks, Lannisters and Targaryens",
      "Tyrion Lannister",
      "Daenerys and her dragons",
      "The Night's Watch and the White Walkers"
    ],
    my_take: "",
    rating: null,
    music: { title: "Main Title", by: "Ramin Djawadi", note: "Opening credits", youtube: "s7L2PVdrb_8" }
  },
  {
    id: "the-office",
    title: "The Office",
    category: "tv",
    year: "2005–2013",
    made_by: "Developed by Greg Daniels, from the British series by Ricky Gervais and Stephen Merchant",
    platform: "NBC",
    kicker: "Dunder Mifflin",
    mark: "TO",
    colors: ["#5a6f86", "#15181c"],
    cover: "https://upload.wikimedia.org/wikipedia/en/b/b6/TheOfficeUSSeason1Cover.jpg",
    summary:
      "A documentary crew follows the employees of the Dunder Mifflin paper company's Scranton branch and their well-meaning but clueless regional manager, Michael Scott.",
    highlights: [
      "Steve Carell as Michael Scott",
      "Jim's pranks on Dwight",
      "Jim and Pam's slow-burn romance",
      "Looks to the camera"
    ],
    my_take: "",
    rating: null,
    music: { title: "The Office Theme", by: "Jay Ferguson", note: "Theme song", youtube: "0T-if-Vj2Xs" }
  },
  {
    id: "friends",
    title: "Friends",
    category: "tv",
    year: "1994–2004",
    made_by: "Created by David Crane and Marta Kauffman",
    platform: "NBC",
    kicker: "Central Perk",
    mark: "F",
    colors: ["#7a4a8a", "#1a1420"],
    cover: "https://upload.wikimedia.org/wikipedia/en/1/1c/Friends_Season_1_DVD.jpg",
    summary:
      "Six friends in their twenties, Rachel, Monica, Phoebe, Joey, Chandler and Ross, navigate work, dating and life in Manhattan, mostly from the couch at Central Perk.",
    highlights: [
      "Ross and Rachel",
      "Joey and Chandler as roommates",
      "Phoebe's songs, like \"Smelly Cat\"",
      "The orange couch at Central Perk"
    ],
    my_take: "",
    rating: null,
    music: { title: "I'll Be There for You", by: "The Rembrandts", note: "Theme song", youtube: "S8PNXgLhkT0" }
  },
  {
    id: "the-jetsons",
    title: "The Jetsons",
    category: "tv",
    year: "1962–1987",
    made_by: "Hanna-Barbera, created by William Hanna and Joseph Barbera",
    platform: "Animated TV",
    kicker: "Hanna-Barbera",
    mark: "J",
    colors: ["#3aa6c9", "#142033"],
    cover: "https://upload.wikimedia.org/wikipedia/commons/8/8f/The_Jetsons_%28television_series_logo%29.svg",
    summary:
      "George Jetson commutes by flying car to his job at Spacely Space Sprockets, and comes home to his family in a sky-high apartment full of push-button gadgets.",
    highlights: [
      "Rosie the robot maid",
      "Astro the dog",
      "\"Jane, stop this crazy thing!\"",
      "Mr. Spacely firing George"
    ],
    my_take: "",
    rating: null,
    music: { title: "The Jetsons Theme", by: "Hoyt Curtin", note: "Theme song", youtube: "tTq6Tofmo7E" }
  },
  {
    id: "samurai-jack",
    title: "Samurai Jack",
    category: "tv",
    year: "2001–2017",
    made_by: "Created by Genndy Tartakovsky",
    platform: "Cartoon Network",
    kicker: "Genndy Tartakovsky",
    mark: "SJ",
    colors: ["#c8432f", "#14100e"],
    cover: "https://upload.wikimedia.org/wikipedia/en/e/e9/Samurai_Jack_Season_5_DVD.jpeg",
    summary:
      "Just before defeating the demon Aku, a samurai is flung into a dystopian future ruled by Aku, and searches for a way back to the past to undo it.",
    highlights: [
      "Long stretches told with almost no dialogue",
      "Aku, voiced by Mako",
      "The Scotsman",
      "The darker fifth season in 2017"
    ],
    my_take: "",
    rating: null,
    music: { title: "Samurai Jack Intro", note: "Opening narrated by Aku", youtube: "r6faEhaYHLY" }
  },
  {
    id: "courage-the-cowardly-dog",
    title: "Courage the Cowardly Dog",
    spine: "Courage",
    category: "tv",
    year: "1999–2002",
    made_by: "Created by John R. Dilworth",
    platform: "Cartoon Network",
    kicker: "Nowhere, Kansas",
    mark: "C",
    colors: ["#c25aa0", "#1d1426"],
    cover: "https://upload.wikimedia.org/wikipedia/commons/1/13/Courage_The_Cowardly_Dog_logo.png",
    summary:
      "Courage, a timid pink dog, lives with elderly couple Muriel and Eustace in the middle of Nowhere, and has to save them from the monsters and curses that keep showing up at the farmhouse.",
    highlights: [
      "\"The things I do for love\"",
      "Eustace's \"Stupid dog!\"",
      "The sarcastic Computer",
      "Unsettling villains like King Ramses and Katz"
    ],
    my_take: "",
    rating: null,
    music: { title: "Courage the Cowardly Dog Intro", note: "Opening", youtube: "zxz5_OlpbUI" }
  }
];
