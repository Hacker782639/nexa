"use client";

import React from "react";
import { ArrowUpRight, Compass } from "lucide-react";
import { NexaRobot } from "@/components/NexaRobot";
import { KNOWLEDGE_TOPICS } from "@/lib/nexa-data";
import type { NexaExpression } from "@/types/nexa";

interface KnowledgeWorldProps {
  expression: NexaExpression;
  audioLevel: number;
  onExploreTopic: (prompt: string) => void;
}

export function KnowledgeWorld({
  expression,
  audioLevel,
  onExploreTopic,
}: KnowledgeWorldProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-cyan-400/25 bg-gradient-to-r from-cyan-500/10 via-slate-900/75 to-emerald-500/10 p-4 sm:p-5 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <NexaRobot
            expression={expression}
            audioLevel={audioLevel}
            size="dock"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
                Knowledge Explorer
              </h1>
              <span className="rounded-full border border-cyan-400/35 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-200">
                Ask &amp; Discover
              </span>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              Tap any curiosity card below—or ask NEXA your own question about science, tech, history, books, or art.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {KNOWLEDGE_TOPICS.map((topic) => (
          <button
            key={topic.id}
            type="button"
            onClick={() => onExploreTopic(topic.starterPrompt)}
            className={`cursor-pointer group text-left rounded-3xl border bg-gradient-to-br p-5 transition-all hover:-translate-y-0.5 ${topic.accent}`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/70 border border-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-200">
                <Compass className="h-3 w-3 text-cyan-300" />
                {topic.category}
              </span>
              <ArrowUpRight className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>

            <h2 className="mt-3 font-display text-lg font-bold text-white">
              {topic.title}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {topic.summary}
            </p>

            <p className="mt-4 text-xs font-semibold text-cyan-300">
              Ask NEXA to explain →
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
