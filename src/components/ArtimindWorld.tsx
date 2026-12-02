"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  BookmarkPlus,
  Check,
  Download,
  Palette,
  Sparkles,
  Wand2,
} from "lucide-react";
import { NexaRobot } from "@/components/NexaRobot";
import { generateDemoArtimindSvg } from "@/lib/demo-engine";
import type { GalleryArtwork, NexaExpression } from "@/types/nexa";

interface ArtimindWorldProps {
  visitorName: string | null;
  liveAvailable: boolean;
  expression: NexaExpression;
  audioLevel: number;
  onSetExpression: (expr: NexaExpression) => void;
  onSaveToGallery: (artwork: GalleryArtwork) => void;
  onSpeakFeedback: (text: string) => void;
}

const STYLES = [
  "Afrofuturism",
  "Storybook Watercolor",
  "Ankara Pop-Art",
  "Cosmic Lagos",
] as const;

const IMAGINATION_CHALLENGES = [
  "A city in the year 2100 where buildings float, trees generate electricity, and cars fly",
  "A poem of golden Harmattan stars dancing above a glowing Nigerian library",
  "Solar-powered floating gardens orbiting Lagos lagoon at sunset",
];

export function ArtimindWorld({
  visitorName,
  liveAvailable,
  expression,
  audioLevel,
  onSetExpression,
  onSaveToGallery,
  onSpeakFeedback,
}: ArtimindWorldProps) {
  const [prompt, setPrompt] = useState(IMAGINATION_CHALLENGES[0]);
  const [style, setStyle] = useState<string>(STYLES[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedArt, setGeneratedArt] = useState<{
    imageUrl: string;
    title: string;
    prompt: string;
    style: string;
    isDemo: boolean;
  } | null>(null);
  const [savedFlag, setSavedFlag] = useState(false);

  const handleGenerate = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const clean = prompt.trim();
    if (!clean || isGenerating) return;

    setIsGenerating(true);
    setSavedFlag(false);
    onSetExpression("imagining");

    try {
      const res = await fetch("/api/artimind", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: clean, style }),
      });

      const data = (await res.json()) as {
        demoFallback?: boolean;
        imageUrl?: string;
        enhancedPrompt?: string;
      };

      const titleSnippet =
        clean.length > 36 ? `${clean.slice(0, 36).trim()}...` : clean;

      if (!data.demoFallback && data.imageUrl) {
        setGeneratedArt({
          imageUrl: data.imageUrl,
          title: titleSnippet,
          prompt: data.enhancedPrompt || clean,
          style,
          isDemo: false,
        });
        onSpeakFeedback(
          `${visitorName ? `${visitorName}, ` : ""}your imagination has come alive in ${style} style!`
        );
      } else {
        // Demo procedural artwork preview
        await new Promise((r) => setTimeout(r, 650));
        const svgUrl = generateDemoArtimindSvg(clean, style);
        setGeneratedArt({
          imageUrl: svgUrl,
          title: titleSnippet,
          prompt: clean,
          style,
          isDemo: true,
        });
        onSpeakFeedback(
          `${visitorName ? `${visitorName}, ` : ""}here is your ARTIMIND preview! When Gemini Image API is connected, this transforms into ultra-detailed AI artwork.`
        );
      }
      onSetExpression("happy");
    } catch {
      const svgUrl = generateDemoArtimindSvg(clean, style);
      setGeneratedArt({
        imageUrl: svgUrl,
        title: clean.slice(0, 36),
        prompt: clean,
        style,
        isDemo: true,
      });
      onSetExpression("idle");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (!generatedArt || savedFlag) return;
    onSaveToGallery({
      id: `art-${Date.now()}`,
      title: generatedArt.title,
      prompt: generatedArt.prompt,
      style: generatedArt.style,
      creatorName: visitorName ? `${visitorName} • Visitor` : "Kwabafest Visitor",
      imageUrl: generatedArt.imageUrl,
      createdAt: Date.now(),
    });
    setSavedFlag(true);
  };

  const handleDownload = () => {
    if (!generatedArt) return;
    const link = document.createElement("a");
    link.href = generatedArt.imageUrl;
    link.download = `nexa-artimind-${Date.now()}.${generatedArt.isDemo ? "svg" : "png"}`;
    link.click();
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 space-y-5">
      {/* Studio Header with Docked Mini-Robot */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-fuchsia-400/25 bg-gradient-to-r from-fuchsia-500/10 via-slate-900/75 to-amber-500/10 p-4 sm:p-5 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <NexaRobot
            expression={expression}
            audioLevel={audioLevel}
            size="dock"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
                ARTIMIND Studio
              </h1>
              <span className="rounded-full border border-fuchsia-400/35 bg-fuchsia-500/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fuchsia-200">
                {liveAvailable ? "Gemini 3.1 Image" : "Interactive Preview"}
              </span>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              Describe an imaginary world, invention, or poem—and watch NEXA turn your words into visual art.
            </p>
          </div>
        </div>
      </div>

      {/* Main Split Easel */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Prompt & Style Controls */}
        <form
          onSubmit={handleGenerate}
          className="lg:col-span-5 flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/60 p-4 sm:p-5 backdrop-blur-md"
        >
          <div>
            <label
              htmlFor="artimind-prompt"
              className="block font-display text-sm font-semibold text-white mb-2"
            >
              What do you imagine?
            </label>
            <textarea
              id="artimind-prompt"
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. A city in 2100 where buildings float, trees generate electricity, and cars fly..."
              className="w-full rounded-2xl border border-white/15 bg-slate-950/80 p-3.5 text-sm text-white placeholder:text-slate-500 focus:border-fuchsia-400/60 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/20"
            />
          </div>

          {/* Challenge Prompts */}
          <div>
            <p className="text-xs font-medium text-slate-400 mb-2">
              Need a spark? Try a challenge:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {IMAGINATION_CHALLENGES.map((item, idx) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPrompt(item)}
                  className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300 hover:border-fuchsia-400/40 hover:text-white transition-colors"
                >
                  Idea {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Style Selector */}
          <div>
            <p className="text-xs font-medium text-slate-400 mb-2">Art Style</p>
            <div className="grid grid-cols-2 gap-2">
              {STYLES.map((s) => {
                const active = style === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStyle(s)}
                    className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "border-fuchsia-400 bg-fuchsia-500/20 text-fuchsia-100 shadow-[0_0_16px_rgba(232,121,249,0.2)]"
                        : "border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={!prompt.trim() || isGenerating}
            className="cursor-pointer mt-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-amber-500 px-5 py-3.5 font-display text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(232,121,249,0.35)] transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <Sparkles className="h-4 w-4 animate-spin" />
                Painting your imagination...
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4" />
                Transform into Art
              </>
            )}
          </button>
        </form>

        {/* Right: Digital Easel Reveal */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-slate-900/60 p-4 sm:p-5 backdrop-blur-md">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950 flex items-center justify-center">
            {generatedArt ? (
              <Image
                src={generatedArt.imageUrl}
                alt={generatedArt.title}
                fill
                unoptimized
                className="object-cover"
              />
            ) : (
              <div className="flex flex-col items-center text-center px-6 py-10 max-w-md">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-fuchsia-500/15 border border-fuchsia-400/30 text-fuchsia-300 mb-3">
                  <Palette className="h-7 w-7" />
                </span>
                <h2 className="font-display text-base sm:text-lg font-bold text-white">
                  Your Canvas Awaits
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
                  Type or speak a description on the left and press{" "}
                  <strong className="text-slate-200">Transform into Art</strong>{" "}
                  to see your idea come to life.
                </p>
              </div>
            )}

            {isGenerating && (
              <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm flex flex-col items-center justify-center gap-2">
                <Sparkles className="h-8 w-8 text-amber-300 animate-spin" />
                <p className="font-display text-sm font-semibold text-white">
                  Rendering in {style}...
                </p>
              </div>
            )}
          </div>

          {/* Easel Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                {generatedArt ? generatedArt.title : "Ready for Kwabafest Exhibition"}
              </p>
              <p className="text-xs text-slate-400">
                {generatedArt
                  ? `${generatedArt.style} • ${
                      generatedArt.isDemo
                        ? "Demo Vector Preview"
                        : "Generated by Gemini"
                    }`
                  : "Save creations to display them in the public gallery"}
              </p>
            </div>

            {generatedArt && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={savedFlag}
                  className={`cursor-pointer inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                    savedFlag
                      ? "bg-emerald-500/20 border border-emerald-400/40 text-emerald-200"
                      : "bg-cyan-400/20 border border-cyan-400/40 text-cyan-100 hover:bg-cyan-400/30"
                  }`}
                >
                  {savedFlag ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Saved to Gallery
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="h-3.5 w-3.5" />
                      Save to Gallery
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownload}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
                >
                  <Download className="h-3.5 w-3.5" />
                  Save File
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
