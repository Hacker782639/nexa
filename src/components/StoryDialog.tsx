"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, Square, X } from "lucide-react";
import { CURATED_FOLKTALES } from "@/lib/nexa-data";
import type { FolktaleStory } from "@/types/nexa";

interface StoryDialogProps {
  open: boolean;
  initialStoryId?: string;
  isSpeaking: boolean;
  onNarrate: (text: string) => void;
  onStopNarration: () => void;
  onClose: () => void;
}

export function StoryDialog({
  open,
  initialStoryId,
  isSpeaking,
  onNarrate,
  onStopNarration,
  onClose,
}: StoryDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [story, setStory] = useState<FolktaleStory>(
    () =>
      CURATED_FOLKTALES.find((s) => s.id === initialStoryId) ??
      CURATED_FOLKTALES[0]
  );
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const currentScene = story.scenes[sceneIdx] ?? story.scenes[0];

  const handleSwitchStory = (next: FolktaleStory) => {
    onStopNarration();
    setStory(next);
    setSceneIdx(0);
  };

  const handleSceneChange = (nextIdx: number) => {
    onStopNarration();
    setSceneIdx(nextIdx);
  };

  const handleClose = () => {
    onStopNarration();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      aria-labelledby="story-dialog-title"
      className="m-auto w-[min(94vw,760px)] rounded-[26px] border border-white/15 bg-[#0b0e28] p-4 sm:p-6 text-[#F3F1FF] shadow-2xl"
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5B83D]">
              Story Comes Alive • {story.origin}
            </span>
            <h2
              id="story-dialog-title"
              className="font-display text-lg sm:text-xl font-bold text-white"
            >
              {story.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close story player"
            className="cursor-pointer rounded-full border border-white/15 bg-white/5 p-2 text-[#B4B1D6] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Story selector pills */}
        <div className="flex flex-wrap gap-2">
          {CURATED_FOLKTALES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSwitchStory(item)}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                item.id === story.id
                  ? "bg-gradient-to-r from-[#2DE2C9] to-[#7B5CFF] text-[#05061a]"
                  : "border border-white/15 bg-white/5 text-[#B4B1D6] hover:text-white"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Illustrated Scene */}
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-[#050717]">
          <Image
            src={currentScene.illustrationSvg}
            alt={currentScene.title}
            fill
            unoptimized
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050717]/95 via-[#050717]/55 to-transparent p-3.5">
            <p className="text-xs sm:text-sm font-semibold text-[#F5B83D]">
              Scene {sceneIdx + 1}: {currentScene.title}
            </p>
            <p className="text-xs text-[#F3F1FF]/90">{currentScene.caption}</p>
          </div>
        </div>

        <p className="rounded-2xl border border-white/10 bg-white/5 p-3.5 text-left text-sm leading-relaxed text-[#F3F1FF]">
          {currentScene.narration}
        </p>

        {/* Playback & Scene Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={sceneIdx === 0}
              onClick={() => handleSceneChange(sceneIdx - 1)}
              className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </button>
            <button
              type="button"
              disabled={sceneIdx === story.scenes.length - 1}
              onClick={() => handleSceneChange(sceneIdx + 1)}
              className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold disabled:opacity-35"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              isSpeaking ? onStopNarration() : onNarrate(currentScene.narration)
            }
            className="nexa-btn inline-flex items-center gap-2 !py-2 !px-4 text-xs sm:text-sm"
          >
            {isSpeaking ? (
              <>
                <Square className="h-3.5 w-3.5 fill-current" />
                Stop Narration
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                Narrate with NEXA
              </>
            )}
          </button>
        </div>
      </div>
    </dialog>
  );
}
