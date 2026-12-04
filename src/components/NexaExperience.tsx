"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Download,
  Home,
  Images,
  MessageCircle,
  Mic,
  MicOff,
  Palette,
  Sparkles,
  X,
} from "lucide-react";
import { ArtimindSlideshow } from "@/components/ArtimindSlideshow";
import { GuideDialog } from "@/components/GuideDialog";
import { NexaRobot } from "@/components/NexaRobot";
import { ParticleBackdrop } from "@/components/ParticleBackdrop";
import { StoryDialog } from "@/components/StoryDialog";
import { TopBar } from "@/components/TopBar";
import { useNexaVoice } from "@/hooks/useNexaVoice";
import { useNexaLiveVoice } from "@/hooks/useNexaLiveVoice";
import { buildNexaSystemInstruction } from "@/lib/nexa-persona";
import {
  getGalleryServerSnapshot,
  getGallerySnapshot,
  saveGalleryArtwork,
  subscribeGallery,
} from "@/lib/gallery-storage";
import { extractVisitorName } from "@/lib/nexa-persona";
import type {
  GalleryArtwork,
  NexaExpression,
  NexaLanguage,
  NexaMessage,
  NexaSectionId,
} from "@/types/nexa";

const SECTIONS: Array<{
  id: NexaSectionId;
  name: string;
  hue: number;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "home", name: "Home", hue: 0, icon: Home },
  { id: "talk", name: "Talk", hue: 70, icon: MessageCircle },
  { id: "books", name: "Books", hue: 140, icon: BookOpen },
  { id: "art", name: "ARTIMIND", hue: 215, icon: Palette },
  { id: "know", name: "Knowledge", hue: 290, icon: Compass },
  { id: "create", name: "Creativity", hue: 330, icon: Sparkles },
  { id: "gallery", name: "Gallery", hue: 40, icon: Images },
];

const BOOK_SHELVES = [
  {
    image: "/images/books/african-folktales.jpg",
    emotionTag: "Ancestral Wonder",
    title: "African folktales",
    desc: "Tales of Anansi, tortoises and clever hunters.",
    meaning:
      "Warmth around the moonlit fire—where elders pass courage, humor, and wisdom to wide-eyed children.",
    tab: "story" as const,
    storyId: "tortoise-magic-drum",
  },
  {
    image: "/images/books/nigerian-literature.jpg",
    emotionTag: "Living Heritage",
    title: "Nigerian literature",
    desc: "Meet the books that shaped a nation.",
    meaning:
      "Every page bridges yesterday's courtyards and tomorrow's skylines, preserving a nation's resilience and soul.",
    tab: "authors" as const,
    storyId: "tortoise-magic-drum",
  },
  {
    image: "/images/books/famous-authors.svg",
    emotionTag: "Timeless Mentorship",
    title: "Famous authors",
    desc: "Learn about Achebe, Adichie, Soyinka and more.",
    meaning:
      "Quiet nights lit by a single lamp—where fearless African voices inspire the next dreamer to write.",
    tab: "authors" as const,
    storyId: "tortoise-magic-drum",
  },
  {
    image: "/images/books/story-comes-alive.svg",
    emotionTag: "Pure Enchantment",
    title: "Story Comes Alive",
    desc: "NEXA narrates while pictures appear.",
    meaning:
      "Joyful wonder as imagination bursts off the page—technology and human heart dreaming side by side.",
    tab: "story" as const,
    storyId: "city-of-talking-stars",
  },
];

const ORBIT_PLANETS = [
  "Science",
  "Technology",
  "History",
  "Art",
  "Literature",
  "Innovation",
];

const ART_STYLES = [
  "Afrofuturism",
  "Storybook",
  "Ankara Pop-Art",
  "Poem-to-Art",
] as const;

const ART_CHIPS = [
  "A city floating above the clouds",
  "A baobab tree that glows at night",
  "A market on the moon",
  "A river made of music",
];

const CREATIVE_SPARKS = [
  "Invent a machine that turns dreams into songs.",
  "Design a school where every classroom is a different country.",
  "Write a story about a drum that remembers every village it visited.",
  "Imagine a bridge between two planets. Who walks across it?",
  "Create a superhero powered by kindness.",
  "A city in 2100 where buildings float, trees generate electricity, and cars fly.",
];

const TALK_GREETING: Record<NexaLanguage, string> = {
  en: "Hello! Welcome to the world of imagination and innovation. What’s your name?",
  yo: "Ẹ káàbọ̀ sí Kwabafest! Èmi ni NEXA, ọ̀rẹ́ rẹ olóye. Kí ni orúkọ rẹ?",
  ha: "Sannu da zuwa Kwabafest! Sunana NEXA. Menene sunanka?",
};


export function NexaExperience() {
  const [activeSection, setActiveSection] = useState<NexaSectionId>("home");
  const [expression, setExpression] = useState<NexaExpression>("welcoming");
  const [visitorName, setVisitorName] = useState<string | null>(null);
  const [language, setLanguage] = useState<NexaLanguage>("en");
  const [messages, setMessages] = useState<NexaMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [liveAvailable, setLiveAvailable] = useState(false);

  // ARTIMIND state
  const [artPrompt, setArtPrompt] = useState(ART_CHIPS[0]);
  const [artStyle, setArtStyle] = useState<string>(ART_STYLES[0]);
  const [isPainting, setIsPainting] = useState(false);
  const [hasCreatedArt, setHasCreatedArt] = useState(false);
  const [selectedArtwork, setSelectedArtwork] =
    useState<GalleryArtwork | null>(null);

  // Persisted Gallery across refreshes
  const gallery = useSyncExternalStore(
    subscribeGallery,
    getGallerySnapshot,
    getGalleryServerSnapshot
  );

  // Creativity Spark state
  const [sparkIndex, setSparkIndex] = useState(-1);

  // Modals
  const [guideOpen, setGuideOpen] = useState(false);
  const [storyModal, setStoryModal] = useState<{
    open: boolean;
    storyId: string;
    tab: "story" | "authors";
  }>({ open: false, storyId: "tortoise-magic-drum", tab: "story" });

  // Refs
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const artCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const galleryDialogRef = useRef<HTMLDialogElement | null>(null);

  const greetedRef = useRef(false);
  const lastActivityRef = useRef(0);
  const handleSendRef = useRef<(text: string) => void>(() => {});
  const wheelAccumRef = useRef(0);
  const navLockUntilRef = useRef(0);
  const touchStartRef = useRef<{
    y: number;
    scrollableEl: HTMLElement | null;
    startedAtTop: boolean;
    startedAtBottom: boolean;
  } | null>(null);

  useEffect(() => {
    lastActivityRef.current = Date.now();
  }, []);

  // Check ARTIMIND Gemini image backend availability
  useEffect(() => {
    let active = true;
    fetch("/api/health")
      .then((res) => res.json())
      .then((data: { liveAvailable?: boolean }) => {
        if (active && typeof data.liveAvailable === "boolean") {
          setLiveAvailable(data.liveAvailable);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const [chatMode, setChatMode] = useState<"voice" | "text">("voice");

const voice = useNexaVoice({
    language,
    onTranscript: (spokenText) => {
      handleSendRef.current(spokenText);
    },
  });

  const liveVoice = useNexaLiveVoice({
  systemInstruction: buildNexaSystemInstruction({
    visitorName,
    language,
  }),
});

const activeExpression: NexaExpression = voice.isListening
    ? "listening"
    : isThinking
      ? "thinking"
      : voice.isSpeaking
        ? storyModal.open
          ? "storytelling"
          : "speaking"
        : expression;

  const goToSection = useCallback(
    (id: NexaSectionId) => {
      lastActivityRef.current = Date.now();
      navLockUntilRef.current = Date.now() + 720;
      wheelAccumRef.current = 0;
      setActiveSection(id);

      if (id === "talk" && !greetedRef.current) {
        greetedRef.current = true;
        const greetText = TALK_GREETING[language];
        setTimeout(() => {
          setMessages((prev) => {
            if (prev.length > 0) return prev;
            return [
              {
                id: `greet-${Date.now()}`,
                role: "nexa",
                text: greetText,
                timestamp: Date.now(),
                expression: "welcoming",
              },
            ];
          });
          voice.speak(greetText, {
            onEnd: () => setExpression("idle"),
          });
        }, 550);
      }
    },
    [language, voice]
  );

  // Scroll chat to bottom whenever messages update
  useEffect(() => {
    const el = chatScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isThinking]);

  // Lightbox modal control
  useEffect(() => {
    const dlg = galleryDialogRef.current;
    if (!dlg) return;
    if (selectedArtwork && !dlg.open) {
      dlg.showModal();
    } else if (!selectedArtwork && dlg.open) {
      dlg.close();
    }
  }, [selectedArtwork]);

  // ARTIMIND uses real Gemini-generated images only.
  const paintArtwork = useCallback(
    async (customPrompt?: string, addToGallery = true) => {
      const promptText =
        (customPrompt ?? artPrompt).trim() || "a world of imagination";
      const canvas = artCanvasRef.current;
      if (!canvas || isPainting) return;

      lastActivityRef.current = Date.now();
      setIsPainting(true);
      setExpression("imagining");

      try {
        const res = await fetch("/api/artimind", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: promptText, style: artStyle }),
        });

        const data = (await res.json()) as {
          imageUrl?: string;
          error?: string;
        };

        if (!res.ok || !data.imageUrl) {
          throw new Error(data.error || "ARTIMIND could not create the image.");
        }

        const imageUrl = data.imageUrl;
        const image = new window.Image();

        await new Promise<void>((resolve, reject) => {
          image.onload = () => resolve();
          image.onerror = () => reject(new Error("The generated image could not be displayed."));
          image.src = imageUrl;
        });

        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Your browser could not open the artwork canvas.");

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        setHasCreatedArt(true);

        if (addToGallery) {
          saveGalleryArtwork({
            id: `art-${Date.now()}`,
            title: promptText.length > 42 ? `${promptText.slice(0, 42)}…` : promptText,
            prompt: promptText,
            style: `${artStyle} • Gemini`,
            creatorName: visitorName ?? "Kwabafest Visitor",
            imageUrl,
            createdAt: Date.now(),
          });
        }

        setExpression("happy");
        setTimeout(() => setExpression("idle"), 2400);
      } catch (error) {
        console.error("ARTIMIND:", error);
        const message = error instanceof Error ? error.message : "Image generation failed.";
        window.alert(message);
        setExpression("idle");
      } finally {
        setIsPainting(false);
      }
    },
    [artPrompt, artStyle, isPainting, visitorName]
  );

  const handleSendMessage = useCallback(
    async (rawText: string) => {
      const clean = rawText.trim();
      if (!clean || isThinking) return;

      lastActivityRef.current = Date.now();
      voice.stopSpeaking();

      const userMsg: NexaMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        text: clean,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setChatInput("");
      setIsThinking(true);
      setExpression("thinking");

      let replyText = "";
      let nextExpr: NexaExpression = "speaking";
      let nextName = visitorName;
      let suggestedSection: NexaSectionId | undefined;
      let actionLabel: string | undefined;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: clean,
            visitorName,
            language,
            history: messages.slice(-12).map(({ role, text }) => ({ role, text })),
          }),
        });
        const data = (await res.json()) as {
          text?: string;
          error?: string;
          detectedName?: string | null;
        };

        if (!res.ok || !data.text) {
          throw new Error(data.error || "NEXA couldn't reply. Please try again.");
        }

        replyText = data.text;
        const found = data.detectedName ?? extractVisitorName(clean);
        if (found) nextName = found;
      } catch (error) {
        console.error("NEXA chat:", error);
        replyText = error instanceof Error
          ? error.message
          : "NEXA couldn't reply just now. Please try again.";
      }

      if (nextName !== visitorName) {
        setVisitorName(nextName);
      }

      const nexaMsg: NexaMessage = {
        id: `n-${Date.now()}`,
        role: "nexa",
        text: replyText,
        timestamp: Date.now(),
        expression: nextExpr,
        suggestedSection,
        actionLabel,
      };

      setMessages((prev) => [...prev, nexaMsg]);
      setIsThinking(false);
      setExpression(nextExpr);

      voice.speak(replyText, {
        onEnd: () => setExpression("idle"),
      });
    },
    [isThinking, language, messages, visitorName, voice]
  );

  useEffect(() => {
    handleSendRef.current = handleSendMessage;
  }, [handleSendMessage]);

  const handleSelectLanguage = (nextLang: NexaLanguage) => {
    lastActivityRef.current = Date.now();
    setLanguage(nextLang);
    if (nextLang !== "en") {
      const label = nextLang === "yo" ? "Yoruba" : "Hausa";
      const greet =
        nextLang === "yo"
          ? `Ẹ káàbọ̀${visitorName ? `, ${visitorName}` : ""}! Switched to Yoruba preview mode.`
          : `Sannu da zuwa${visitorName ? `, ${visitorName}` : ""}! Switched to Hausa preview mode.`;
      setMessages((prev) => [
        ...prev,
        {
          id: `lang-${Date.now()}`,
          role: "nexa",
          text: `${greet} (Full ${label} voice & reasoning unlocks natively with Gemini 3.8 Live!)`,
          timestamp: Date.now(),
          expression: "happy",
        },
      ]);
      voice.speak(greet);
    }
  };

  const handleNewVisitor = useCallback(() => {
    voice.stopSpeaking();
    voice.stopListening();
    setVisitorName(null);
    setLanguage("en");
    setMessages([]);
    setHasCreatedArt(false);
    greetedRef.current = false;
    setExpression("welcoming");
    lastActivityRef.current = Date.now();
    goToSection("home");
  }, [goToSection, voice]);

  // Auto-reset kiosk session after 120s of inactivity
  useEffect(() => {
    const timer = setInterval(() => {
      if (
        Date.now() - lastActivityRef.current > 120_000 &&
        (visitorName || messages.length > 1)
      ) {
        handleNewVisitor();
      }
    }, 15_000);
    return () => clearInterval(timer);
  }, [handleNewVisitor, messages.length, visitorName]);

  // Tactile wheel & touch resistance (no scrollbar, deliberate step threshold)
  const stepSection = useCallback(
    (direction: 1 | -1) => {
      const idx = SECTIONS.findIndex((s) => s.id === activeSection);
      const nextIdx = Math.max(
        0,
        Math.min(SECTIONS.length - 1, idx + direction)
      );
      if (nextIdx !== idx) {
        goToSection(SECTIONS[nextIdx].id);
      }
    },
    [activeSection, goToSection]
  );

  const handleWheel = (e: React.WheelEvent<HTMLElement>) => {
    if (guideOpen || storyModal.open || selectedArtwork) return;

    const scrollable = (e.target as HTMLElement | null)?.closest(
      ".nexa-scroll"
    ) as HTMLElement | null;
    if (scrollable && scrollable.scrollHeight > scrollable.clientHeight) {
      const atTop = scrollable.scrollTop <= 1;
      const atBottom =
        scrollable.scrollTop + scrollable.clientHeight >=
        scrollable.scrollHeight - 1;
      if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) {
        wheelAccumRef.current = 0;
        return;
      }
    }

    const now = Date.now();
    if (now < navLockUntilRef.current) {
      wheelAccumRef.current = 0;
      return;
    }

    wheelAccumRef.current += e.deltaY;
    if (Math.abs(wheelAccumRef.current) >= 160) {
      const dir: 1 | -1 = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      stepSection(dir);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const y = e.touches[0]?.clientY;
    if (y === undefined) return;
    const scrollable = (e.target as HTMLElement | null)?.closest(
      ".nexa-scroll"
    ) as HTMLElement | null;
    const canScroll = Boolean(
      scrollable && scrollable.scrollHeight > scrollable.clientHeight + 2
    );
    touchStartRef.current = {
      y,
      scrollableEl: canScroll ? scrollable : null,
      startedAtTop: scrollable ? scrollable.scrollTop <= 2 : true,
      startedAtBottom: scrollable
        ? scrollable.scrollTop + scrollable.clientHeight >=
          scrollable.scrollHeight - 2
        : true,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    if (guideOpen || storyModal.open || selectedArtwork) return;
    if (Date.now() < navLockUntilRef.current) return;

    const endY = e.changedTouches[0]?.clientY ?? start.y;
    const diff = start.y - endY;
    if (Math.abs(diff) < 85) return;

    // If user swiped inside an inner scrollable box (#chat, #books, #gallery) that wasn't at its edge, don't flip page
    if (start.scrollableEl) {
      if (diff > 0 && !start.startedAtBottom) return;
      if (diff < 0 && !start.startedAtTop) return;
    }

    stepSection(diff > 0 ? 1 : -1);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (
        e.code === "Space" &&
        !e.repeat &&
        tag !== "BUTTON" &&
        activeSection === "talk"
      ) {
        e.preventDefault();
        voice.toggleListening();
      } else if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        stepSection(1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        stepSection(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSection, stepSection, voice]);

  const activeIdx = SECTIONS.findIndex((s) => s.id === activeSection);
  const activeHue = SECTIONS[activeIdx]?.hue ?? 0;

  const sparkText =
    sparkIndex < 0
      ? "Tap the button for an idea."
      : CREATIVE_SPARKS[sparkIndex % CREATIVE_SPARKS.length];

  const handleSparkToArt = () => {
    if (sparkIndex < 0) return;
    setArtPrompt(sparkText);
    goToSection("art");
    setTimeout(() => {
      void paintArtwork(sparkText, true);
    }, 500);
  };

  return (
    <>
      <ParticleBackdrop hue={activeHue} />

      <TopBar
        visitorName={visitorName}
        liveAvailable={liveAvailable}
        language={language}
        onSelectLanguage={handleSelectLanguage}
        isMuted={voice.isMuted}
        onToggleMute={() => {
          if (!voice.isMuted) voice.stopSpeaking();
          voice.setIsMuted(!voice.isMuted);
        }}
        onNewVisitor={handleNewVisitor}
        onOpenGuide={() => setGuideOpen(true)}
        onGoHome={() => goToSection("home")}
      />

      {/* Right Side Vertical Dots (with tactile resistance) */}
      <nav className="nexa-dots" aria-label="Page navigation">
        {SECTIONS.map((s) => {
          const isOn = activeSection === s.id;
          return (
            <button
              key={s.id}
              type="button"
              title={s.name}
              aria-label={`Go to ${s.name}`}
              aria-current={isOn ? "page" : undefined}
              onClick={() => goToSection(s.id)}
              className={isOn ? "on" : ""}
            />
          );
        })}
      </nav>

      {/* Compact Translucent Icon Bottom Nav Bar */}
      <nav
        aria-label="Quick section switcher"
        className="fixed bottom-[calc(10px+env(safe-area-inset-bottom,0px))] left-1/2 z-25 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-0.5 sm:gap-1 rounded-xl border border-white/14 bg-white/5 p-1 backdrop-blur-md"
      >
        {SECTIONS.map((s) => {
          const Icon = s.icon;
          const isOn = activeSection === s.id;
          return (
            <button
              key={s.id}
              type="button"
              title={s.name}
              aria-label={s.name}
              aria-current={isOn ? "page" : undefined}
              onClick={() => goToSection(s.id)}
              className={`cursor-pointer inline-flex items-center gap-1.5 rounded-lg px-2 sm:px-2.5 py-1.5 text-[11px] font-semibold transition-all ${
                isOn
                  ? "border border-white/25 bg-gradient-to-r from-[#2DE2C9]/28 via-[#F5B83D]/22 to-[#FF4D8D]/28 text-white shadow-[0_0_14px_rgba(45,226,201,0.2)]"
                  : "border border-transparent bg-transparent text-[#B4B1D6] hover:bg-white/8 hover:text-white"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden md:inline">{s.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Controlled 7-Page Deck (zero scrollbar, smooth damped transitions) */}
      <main
        className="nexa-snap"
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="nexa-track"
          style={{
            transform: `translate3d(0, -${activeIdx * 100}dvh, 0)`,
          }}
        >
          {/* 1. HOME */}
          <section
            id="home"
            className={`nexa-section !gap-5 ${activeSection === "home" ? "on" : ""}`}
          >
            <div className="rv">
              <NexaRobot
                expression={activeExpression}
                audioLevel={voice.audioLevel}
                size="hero"
                onTap={() => goToSection("talk")}
              />
            </div>
            <h1 className="nexa-h1 rv">NEXA</h1>
            <p className="nexa-lead nexa-home-lead rv">
              Your intelligent creative companion. Talk to me, hear a story, or
              turn your imagination into art.
            </p>
            <button
              type="button"
              onClick={() => goToSection("talk")}
              className="nexa-btn nexa-btn-hero rv"
            >
              Say hello
            </button>
          </section>

          {/* 2. TALK */}
          <section
            id="talk"
            className={`nexa-section ${activeSection === "talk" ? "on" : ""}`}
          >
            <div className="rv">
              <NexaRobot
                expression={activeExpression}
                audioLevel={voice.audioLevel}
                size="small"
                onTap={() => voice.toggleListening()}
              />
            </div>
            <h2 className="nexa-h2 rv">Talk to NEXA</h2>

            
          <section className="flex w-full flex-col items-center gap-3">
            <div className="flex items-center justify-center gap-2 text-sm">
              <button
                type="button"
                onClick={() => {
                  void liveVoice.stopListening();
                  setChatMode("voice");
                }}
                className={`rounded-full px-4 py-2 transition ${
                  chatMode === "voice"
                    ? "bg-white text-black"
                    : "border border-white/20 text-white/70"
                }`}
              >
                Voice chat
              </button>
              <span className="text-white/40">|</span>
              <button
                type="button"
                onClick={() => {
                  void liveVoice.stopListening();
                  setChatMode("text");
                }}
                className={`rounded-full px-4 py-2 transition ${
                  chatMode === "text"
                    ? "bg-white text-black"
                    : "border border-white/20 text-white/70"
                }`}
              >
                Text chat
              </button>
            </div>

            {chatMode === "voice" ? (
              <div className="flex w-full max-w-[740px] flex-col items-center gap-5 py-8 text-center">
                <div className={`nexa-wave ${liveVoice.isListening || liveVoice.isSpeaking ? "live" : ""}`}>
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>

                <p className="text-sm text-white/70" aria-live="polite">
                  {liveVoice.voiceError
                    ? liveVoice.voiceError
                    : liveVoice.isSpeaking
                      ? "NEXA is speaking..."
                      : liveVoice.isListening
                        ? "Listening — speak naturally"
                        : "Start a voice conversation with NEXA"}
                </p>

                <button
                  type="button"
                  onClick={() => void liveVoice.toggleListening()}
                  className={`flex h-16 w-16 items-center justify-center rounded-full transition ${
                    liveVoice.isListening
                      ? "bg-red-500 text-white"
                      : "bg-white text-black"
                  }`}
                  aria-label={liveVoice.isListening ? "End voice chat" : "Start voice chat"}
                >
                  {liveVoice.isListening ? <MicOff size={25} /> : <Mic size={25} />}
                </button>

                <p className="max-w-sm text-xs text-white/45">
                  Voice conversations are handled live. Your spoken conversation is not displayed as text messages here.
                </p>
              </div>
            ) : (
              <>
                <div
                  ref={chatScrollRef}
                  aria-live="polite"
                  className="nexa-glass nexa-scroll rv flex min-h-[120px] max-h-[min(32dvh,290px)] w-full max-w-[740px] flex-1 flex-col gap-3 overflow-y-auto p-3.5 text-left sm:p-5"
                >
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`max-w-[90%] rounded-2xl px-4 py-3 ${
                        msg.role === "user"
                          ? "ml-auto bg-white/15 text-white"
                          : "mr-auto bg-white/5 text-white"
                      }`}
                    >
                      <p className="whitespace-pre-wrap text-sm leading-relaxed">
                        {msg.text}
                      </p>
                      {msg.role === "nexa" && msg.suggestedSection && (
                        <button
                          type="button"
                          onClick={() => setActiveSection(msg.suggestedSection!)}
                          className="mt-2 text-xs underline"
                        >
                          {msg.actionLabel || "Explore this"}
                        </button>
                      )}
                    </div>
                  ))}

                  {isThinking && (
                    <p className="text-sm text-white/50">NEXA is thinking...</p>
                  )}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleSendMessage(chatInput);
                  }}
                  className="rv flex w-full max-w-[740px] items-center gap-2"
                >
                  <input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Message NEXA..."
                    className="nexa-glass min-w-0 flex-1 rounded-full px-4 py-3 text-sm text-white outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!chatInput.trim() || isThinking}
                    className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black disabled:opacity-40"
                  >
                    Send
                  </button>
                </form>
              </>
            )}
          </section>
          </section>

          {/* 3. BOOKS — THE LIBRARY OF IMAGINATION */}
          <section
            id="books"
            className={`nexa-section ${activeSection === "books" ? "on" : ""}`}
          >
            <h2 className="nexa-h2 rv">The Library of Imagination</h2>
            <p className="nexa-lead rv">
              Pick a shelf. Feel the story behind every page as NEXA brings
              words and pictures alive.
            </p>
            <div className="nexa-scroll rv grid max-h-[58dvh] w-full max-w-[1140px] grid-cols-1 gap-3.5 overflow-y-auto p-1 sm:grid-cols-2 lg:grid-cols-4">
              {BOOK_SHELVES.map((shelf) => (
                <button
                  key={shelf.title}
                  type="button"
                  onClick={() =>
                    setStoryModal({
                      open: true,
                      storyId: shelf.storyId,
                      tab: shelf.tab,
                    })
                  }
                  className="nexa-book-card nexa-glass group"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#06081a]">
                    <Image
                      src={shelf.image}
                      alt={`${shelf.title} — ${shelf.meaning}`}
                      fill
                      unoptimized
                      className="nexa-living-media object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080A1F] via-[#080A1F]/25 to-transparent" />
                    <span className="absolute left-3 bottom-2.5 rounded-md border border-white/20 bg-[#080A1F]/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F5B83D] backdrop-blur-sm">
                      {shelf.emotionTag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <b className="font-display text-base sm:text-lg text-white group-hover:text-[#2DE2C9] transition-colors">
                      {shelf.title}
                    </b>
                    <span className="mt-1 text-xs sm:text-sm font-medium text-[#F3F1FF]/90 leading-snug">
                      {shelf.desc}
                    </span>
                    <span className="mt-2 text-xs leading-relaxed text-[#B4B1D6]">
                      {shelf.meaning}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 4. ARTIMIND */}
          <section
            id="art"
            className={`nexa-section ${activeSection === "art" ? "on" : ""}`}
          >
            <h2 className="nexa-h2 rv">ARTIMIND</h2>
            <p className="nexa-lead rv">
              Describe a world or paste a poem. Watch it turn into a picture.
            </p>

            <div className="rv relative w-full max-w-[min(100%,480px,36dvh)] sm:max-w-[min(100%,510px,46dvh)] aspect-[3/2]">
              <canvas
                ref={artCanvasRef}
                width={600}
                height={400}
                aria-label="Your artwork"
                className={`h-full w-full rounded-[22px] border border-white/16 bg-[#0d1030] shadow-2xl ${
                  hasCreatedArt ? "block" : "hidden"
                }`}
              />
              {!hasCreatedArt && (
                <ArtimindSlideshow
                  onUsePrompt={(prompt) => {
                    setArtPrompt(prompt);
                    void paintArtwork(prompt, true);
                  }}
                />
              )}
              {hasCreatedArt && !isPainting && (
                <button
                  type="button"
                  onClick={() => setHasCreatedArt(false)}
                  className="cursor-pointer absolute right-3 top-3 rounded-md border border-white/20 bg-[#080A1F]/70 px-2.5 py-1 text-[11px] font-semibold text-[#F3F1FF] backdrop-blur-md transition-colors hover:border-[#2DE2C9]"
                >
                  View Showcase
                </button>
              )}
              {isPainting && (
                <div className="absolute inset-0 flex items-center justify-center rounded-[22px] bg-[#080A1F]/70 backdrop-blur-sm">
                  <span className="inline-flex items-center gap-2 font-display text-base text-[#2DE2C9]">
                    <Sparkles className="h-5 w-5 animate-spin" />
                    Painting in {artStyle}...
                  </span>
                </div>
              )}
            </div>

            {/* Compact Style Selector */}
            <div className="rv flex w-full max-w-[660px] flex-wrap items-center justify-center gap-1.5">
              {ART_STYLES.map((styleName) => {
                const active = artStyle === styleName;
                return (
                  <button
                    key={styleName}
                    type="button"
                    onClick={() => setArtStyle(styleName)}
                    className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      active
                        ? "border-[#F5B83D] bg-[#F5B83D]/20 text-[#F5B83D]"
                        : "border-white/14 bg-white/5 text-[#B4B1D6] hover:text-white"
                    }`}
                  >
                    {styleName}
                  </button>
                );
              })}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void paintArtwork(artPrompt, true);
              }}
              className="rv flex w-full max-w-[660px] flex-wrap sm:flex-nowrap items-center justify-center gap-2"
            >
              <input
                value={artPrompt}
                onChange={(e) => setArtPrompt(e.target.value)}
                placeholder={
                  artStyle === "Poem-to-Art"
                    ? "Write or paste a short poem (e.g. Golden rain over Lagos)…"
                    : "A city in 2100 where buildings float…"
                }
                aria-label="Describe your picture"
                className="min-w-0 flex-1 rounded-full border border-white/16 bg-white/7 px-5 py-3 text-sm sm:text-base text-[#F3F1FF] placeholder:text-[#B4B1D6]/75 backdrop-blur-md focus:border-[#2DE2C9] focus:outline-none"
              />
              <button
                type="submit"
                disabled={isPainting}
                className="nexa-btn text-sm sm:text-base whitespace-nowrap"
              >
                {isPainting ? "Creating..." : "Create art"}
              </button>
            </form>

            <div className="rv flex w-full max-w-[700px] flex-wrap justify-center gap-1.5 sm:gap-2">
              {ART_CHIPS.map((chip, idx) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setArtPrompt(chip);
                    void paintArtwork(chip, true);
                  }}
                  className={`cursor-pointer rounded-full border border-white/16 bg-white/7 px-3 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-sm text-[#F3F1FF] transition-colors hover:border-[#2DE2C9] ${
                    idx >= 2 ? "hidden sm:inline-flex" : ""
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>
          </section>

          {/* 5. KNOWLEDGE EXPLORER */}
          <section
            id="know"
            className={`nexa-section ${activeSection === "know" ? "on" : ""}`}
          >
            <h2 className="nexa-h2 rv">Knowledge Explorer</h2>
            <p className="nexa-lead rv">
              Tap a planet and ask NEXA anything about it.
            </p>

            <div className="nexa-orbit rv">
              <div className="nexa-orbit-core">Ask me</div>
              {ORBIT_PLANETS.map((topic, idx) => (
                <button
                  key={topic}
                  type="button"
                  style={
                    {
                      "--a": `${(idx * 360) / ORBIT_PLANETS.length}deg`,
                    } as React.CSSProperties
                  }
                  onClick={() => {
                    goToSection("talk");
                    setTimeout(
                      () => void handleSendMessage(`Teach me about ${topic}`),
                      700
                    );
                  }}
                  className="nexa-planet"
                >
                  {topic}
                </button>
              ))}
            </div>
          </section>

          {/* 6. CREATIVITY SPARK */}
          <section
            id="create"
            className={`nexa-section ${activeSection === "create" ? "on" : ""}`}
          >
            <h2 className="nexa-h2 rv">Creativity Spark</h2>
            <div className="nexa-glass rv grid min-h-[5.5em] max-w-[26ch] place-items-center px-7 py-6 font-display text-[clamp(1.2rem,3.6vw,2.05rem)] leading-snug text-white">
              {sparkText}
            </div>
            <div className="rv flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => setSparkIndex((prev) => prev + 1)}
                className="nexa-btn text-sm sm:text-base"
              >
                Spark an idea
              </button>
              <button
                type="button"
                onClick={handleSparkToArt}
                disabled={sparkIndex < 0}
                className="nexa-btn-ghost text-sm sm:text-base disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Turn it into art
              </button>
            </div>
          </section>

          {/* 7. GALLERY OF IMAGINATION */}
          <section
            id="gallery"
            className={`nexa-section ${activeSection === "gallery" ? "on" : ""}`}
          >
            <h2 className="nexa-h2 rv">Gallery of Imagination</h2>
            <p className="nexa-lead rv">
              Everything visitors create today appears here (saved across
              refreshes).
            </p>

            <div className="nexa-scroll rv grid max-h-[50dvh] w-full max-w-[960px] grid-cols-[repeat(auto-fill,minmax(175px,1fr))] gap-4 overflow-y-auto p-1">
              {gallery.length === 0 ? (
                <div className="col-span-full py-10 text-base text-[#B4B1D6]">
                  No artwork yet. Create one in ARTIMIND.
                </div>
              ) : (
                gallery.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => setSelectedArtwork(art)}
                    className="cursor-pointer group overflow-hidden rounded-2xl border border-white/16 bg-white/5 text-left transition-transform hover:-translate-y-1 hover:border-[#F5B83D]"
                  >
                    <div className="relative aspect-[3/2] w-full">
                      <Image
                        src={art.imageUrl}
                        alt={art.title}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                    <p className="truncate px-3 py-2 text-xs sm:text-sm font-medium text-[#F3F1FF]">
                      {art.title}
                    </p>
                  </button>
                ))
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Story Comes Alive & Authors Modal */}
      <StoryDialog
        key={`${storyModal.storyId}-${storyModal.tab}-${storyModal.open}`}
        open={storyModal.open}
        initialStoryId={storyModal.storyId}
        initialTab={storyModal.tab}
        isSpeaking={voice.isSpeaking}
        onNarrate={(text) => {
          setExpression("storytelling");
          voice.speak(text, {
            rate: 0.96,
            pitch: 1.03,
            onEnd: () => setExpression("idle"),
          });
        }}
        onStopNarration={() => {
          voice.stopSpeaking();
          setExpression("idle");
        }}
        onAskNexa={(prompt) => {
          goToSection("talk");
          setTimeout(() => void handleSendMessage(prompt), 550);
        }}
        onClose={() => setStoryModal((prev) => ({ ...prev, open: false }))}
      />

      {/* Gallery Lightbox Modal */}
      <dialog
        ref={galleryDialogRef}
        onClose={() => setSelectedArtwork(null)}
        aria-labelledby="lightbox-title"
        className="m-auto w-[min(92vw,720px)] rounded-[26px] border border-white/15 bg-[#0b0e28] p-4 sm:p-6 text-[#F3F1FF] shadow-2xl"
      >
        {selectedArtwork && (
          <div className="space-y-4 text-left">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#2DE2C9]">
                  {selectedArtwork.style} • {selectedArtwork.creatorName}
                </span>
                <h2
                  id="lightbox-title"
                  className="font-display text-lg font-bold text-white"
                >
                  {selectedArtwork.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArtwork(null)}
                aria-label="Close preview"
                className="cursor-pointer rounded-lg border border-white/15 bg-white/5 p-2 text-[#B4B1D6] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-white/15">
              <Image
                src={selectedArtwork.imageUrl}
                alt={selectedArtwork.title}
                fill
                unoptimized
                className="object-cover"
              />
            </div>

            <p className="text-xs sm:text-sm text-[#B4B1D6]">
              <strong className="text-white">Prompt:</strong>{" "}
              {selectedArtwork.prompt}
            </p>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  const link = document.createElement("a");
                  link.href = selectedArtwork.imageUrl;
                  link.download = `nexa-${selectedArtwork.id}.png`;
                  link.click();
                }}
                className="nexa-btn inline-flex items-center gap-2 !py-2 !px-4 text-xs sm:text-sm"
              >
                <Download className="h-4 w-4" />
                Download Artwork
              </button>
            </div>
          </div>
        )}
      </dialog>

      <GuideDialog
        open={guideOpen}
        liveAvailable={liveAvailable}
        onClose={() => setGuideOpen(false)}
      />
    </>
  );
}
