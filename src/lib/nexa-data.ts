import type {
  AfricanAuthor,
  FolktaleStory,
  GalleryArtwork,
  KnowledgeTopic,
} from "@/types/nexa";

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CURATED_FOLKTALES: FolktaleStory[] = [
  {
    id: "tortoise-magic-drum",
    title: "Tortoise and the Magic Drum",
    origin: "Nigerian Folktale",
    moral: "Wisdom and gratitude nourish a community, while greed brings its own downfall.",
    durationLabel: "3 scenes • ~1 min",
    accentColor: "#f59e0b",
    scenes: [
      {
        id: "scene-1",
        title: "The Hunger in the Forest",
        caption: "Under a giant baobab, Tortoise discovers a hidden palm-nut trail.",
        narration:
          "Long ago, during a great dry season in the animal kingdom, Ijapa the clever Tortoise wandered far beyond the village searching for food. Beneath an ancient baobab tree, he heard a mysterious golden rhythm echoing through the roots.",
        illustrationSvg: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
            <defs>
              <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#1e1b4b"/>
                <stop offset="55%" stop-color="#7c2d12"/>
                <stop offset="100%" stop-color="#f59e0b"/>
              </linearGradient>
            </defs>
            <rect width="800" height="450" fill="url(#sky1)"/>
            <circle cx="630" cy="120" r="62" fill="#fde68a" opacity="0.88"/>
            <path d="M0 360 Q220 320 420 355 T800 340 L800 450 L0 450 Z" fill="#1c1917"/>
            <path d="M230 355 C235 250 215 190 190 155 C245 165 275 130 295 100 C320 135 360 155 415 150 C370 195 345 250 355 355 Z" fill="#0c0a09"/>
            <ellipse cx="300" cy="145" rx="145" ry="62" fill="#292524" opacity="0.92"/>
            <ellipse cx="520" cy="365" rx="38" ry="22" fill="#d97706"/>
            <circle cx="485" cy="358" r="11" fill="#fbbf24"/>
          </svg>
        `),
      },
      {
        id: "scene-2",
        title: "The Singing Feast Drum",
        caption: "Every beat of the carved drum summoned warm jollof, yams, and sweet fruit.",
        narration:
          "The forest spirits gifted Tortoise a carved talking drum. Whenever he tapped it gently and sang a song of thanks, the air shimmered and plates of steaming pounded yam, sweet mangoes, and cool spring water appeared for the whole village.",
        illustrationSvg: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
            <defs>
              <radialGradient id="glow2" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.7"/>
                <stop offset="100%" stop-color="#0f172a"/>
              </radialGradient>
            </defs>
            <rect width="800" height="450" fill="#0f172a"/>
            <rect width="800" height="450" fill="url(#glow2)"/>
            <circle cx="400" cy="220" r="145" fill="none" stroke="#fde68a" stroke-width="3" stroke-dasharray="10 12" opacity="0.65"/>
            <circle cx="400" cy="220" r="195" fill="none" stroke="#22d3ee" stroke-width="2" opacity="0.35"/>
            <rect x="335" y="155" width="130" height="140" rx="28" fill="#78350f" stroke="#fbbf24" stroke-width="4"/>
            <ellipse cx="400" cy="155" rx="65" ry="18" fill="#fef3c7"/>
            <path d="M350 180 L400 265 L450 180" fill="none" stroke="#f59e0b" stroke-width="4"/>
            <circle cx="220" cy="140" r="12" fill="#22d3ee" opacity="0.8"/>
            <circle cx="590" cy="120" r="9" fill="#fbbf24" opacity="0.9"/>
            <circle cx="620" cy="290" r="14" fill="#fb7185" opacity="0.7"/>
          </svg>
        `),
      },
      {
        id: "scene-3",
        title: "Sharing the Rhythm",
        caption: "True abundance grows when creativity and kindness are shared.",
        narration:
          "When Tortoise tried to hoard the drum in secret, its music faded into silence. Only when he brought it back to the moonlit courtyard and beat the rhythm for everyone did the magic return—reminding us that our brightest gifts shine when shared.",
        illustrationSvg: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
            <defs>
              <linearGradient id="night3" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#020617"/>
                <stop offset="100%" stop-color="#0f2942"/>
              </linearGradient>
            </defs>
            <rect width="800" height="450" fill="url(#night3)"/>
            <circle cx="400" cy="140" r="76" fill="#fef08a" opacity="0.92"/>
            <path d="M0 340 Q400 280 800 340 L800 450 L0 450 Z" fill="#064e3b"/>
            <circle cx="180" cy="95" r="3" fill="#fff"/>
            <circle cx="270" cy="60" r="2.5" fill="#22d3ee"/>
            <circle cx="540" cy="70" r="3.5" fill="#fff"/>
            <circle cx="670" cy="110" r="2.5" fill="#fbbf24"/>
            <circle cx="400" cy="365" r="32" fill="#f59e0b"/>
            <circle cx="320" cy="375" r="22" fill="#22d3ee"/>
            <circle cx="480" cy="375" r="22" fill="#fb7185"/>
          </svg>
        `),
      },
    ],
  },
  {
    id: "city-of-talking-stars",
    title: "The Girl Who Painted the Harmattan Sky",
    origin: "Kwabafest Original",
    moral: "Every invention begins as a daring picture inside someone's imagination.",
    durationLabel: "3 scenes • ~1 min",
    accentColor: "#22d3ee",
    scenes: [
      {
        id: "sky-1",
        title: "Sketches in the Dust",
        caption: "Amina drew solar kites and floating gardens on her slate.",
        narration:
          "In a quiet town at the edge of the savanna, young Amina loved sketching machines that didn't exist yet—windmills shaped like hibiscus flowers and lanterns powered by laughter and sunlight.",
        illustrationSvg: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
            <rect width="800" height="450" fill="#0b1120"/>
            <circle cx="170" cy="120" r="95" fill="#0e7490" opacity="0.35"/>
            <circle cx="620" cy="160" r="120" fill="#d97706" opacity="0.25"/>
            <path d="M120 340 L260 150 L410 340 Z" fill="#1e293b" stroke="#22d3ee" stroke-width="3"/>
            <circle cx="260" cy="150" r="22" fill="#fbbf24"/>
            <path d="M470 280 Q560 160 660 260 T760 220" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="8 8"/>
          </svg>
        `),
      },
      {
        id: "sky-2",
        title: "Awakening the Companion",
        caption: "Her sketches glowed to life on a friendly robot's screen.",
        narration:
          "One evening at a great festival of science and art, she whispered her wildest dream into an intelligent companion. Instantly, her words transformed into glowing sky-bridges and floating solar canopies across the screen.",
        illustrationSvg: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
            <rect width="800" height="450" fill="#090d1f"/>
            <rect x="210" y="75" width="380" height="270" rx="34" fill="#0f172a" stroke="#22d3ee" stroke-width="5"/>
            <circle cx="330" cy="190" r="30" fill="#22d3ee"/>
            <circle cx="470" cy="190" r="30" fill="#22d3ee"/>
            <path d="M335 265 Q400 310 465 265" fill="none" stroke="#fbbf24" stroke-width="8" stroke-linecap="round"/>
            <circle cx="140" cy="130" r="14" fill="#f472b6"/>
            <circle cx="670" cy="140" r="18" fill="#fbbf24"/>
          </svg>
        `),
      },
      {
        id: "sky-3",
        title: "From Dream to Blueprint",
        caption: "Imagination, books, and technology working together.",
        narration:
          "That night, Amina realized technology isn't meant to replace human creativity—it is a mirror that lets us see our ideas clearly, test them, and build a brighter future together.",
        illustrationSvg: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
            <defs>
              <linearGradient id="aurora" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#06b6d4"/>
                <stop offset="50%" stop-color="#6366f1"/>
                <stop offset="100%" stop-color="#f59e0b"/>
              </linearGradient>
            </defs>
            <rect width="800" height="450" fill="#030712"/>
            <path d="M0 240 Q220 90 430 210 T800 130 L800 450 L0 450 Z" fill="url(#aurora)" opacity="0.35"/>
            <rect x="180" y="250" width="70" height="150" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <rect x="300" y="190" width="90" height="210" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
            <rect x="440" y="220" width="80" height="180" rx="8" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
            <circle cx="590" cy="145" r="45" fill="#fbbf24" opacity="0.85"/>
          </svg>
        `),
      },
    ],
  },
];

export const AFRICAN_AUTHORS: AfricanAuthor[] = [
  {
    name: "Chinua Achebe",
    country: "Nigeria",
    notableWorks: ["Things Fall Apart", "No Longer at Ease", "Chike and the River"],
    highlight: "Father of modern African literature whose proverbs bring history alive.",
    promptHook: "Tell me about Chinua Achebe and why Things Fall Apart matters today.",
  },
  {
    name: "Chimamanda Ngozi Adichie",
    country: "Nigeria",
    notableWorks: ["Purple Hibiscus", "Half of a Yellow Sun", "Americanah"],
    highlight: "Master storyteller exploring identity, courage, and the danger of a single story.",
    promptHook: "Explain Chimamanda Ngozi Adichie's idea of 'The Danger of a Single Story'.",
  },
  {
    name: "Wole Soyinka",
    country: "Nigeria",
    notableWorks: ["The Lion and the Jewel", "Aké: The Years of Childhood"],
    highlight: "Africa's first Nobel Laureate in Literature—poet, playwright, and cultural visionary.",
    promptHook: "Introduce Wole Soyinka's play The Lion and the Jewel for a student.",
  },
  {
    name: "Nnedi Okorafor",
    country: "Nigeria / USA",
    notableWorks: ["Akata Witch", "Binti", "Zahrah the Windseeker"],
    highlight: "Pioneer of Africanfuturism—blending Nigerian heritage with futuristic science magic.",
    promptHook: "What is Africanfuturism in Nnedi Okorafor's books like Akata Witch?",
  },
];

export const KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  {
    id: "ai-simple",
    title: "How Artificial Intelligence Thinks",
    category: "Technology",
    summary: "Discover how patterns, neural networks, and imagination power companions like NEXA.",
    starterPrompt: "Explain artificial intelligence in simple, exciting language for a secondary school student.",
    accent: "from-cyan-500/20 to-blue-500/10 border-cyan-400/30",
  },
  {
    id: "solar-africa",
    title: "Clean Energy & Solar Futures",
    category: "Science",
    summary: "How sunlight, batteries, and smart microgrids can power Nigerian schools and cities.",
    starterPrompt: "How can solar energy and smart grids transform cities in Nigeria by 2050?",
    accent: "from-amber-500/20 to-orange-500/10 border-amber-400/30",
  },
  {
    id: "benin-bronzes",
    title: "Benin Guilds & Ancient Engineering",
    category: "History",
    summary: "Explore lost-wax bronze casting, astronomy, and Benin City's historic earthworks.",
    starterPrompt: "Tell me the amazing science and artistry behind the historic Benin Bronzes.",
    accent: "from-rose-500/20 to-amber-500/10 border-rose-400/30",
  },
  {
    id: "african-lit",
    title: "Why Stories Shape Civilizations",
    category: "Literature",
    summary: "From oral griots and Yoruba oriki to contemporary novels and Afrofuturist comics.",
    starterPrompt: "How do African folktales and modern Nigerian books inspire new inventions?",
    accent: "from-emerald-500/20 to-teal-500/10 border-emerald-400/30",
  },
  {
    id: "creative-design",
    title: "Turning Poems into Visual Art",
    category: "Art",
    summary: "Learn how metaphors, colors, and rhythm translate into futuristic digital illustrations.",
    starterPrompt: "Help me turn a short poem about rain in Lagos into a vivid visual art idea!",
    accent: "from-fuchsia-500/20 to-purple-500/10 border-fuchsia-400/30",
  },
];

export const SAMPLE_GALLERY_ARTWORKS: GalleryArtwork[] = [
  {
    id: "sample-lagos-2100",
    title: "Floating Eco-Lagos 2100",
    prompt:
      "A city in the year 2100 where buildings float, solar baobab trees generate electricity, and sleek sky-cars glide over Lagos lagoon.",
    style: "Afrofuturism",
    creatorName: "Kwabafest Showcase",
    createdAt: 1733150000000,
    isSample: true,
    imageUrl: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#090d24"/>
            <stop offset="50%" stop-color="#0f2847"/>
            <stop offset="100%" stop-color="#1e1b4b"/>
          </linearGradient>
          <linearGradient id="sun1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fde047"/>
            <stop offset="100%" stop-color="#f97316"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#g1)"/>
        <circle cx="600" cy="145" r="85" fill="url(#sun1)" opacity="0.9"/>
        <path d="M0 370 Q400 340 800 375 L800 500 L0 500 Z" fill="#06263d"/>
        <path d="M120 265 L180 130 L240 265 Z" fill="#0f172a" stroke="#22d3ee" stroke-width="3"/>
        <rect x="290" y="95" width="95" height="165" rx="22" fill="#0f172a" stroke="#fbbf24" stroke-width="3"/>
        <rect x="425" y="135" width="75" height="125" rx="18" fill="#0f172a" stroke="#10b981" stroke-width="3"/>
        <ellipse cx="180" cy="285" rx="68" ry="12" fill="#22d3ee" opacity="0.45"/>
        <ellipse cx="337" cy="280" rx="58" ry="11" fill="#fbbf24" opacity="0.45"/>
        <path d="M90 190 Q240 165 410 195 T730 160" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="10 8"/>
        <ellipse cx="265" cy="176" rx="24" ry="8" fill="#f472b6"/>
        <ellipse cx="520" cy="186" rx="20" ry="7" fill="#22d3ee"/>
        <circle cx="145" cy="395" r="45" fill="#10b981" opacity="0.75"/>
        <rect x="140" y="395" width="10" height="55" fill="#78350f"/>
      </svg>
    `),
  },
  {
    id: "sample-talking-drum-galaxy",
    title: "Nebula Talking Drum",
    prompt: "A cosmic talking drum radiating golden soundwaves across a starry African night sky.",
    style: "Cosmic Storybook",
    creatorName: "Amina • Student Creator",
    createdAt: 1733151000000,
    isSample: true,
    imageUrl: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <rect width="800" height="500" fill="#050816"/>
        <circle cx="400" cy="250" r="190" fill="#312e81" opacity="0.35"/>
        <circle cx="400" cy="250" r="135" fill="none" stroke="#fbbf24" stroke-width="3" stroke-dasharray="8 10"/>
        <circle cx="400" cy="250" r="175" fill="none" stroke="#22d3ee" stroke-width="2" opacity="0.65"/>
        <path d="M320 155 Q400 220 480 155 L465 345 Q400 280 335 345 Z" fill="#92400e" stroke="#fbbf24" stroke-width="4"/>
        <ellipse cx="400" cy="155" rx="80" ry="20" fill="#fef3c7"/>
        <ellipse cx="400" cy="345" rx="65" ry="18" fill="#fde68a"/>
        <circle cx="170" cy="110" r="5" fill="#22d3ee"/>
        <circle cx="640" cy="130" r="6" fill="#f472b6"/>
        <circle cx="660" cy="370" r="5" fill="#fbbf24"/>
        <circle cx="160" cy="380" r="4" fill="#fff"/>
      </svg>
    `),
  },
  {
    id: "sample-solar-library",
    title: "The Floating Library of Zaria",
    prompt: "Holographic books orbiting a glowing ancient-meets-futuristic library courtyard.",
    style: "Ankara Pop-Art",
    creatorName: "Ibrahim • Visitor",
    createdAt: 1733152000000,
    isSample: true,
    imageUrl: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <rect width="800" height="500" fill="#091526"/>
        <circle cx="400" cy="230" r="160" fill="#0d9488" opacity="0.22"/>
        <path d="M220 390 L220 220 Q400 130 580 220 L580 390 Z" fill="#1e293b" stroke="#f59e0b" stroke-width="4"/>
        <path d="M310 390 L310 270 Q400 215 490 270 L490 390 Z" fill="#070913" stroke="#22d3ee" stroke-width="3"/>
        <rect x="130" y="150" width="74" height="52" rx="6" transform="rotate(-14 167 176)" fill="#fb7185" stroke="#fde047" stroke-width="2.5"/>
        <rect x="595" y="135" width="74" height="52" rx="6" transform="rotate(12 632 161)" fill="#22d3ee" stroke="#fff" stroke-width="2.5"/>
        <circle cx="400" cy="115" r="24" fill="#fbbf24"/>
      </svg>
    `),
  },
];
