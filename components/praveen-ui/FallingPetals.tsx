"use client";

import React, { useEffect, useRef } from "react";

interface GoldenParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  baseOpacity: number;
  color: string;
  tipColor: string;
  rotation: number;
  rotationSpeed: number;
  swayOffset: number;
  flipPhase: number;
  flipSpeed: number;
  kind: "petal" | "sparkle";
}

const PETAL_PALETTE = [
  { color: "#d4a943", tipColor: "#f7e5a0" }, // antique gold
  { color: "#e0b850", tipColor: "#fdf0b8" }, // warm champagne gold
  { color: "#c9972c", tipColor: "#efd17a" }, // rich temple gold
  { color: "#eab308", tipColor: "#fef08a" }, // bright saffron gold
];

function randomBetween(a: number, b: number) {
  return a + Math.random() * (b - a);
}

function createParticle(width: number, height: number, scatterY = false): GoldenParticle {
  const isSparkle = Math.random() < 0.35;
  const palette = PETAL_PALETTE[Math.floor(Math.random() * PETAL_PALETTE.length)];
  const baseOpacity = isSparkle ? randomBetween(0.35, 0.75) : randomBetween(0.45, 0.72);

  return {
    x: randomBetween(0, width),
    y: scatterY ? randomBetween(-20, height) : randomBetween(-40, -10),
    vx: randomBetween(-0.2, 0.2),
    vy: isSparkle ? randomBetween(0.45, 0.9) : randomBetween(0.65, 1.25),
    size: isSparkle ? randomBetween(2.2, 4.2) : randomBetween(8, 13),
    opacity: baseOpacity,
    baseOpacity,
    color: palette.color,
    tipColor: palette.tipColor,
    rotation: randomBetween(0, 360),
    rotationSpeed: randomBetween(-0.8, 0.8),
    swayOffset: randomBetween(0, Math.PI * 2),
    flipPhase: randomBetween(0, Math.PI * 2),
    flipSpeed: randomBetween(0.015, 0.035),
    kind: isSparkle ? "sparkle" : "petal",
  };
}

function drawGoldenPetal(ctx: CanvasRenderingContext2D, p: GoldenParticle) {
  ctx.save();
  ctx.globalAlpha = p.opacity;
  ctx.translate(p.x, p.y);
  ctx.rotate((p.rotation * Math.PI) / 180);

  // Subtle 3D flutter scale on Y axis
  const flutter = 0.45 + 0.55 * Math.abs(Math.cos(p.flipPhase));
  ctx.scale(1, flutter);

  const s = p.size;
  const grad = ctx.createLinearGradient(-s * 0.6, -s * 0.4, s * 0.6, s * 0.4);
  grad.addColorStop(0, p.tipColor);
  grad.addColorStop(0.55, p.color);
  grad.addColorStop(1, p.tipColor);

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.55);
  ctx.bezierCurveTo(s * 0.55, -s * 0.35, s * 0.5, s * 0.35, 0, s * 0.55);
  ctx.bezierCurveTo(-s * 0.45, s * 0.25, -s * 0.45, -s * 0.35, 0, -s * 0.55);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawGoldSparkle(ctx: CanvasRenderingContext2D, p: GoldenParticle, now: number) {
  const twinkle = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(now * 0.004 + p.swayOffset));
  ctx.save();
  ctx.globalAlpha = p.baseOpacity * twinkle;
  ctx.translate(p.x, p.y);
  ctx.rotate((p.rotation * Math.PI) / 180);

  const r = p.size;
  ctx.fillStyle = "#d4a943";
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const nextAngle = angle + Math.PI / 4;
    ctx.lineTo(Math.cos(angle) * r * 1.9, Math.sin(angle) * r * 1.9);
    ctx.lineTo(Math.cos(nextAngle) * r * 0.4, Math.sin(nextAngle) * r * 0.4);
  }
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#fff8dc";
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export const FallingPetals: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particles = useRef<GoldenParticle[]>([]);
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

    particles.current = Array.from({ length: 34 }, () =>
      createParticle(canvas.width, canvas.height, true)
    );

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const now = Date.now() - startTime.current;

      for (const p of particles.current) {
        p.x += p.vx + Math.sin(now * 0.0011 + p.swayOffset) * 0.35;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.flipPhase += p.flipSpeed;

        if (p.y > canvas.height + 24) {
          Object.assign(p, createParticle(canvas.width, canvas.height, false));
        }

        if (p.kind === "sparkle") {
          drawGoldSparkle(ctx, p, now);
        } else {
          drawGoldenPetal(ctx, p);
        }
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
