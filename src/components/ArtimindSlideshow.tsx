"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from "lucide-react";
import { ARTIMIND_SLIDESHOW, type ArtimindSlide } from "@/lib/nexa-data";

interface ArtimindSlideshowProps {
  onUsePrompt: (prompt: string) => void;
}

export function ArtimindSlideshow({ onUsePrompt }: ArtimindSlideshowProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % ARTIMIND_SLIDESHOW.length);
    }, 4500);
    return () => clearInterval(id);
  }, [paused]);

  const current: ArtimindSlide =
    ARTIMIND_SLIDESHOW[index] ?? ARTIMIND_SLIDESHOW[0];

  const step = (dir: 1 | -1) => {
    setIndex(
      (prev) =>
        (prev + dir + ARTIMIND_SLIDESHOW.length) % ARTIMIND_SLIDESHOW.length
    );
  };

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[22px] border border-white/16 bg-[#0d1030] shadow-2xl">
      {ARTIMIND_SLIDESHOW.map((slide, idx) => (
        <div
          key={slide.id}
          aria-hidden={idx !== index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === index ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <Image
            src={slide.imageUrl}
            alt={`${slide.title} — ${slide.prompt}`}
            fill
            unoptimized
            className="nexa-living-media object-cover"
          />
        </div>
      ))}

      {/* Subtle readability gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A1F]/95 via-[#080A1F]/25 to-[#080A1F]/35" />

      {/* Top Controls: Showcase badge + Pause/Play & Arrows */}
      <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-[#080A1F]/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#2DE2C9] backdrop-blur-md">
          <Sparkles className="h-3 w-3 text-[#F5B83D]" />
          Inspiration Showcase • {current.style}
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous artwork idea"
            className="cursor-pointer inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/20 bg-[#080A1F]/70 text-white hover:border-[#2DE2C9] backdrop-blur-md"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            title={paused ? "Play slideshow" : "Pause slideshow"}
            className="cursor-pointer inline-flex h-7 items-center gap-1 rounded-md border border-white/20 bg-[#080A1F]/70 px-2 text-[11px] font-medium text-white hover:border-[#F5B83D] backdrop-blur-md"
          >
            {paused ? (
              <Play className="h-3 w-3" />
            ) : (
              <Pause className="h-3 w-3" />
            )}
            <span className="hidden sm:inline">
              {paused ? "Play" : "Pause"}
            </span>
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next artwork idea"
            className="cursor-pointer inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/20 bg-[#080A1F]/70 text-white hover:border-[#2DE2C9] backdrop-blur-md"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Prompt Caption & Remix CTA */}
      <div className="absolute inset-x-3 bottom-3 flex flex-col gap-2 text-left">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="font-display text-sm sm:text-base font-bold text-white truncate">
              {current.title}
            </p>
            <p className="text-[11px] sm:text-xs text-[#F3F1FF]/85 line-clamp-2">
              “{current.prompt}”
            </p>
          </div>
          <button
            type="button"
            onClick={() => onUsePrompt(current.prompt)}
            className="cursor-pointer shrink-0 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:border-[#2DE2C9] hover:bg-[#2DE2C9]/25"
          >
            Generate this
          </button>
        </div>

        {/* Slide dots */}
        <div className="flex items-center justify-center gap-1.5">
          {ARTIMIND_SLIDESHOW.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`View slide ${idx + 1}: ${slide.title}`}
              onClick={() => setIndex(idx)}
              className={`cursor-pointer h-1.5 rounded-full transition-all ${
                idx === index
                  ? "w-6 bg-[#F5B83D]"
                  : "w-1.5 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
