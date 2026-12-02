"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Compass,
  Image as ImageIcon,
  Mic,
  MicOff,
  Palette,
  Send,
  Sparkles,
} from "lucide-react";
import type { NexaWorld } from "@/types/nexa";

interface ControlDockProps {
  world: NexaWorld;
  onSelectWorld: (world: NexaWorld) => void;
  isListening: boolean;
  isThinking: boolean;
  interimTranscript: string;
  voiceError: string | null;
  recognitionSupported: boolean;
  onToggleListening: () => void;
  onSendMessage: (text: string) => void;
}

const MOBILE_TABS: Array<{
  id: NexaWorld;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "hub", label: "NEXA", icon: Sparkles },
  { id: "artimind", label: "ARTIMIND", icon: Palette },
  { id: "books", label: "Books", icon: BookOpen },
  { id: "knowledge", label: "Explore", icon: Compass },
  { id: "gallery", label: "Gallery", icon: ImageIcon },
];

export function ControlDock({
  world,
  onSelectWorld,
  isListening,
  isThinking,
  interimTranscript,
  voiceError,
  recognitionSupported,
  onToggleListening,
  onSendMessage,
}: ControlDockProps) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = input.trim();
    if (!clean || isThinking) return;
    onSendMessage(clean);
    setInput("");
  };

  return (
    <div className="sticky bottom-0 z-30 border-t border-white/10 bg-[#070913]/90 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto max-w-5xl px-3 py-2.5 sm:px-6 space-y-2">
        {/* Live interim voice feedback or helper notice */}
        {(interimTranscript || voiceError) && (
          <div className="flex items-center justify-center">
            <p
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                voiceError
                  ? "bg-rose-500/15 text-rose-200 border border-rose-400/30"
                  : "bg-emerald-500/15 text-emerald-200 border border-emerald-400/30"
              }`}
            >
              {voiceError ? voiceError : `Listening: “${interimTranscript}”`}
            </p>
          </div>
        )}

        {/* Voice + Text Input Bar */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 sm:gap-3"
        >
          {/* Ergonomic Glowing Mic Button */}
          <div className="relative shrink-0">
            {isListening && (
              <span
                aria-hidden="true"
                className="nexa-mic-ring pointer-events-none absolute -inset-1 rounded-full bg-emerald-400/40"
              />
            )}
            <button
              type="button"
              onClick={onToggleListening}
              aria-label={isListening ? "Stop listening" : "Speak to NEXA"}
              title={
                recognitionSupported
                  ? isListening
                    ? "Tap to stop listening"
                    : "Tap to speak to NEXA (or press Spacebar)"
                  : "Voice input not supported in this browser — type below"
              }
              className={`relative cursor-pointer flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full border transition-all active:scale-95 ${
                isListening
                  ? "border-emerald-300 bg-emerald-500 text-slate-950 shadow-[0_0_24px_rgba(16,185,129,0.75)]"
                  : "border-cyan-400/50 bg-gradient-to-br from-cyan-500/25 to-blue-600/25 text-cyan-200 hover:border-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.45)]"
              }`}
            >
              {isListening ? (
                <MicOff className="h-5 w-5" />
              ) : (
                <Mic className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Text Input Field */}
          <div className="relative flex-1">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isListening
                  ? "Listening to your voice..."
                  : "Speak or type to NEXA (e.g. 'Hello NEXA', 'My name is Ibrahim')..."
              }
              aria-label="Message NEXA"
              className="h-12 sm:h-13 w-full rounded-2xl border border-white/15 bg-slate-900/85 pl-4 pr-12 text-sm sm:text-base text-white placeholder:text-slate-400 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
            />
            <button
              type="submit"
              disabled={!input.trim() || isThinking}
              aria-label="Send message"
              className="cursor-pointer absolute right-1.5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400 text-slate-950 transition-all hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>

        {/* Mobile / Tablet Bottom World Tabs */}
        <nav
          aria-label="Mobile World Navigation"
          className="grid grid-cols-5 gap-1 lg:hidden"
        >
          {MOBILE_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = world === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectWorld(tab.id)}
                className={`cursor-pointer flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition-colors ${
                  active
                    ? "bg-cyan-400/15 text-cyan-200 border border-cyan-400/35"
                    : "text-slate-400 hover:text-slate-200 border border-transparent"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
