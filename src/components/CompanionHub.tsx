"use client";

import React from "react";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Image as ImageIcon,
  MessageSquare,
  Palette,
  Sparkles,
} from "lucide-react";
import { NexaRobot } from "@/components/NexaRobot";
import type {
  NexaExpression,
  NexaMessage,
  NexaWorld,
} from "@/types/nexa";

interface CompanionHubProps {
  expression: NexaExpression;
  audioLevel: number;
  visitorName: string | null;
  messages: NexaMessage[];
  isThinking: boolean;
  onTapRobot: () => void;
  onQuickPrompt: (prompt: string) => void;
  onSelectWorld: (world: NexaWorld) => void;
}

const STARTER_PROMPTS = [
  "Hello, NEXA!",
  "My name is Ibrahim",
  "How does Artificial Intelligence work?",
  "Tell me a Nigerian folktale",
  "Imagine a city in 2100",
];

export function CompanionHub({
  expression,
  audioLevel,
  visitorName,
  messages,
  isThinking,
  onTapRobot,
  onQuickPrompt,
  onSelectWorld,
}: CompanionHubProps) {
  const latestNexa = [...messages]
    .reverse()
    .find((m) => m.role === "nexa");

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-3 py-5 sm:px-6 lg:py-7">
      {/* Main Interactive Stage: Robot Hero + Live Conversation Stream */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
        {/* Left/Center: Animated Moving Glowing Robot + Spoken Bubble */}
        <div className="lg:col-span-6 flex flex-col items-center text-center rounded-3xl border border-white/10 bg-slate-900/50 p-5 sm:p-7 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
          <NexaRobot
            expression={expression}
            audioLevel={audioLevel}
            size="hero"
            visitorName={visitorName}
            onTap={onTapRobot}
          />

          <h1 className="mt-4 font-display nexa-hero-title font-bold tracking-tight text-white">
            {visitorName
              ? `Welcome back to imagination, ${visitorName}`
              : "Meet NEXA, Your Creative Companion"}
          </h1>

          {/* Live Caption Bubble */}
          <div className="mt-3 w-full max-w-xl rounded-2xl border border-cyan-400/20 bg-slate-950/75 px-4 py-3 text-sm sm:text-base text-slate-100 leading-relaxed">
            {isThinking ? (
              <span className="inline-flex items-center gap-2 text-cyan-300">
                <Sparkles className="h-4 w-4 animate-spin" />
                NEXA is thinking...
              </span>
            ) : (
              <p>{latestNexa?.text}</p>
            )}
          </div>

          {/* Quick Starter Pills */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => onQuickPrompt(prompt)}
                className="cursor-pointer rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs sm:text-[13px] font-medium text-slate-200 transition-all hover:border-cyan-400/50 hover:bg-cyan-400/15 hover:text-white active:scale-95"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Right: On-Screen Conversation Transcript */}
        <div className="lg:col-span-6 flex flex-col h-[310px] sm:h-[360px] lg:h-[440px] rounded-3xl border border-white/10 bg-slate-900/50 backdrop-blur-md overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-cyan-300" />
              <h2 className="font-display text-sm font-semibold text-white">
                Live Conversation
              </h2>
            </div>
            <span className="font-mono text-[11px] text-slate-400">
              {messages.length} {messages.length === 1 ? "turn" : "turns"}
            </span>
          </div>

          <div className="nexa-scroll flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      isUser
                        ? "bg-gradient-to-br from-cyan-500/25 to-blue-600/25 border border-cyan-400/35 text-cyan-50 rounded-br-sm"
                        : "bg-slate-800/85 border border-white/10 text-slate-100 rounded-bl-sm"
                    }`}
                  >
                    <div className="mb-0.5 flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      <span>{isUser ? visitorName ?? "Visitor" : "NEXA"}</span>
                    </div>
                    <p>{msg.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Four Interactive Worlds */}
      <section aria-labelledby="worlds-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2
            id="worlds-heading"
            className="font-display text-lg sm:text-xl font-bold text-white"
          >
            Explore NEXA&apos;s Worlds
          </h2>
          <span className="text-xs text-slate-400">
            Tap any world to begin
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          <WorldCard
            title="ARTIMIND Studio"
            badge="Phase 2 Preview"
            description="Turn your wildest ideas, city visions, and poems into glowing digital artwork."
            icon={Palette}
            gradient="from-fuchsia-500/20 via-purple-500/10 to-amber-500/15 border-fuchsia-400/30 hover:border-fuchsia-300/60"
            iconColor="text-fuchsia-300"
            onClick={() => onSelectWorld("artimind")}
          />

          <WorldCard
            title="Books: Library of Imagination"
            badge="Story Comes Alive"
            description="Listen to narrated Nigerian folktales with scenes and meet iconic African authors."
            icon={BookOpen}
            gradient="from-amber-500/20 via-orange-500/10 to-rose-500/10 border-amber-400/30 hover:border-amber-300/60"
            iconColor="text-amber-300"
            onClick={() => onSelectWorld("books")}
          />

          <WorldCard
            title="Knowledge Explorer"
            badge="Ask Anything"
            description="Explore AI, solar science, African engineering history, literature, and creative arts."
            icon={Compass}
            gradient="from-cyan-500/20 via-sky-500/10 to-emerald-500/10 border-cyan-400/30 hover:border-cyan-300/60"
            iconColor="text-cyan-300"
            onClick={() => onSelectWorld("knowledge")}
          />

          <WorldCard
            title="Kwabafest Gallery"
            badge="Visitor Creations"
            description="Browse imaginative artworks created by visitors and save your own creations."
            icon={ImageIcon}
            gradient="from-emerald-500/20 via-teal-500/10 to-cyan-500/10 border-emerald-400/30 hover:border-emerald-300/60"
            iconColor="text-emerald-300"
            onClick={() => onSelectWorld("gallery")}
          />
        </div>
      </section>
    </div>
  );
}

interface WorldCardProps {
  title: string;
  badge: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
  iconColor: string;
  onClick: () => void;
}

function WorldCard({
  title,
  badge,
  description,
  icon: Icon,
  gradient,
  iconColor,
  onClick,
}: WorldCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer group text-left rounded-2xl border bg-gradient-to-br p-4 sm:p-5 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99] ${gradient}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950/65 border border-white/10">
          <Icon className={`h-5 w-5 ${iconColor}`} />
        </span>
        <span className="rounded-full bg-slate-950/60 border border-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-300">
          {badge}
        </span>
      </div>
      <h3 className="mt-3.5 font-display text-base font-bold text-white flex items-center gap-1.5">
        <span>{title}</span>
        <ArrowRight className="h-4 w-4 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
      </h3>
      <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
        {description}
      </p>
    </button>
  );
}
