"use client";

import React, { useEffect, useState } from "react";
import type { NexaExpression } from "@/types/nexa";

interface NexaRobotProps {
  expression: NexaExpression;
  /** Normalized 0..1 amplitude from speech/audio output or mic input */
  audioLevel?: number;
  size?: "hero" | "dock";
  visitorName?: string | null;
  onTap?: () => void;
}

const EXPRESSION_PALETTE: Record<
  NexaExpression,
  { primary: string; secondary: string; glow: string; label: string }
> = {
  idle: {
    primary: "#22d3ee",
    secondary: "#10b981",
    glow: "rgba(34, 211, 238, 0.42)",
    label: "Ready to explore",
  },
  welcoming: {
    primary: "#22d3ee",
    secondary: "#f59e0b",
    glow: "rgba(34, 211, 238, 0.55)",
    label: "Welcoming you",
  },
  listening: {
    primary: "#10b981",
    secondary: "#34d399",
    glow: "rgba(16, 185, 129, 0.6)",
    label: "Listening closely...",
  },
  thinking: {
    primary: "#a78bfa",
    secondary: "#f59e0b",
    glow: "rgba(167, 139, 250, 0.52)",
    label: "Thinking...",
  },
  speaking: {
    primary: "#38bdf8",
    secondary: "#f59e0b",
    glow: "rgba(56, 189, 248, 0.58)",
    label: "Speaking",
  },
  happy: {
    primary: "#fbbf24",
    secondary: "#22d3ee",
    glow: "rgba(251, 191, 36, 0.52)",
    label: "Excited!",
  },
  imagining: {
    primary: "#f472b6",
    secondary: "#fbbf24",
    glow: "rgba(244, 114, 182, 0.55)",
    label: "Imagining art...",
  },
  storytelling: {
    primary: "#f59e0b",
    secondary: "#fb7185",
    glow: "rgba(245, 158, 11, 0.52)",
    label: "Storyteller mode",
  },
};

export function NexaRobot({
  expression,
  audioLevel = 0,
  size = "hero",
  visitorName,
  onTap,
}: NexaRobotProps) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const palette = EXPRESSION_PALETTE[expression];

  // Natural randomized eye blinking
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    let blinkResetId: ReturnType<typeof setTimeout>;

    const scheduleBlink = () => {
      const nextDelay = 2600 + Math.random() * 2600;
      timeoutId = setTimeout(() => {
        setIsBlinking(true);
        blinkResetId = setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 150);
      }, nextDelay);
    };

    scheduleBlink();
    return () => {
      clearTimeout(timeoutId);
      clearTimeout(blinkResetId);
    };
  }, []);

  // Gentle pointer gaze tracking (disabled if user prefers reduced motion)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const handleMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setGaze({
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  const isHero = size === "hero";
  const clampedAudio = Math.max(0, Math.min(1, audioLevel));
  const headTilt =
    expression === "thinking"
      ? -6
      : expression === "listening"
        ? 4
        : expression === "happy"
          ? 2
          : gaze.x * 3.5;

  const eyeOffsetX = gaze.x * 5;
  const eyeOffsetY = expression === "thinking" ? -3 : gaze.y * 3.5;

  const isSpeakingWave = expression === "speaking" || expression === "storytelling";

  // 7-bar reactive mouth waveform heights
  const barMultipliers = [0.42, 0.72, 0.95, 1.0, 0.92, 0.68, 0.4];

  return (
    <div
      className={`relative flex flex-col items-center select-none ${
        isHero ? "gap-2.5" : "gap-1.5"
      }`}
    >
      {/* Ambient aura behind robot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full blur-3xl transition-colors duration-700"
        style={{
          background: `radial-gradient(circle, ${palette.glow} 0%, transparent 68%)`,
          transform: `scale(${1 + clampedAudio * 0.12})`,
        }}
      />

      <button
        type="button"
        onClick={onTap}
        aria-label={`NEXA companion face — ${palette.label}. Tap to greet.`}
        className={`group relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 rounded-[2.2rem] transition-transform duration-300 active:scale-95 ${
          isHero
            ? "w-44 h-44 sm:w-52 sm:h-52 md:w-56 md:h-56"
            : "w-20 h-20 sm:w-24 sm:h-24"
        }`}
      >
        <div
          className="nexa-bot-float w-full h-full transition-transform duration-500 ease-out"
          style={{
            transform: `rotate(${headTilt}deg)`,
          }}
        >
          <svg
            viewBox="0 0 220 220"
            className="w-full h-full drop-shadow-[0_14px_30px_rgba(0,0,0,0.6)]"
            role="img"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="nexaBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="45%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#090d1c" />
              </linearGradient>

              <linearGradient id="nexaRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={palette.primary} />
                <stop offset="100%" stopColor={palette.secondary} />
              </linearGradient>

              <radialGradient id="nexaScreenBg" cx="50%" cy="40%" r="70%">
                <stop offset="0%" stopColor="#0f1f38" />
                <stop offset="100%" stopColor="#040814" />
              </radialGradient>

              <filter id="nexaNeon" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Glowing Antenna */}
            <line
              x1="110"
              y1="34"
              x2="110"
              y2="16"
              stroke="url(#nexaRimGrad)"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle
              cx="110"
              cy="14"
              r="7.5"
              fill={palette.primary}
              filter="url(#nexaNeon)"
              className="nexa-antenna-orb origin-[110px_14px]"
            />

            {/* Left & Right glowing ear-pods */}
            <rect
              x="14"
              y="92"
              width="16"
              height="48"
              rx="8"
              fill="url(#nexaBodyGrad)"
              stroke="url(#nexaRimGrad)"
              strokeWidth="2.5"
            />
            <rect
              x="19"
              y="104"
              width="5"
              height="24"
              rx="2.5"
              fill={palette.primary}
              opacity={expression === "listening" ? 1 : 0.65}
            />

            <rect
              x="190"
              y="92"
              width="16"
              height="48"
              rx="8"
              fill="url(#nexaBodyGrad)"
              stroke="url(#nexaRimGrad)"
              strokeWidth="2.5"
            />
            <rect
              x="196"
              y="104"
              width="5"
              height="24"
              rx="2.5"
              fill={palette.secondary}
              opacity={expression === "listening" ? 1 : 0.65}
            />

            {/* Mini-robot rounded chassis head */}
            <rect
              x="28"
              y="34"
              width="164"
              height="148"
              rx="50"
              fill="url(#nexaBodyGrad)"
              stroke="url(#nexaRimGrad)"
              strokeWidth="3.2"
            />

            {/* Subtle metallic top sheen */}
            <path
              d="M66 42 H154"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Glossy Dark Screen Face */}
            <rect
              x="42"
              y="52"
              width="136"
              height="112"
              rx="34"
              fill="url(#nexaScreenBg)"
              stroke="rgba(148,163,184,0.22)"
              strokeWidth="1.5"
            />

            {/* Subtle screen scanlines */}
            <g opacity="0.12">
              <line x1="48" y1="74" x2="172" y2="74" stroke="#94a3b8" strokeWidth="1" />
              <line x1="48" y1="96" x2="172" y2="96" stroke="#94a3b8" strokeWidth="1" />
              <line x1="48" y1="118" x2="172" y2="118" stroke="#94a3b8" strokeWidth="1" />
              <line x1="48" y1="140" x2="172" y2="140" stroke="#94a3b8" strokeWidth="1" />
            </g>

            {/* Cheek blush / warmth indicators */}
            <ellipse
              cx="60"
              cy="122"
              rx="8"
              ry="4.5"
              fill={palette.secondary}
              opacity={
                expression === "happy" || expression === "welcoming" ? 0.35 : 0.14
              }
            />
            <ellipse
              cx="160"
              cy="122"
              rx="8"
              ry="4.5"
              fill={palette.secondary}
              opacity={
                expression === "happy" || expression === "welcoming" ? 0.35 : 0.14
              }
            />

            {/* EYES GROUP (tracks pointer gently) */}
            <g
              transform={`translate(${eyeOffsetX}, ${eyeOffsetY})`}
              filter="url(#nexaNeon)"
            >
              {isBlinking ? (
                /* Closed blink lines */
                <>
                  <path
                    d="M64 96 Q78 101 92 96"
                    fill="none"
                    stroke={palette.primary}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M128 96 Q142 101 156 96"
                    fill="none"
                    stroke={palette.primary}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </>
              ) : expression === "happy" || expression === "welcoming" ? (
                /* Joyful curved ^ ^ eyes */
                <>
                  <path
                    d="M64 100 Q78 80 92 100"
                    fill="none"
                    stroke={palette.primary}
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M128 100 Q142 80 156 100"
                    fill="none"
                    stroke={palette.primary}
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                </>
              ) : expression === "imagining" ? (
                /* Starry sparkle eyes for ARTIMIND */
                <>
                  <circle cx="78" cy="94" r="14" fill={palette.primary} opacity="0.22" />
                  <path
                    d="M78 78 L81.5 90.5 L94 94 L81.5 97.5 L78 110 L74.5 97.5 L62 94 L74.5 90.5 Z"
                    fill={palette.secondary}
                  />
                  <circle cx="142" cy="94" r="14" fill={palette.primary} opacity="0.22" />
                  <path
                    d="M142 78 L145.5 90.5 L158 94 L145.5 97.5 L142 110 L138.5 97.5 L126 94 L138.5 90.5 Z"
                    fill={palette.secondary}
                  />
                </>
              ) : expression === "thinking" ? (
                /* Curious asymmetrical thinking eyes */
                <>
                  <ellipse cx="78" cy="96" rx="12" ry="11" fill={palette.primary} />
                  <circle cx="82" cy="92" r="4" fill="#ffffff" />
                  <ellipse cx="142" cy="92" rx="13" ry="15" fill={palette.primary} />
                  <circle cx="146" cy="87" r="4.5" fill="#ffffff" />
                </>
              ) : (
                /* Expressive rounded glowing digital eyes */
                <>
                  <rect
                    x="65"
                    y="80"
                    width="26"
                    height={expression === "listening" ? 31 : 28}
                    rx="13"
                    fill={palette.primary}
                  />
                  <circle cx="73" cy="89" r="4.2" fill="#ffffff" opacity="0.92" />
                  <circle cx="83" cy="98" r="2" fill="#ffffff" opacity="0.6" />

                  <rect
                    x="129"
                    y="80"
                    width="26"
                    height={expression === "listening" ? 31 : 28}
                    rx="13"
                    fill={palette.primary}
                  />
                  <circle cx="137" cy="89" r="4.2" fill="#ffffff" opacity="0.92" />
                  <circle cx="147" cy="98" r="2" fill="#ffffff" opacity="0.6" />
                </>
              )}
            </g>

            {/* MOUTH GROUP (reactive to state & voice audio amplitude) */}
            <g filter="url(#nexaNeon)">
              {isSpeakingWave ? (
                /* Dynamic audio-reactive 7-bar digital mouth */
                <g>
                  {barMultipliers.map((mult, idx) => {
                    const barHeight = Math.max(
                      5,
                      6 + clampedAudio * 22 * mult
                    );
                    const x = 80 + idx * 9.5;
                    const y = 135 - barHeight / 2;
                    return (
                      <rect
                        key={idx}
                        x={x}
                        y={y}
                        width="5.5"
                        height={barHeight}
                        rx="2.75"
                        fill={idx % 2 === 0 ? palette.primary : palette.secondary}
                      />
                    );
                  })}
                </g>
              ) : expression === "listening" ? (
                /* Attentive glowing open oval */
                <ellipse
                  cx="110"
                  cy="135"
                  rx={8 + clampedAudio * 6}
                  ry={6 + clampedAudio * 5}
                  fill="none"
                  stroke={palette.primary}
                  strokeWidth="3.8"
                />
              ) : expression === "thinking" ? (
                /* Computing wave mouth */
                <path
                  d="M90 135 Q100 129 110 135 T130 135"
                  fill="none"
                  stroke={palette.primary}
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
              ) : expression === "imagining" ? (
                /* Delighted open smile */
                <path
                  d="M92 130 Q110 148 128 130 Z"
                  fill={palette.secondary}
                  opacity="0.9"
                />
              ) : (
                /* Warm friendly glowing smile */
                <path
                  d="M90 130 Q110 146 130 130"
                  fill="none"
                  stroke={palette.primary}
                  strokeWidth="4.4"
                  strokeLinecap="round"
                />
              )}
            </g>

            {/* Mini collar / hover base */}
            <path
              d="M82 184 Q110 194 138 184"
              fill="none"
              stroke="url(#nexaRimGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.75"
            />

            {/* Screen glass reflection highlight */}
            <path
              d="M52 68 Q62 58 84 58"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </button>

      {/* Subtle floating pedestal shadow */}
      <div
        aria-hidden="true"
        className={`rounded-full blur-md transition-all duration-500 ${
          isHero ? "w-28 h-3" : "w-14 h-2"
        }`}
        style={{ background: palette.glow, opacity: 0.45 }}
      />

      {/* State status pill */}
      {isHero && (
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/75 px-3.5 py-1 text-xs font-medium text-slate-200 backdrop-blur-md">
          <span
            className="h-2 w-2 rounded-full transition-colors duration-300"
            style={{ backgroundColor: palette.primary }}
          />
          <span>
            {visitorName && expression === "idle"
              ? `Here with ${visitorName}`
              : palette.label}
          </span>
        </div>
      )}
    </div>
  );
}
