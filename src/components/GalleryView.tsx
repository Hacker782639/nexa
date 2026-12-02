"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Download, Image as ImageIcon, Plus, Sparkles, X } from "lucide-react";
import type { GalleryArtwork } from "@/types/nexa";

interface GalleryViewProps {
  artworks: GalleryArtwork[];
  onCreateNew: () => void;
}

export function GalleryView({ artworks, onCreateNew }: GalleryViewProps) {
  const [activeArt, setActiveArt] = useState<GalleryArtwork | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeArt && !dialog.open) {
      dialog.showModal();
    } else if (!activeArt && dialog.open) {
      dialog.close();
    }
  }, [activeArt]);

  const handleDownload = (art: GalleryArtwork) => {
    const link = document.createElement("a");
    link.href = art.imageUrl;
    link.download = `${art.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.svg`;
    link.click();
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-emerald-400/25 bg-gradient-to-r from-emerald-500/10 via-slate-900/75 to-cyan-500/10 p-4 sm:p-5 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300">
            <ImageIcon className="h-5 w-5" />
          </span>
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
              Kwabafest Digital Gallery
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Visualized ideas, stories, and futures imagined by Kwabafest visitors.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onCreateNew}
          className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 hover:brightness-110 transition-all"
        >
          <Plus className="h-4 w-4" />
          Create in ARTIMIND
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {artworks.map((art) => (
          <button
            key={art.id}
            type="button"
            onClick={() => setActiveArt(art)}
            className="cursor-pointer group text-left overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 transition-all hover:-translate-y-0.5 hover:border-cyan-400/45"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
              <Image
                src={art.imageUrl}
                alt={art.title}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-200">
                  {art.style}
                </span>
                {art.isSample && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-amber-300 font-mono">
                    <Sparkles className="h-3 w-3" />
                    Showcase
                  </span>
                )}
              </div>
              <h2 className="mt-2 font-display text-base font-bold text-white truncate">
                {art.title}
              </h2>
              <p className="mt-1 text-xs text-slate-400 truncate">
                By {art.creatorName}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Native Accessible Lightbox Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => setActiveArt(null)}
        aria-labelledby="gallery-modal-title"
        className="m-auto w-[min(92vw,760px)] rounded-3xl border border-white/15 bg-slate-950 p-0 text-slate-100 shadow-2xl"
      >
        {activeArt && (
          <div className="p-4 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  {activeArt.style} • {activeArt.creatorName}
                </span>
                <h2
                  id="gallery-modal-title"
                  className="font-display text-lg sm:text-xl font-bold text-white"
                >
                  {activeArt.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveArt(null)}
                aria-label="Close artwork preview"
                className="cursor-pointer rounded-full border border-white/15 bg-white/5 p-2 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900 aspect-[16/10]">
              <Image
                src={activeArt.imageUrl}
                alt={activeArt.title}
                fill
                unoptimized
                className="object-cover"
              />
            </div>

            <p className="rounded-xl border border-white/10 bg-slate-900/70 p-3 text-xs sm:text-sm text-slate-300">
              <strong className="text-white">Imagination Prompt:</strong>{" "}
              {activeArt.prompt}
            </p>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => handleDownload(activeArt)}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-300"
              >
                <Download className="h-3.5 w-3.5" />
                Download Creation
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
