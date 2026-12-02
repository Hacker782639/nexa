"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArtimindWorld } from "@/components/ArtimindWorld";
import { BooksWorld } from "@/components/BooksWorld";
import { CompanionHub } from "@/components/CompanionHub";
import { ControlDock } from "@/components/ControlDock";
import { GalleryView } from "@/components/GalleryView";
import { GuideDialog } from "@/components/GuideDialog";
import { KnowledgeWorld } from "@/components/KnowledgeWorld";
import { TopBar } from "@/components/TopBar";
import { useNexaVoice } from "@/hooks/useNexaVoice";
import { runDemoCompanionTurn } from "@/lib/demo-engine";
import { SAMPLE_GALLERY_ARTWORKS } from "@/lib/nexa-data";
import { extractVisitorName } from "@/lib/nexa-persona";
import type {
  GalleryArtwork,
  NexaExpression,
  NexaLanguage,
  NexaMessage,
  NexaWorld,
} from "@/types/nexa";

const WELCOME_MESSAGE =
  "Hello! Welcome to the world of imagination and innovation at Kwabafest. Tap the microphone or type below to say hello—what's your name?";

function createInitialMessages(): NexaMessage[] {
  return [
    {
      id: "welcome-1",
      role: "nexa",
      text: WELCOME_MESSAGE,
      timestamp: 0,
      world: "hub",
      expression: "welcoming",
    },
  ];
}

export function NexaExperience() {
  const [world, setWorld] = useState<NexaWorld>("hub");
  const [expression, setExpression] = useState<NexaExpression>("welcoming");
  const [visitorName, setVisitorName] = useState<string | null>(null);
  const [interactionId, setInteractionId] = useState<string | null>(null);
  const [language, setLanguage] = useState<NexaLanguage>("en");
  const [messages, setMessages] = useState<NexaMessage[]>(createInitialMessages);
  const [isThinking, setIsThinking] = useState(false);
  const [liveAvailable, setLiveAvailable] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [gallery, setGallery] = useState<GalleryArtwork[]>(SAMPLE_GALLERY_ARTWORKS);

  const lastActivityRef = useRef<number>(0);

  useEffect(() => {
    lastActivityRef.current = Date.now();
  }, []);

  // Check whether GEMINI_API_KEY is configured on server
  useEffect(() => {
    let active = true;
    fetch("/api/health")
      .then((res) => res.json())
      .then((data: { liveAvailable?: boolean }) => {
        if (active && typeof data.liveAvailable === "boolean") {
          setLiveAvailable(data.liveAvailable);
        }
      })
      .catch(() => {
        // Keep demo mode silently
      });
    return () => {
      active = false;
    };
  }, []);

  const switchWorld = useCallback((nextWorld: NexaWorld) => {
    lastActivityRef.current = Date.now();
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduced) {
      doc.startViewTransition(() => setWorld(nextWorld));
    } else {
      setWorld(nextWorld);
    }
  }, []);

  const handleSendRef = useRef<(text: string) => void>(() => {});

  const voice = useNexaVoice({
    onTranscript: (spokenText) => {
      handleSendRef.current(spokenText);
    },
  });

  // Derive visual expression smoothly from active voice state
  const activeExpression: NexaExpression = voice.isListening
    ? "listening"
    : isThinking
      ? "thinking"
      : voice.isSpeaking
        ? world === "books"
          ? "storytelling"
          : "speaking"
        : expression;

  const handleSendMessage = useCallback(
    async (rawText: string) => {
      const clean = rawText.trim();
      if (!clean || isThinking) return;

      lastActivityRef.current = Date.now();
      voice.stopSpeaking();

      const userMsg: NexaMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        text: clean,
        timestamp: Date.now(),
        world,
      };

      const lastNexaMsg = [...messages].reverse().find((m) => m.role === "nexa");
      const justAskedName = Boolean(
        lastNexaMsg?.text.toLowerCase().includes("what's your name")
      );

      setMessages((prev) => [...prev, userMsg]);
      setIsThinking(true);
      setExpression("thinking");

      let replyText = "";
      let nextExpr: NexaExpression = "speaking";
      let nextWorld: NexaWorld | undefined;
      let nextVisitorName = visitorName;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: clean,
            visitorName,
            interactionId,
            language,
          }),
        });

        const data = (await res.json()) as {
          demoFallback?: boolean;
          text?: string;
          interactionId?: string;
          detectedName?: string | null;
        };

        if (!data.demoFallback && data.text) {
          replyText = data.text;
          if (data.interactionId) setInteractionId(data.interactionId);
          const foundName = data.detectedName ?? extractVisitorName(clean);
          if (foundName) nextVisitorName = foundName;
        } else {
          await new Promise((r) => setTimeout(r, 420));
          const demo = runDemoCompanionTurn({
            input: clean,
            visitorName,
            justAskedName,
          });
          replyText = demo.text;
          nextExpr = demo.expression;
          nextWorld = demo.suggestedWorld;
          if (demo.detectedName) nextVisitorName = demo.detectedName;
        }
      } catch {
        const demo = runDemoCompanionTurn({
          input: clean,
          visitorName,
          justAskedName,
        });
        replyText = demo.text;
        nextExpr = demo.expression;
        nextWorld = demo.suggestedWorld;
        if (demo.detectedName) nextVisitorName = demo.detectedName;
      }

      if (nextVisitorName !== visitorName) {
        setVisitorName(nextVisitorName);
      }

      const nexaMsg: NexaMessage = {
        id: `nexa-${Date.now()}`,
        role: "nexa",
        text: replyText,
        timestamp: Date.now(),
        world: nextWorld ?? world,
        expression: nextExpr,
      };

      setMessages((prev) => [...prev, nexaMsg]);
      setIsThinking(false);
      setExpression(nextExpr);

      if (nextWorld && nextWorld !== world) {
        switchWorld(nextWorld);
      }

      voice.speak(replyText, {
        onEnd: () => setExpression("idle"),
      });
    },
    [
      interactionId,
      isThinking,
      language,
      messages,
      switchWorld,
      visitorName,
      voice,
      world,
    ]
  );

  useEffect(() => {
    handleSendRef.current = handleSendMessage;
  }, [handleSendMessage]);

  const handleNewVisitor = useCallback(() => {
    voice.stopSpeaking();
    voice.stopListening();
    setVisitorName(null);
    setInteractionId(null);
    setLanguage("en");
    setMessages(createInitialMessages());
    setExpression("welcoming");
    switchWorld("hub");
    lastActivityRef.current = Date.now();
  }, [switchWorld, voice]);

  // Auto-reset kiosk session after 120s of inactivity if visitor has started chatting
  useEffect(() => {
    const timer = setInterval(() => {
      const idleMs = Date.now() - lastActivityRef.current;
      if (idleMs > 120_000 && (visitorName || messages.length > 1)) {
        handleNewVisitor();
      }
    }, 15_000);
    return () => clearInterval(timer);
  }, [handleNewVisitor, messages.length, visitorName]);

  // Desktop Spacebar Push-to-Talk shortcut when not typing in an input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== "Space" || e.repeat) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "BUTTON") return;
      e.preventDefault();
      voice.toggleListening();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [voice]);

  const handleTapRobot = () => {
    lastActivityRef.current = Date.now();
    setExpression("happy");
    const greeting = visitorName
      ? `Hey ${visitorName}! Ready to imagine something amazing together?`
      : "Hello! Welcome to Kwabafest. Tell me your name or pick a world to explore!";
    voice.speak(greeting, {
      onEnd: () => setExpression("idle"),
    });
  };

  const handleSelectLanguage = (nextLang: NexaLanguage) => {
    lastActivityRef.current = Date.now();
    setLanguage(nextLang);
    if (nextLang !== "en") {
      const label = nextLang === "yo" ? "Yoruba" : "Hausa";
      const notice: NexaMessage = {
        id: `lang-${Date.now()}`,
        role: "nexa",
        text: `${label} mode is queued for Phase 4 multilingual tuning (powered natively by Gemini 3.8 Live!). Switching prompt preference to ${label}.`,
        timestamp: Date.now(),
        expression: "happy",
      };
      setMessages((prev) => [...prev, notice]);
      voice.speak(notice.text);
    }
  };

  const handleAskFromWorld = (prompt: string) => {
    switchWorld("hub");
    handleSendMessage(prompt);
  };

  const handleSaveToGallery = (art: GalleryArtwork) => {
    setGallery((prev) => [art, ...prev]);
  };

  return (
    <div className="nexa-backdrop relative flex min-h-dvh flex-col">
      {/* Subtle dot grid texture */}
      <div
        aria-hidden="true"
        className="nexa-grid-overlay pointer-events-none fixed inset-0 opacity-35"
      />

      <TopBar
        world={world}
        onSelectWorld={switchWorld}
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
      />

      <main className="relative z-10 flex-1 pb-4">
        {world === "hub" && (
          <CompanionHub
            expression={activeExpression}
            audioLevel={voice.audioLevel}
            visitorName={visitorName}
            messages={messages}
            isThinking={isThinking}
            onTapRobot={handleTapRobot}
            onQuickPrompt={handleSendMessage}
            onSelectWorld={switchWorld}
          />
        )}

        {world === "artimind" && (
          <ArtimindWorld
            visitorName={visitorName}
            liveAvailable={liveAvailable}
            expression={activeExpression}
            audioLevel={voice.audioLevel}
            onSetExpression={setExpression}
            onSaveToGallery={handleSaveToGallery}
            onSpeakFeedback={(text) => voice.speak(text)}
          />
        )}

        {world === "books" && (
          <BooksWorld
            expression={activeExpression}
            audioLevel={voice.audioLevel}
            isSpeaking={voice.isSpeaking}
            onNarrateScene={(text) => {
              setExpression("storytelling");
              voice.speak(text, {
                rate: 0.96,
                pitch: 1.02,
                onEnd: () => setExpression("idle"),
              });
            }}
            onStopNarration={() => {
              voice.stopSpeaking();
              setExpression("idle");
            }}
            onAskAboutAuthor={handleAskFromWorld}
          />
        )}

        {world === "knowledge" && (
          <KnowledgeWorld
            expression={activeExpression}
            audioLevel={voice.audioLevel}
            onExploreTopic={handleAskFromWorld}
          />
        )}

        {world === "gallery" && (
          <GalleryView
            artworks={gallery}
            onCreateNew={() => switchWorld("artimind")}
          />
        )}
      </main>

      <ControlDock
        world={world}
        onSelectWorld={switchWorld}
        isListening={voice.isListening}
        isThinking={isThinking}
        interimTranscript={voice.interimTranscript}
        voiceError={voice.voiceError}
        recognitionSupported={voice.recognitionSupported}
        onToggleListening={voice.toggleListening}
        onSendMessage={(text) => {
          if (world !== "hub") switchWorld("hub");
          handleSendMessage(text);
        }}
      />

      <GuideDialog
        open={guideOpen}
        liveAvailable={liveAvailable}
        onClose={() => setGuideOpen(false)}
      />
    </div>
  );
}
