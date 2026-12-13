"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  maxOpacity: number;
  growing: boolean;
  color: string;
}

export function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const colors = ["#e8d9a0", "#c9a24b", "#dfbe6f", "#f6efe6"];

    // Pre-render one tiny sprite per color to avoid 2,000+ gradient allocations per second
    const sprites = colors.map((color) => {
      const sprite = document.createElement("canvas");
      sprite.width = 24;
      sprite.height = 24;
      const sCtx = sprite.getContext("2d");
      if (sCtx) {
        const grad = sCtx.createRadialGradient(12, 12, 0, 12, 12, 12);
        grad.addColorStop(0, color);
        grad.addColorStop(1, "transparent");
        sCtx.fillStyle = grad;
        sCtx.fillRect(0, 0, 24, 24);
      }
      return sprite;
    });

    const particleCount = Math.min(28, Math.floor(width / 55));
    const particles: (Omit<Particle, "color"> & { spriteIdx: number })[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.8 + 0.8,
        speedX: (Math.random() - 0.5) * 0.35,
        speedY: -Math.random() * 0.45 - 0.1, // gently floating upwards
        opacity: Math.random() * 0.5 + 0.1,
        maxOpacity: Math.random() * 0.6 + 0.2,
        growing: Math.random() > 0.5,
        spriteIdx: Math.floor(Math.random() * sprites.length),
      });
    }

    const render = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.speedX;
          p.y += p.speedY;

          // Pulse opacity softly
          if (p.growing) {
            p.opacity += 0.005;
            if (p.opacity >= p.maxOpacity) p.growing = false;
          } else {
            p.opacity -= 0.005;
            if (p.opacity <= 0.08) p.growing = true;
          }

          // Wrap around boundaries
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;

          const drawSize = p.size * 4;
          ctx.globalAlpha = p.opacity;
          ctx.drawImage(sprites[p.spriteIdx], p.x - drawSize / 2, p.y - drawSize / 2, drawSize, drawSize);
        }

        ctx.globalAlpha = 1.0;
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-40 mix-blend-screen"
      aria-hidden="true"
    />
  );
}

