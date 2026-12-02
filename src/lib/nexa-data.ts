import type {
  AfricanAuthor,
  FolktaleStory,
  GalleryArtwork,
  KnowledgeTopic,
} from "@/types/nexa";

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export interface ArtimindSlide {
  id: string;
  title: string;
  style: string;
  prompt: string;
  imageUrl: string;
}

export const ARTIMIND_SLIDESHOW: ArtimindSlide[] = [
  {
    id: "slide-floating-city",
    title: "Floating Eco-City 2100",
    style: "Afrofuturism",
    prompt: "A city in 2100 where buildings float, solar trees glow, and cars fly",
    imageUrl: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="s1bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#070a24"/>
            <stop offset="55%" stop-color="#13294b"/>
            <stop offset="100%" stop-color="#2c1654"/>
          </linearGradient>
          <radialGradient id="s1sun" cx="72%" cy="28%" r="42%">
            <stop offset="0%" stop-color="#fde047" stop-opacity="0.9"/>
            <stop offset="45%" stop-color="#ff4d8d" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#070a24" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="800" height="500" fill="url(#s1bg)"/>
        <rect width="800" height="500" fill="url(#s1sun)"/>
        <circle cx="585" cy="135" r="74" fill="#fde047" opacity="0.9"/>
        <circle cx="140" cy="70" r="2.2" fill="#fff"/>
        <circle cx="240" cy="48" r="2.5" fill="#2de2c9"/>
        <circle cx="420" cy="82" r="2" fill="#f5b83d"/>
        <path d="M0 390 Q240 350 480 385 T800 365 L800 500 L0 500 Z" fill="#06162e"/>
        <!-- Floating towers -->
        <g>
          <rect x="130" y="160" width="84" height="170" rx="16" fill="#0d1438" stroke="#2de2c9" stroke-width="3"/>
          <rect x="255" y="100" width="102" height="220" rx="20" fill="#0f1742" stroke="#f5b83d" stroke-width="3.5"/>
          <rect x="395" y="140" width="88" height="180" rx="18" fill="#0d1438" stroke="#ff4d8d" stroke-width="3"/>
          <ellipse cx="172" cy="348" rx="60" ry="11" fill="#2de2c9" opacity="0.45"/>
          <ellipse cx="306" cy="338" rx="70" ry="12" fill="#f5b83d" opacity="0.48"/>
          <ellipse cx="439" cy="336" rx="60" ry="11" fill="#ff4d8d" opacity="0.45"/>
          <line x1="282" y1="145" x2="330" y2="145" stroke="#2de2c9" stroke-width="4" stroke-linecap="round"/>
          <line x1="282" y1="175" x2="330" y2="175" stroke="#f5b83d" stroke-width="4" stroke-linecap="round"/>
          <line x1="282" y1="205" x2="330" y2="205" stroke="#ff4d8d" stroke-width="4" stroke-linecap="round"/>
        </g>
        <!-- Electric solar tree -->
        <path d="M650 415 L650 280" stroke="#f5b83d" stroke-width="10" stroke-linecap="round"/>
        <circle cx="650" cy="245" r="64" fill="#2de2c9" opacity="0.24"/>
        <circle cx="650" cy="245" r="40" fill="#2de2c9" opacity="0.58" stroke="#fde047" stroke-width="2.5"/>
        <path d="M642 226 L658 244 L644 247 L656 268" fill="none" stroke="#fef08a" stroke-width="4" stroke-linecap="round"/>
        <!-- Flying cars -->
        <path d="M75 110 Q275 82 470 118 T735 90" fill="none" stroke="#2de2c9" stroke-width="2.5" stroke-dasharray="10 8" opacity="0.72"/>
        <ellipse cx="215" cy="99" rx="28" ry="9" fill="#ff4d8d"/>
        <ellipse cx="215" cy="96" rx="14" ry="5" fill="#e0f2fe"/>
        <ellipse cx="520" cy="112" rx="25" ry="8" fill="#2de2c9"/>
        <ellipse cx="520" cy="109" rx="12" ry="4" fill="#fef3c7"/>
      </svg>
    `),
  },
  {
    id: "slide-glowing-baobab",
    title: "Starlight Baobab Sanctuary",
    style: "Magical Realism",
    prompt: "A baobab tree that glows at night with golden fireflies",
    imageUrl: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="s2bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#05081f"/>
            <stop offset="60%" stop-color="#171447"/>
            <stop offset="100%" stop-color="#0e3a4c"/>
          </linearGradient>
          <radialGradient id="s2treeGlow" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stop-color="#2de2c9" stop-opacity="0.58"/>
            <stop offset="50%" stop-color="#f5b83d" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#05081f" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="800" height="500" fill="url(#s2bg)"/>
        <rect width="800" height="500" fill="url(#s2treeGlow)"/>
        <circle cx="620" cy="115" r="56" fill="#fef08a" opacity="0.86"/>
        <path d="M0 390 Q400 345 800 390 L800 500 L0 500 Z" fill="#091a2a"/>
        <!-- Glowing Baobab -->
        <path d="M350 395 C358 295 344 225 315 182 C365 190 395 162 405 130 C425 165 462 190 505 180 C468 228 446 298 455 395 Z" fill="#181226" stroke="#f5b83d" stroke-width="2.5"/>
        <ellipse cx="405" cy="168" rx="185" ry="76" fill="#0f3d4c" opacity="0.86" stroke="#2de2c9" stroke-width="2.5"/>
        <ellipse cx="330" cy="178" rx="95" ry="48" fill="#155e63" opacity="0.72"/>
        <ellipse cx="478" cy="175" rx="95" ry="48" fill="#155e63" opacity="0.72"/>
        <!-- Fireflies -->
        <circle cx="240" cy="240" r="5" fill="#fde047"/>
        <circle cx="290" cy="140" r="4" fill="#2de2c9"/>
        <circle cx="495" cy="125" r="5.5" fill="#fde047"/>
        <circle cx="565" cy="235" r="4.5" fill="#ff4d8d"/>
        <circle cx="385" cy="260" r="4" fill="#2de2c9"/>
        <circle cx="440" cy="285" r="5" fill="#fde047"/>
      </svg>
    `),
  },
  {
    id: "slide-moon-market",
    title: "Market on the Moon",
    style: "Cosmic Heritage",
    prompt: "A vibrant African night market on the moon under Earthrise",
    imageUrl: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <rect width="800" height="500" fill="#050718"/>
        <!-- Earthrise -->
        <circle cx="620" cy="125" r="78" fill="#0ea5e9"/>
        <path d="M575 95 Q615 80 650 110 Q630 145 588 138 Z" fill="#2de2c9" opacity="0.85"/>
        <path d="M625 140 Q665 135 675 168 Q640 185 618 160 Z" fill="#10b981" opacity="0.8"/>
        <circle cx="620" cy="125" r="88" fill="none" stroke="#2de2c9" stroke-width="2" opacity="0.4"/>
        <!-- Lunar surface -->
        <path d="M0 360 Q390 315 800 365 L800 500 L0 500 Z" fill="#1e2246"/>
        <ellipse cx="145" cy="435" rx="68" ry="18" fill="#121533"/>
        <ellipse cx="645" cy="440" rx="82" ry="20" fill="#121533"/>
        <!-- Market canopy stalls with glowing lanterns -->
        <path d="M120 265 L280 265 L300 365 L100 365 Z" fill="#0f172a" stroke="#f5b83d" stroke-width="3"/>
        <path d="M110 265 Q200 220 290 265 Z" fill="#ff4d8d"/>
        <path d="M350 250 L530 250 L550 365 L330 365 Z" fill="#0f172a" stroke="#2de2c9" stroke-width="3"/>
        <path d="M340 250 Q440 205 540 250 Z" fill="#f5b83d"/>
        <!-- Hanging glowing lanterns -->
        <line x1="115" y1="220" x2="545" y2="210" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="170" cy="230" r="10" fill="#fde047"/>
        <circle cx="255" cy="226" r="10" fill="#2de2c9"/>
        <circle cx="365" cy="222" r="10" fill="#ff4d8d"/>
        <circle cx="465" cy="220" r="10" fill="#fde047"/>
      </svg>
    `),
  },
  {
    id: "slide-river-music",
    title: "River Made of Music",
    style: "Poetic Art",
    prompt: "A river made of golden music notes flowing through a starry twilight city",
    imageUrl: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="s4bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0b0824"/>
            <stop offset="60%" stop-color="#241142"/>
            <stop offset="100%" stop-color="#0d2942"/>
          </linearGradient>
          <linearGradient id="s4riv" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#2de2c9"/>
            <stop offset="50%" stop-color="#f5b83d"/>
            <stop offset="100%" stop-color="#ff4d8d"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#s4bg)"/>
        <!-- Skyline -->
        <rect x="80" y="130" width="60" height="150" rx="8" fill="#0f172a" stroke="#7b5cff" stroke-width="2"/>
        <rect x="165" y="95" width="75" height="185" rx="10" fill="#0f172a" stroke="#2de2c9" stroke-width="2"/>
        <rect x="550" y="110" width="70" height="170" rx="10" fill="#0f172a" stroke="#f5b83d" stroke-width="2"/>
        <rect x="645" y="145" width="65" height="135" rx="8" fill="#0f172a" stroke="#ff4d8d" stroke-width="2"/>
        <!-- Flowing musical river -->
        <path d="M-20 380 C180 280 340 430 530 330 C650 265 740 310 820 270 L820 500 L-20 500 Z" fill="url(#s4riv)" opacity="0.32"/>
        <path d="M0 390 C190 295 350 435 540 340 C660 280 740 315 800 285" fill="none" stroke="url(#s4riv)" stroke-width="6"/>
        <path d="M0 420 C190 325 350 465 540 370 C660 310 740 345 800 315" fill="none" stroke="#fde047" stroke-width="3" stroke-dasharray="12 10"/>
        <!-- Floating musical notes -->
        <g fill="#fde047">
          <circle cx="220" cy="315" r="10"/>
          <rect x="227" y="270" width="4" height="45"/>
          <rect x="227" y="270" width="20" height="7"/>
          <circle cx="430" cy="360" r="11" fill="#2de2c9"/>
          <rect x="438" y="312" width="4" height="48" fill="#2de2c9"/>
          <circle cx="615" cy="288" r="10" fill="#ff4d8d"/>
          <rect x="622" y="242" width="4" height="46" fill="#ff4d8d"/>
        </g>
      </svg>
    `),
  },
  {
    id: "slide-sky-library",
    title: "Cloud Library of Tomorrow",
    style: "Storybook Sci-Fi",
    prompt: "A solar-powered library floating above emerald clouds at sunrise",
    imageUrl: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="s5bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#090c26"/>
            <stop offset="55%" stop-color="#192a56"/>
            <stop offset="100%" stop-color="#2de2c9"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#s5bg)"/>
        <circle cx="400" cy="145" r="95" fill="#fde047" opacity="0.88"/>
        <!-- Emerald clouds -->
        <ellipse cx="180" cy="410" rx="180" ry="55" fill="#0d4a4f" opacity="0.82"/>
        <ellipse cx="440" cy="430" rx="220" ry="60" fill="#0d4a4f" opacity="0.88"/>
        <ellipse cx="670" cy="405" rx="160" ry="50" fill="#115e59" opacity="0.82"/>
        <!-- Floating Library Dome -->
        <path d="M235 330 L235 200 Q400 95 565 200 L565 330 Z" fill="#0d1336" stroke="#f5b83d" stroke-width="4"/>
        <path d="M325 330 L325 245 Q400 190 475 245 L475 330 Z" fill="#070a1f" stroke="#2de2c9" stroke-width="3"/>
        <ellipse cx="400" cy="342" rx="185" ry="18" fill="#2de2c9" opacity="0.4"/>
        <!-- Orbiting holographic books -->
        <rect x="125" y="165" width="70" height="48" rx="6" transform="rotate(-14 160 189)" fill="#ff4d8d" stroke="#fde047" stroke-width="2.5"/>
        <rect x="605" y="155" width="70" height="48" rx="6" transform="rotate(14 640 179)" fill="#2de2c9" stroke="#fff" stroke-width="2.5"/>
      </svg>
    `),
  },
];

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
