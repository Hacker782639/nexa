"use client";

import React from "react";
import {
  HelpCircle,
  RotateCcw,
  UserCheck,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { NexaLanguage } from "@/types/nexa";

interface TopBarProps {
  visitorName: string | null;
  liveAvailable: boolean;
  language: NexaLanguage;
  onSelectLanguage: (lang: NexaLanguage) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onNewVisitor: () => void;
  onOpenGuide: () => void;
  onGoHome: () => void;
}

const LANGUAGES: Array<{ code: NexaLanguage; label: string; title: string }> = [
  { code: "en", label: "EN", title: "English" },
  { code: "yo", label: "YO", title: "Yoruba (preview)" },
  { code: "ha", label: "HA", title: "Hausa (preview)" },
];

export function TopBar({
  visitorName,
  liveAvailable,
  language,
  onSelectLanguage,
  isMuted,
  onToggleMute,
  onNewVisitor,
  onOpenGuide,
  onGoHome,
}: TopBarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-20 pointer-events-none">
      <div className="mx-auto flex items-center justify-between gap-1.5 px-2.5 py-2.5 sm:px-6">
        {/* Left Brand */}
        <button
          type="button"
          onClick={onGoHome}
          className="pointer-events-auto flex items-baseline gap-3 text-left cursor-pointer bg-transparent border-0 p-0 focus-visible:rounded-md shrink-0"
        >
          <b className="font-display text-sm sm:text-lg tracking-[0.18em] text-[#F3F1FF]">
            NEXA
          </b>
          <span className="hidden lg:inline text-xs sm:text-sm text-[#B4B1D6]">
            Kwabafest exhibition
          </span>
        </button>

        {/* Right Reformatted Utility Cluster (sharp reduced border radius, transparent glass) */}
        <div className="pointer-events-auto flex items-center gap-1 sm:gap-1.5 rounded-lg border border-white/14 bg-white/5 p-1 backdrop-blur-md">
          <div
            title={
              liveAvailable
                ? "Connected to Gemini API"
                : "Demo Mode (Add GEMINI_API_KEY in .env.local for live AI)"
            }
            className={`hidden md:inline-flex h-7 items-center gap-1.5 rounded-md border px-2 text-[11px] font-mono ${
              liveAvailable
                ? "border-[#2DE2C9]/40 bg-[#2DE2C9]/12 text-[#2DE2C9]"
                : "border-white/12 bg-white/5 text-[#B4B1D6]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-xs ${
                liveAvailable ? "bg-[#2DE2C9]" : "bg-[#F5B83D]"
              }`}
            />
            <span>{liveAvailable ? "Gemini Live" : "Demo Studio"}</span>
          </div>

          <div className="inline-flex h-7 items-center gap-1 rounded-md border border-white/12 bg-white/5 px-1.5 sm:px-2 text-xs text-[#F3F1FF]">
            <UserCheck className="h-3.5 w-3.5 text-[#F5B83D] shrink-0" />
            <span className="max-w-[50px] sm:max-w-[105px] truncate font-semibold">
              {visitorName ?? "Guest"}
            </span>
          </div>

          {/* Language Switcher EN | YO | HA */}
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex h-7 items-center rounded-md border border-white/12 bg-white/5 p-0.5"
          >
            {LANGUAGES.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  title={lang.title}
                  onClick={() => onSelectLanguage(lang.code)}
                  className={`cursor-pointer rounded-sm px-1.5 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                    active
                      ? "bg-[#F5B83D]/25 text-[#F5B83D]"
                      : "text-[#B4B1D6] hover:text-white"
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onNewVisitor}
            title="Reset conversation for a new visitor"
            className="cursor-pointer inline-flex h-7 items-center gap-1 rounded-md border border-white/12 bg-white/5 px-2 text-xs font-semibold text-[#F3F1FF] transition-colors hover:border-[#F5B83D] hover:bg-[#F5B83D]/12 hover:text-[#F5B83D]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">New Visitor</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? "Unmute NEXA voice" : "Mute NEXA voice"}
            title={isMuted ? "Unmute voice" : "Mute voice"}
            className="cursor-pointer inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/12 bg-white/5 text-[#F3F1FF] transition-colors hover:border-[#2DE2C9]"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-[#FF4D8D]" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#2DE2C9]" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenGuide}
            aria-label="Open Kwabafest exhibition guide"
            title="Exhibition & setup guide"
            className="cursor-pointer inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/12 bg-white/5 text-[#B4B1D6] transition-colors hover:border-[#2DE2C9] hover:text-white"
          >
            <HelpCircle className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
