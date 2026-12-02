"use client";

import React, { useEffect, useRef } from "react";

interface ParticleBackdropProps {
  hue: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

export function ParticleBackdrop({ hue }: ParticleBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const cx = cv.getContext("2d");
    if (!cx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let W = 0;
    let H = 0;
    let particles: Particle[] = [];
    let rafId = 0;

    const resize = () => {
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
      const count = W < 700 ? 36 : 78;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2 + 0.6,
      }));
    };

    const drawFrame = () => {
      cx.clearRect(0, 0, W, H);
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        if (!reducedMotion) {
          a.x = (a.x + a.vx + W) % W;
          a.y = (a.y + a.vy + H) % H;
        }
        cx.fillStyle = "rgba(255,255,255,0.72)";
        cx.beginPath();
        cx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        cx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 115) {
            cx.strokeStyle = `rgba(45,226,201,${0.22 * (1 - d / 115)})`;
            cx.beginPath();
            cx.moveTo(a.x, a.y);
            cx.lineTo(b.x, b.y);
            cx.stroke();
          }
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 h-full w-full pointer-events-none z-0"
      />
      <div
        aria-hidden="true"
        className="nexa-blobs"
        style={{ filter: `hue-rotate(${hue}deg)` }}
      >
        <div className="nexa-blob nexa-blob-1" />
        <div className="nexa-blob nexa-blob-2" />
        <div className="nexa-blob nexa-blob-3" />
      </div>
    </>
  );
}
