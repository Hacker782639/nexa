"use client";

import React, { useEffect, useId, useState } from "react";
import type { NexaExpression } from "@/types/nexa";

interface NexaRobotProps {
  expression: NexaExpression;
  /** Normalized 0..1 amplitude for reactive mouth animation */
  audioLevel?: number;
  size?: "hero" | "small";
  onTap?: () => void;
}

export function NexaRobot({
  expression,
  audioLevel = 0,
  size = "hero",
  onTap,
}: NexaRobotProps) {
  const uid = useId().replace(/:/g, "");
  const [gaze, setGaze] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 8;
      const y = (e.clientY / window.innerHeight - 0.5) * 6;
      setGaze({ x, y });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const isListening = expression === "listening";
  const isSpeaking =
    expression === "speaking" || expression === "storytelling";
  const isHappy = expression === "happy" || expression === "welcoming";
  const isImagining = expression === "imagining";
  const isThinking = expression === "thinking";

  const clampedAudio = Math.max(0, Math.min(1, audioLevel));
  const eyeColor = isListening
    ? "#F5B83D"
    : isImagining
      ? "#FF4D8D"
      : isThinking
        ? "#7B5CFF"
        : "#2DE2C9";

  // Reactive mouth scale when speaking
  const mouthScaleY = isSpeaking ? 0.55 + clampedAudio * 1.45 : 1;

  return (
    <button
      type="button"
      onClick={onTap}
      aria-label={`NEXA mini-robot (${expression}) — tap to interact`}
      className={`nexa-face ${size === "small" ? "small" : ""} ${
        isListening ? "listening" : ""
      } cursor-pointer border-0 bg-transparent p-0 focus-visible:rounded-full`}
    >
      <svg viewBox="0 0 200 200" role="img" aria-hidden="true">
        <defs>
          <linearGradient id={`hd-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2d3380" />
            <stop offset="1" stopColor="#0b0d30" />
          </linearGradient>
          <linearGradient id={`rim-${uid}`} x1="0" x2="1">
            <stop offset="0" stopColor="#2DE2C9" />
            <stop offset="0.5" stopColor="#F5B83D" />
            <stop offset="1" stopColor="#FF4D8D" />
          </linearGradient>
          <linearGradient id={`scr-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0a1040" />
            <stop offset="1" stopColor="#050722" />
          </linearGradient>
        </defs>

        {/* Outer spinning halos */}
        <circle
          className="nexa-halo"
          cx="100"
          cy="100"
          r="97"
          fill="none"
          stroke={`url(#rim-${uid})`}
          strokeWidth="2.5"
          strokeDasharray="40 14 4 14"
        />
        <circle
          className="nexa-halo2"
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke="#7B5CFF"
          strokeWidth="1.5"
          strokeDasharray="3 9"
        />

        {/* Antenna */}
        <line
          x1="100"
          y1="38"
          x2="100"
          y2="26"
          stroke="#2DE2C9"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle
          className="nexa-ant"
          cx="100"
          cy="20"
          r="7"
          fill={isListening ? "#FF4D8D" : "#F5B83D"}
        />

        {/* Ear Pods */}
        <rect
          x="22"
          y="78"
          width="14"
          height="40"
          rx="7"
          fill={isListening ? "#F5B83D" : "#2DE2C9"}
          opacity="0.92"
        />
        <rect
          x="164"
          y="78"
          width="14"
          height="40"
          rx="7"
          fill={isListening ? "#F5B83D" : "#2DE2C9"}
          opacity="0.92"
        />

        {/* Rounded Mini-Robot Head */}
        <rect
          x="32"
          y="38"
          width="136"
          height="128"
          rx="44"
          fill={`url(#hd-${uid})`}
          stroke="#2DE2C9"
          strokeWidth="2.5"
        />

        {/* Glossy Screen Face */}
        <rect
          x="46"
          y="64"
          width="108"
          height="72"
          rx="26"
          fill={`url(#scr-${uid})`}
          stroke="rgba(45,226,201,0.38)"
          strokeWidth="1.5"
        />

        {/* Expressive Eyes */}
        <g
          style={{
            transform: `translate(${gaze.x}px, ${gaze.y}px)`,
            transition: "transform 120ms ease-out",
          }}
        >
          {isImagining ? (
            <>
              <path
                d="M78 82 L81 94 L93 97 L81 100 L78 112 L75 100 L63 97 L75 94 Z"
                fill="#F5B83D"
              />
              <path
                d="M122 82 L125 94 L137 97 L125 100 L122 112 L119 100 L107 97 L119 94 Z"
                fill="#FF4D8D"
              />
            </>
          ) : (
            <>
              <ellipse
                className="nexa-eye"
                cx="78"
                cy="98"
                rx="10"
                ry={isListening ? 16 : 15}
                fill={eyeColor}
              />
              <ellipse
                className="nexa-eye"
                cx="122"
                cy="98"
                rx="10"
                ry={isListening ? 16 : 15}
                fill={eyeColor}
              />
              <circle cx="81" cy="92" r="3" fill="#ffffff" opacity="0.92" />
              <circle cx="125" cy="92" r="3" fill="#ffffff" opacity="0.92" />
            </>
          )}
        </g>

        {/* Rosy Cheeks */}
        <circle cx="58" cy="122" r="7" fill="#FF4D8D" opacity="0.38" />
        <circle cx="142" cy="122" r="7" fill="#FF4D8D" opacity="0.38" />

        {/* Glowing Mouth */}
        <g
          style={{
            transformOrigin: "100px 152px",
            transform: `scaleY(${mouthScaleY})`,
          }}
        >
          {isHappy ? (
            <path
              d="M78 145 Q100 165 122 145"
              fill="none"
              stroke="#F5B83D"
              strokeWidth="5"
              strokeLinecap="round"
            />
          ) : isListening ? (
            <ellipse
              cx="100"
              cy="151"
              rx="10"
              ry="6"
              fill="none"
              stroke="#2DE2C9"
              strokeWidth="4"
            />
          ) : (
            <path
              d="M86 150 Q100 160 114 150"
              fill="none"
              stroke="#F5B83D"
              strokeWidth="5"
              strokeLinecap="round"
            />
          )}
        </g>

        {/* Chin Status LEDs */}
        <circle className="nexa-led" cx="78" cy="176" r="3" fill="#2DE2C9" />
        <circle
          className="nexa-led nexa-led-2"
          cx="100"
          cy="176"
          r="3"
          fill="#F5B83D"
        />
        <circle className="nexa-led" cx="122" cy="176" r="3" fill="#FF4D8D" />
      </svg>
    </button>
  );
}
