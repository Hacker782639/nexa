import { extractVisitorName } from "@/lib/nexa-persona";
import type {
  NexaExpression,
  NexaLanguage,
  NexaSectionId,
} from "@/types/nexa";

export interface DemoTurnResult {
  text: string;
  detectedName: string | null;
  expression: NexaExpression;
  suggestedSection?: NexaSectionId;
  actionLabel?: string;
}

function localizedGreeting(language: NexaLanguage): string {
  if (language === "yo") {
    return "Ẹ káàbọ̀ sí Kwabafest! Èmi ni NEXA, ọ̀rẹ́ rẹ olóye. Kí ni orúkọ rẹ? (You can speak or type in Yoruba or English!)";
  }
  if (language === "ha") {
    return "Sannu da zuwa Kwabafest! Sunana NEXA. Menene sunanka? (You can chat in Hausa or English!)";
  }
  return "Hello! Welcome to the world of imagination and innovation at Kwabafest. What's your name?";
}

/**
 * Generates an intelligent, exhibition-ready response locally when no GEMINI_API_KEY
 * is configured yet, preserving visitor name memory, multilingual greetings,
 * author spotlights, and cross-world action buttons.
 */
export function runDemoCompanionTurn(params: {
  input: string;
  visitorName: string | null;
  justAskedName: boolean;
  language?: NexaLanguage;
}): DemoTurnResult {
  const { input, visitorName, justAskedName, language = "en" } = params;
  const lower = input.toLowerCase().trim();

  const extracted =
    extractVisitorName(input) ??
    (justAskedName && input.trim().split(/\s+/).length <= 2
      ? extractVisitorName(input.trim().split(/\s+/)[0] ?? "")
      : null);

  if (
    !visitorName &&
    /^(hi|hello|hey|good morning|good afternoon|yo|bawo|sannu|ekaabo)\b/i.test(
      lower
    ) &&
    !extracted
  ) {
    return {
      text: localizedGreeting(language),
      detectedName: null,
      expression: "welcoming",
    };
  }

  if (extracted && (!visitorName || /my name|call me/i.test(lower))) {
    const meetLine =
      language === "yo"
        ? `Inú mi dùn láti mọ̀ ẹ́, ${extracted}!`
        : language === "ha"
          ? `Na yi farin cikin haɗuwa da kai, ${extracted}!`
          : `Wonderful to meet you, ${extracted}!`;
    return {
      text: `${meetLine} Welcome to Kwabafest. Ask me about science, Nigerian authors, or technology—or jump into ARTIMIND to turn your imagination into digital art!`,
      detectedName: extracted,
      expression: "happy",
      suggestedSection: "art",
      actionLabel: "Try ARTIMIND",
    };
  }

  const namePrefix = visitorName ? `${visitorName}, ` : "";

  // Specific Nigerian & African author spotlights
  if (/\b(achebe|things fall apart)\b/i.test(lower)) {
    return {
      text: `${namePrefix}Chinua Achebe is often called the father of modern African literature. In Things Fall Apart, he wove Igbo proverbs into unforgettable storytelling—showing the dignity, complexity, and resilience of Nigerian communities. Want to explore more authors in the Library?`,
      detectedName: extracted,
      expression: "storytelling",
      suggestedSection: "books",
      actionLabel: "Open Library",
    };
  }

  if (/\b(adichie|chimamanda|single story|purple hibiscus|half of a yellow sun)\b/i.test(lower)) {
    return {
      text: `${namePrefix}Chimamanda Ngozi Adichie reminds us of "The Danger of a Single Story"—that every community holds thousands of rich voices, not just one stereotype. Her books like Purple Hibiscus and Americanah inspire young writers across the world!`,
      detectedName: extracted,
      expression: "storytelling",
      suggestedSection: "books",
      actionLabel: "Explore Authors",
    };
  }

  if (/\b(soyinka|wole|lion and the jewel)\b/i.test(lower)) {
    return {
      text: `${namePrefix}Professor Wole Soyinka became Africa's first Nobel Laureate in Literature in 1986! Through plays like The Lion and the Jewel and memoirs like Aké, he blends Yoruba mythology, sharp wit, and fearless social vision.`,
      detectedName: extracted,
      expression: "storytelling",
      suggestedSection: "books",
      actionLabel: "Open Library",
    };
  }

  if (/\b(okorafor|nnedi|akata witch|binti|africanfuturism)\b/i.test(lower)) {
    return {
      text: `${namePrefix}Nnedi Okorafor pioneered Africanfuturism! In stories like Akata Witch and Binti, Nigerian culture, folklore, and futuristic science-fiction collide—just like what we are building here with NEXA and ARTIMIND!`,
      detectedName: extracted,
      expression: "imagining",
      suggestedSection: "art",
      actionLabel: "Create Afrofuturist Art",
    };
  }

  if (/\b(recommend|book recommendation|what should i read|nigerian literature|famous authors)\b/i.test(lower)) {
    return {
      text: `${namePrefix}here are 3 great picks: try Akata Witch by Nnedi Okorafor for futuristic Nigerian magic, Chike and the River by Chinua Achebe for classic adventure, or Purple Hibiscus by Chimamanda Adichie for powerful coming-of-age storytelling!`,
      detectedName: extracted,
      expression: "storytelling",
      suggestedSection: "books",
      actionLabel: "Open Library of Imagination",
    };
  }

  // Knowledge Orbit topics
  if (/\b(teach me about science|\bscience\b|solar|energy)\b/i.test(lower)) {
    return {
      text: `${namePrefix}science is curiosity turned into discovery! Think about solar energy in Nigeria: rooftops and smart microgrids can capture sunlight to power classrooms, hospitals, and creative labs—clean power straight from the sky!`,
      detectedName: extracted,
      expression: "speaking",
      suggestedSection: "know",
      actionLabel: "Knowledge Orbit",
    };
  }

  if (/\b(teach me about technology|\btechnology\b|ai|artificial intelligence|robot|machine learning)\b/i.test(lower)) {
    return {
      text: `Great question${visitorName ? `, ${visitorName}` : ""}! Artificial Intelligence works by spotting patterns across words, sounds, and images—like a musical ear learning rhythm. Paired with your human imagination, AI turns ideas into stories, code, and art!`,
      detectedName: extracted,
      expression: "speaking",
      suggestedSection: "art",
      actionLabel: "Test AI in ARTIMIND",
    };
  }

  if (/\b(teach me about history|\bhistory\b|benin|nok|zaria)\b/i.test(lower)) {
    return {
      text: `${namePrefix}African history is packed with brilliance! Centuries ago, the Benin Guilds mastered intricate lost-wax bronze casting and engineered massive city earthworks, while scholars in Kano and Timbuktu preserved thousands of astronomy and poetry manuscripts.`,
      detectedName: extracted,
      expression: "speaking",
      suggestedSection: "books",
      actionLabel: "Visit Library",
    };
  }

  if (/\b(teach me about innovation|\binnovation\b|invent|future)\b/i.test(lower)) {
    return {
      text: `${namePrefix}innovation starts when someone asks "What if?"—what if trash became clean fuel, or a school notebook could speak in Yoruba, Hausa, and English? Jump into Creativity Spark to generate a bold invention idea!`,
      detectedName: extracted,
      expression: "happy",
      suggestedSection: "create",
      actionLabel: "Spark an Idea",
    };
  }

  if (/\b(art|draw|paint|image|imagine|city|2100|poem|artimind)\b/i.test(lower)) {
    return {
      text: `${namePrefix}that sounds like an awesome creative vision! Open ARTIMIND to transform that description or poem into digital artwork and save it to the Kwabafest Gallery.`,
      detectedName: extracted,
      expression: "imagining",
      suggestedSection: "art",
      actionLabel: "Open ARTIMIND",
    };
  }

  if (/\b(book|story|folktale|read|tortoise|library)\b/i.test(lower)) {
    return {
      text: `${namePrefix}welcome to the Library of Imagination! You can listen to Nigerian folktales like Tortoise and the Magic Drum with illustrated scenes, or explore iconic African authors.`,
      detectedName: extracted,
      expression: "storytelling",
      suggestedSection: "books",
      actionLabel: "Open Books",
    };
  }

  if (/\b(yoruba|hausa|igbo|language|multilingual)\b/i.test(lower)) {
    return {
      text: `Ẹ káàbọ̀ and Sannu${visitorName ? `, ${visitorName}` : ""}! You can switch between EN, YO, and HA in the top bar right now for multilingual previews, and with a live Gemini 3.8 key I converse fluently in English, Yoruba, and Hausa!`,
      detectedName: extracted,
      expression: "happy",
    };
  }

  return {
    text: `That's a thoughtful idea${visitorName ? `, ${visitorName}` : ""}! Try asking me about Artificial Intelligence, Chinua Achebe, solar energy, or jump into ARTIMIND to see your imagination painted on screen.`,
    detectedName: extracted,
    expression: "speaking",
    suggestedSection: "art",
    actionLabel: "Open ARTIMIND",
  };
}
