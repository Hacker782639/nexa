"use client";

import React from "react";
import {
  HelpCircle,
  RotateCcw,
  Sparkles,
  UserCheck,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { NexaLanguage, NexaWorld } from "@/types/nexa";

interface TopBarProps {
  world: NexaWorld;
  onSelectWorld: (world: NexaWorld) => void;
  visitorName: string | null;
  liveAvailable: boolean;
  language: NexaLanguage;
  onSelectLanguage: (lang: NexaLanguage) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onNewVisitor: () => void;
  onOpenGuide: () => void;
}

const LANGUAGES: Array<{ code: NexaLanguage; label: string; ready: boolean }> = [
  { code: "en", label: "EN", ready: true },
  { code: "yo", label: "YO", ready: false },
  { code: "ha", label: "HA", ready: false },
];

export function TopBar({
  world,
  onSelectWorld,
  visitorName,
  liveAvailable,
  language,
  onSelectLanguage,
  isMuted,
  onToggleMute,
  onNewVisitor,
  onOpenGuide,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070913]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
        {/* Brand & Kwabafest Tag */}
        <button
          type="button"
          onClick={() => onSelectWorld("hub")}
          className="flex items-center gap-2.5 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-400 rounded-xl p-1 -m-1"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/25 to-amber-400/25 border border-cyan-400/40 shadow-[0_0_16px_rgba(34,211,238,0.28)]">
            <Sparkles className="h-4.5 w-4.5 text-cyan-300 transition-transform group-hover:rotate-12" />
          </span>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-display text-base sm:text-lg font-bold tracking-wide text-white">
                NEXA
              </span>
              <span className="hidden sm:inline-flex items-center rounded-full border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-300">
                Kwabafest
              </span>
            </div>
            <p className="hidden md:block text-[11px] text-slate-400">
              Intelligent Creative Companion
            </p>
          </div>
        </button>

        {/* Desktop World Switcher */}
        <nav
          aria-label="NEXA Worlds"
          className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 bg-slate-900/70 p-1"
        >
          {(
            [
              { id: "hub", label: "Companion" },
              { id: "artimind", label: "ARTIMIND" },
              { id: "books", label: "Books" },
              { id: "knowledge", label: "Knowledge" },
              { id: "gallery", label: "Gallery" },
            ] as const
          ).map((item) => {
            const active = world === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectWorld(item.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-cyan-400/20 text-cyan-200 border border-cyan-400/40 shadow-[0_0_14px_rgba(34,211,238,0.2)]"
                    : "text-slate-300 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Status, Visitor, Language, Mute, Reset */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Mode indicator */}
          <div
            title={
              liveAvailable
                ? "Connected to Gemini API"
                : "Interactive Demo Mode (Add GEMINI_API_KEY in .env.local for live AI)"
            }
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-mono ${
              liveAvailable
                ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-300"
                : "border-cyan-400/30 bg-cyan-500/10 text-cyan-200"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                liveAvailable ? "bg-emerald-400" : "bg-cyan-400"
              }`}
            />
            {liveAvailable ? "Gemini Live" : "Demo Studio"}
          </div>

          {/* Visitor Memory Badge */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-900/80 px-2.5 py-1 text-xs text-slate-200">
            <UserCheck className="h-3.5 w-3.5 text-amber-400" />
            <span className="max-w-[82px] sm:max-w-[120px] truncate font-medium">
              {visitorName ?? "Guest"}
            </span>
          </div>

          {/* Language Selector */}
          <div
            role="group"
            aria-label="Language selection"
            className="hidden md:flex items-center rounded-full border border-white/10 bg-slate-900/75 p-0.5"
          >
            {LANGUAGES.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onSelectLanguage(lang.code)}
                  title={
                    lang.ready
                      ? "English active"
                      : `${lang.label} — Phase 4 Multilingual preview`
                  }
                  className={`cursor-pointer rounded-full px-2 py-0.5 text-[11px] font-mono transition-colors ${
                    active
                      ? "bg-amber-400/20 text-amber-200 border border-amber-400/40"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>

          {/* Mute/Unmute Voice */}
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? "Unmute NEXA voice" : "Mute NEXA voice"}
            title={isMuted ? "Unmute voice" : "Mute voice"}
            className="cursor-pointer inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-slate-900/80 text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4 text-rose-400" />
            ) : (
              <Volume2 className="h-4 w-4 text-cyan-300" />
            )}
          </button>

          {/* New Visitor Reset */}
          <button
            type="button"
            onClick={onNewVisitor}
            title="Start a fresh session for the next visitor"
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-amber-400/40 hover:bg-amber-400/10 hover:text-amber-200 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">New Visitor</span>
          </button>

          {/* Setup / Info Guide */}
          <button
            type="button"
            onClick={onOpenGuide}
            aria-label="Open Kwabafest exhibition & API setup guide"
            className="cursor-pointer inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-slate-900/80 text-slate-300 hover:border-cyan-400/40 hover:text-white transition-colors"
          >
            <HelpCircle className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
