"use client";

import React, { useEffect, useRef } from "react";

interface RiceGrain {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  width: number;
  opacity: number;
  color: string;
  highlight: string;
  rotation: number;
  rotationSpeed: number;
  swayOffset: number;
}

const GRAIN_PALETTE = [
  { color: "#d99b08", highlight: "#fef08a" }, // rich turmeric yellow
  { color: "#eab308", highlight: "#fef9c3" }, // bright akshatha gold
  { color: "#ca8a04", highlight: "#fde047" }, // deep saffron turmeric
  { color: "#f59e0b", highlight: "#fef3c7" }, // warm marigold rice
];

function randomBetween(a: number, b: number) {
  return a + Math.random() * (b - a);
}

  function createGrain(width: number, height: number, scatterY = false): RiceGrain {
    const palette = GRAIN_PALETTE[Math.floor(Math.random() * GRAIN_PALETTE.length)];
    return {
      x: randomBetween(0, width),
      y: scatterY ? randomBetween(-20, height) : randomBetween(-40, -10),
      vx: randomBetween(-0.3, 0.3),
      vy: randomBetween(0.9, 1.8),
      length: randomBetween(9, 14),
      width: randomBetween(3, 4.2),
      opacity: randomBetween(0.75, 0.95),
      color: palette.color,
      highlight: palette.highlight,
      rotation: randomBetween(0, 360),
      rotationSpeed: randomBetween(-2, 2),
      swayOffset: randomBetween(0, Math.PI * 2),
    };
  }

  function drawRiceGrain(ctx: CanvasRenderingContext2D, g: RiceGrain) {
    ctx.save();
    ctx.globalAlpha = g.opacity;
    ctx.translate(g.x, g.y);
    ctx.rotate((g.rotation * Math.PI) / 180);

    const halfL = g.length / 2;
    const halfW = g.width / 2;

    // Tapered rice grain body
    ctx.fillStyle = g.color;
    ctx.beginPath();
    ctx.moveTo(-halfL, 0);
    ctx.quadraticCurveTo(0, -halfW * 1.4, halfL, 0);
    ctx.quadraticCurveTo(0, halfW * 1.4, -halfL, 0);
    ctx.closePath();
    ctx.fill();

    // Subtle sheen along grain ridge
    ctx.strokeStyle = g.highlight;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-halfL * 0.55, -halfW * 0.2);
    ctx.quadraticCurveTo(0, -halfW * 0.45, halfL * 0.55, -halfW * 0.15);
    ctx.stroke();

    ctx.restore();
  }

  export const FallingPetals: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animRef = useRef<number>(0);
    const grains = useRef<RiceGrain[]>([]);
    const startTime = useRef<number>(Date.now());

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      resize();
      window.addEventListener("resize", resize);

    grains.current = Array.from({ length: 45 }, () =>
          createGrain(canvas.width, canvas.height, true)
        );

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const now = Date.now() - startTime.current;

        for (const g of grains.current) {
          g.x += g.vx + Math.sin(now * 0.0015 + g.swayOffset) * 0.35;
          g.y += g.vy;
          g.rotation += g.rotationSpeed;

          if (g.y > canvas.height + 20) {
            Object.assign(g, createGrain(canvas.width, canvas.height, false));
          }

          drawRiceGrain(ctx, g);
        }

        animRef.current = requestAnimationFrame(tick);
      };

      animRef.current = requestAnimationFrame(tick);

      return () => {
        cancelAnimationFrame(animRef.current);
        window.removeEventListener("resize", resize);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-40 w-screen h-screen"
        aria-hidden="true"
      />
    );
  };
