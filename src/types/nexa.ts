export type NexaExpression =
  | "idle"
  | "welcoming"
  | "listening"
  | "thinking"
  | "speaking"
  | "happy"
  | "imagining"
  | "storytelling";

export type NexaWorld =
  | "hub"
  | "artimind"
  | "books"
  | "knowledge"
  | "gallery";

export type NexaSectionId =
  | "home"
  | "talk"
  | "books"
  | "art"
  | "know"
  | "create"
  | "gallery";

export type NexaLanguage = "en" | "yo" | "ha";

export interface NexaMessage {
  id: string;
  role: "user" | "nexa" | "system";
  text: string;
  timestamp: number;
  world?: NexaWorld;
  expression?: NexaExpression;
  suggestedSection?: NexaSectionId;
  actionLabel?: string;
}

export interface VisitorSession {
  sessionId: string;
  visitorName: string | null;
  interactionId: string | null;
  language: NexaLanguage;
  turns: number;
  lastActiveAt: number;
}

export interface GalleryArtwork {
  id: string;
  title: string;
  prompt: string;
  style: string;
  creatorName: string;
  imageUrl: string;
  createdAt: number;
  isSample?: boolean;
}

export interface StoryScene {
  id: string;
  title: string;
  narration: string;
  illustrationSvg: string;
  caption: string;
}

export interface FolktaleStory {
  id: string;
  title: string;
  origin: string;
  moral: string;
  durationLabel: string;
  accentColor: string;
  scenes: StoryScene[];
}

export interface AfricanAuthor {
  name: string;
  country: string;
  notableWorks: string[];
  highlight: string;
  promptHook: string;
}

export interface KnowledgeTopic {
  id: string;
  title: string;
  category: "Science" | "Technology" | "History" | "Literature" | "Art";
  summary: string;
  starterPrompt: string;
  accent: string;
}
