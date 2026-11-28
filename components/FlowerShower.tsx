"use client";

import React, { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

export const FlowerShower: React.FC<{
  active?: boolean;
}> = ({ active = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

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

    const palette = [
      { color: "#d4a943", tipColor: "#f7e5a0" },
      { color: "#e0b850", tipColor: "#fdf0b8" },
      { color: "#c9972c", tipColor: "#efd17a" },
      { color: "#eab308", tipColor: "#fef08a" },
    ];

    const particles = Array.from({ length: 34 }).map(() => {
      const isSparkle = Math.random() < 0.35;
      const p = palette[Math.floor(Math.random() * palette.length)];
      return {
        x: Math.random() * width,
        y: Math.random() * height - height,
        size: isSparkle ? Math.random() * 2 + 2.2 : Math.random() * 5 + 8,
        speedY: isSparkle ? Math.random() * 0.45 + 0.45 : Math.random() * 0.6 + 0.65,
        speedX: (Math.random() - 0.5) * 0.4,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 1.4,
        swayOffset: Math.random() * Math.PI * 2,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: Math.random() * 0.02 + 0.015,
        color: p.color,
        tipColor: p.tipColor,
        opacity: isSparkle ? Math.random() * 0.35 + 0.35 : Math.random() * 0.25 + 0.45,
        kind: isSparkle ? ("sparkle" as const) : ("petal" as const),
      };
    });

    const startTime = Date.now();

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const now = Date.now() - startTime;

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += Math.sin(now * 0.0011 + p.swayOffset) * 0.35 + p.speedX * 0.5;
        p.rotation += p.rotationSpeed;
        p.flipPhase += p.flipSpeed;

        if (p.y > height + 24) {
          p.y = -24;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);

        if (p.kind === "sparkle") {
          const twinkle = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(now * 0.004 + p.swayOffset));
          ctx.globalAlpha = p.opacity * twinkle;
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
        } else {
          ctx.globalAlpha = p.opacity;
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
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-40"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
};

// Global helper to trigger celebratory golden petal burst
export const triggerWeddingConfetti = () => {
  confetti({
    particleCount: 50,
    spread: 70,
    origin: { y: 0.6 },
    colors: ["#d4a943", "#eab308", "#f7e5a0", "#e0b850", "#fde047"],
    shapes: ["circle"],
  });
};
