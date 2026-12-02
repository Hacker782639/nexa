"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Feather,
  Play,
  Sparkles,
  Square,
} from "lucide-react";
import { NexaRobot } from "@/components/NexaRobot";
import { AFRICAN_AUTHORS, CURATED_FOLKTALES } from "@/lib/nexa-data";
import type { FolktaleStory, NexaExpression } from "@/types/nexa";

interface BooksWorldProps {
  expression: NexaExpression;
  audioLevel: number;
  isSpeaking: boolean;
  onNarrateScene: (text: string) => void;
  onStopNarration: () => void;
  onAskAboutAuthor: (prompt: string) => void;
}

export function BooksWorld({
  expression,
  audioLevel,
  isSpeaking,
  onNarrateScene,
  onStopNarration,
  onAskAboutAuthor,
}: BooksWorldProps) {
  const [selectedStory, setSelectedStory] = useState<FolktaleStory>(
    CURATED_FOLKTALES[0]
  );
  const [sceneIdx, setSceneIdx] = useState(0);

  const currentScene = selectedStory.scenes[sceneIdx] ?? selectedStory.scenes[0];

  const handleSelectStory = (story: FolktaleStory) => {
    onStopNarration();
    setSelectedStory(story);
    setSceneIdx(0);
  };

  const handleChangeScene = (nextIdx: number) => {
    onStopNarration();
    setSceneIdx(nextIdx);
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-amber-400/25 bg-gradient-to-r from-amber-500/10 via-slate-900/75 to-rose-500/10 p-4 sm:p-5 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <NexaRobot
            expression={expression}
            audioLevel={audioLevel}
            size="dock"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
                World 1: Library of Imagination
              </h1>
              <span className="rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-200">
                Story Comes Alive
              </span>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              Listen to illustrated African folktales, meet legendary Nigerian authors, or ask NEXA for your next favorite book.
            </p>
          </div>
        </div>
      </div>

      {/* Story Comes Alive Section */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Story Selector Sidebar */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            Choose a Story
          </h2>

          <div className="space-y-2.5">
            {CURATED_FOLKTALES.map((story) => {
              const active = story.id === selectedStory.id;
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => handleSelectStory(story)}
                  className={`cursor-pointer w-full text-left rounded-2xl border p-4 transition-all ${
                    active
                      ? "border-amber-400/60 bg-amber-500/15 shadow-[0_0_22px_rgba(245,158,11,0.18)]"
                      : "border-white/10 bg-slate-900/55 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                      {story.origin}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {story.durationLabel}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-white">
                    {story.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-300 line-clamp-2">
                    {story.moral}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Illustrated Storybook Player */}
        <div className="lg:col-span-8 rounded-3xl border border-white/10 bg-slate-900/60 p-4 sm:p-6 backdrop-blur-md space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
                Scene {sceneIdx + 1} of {selectedStory.scenes.length}
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                {currentScene.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() =>
                isSpeaking
                  ? onStopNarration()
                  : onNarrateScene(currentScene.narration)
              }
              className={`cursor-pointer inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all ${
                isSpeaking
                  ? "bg-rose-500/20 border border-rose-400/50 text-rose-200 hover:bg-rose-500/30"
                  : "bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.35)] hover:brightness-110"
              }`}
            >
              {isSpeaking ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" />
                  Stop Narration
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Narrate Scene
                </>
              )}
            </button>
          </div>

          {/* Illustrated Scene */}
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
            <Image
              src={currentScene.illustrationSvg}
              alt={currentScene.title}
              fill
              unoptimized
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent p-3.5 sm:p-4">
              <p className="text-xs sm:text-sm font-medium text-amber-200">
                {currentScene.caption}
              </p>
            </div>
          </div>

          {/* Narration Text */}
          <p className="rounded-2xl border border-white/10 bg-slate-950/75 p-4 text-sm sm:text-base text-slate-100 leading-relaxed">
            {currentScene.narration}
          </p>

          {/* Scene Stepper */}
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              disabled={sceneIdx === 0}
              onClick={() => handleChangeScene(sceneIdx - 1)}
              className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous Scene
            </button>

            <div className="flex items-center gap-1.5">
              {selectedStory.scenes.map((sc, i) => (
                <button
                  key={sc.id}
                  type="button"
                  aria-label={`Go to scene ${i + 1}`}
                  onClick={() => handleChangeScene(i)}
                  className={`cursor-pointer h-2.5 rounded-full transition-all ${
                    i === sceneIdx ? "w-7 bg-amber-400" : "w-2.5 bg-white/20"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              disabled={sceneIdx === selectedStory.scenes.length - 1}
              onClick={() => handleChangeScene(sceneIdx + 1)}
              className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              Next Scene
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Nigerian & African Authors Spotlight */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <Feather className="h-4.5 w-4.5 text-amber-300" />
            Nigerian &amp; African Authors Spotlight
          </h2>
          <span className="text-xs text-slate-400">
            Tap an author to ask NEXA about them
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {AFRICAN_AUTHORS.map((author) => (
            <button
              key={author.name}
              type="button"
              onClick={() => onAskAboutAuthor(author.promptHook)}
              className="cursor-pointer group text-left rounded-2xl border border-white/10 bg-slate-900/55 p-4 transition-all hover:border-amber-400/50 hover:bg-slate-900/80"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                  {author.country}
                </span>
                <Sparkles className="h-3.5 w-3.5 text-amber-300 opacity-60 group-hover:opacity-100" />
              </div>
              <h3 className="mt-1.5 font-display text-base font-bold text-white">
                {author.name}
              </h3>
              <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                {author.highlight}
              </p>
              <div className="mt-3 flex flex-wrap gap-1">
                {author.notableWorks.slice(0, 2).map((book) => (
                  <span
                    key={book}
                    className="rounded-md bg-white/5 border border-white/10 px-2 py-0.5 text-[10px] text-slate-300"
                  >
                    {book}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
