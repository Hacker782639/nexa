import { extractVisitorName } from "@/lib/nexa-persona";
import type { NexaExpression, NexaWorld } from "@/types/nexa";

export interface DemoTurnResult {
  text: string;
  detectedName: string | null;
  expression: NexaExpression;
  suggestedWorld?: NexaWorld;
}

/**
 * Generates an intelligent, exhibition-ready response locally when no GEMINI_API_KEY
 * is configured yet, preserving visitor name memory and guiding users across worlds.
 */
export function runDemoCompanionTurn(params: {
  input: string;
  visitorName: string | null;
  justAskedName: boolean;
}): DemoTurnResult {
  const { input, visitorName, justAskedName } = params;
  const lower = input.toLowerCase().trim();

  // Check if the user shared their name
  const extracted =
    extractVisitorName(input) ??
    (justAskedName && input.trim().split(/\s+/).length <= 2
      ? extractVisitorName(input.trim().split(/\s+/)[0] ?? "")
      : null);

  if (!visitorName && /^(hi|hello|hey|good morning|good afternoon|yo)\b/i.test(lower) && !extracted) {
    return {
      text: "Hello! Welcome to the world of imagination and innovation at Kwabafest. What's your name?",
      detectedName: null,
      expression: "welcoming",
    };
  }

  if (extracted && (!visitorName || /my name|call me/i.test(lower))) {
    return {
      text: `Wonderful to meet you, ${extracted}! Welcome to Kwabafest. You can ask me anything about science, African literature, or tech—or jump into ARTIMIND to watch your imagination turn into art. What would you like to explore first?`,
      detectedName: extracted,
      expression: "happy",
    };
  }

  const namePrefix = visitorName ? `${visitorName}, ` : "";

  if (/\b(art|draw|paint|image|imagine|city|2100|poem|artimind)\b/i.test(lower)) {
    return {
      text: `${namePrefix}that sounds like an awesome creative vision! Let's open ARTIMIND together so you can turn your description or poem into a glowing digital illustration and pin it to our Kwabafest gallery.`,
      detectedName: extracted,
      expression: "imagining",
      suggestedWorld: "artimind",
    };
  }

  if (/\b(book|story|folktale|achebe|adichie|soyinka|read|tortoise|library)\b/i.test(lower)) {
    return {
      text: `${namePrefix}welcome to the Library of Imagination! I love sharing Nigerian folktales like Tortoise and the Magic Drum, plus inspiring works by Chinua Achebe, Chimamanda Ngozi Adichie, and Nnedi Okorafor. Let's open Books so you can hear a story come alive!`,
      detectedName: extracted,
      expression: "storytelling",
      suggestedWorld: "books",
    };
  }

  if (/\b(ai|artificial intelligence|robot|how do you work|machine learning)\b/i.test(lower)) {
    return {
      text: `Great question${visitorName ? `, ${visitorName}` : ""}! Artificial Intelligence works by learning patterns from millions of examples—just like how you learn to recognize music or stories. When we add human creativity to AI, ideas in your mind can instantly become stories, code, and artwork!`,
      detectedName: extracted,
      expression: "speaking",
      suggestedWorld: "knowledge",
    };
  }

  if (/\b(yoruba|hausa|igbo|language|multilingual)\b/i.test(lower)) {
    return {
      text: `Ẹ káàbọ̀ and Sannu${visitorName ? `, ${visitorName}` : ""}! Right now I'm tuned in English for Phase 1, and in Phase 4 I will converse fluently in Yoruba and Hausa too using Gemini's native multilingual voice engine.`,
      detectedName: extracted,
      expression: "happy",
    };
  }

  if (/\b(solar|energy|science|space|benin|history)\b/i.test(lower)) {
    return {
      text: `I love your curiosity${visitorName ? `, ${visitorName}` : ""}! Whether it's solar microgrids powering future Nigerian cities or the incredible lost-wax bronze engineering of ancient Benin, science and heritage always connect. Ask me a follow-up or tap Knowledge Explorer!`,
      detectedName: extracted,
      expression: "speaking",
      suggestedWorld: "knowledge",
    };
  }

  return {
    text: `That's a thoughtful idea${visitorName ? `, ${visitorName}` : ""}! I'm currently running in Kwabafest Demo Mode (ready to connect to Gemini 3.8 Live as soon as an API key is added). Meanwhile, try asking me about AI, clicking Books for an illustrated folktale, or testing ARTIMIND to generate digital art from your imagination!`,
    detectedName: extracted,
    expression: "speaking",
  };
}

/**
 * Generates an eye-catching deterministic procedural Afrofuturistic SVG artwork
 * in Demo Mode so visitors can test the full ARTIMIND workflow without an API key.
 */
export function generateDemoArtimindSvg(prompt: string, style: string): string {
  const lower = prompt.toLowerCase();
  const hasCars = /\b(car|fly|flying|ship|rocket|hover)\b/.test(lower);
  const hasTrees = /\b(tree|forest|electric|solar|nature|leaf|garden)\b/.test(lower);
  const hasCity = /\b(city|building|tower|lagos|2100|float|sky)\b/.test(lower);
  const hasPoem = /\b(poem|rain|moon|star|love|dream|ocean|drum)\b/.test(lower);

  // Palette by style
  const palettes: Record<string, [string, string, string, string]> = {
    Afrofuturism: ["#070b1e", "#22d3ee", "#f59e0b", "#10b981"],
    "Storybook Watercolor": ["#1a1423", "#fb7185", "#fde047", "#38bdf8"],
    "Ankara Pop-Art": ["#12091d", "#f97316", "#ec4899", "#2dd4bf"],
    "Cosmic Lagos": ["#030712", "#818cf8", "#fbbf24", "#22d3ee"],
  };
  const [bg, c1, c2, c3] = palettes[style] ?? palettes.Afrofuturism;

  // Hash prompt for deterministic star / motif placement
  let seed = 0;
  for (let i = 0; i < prompt.length; i += 1) {
    seed = (seed * 31 + prompt.charCodeAt(i)) % 10000;
  }

  const stars = Array.from({ length: 14 }, (_, idx) => {
    const x = ((seed * (idx + 3) * 17) % 740) + 30;
    const y = ((seed * (idx + 7) * 13) % 210) + 25;
    const r = (idx % 3) + 1.5;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${idx % 2 === 0 ? c1 : c2}" opacity="0.85"/>`;
  }).join("");

  const cityLayer = hasCity || !hasPoem
    ? `
      <g>
        <rect x="135" y="175" width="76" height="175" rx="14" fill="#0f172a" stroke="${c1}" stroke-width="3"/>
        <rect x="245" y="110" width="95" height="230" rx="18" fill="#0f172a" stroke="${c2}" stroke-width="3.5"/>
        <rect x="370" y="145" width="84" height="195" rx="16" fill="#0f172a" stroke="${c3}" stroke-width="3"/>
        <rect x="490" y="190" width="72" height="150" rx="14" fill="#0f172a" stroke="${c1}" stroke-width="3"/>
        <ellipse cx="173" cy="365" rx="56" ry="10" fill="${c1}" opacity="0.45"/>
        <ellipse cx="292" cy="358" rx="64" ry="11" fill="${c2}" opacity="0.45"/>
        <ellipse cx="412" cy="356" rx="56" ry="10" fill="${c3}" opacity="0.45"/>
        <line x1="270" y1="150" x2="315" y2="150" stroke="${c2}" stroke-width="4" stroke-linecap="round"/>
        <line x1="270" y1="175" x2="315" y2="175" stroke="${c1}" stroke-width="4" stroke-linecap="round"/>
      </g>
    `
    : "";

  const treeLayer = hasTrees
    ? `
      <g>
        <path d="M645 385 L645 265" stroke="#fbbf24" stroke-width="9" stroke-linecap="round"/>
        <circle cx="645" cy="245" r="56" fill="${c3}" opacity="0.35"/>
        <circle cx="645" cy="245" r="36" fill="${c3}" opacity="0.65" stroke="${c2}" stroke-width="2.5"/>
        <path d="M638 228 L652 244 L640 246 L650 264" fill="none" stroke="#fef08a" stroke-width="3.5" stroke-linecap="round"/>
      </g>
    `
    : "";

  const carLayer = hasCars
    ? `
      <g>
        <path d="M80 120 Q280 85 490 125 T740 95" fill="none" stroke="${c1}" stroke-width="2.5" stroke-dasharray="9 7" opacity="0.7"/>
        <ellipse cx="210" cy="108" rx="28" ry="9" fill="${c2}"/>
        <ellipse cx="210" cy="105" rx="14" ry="5" fill="#e0f2fe"/>
        <ellipse cx="535" cy="116" rx="24" ry="8" fill="${c1}"/>
        <ellipse cx="535" cy="113" rx="12" ry="4" fill="#fef3c7"/>
      </g>
    `
    : "";

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <defs>
        <radialGradient id="artGlow" cx="55%" cy="38%" r="65%">
          <stop offset="0%" stop-color="${c2}" stop-opacity="0.32"/>
          <stop offset="55%" stop-color="${c1}" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="${bg}"/>
        </radialGradient>
      </defs>
      <rect width="800" height="500" fill="${bg}"/>
      <rect width="800" height="500" fill="url(#artGlow)"/>
      ${stars}
      <circle cx="620" cy="118" r="68" fill="${c2}" opacity="0.88"/>
      <circle cx="620" cy="118" r="88" fill="none" stroke="${c1}" stroke-width="2" opacity="0.45"/>
      <path d="M0 390 Q260 355 520 390 T800 375 L800 500 L0 500 Z" fill="#061626"/>
      ${cityLayer}
      ${treeLayer}
      ${carLayer}
      <rect x="18" y="18" width="764" height="464" rx="22" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>
    </svg>
  `;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
