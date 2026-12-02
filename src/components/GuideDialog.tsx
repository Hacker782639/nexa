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
      className="m-auto w-[min(92vw,600px)] rounded-3xl border border-white/15 bg-slate-950 p-5 sm:p-6 text-slate-100 shadow-2xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 border border-cyan-400/35 text-cyan-300">
            <Sparkles className="h-4.5 w-4.5" />
          </span>
          <div>
            <h2 id="guide-title" className="font-display text-lg font-bold text-white">
              NEXA • Kwabafest Companion Guide
            </h2>
            <p className="text-xs text-slate-400">
              Phase 1 Exhibition Build &amp; Live Gemini Upgrade Path
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close guide"
          className="cursor-pointer rounded-full border border-white/15 bg-white/5 p-2 text-slate-300 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-3.5">
          <div className="flex items-center gap-2 font-semibold text-white mb-1">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            Current Mode:{" "}
            {liveAvailable ? "Live Gemini AI Connected" : "Interactive Demo Studio"}
          </div>
          <p>
            {liveAvailable
              ? "Your GEMINI_API_KEY is active. Chat uses Gemini 3.8 Flash, ARTIMIND uses Gemini 3.1 Flash Image, and Live Voice tokens are ready."
              : "You can test every UI screen, talk with your browser mic & speaker, test visitor name memory, generate ARTIMIND previews, and narrate African folktales right now—no API key required."}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-3.5 space-y-1.5">
          <div className="flex items-center gap-2 font-semibold text-white">
            <KeyRound className="h-4 w-4 text-amber-300" />
            Switching to Live Gemini AI Anytime
          </div>
          <p>
            1. Create <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs">.env.local</code> in the project root (copied from <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs">.env.example</code>).
          </p>
          <p>
            2. Set <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs">GEMINI_API_KEY=your_key</code> and restart <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs">npm run dev</code>.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-3.5">
          <p className="font-semibold text-white mb-1">Booth Kiosk Tips</p>
          <ul className="list-disc pl-4 space-y-1">
            <li>Press <strong>Spacebar</strong> (on desktop) or tap the <strong>Mic button</strong> to talk to NEXA.</li>
            <li>Click <strong>New Visitor</strong> in the top bar when a new guest steps up so temporary memory resets cleanly.</li>
          </ul>
        </div>
      </div>
    </dialog>
  );
}
