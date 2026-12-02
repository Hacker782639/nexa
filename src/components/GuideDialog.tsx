"use client";

import React, { useEffect, useRef } from "react";
import { CheckCircle2, KeyRound, Sparkles, X } from "lucide-react";

interface GuideDialogProps {
  open: boolean;
  liveAvailable: boolean;
  onClose: () => void;
}

export function GuideDialog({
  open,
  liveAvailable,
  onClose,
}: GuideDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="guide-title"
      className="m-auto w-[min(92vw,600px)] rounded-[26px] border border-white/15 bg-[#0b0e28] p-5 sm:p-6 text-[#F3F1FF] shadow-2xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2DE2C9]/15 border border-[#2DE2C9]/40 text-[#2DE2C9]">
            <Sparkles className="h-4.5 w-4.5" />
          </span>
          <div>
            <h2 id="guide-title" className="font-display text-lg font-bold text-white">
              NEXA • Kwabafest Companion Guide
            </h2>
            <p className="text-xs text-[#B4B1D6]">
              Exhibition Experience &amp; Gemini API Upgrade Path
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close guide"
          className="cursor-pointer rounded-full border border-white/15 bg-white/5 p-2 text-[#B4B1D6] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 space-y-3 text-left text-xs sm:text-sm text-[#B4B1D6] leading-relaxed">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
          <div className="flex items-center gap-2 font-semibold text-white mb-1">
            <CheckCircle2 className="h-4 w-4 text-[#2DE2C9]" />
            Current Mode:{" "}
            {liveAvailable ? "Live Gemini AI Connected" : "Interactive Demo Studio"}
          </div>
          <p>
            {liveAvailable
              ? "Your GEMINI_API_KEY is active. Talk uses Gemini 3.8 Flash and ARTIMIND generates live artwork with Gemini 3.1 Flash Image."
              : "Every section—Talk, Voice Mic, Library of Imagination, ARTIMIND Canvas, Knowledge Orbit, Creativity Spark, and Gallery—works immediately without an API key."}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 space-y-1.5">
          <div className="flex items-center gap-2 font-semibold text-white">
            <KeyRound className="h-4 w-4 text-[#F5B83D]" />
            Plug in Live Gemini AI Anytime
          </div>
          <p>
            1. Copy <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs">.env.example</code> to <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs">.env.local</code>.
          </p>
          <p>
            2. Add <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs">GEMINI_API_KEY=your_key</code> and restart the server.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
          <p className="font-semibold text-white mb-1">Exhibition Booth Controls</p>
          <ul className="list-disc pl-4 space-y-1">
            <li>Scroll vertically, use the bottom pill tabs, or tap the right-hand dots to explore all 7 worlds.</li>
            <li>Press <strong>Spacebar</strong> (on desktop) or tap the glowing pink <strong>Mic</strong> to speak to NEXA.</li>
            <li>Tap <strong>New Visitor</strong> in the top bar when a new guest arrives.</li>
          </ul>
        </div>
      </div>
    </dialog>
  );
}
