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

    // Yellow turmeric rice grains (Akshatha / Talambralu)
    const grainPalette = [
      { color: "#eab308", highlight: "#fef08a" },
      { color: "#f2c94c", highlight: "#fef9c3" },
      { color: "#facc15", highlight: "#fef08a" },
      { color: "#d9a406", highlight: "#fde047" },
    ];

    const grains = Array.from({ length: 40 }).map(() => {
      const palette = grainPalette[Math.floor(Math.random() * grainPalette.length)];
      return {
        x: Math.random() * width,
        y: Math.random() * height - height,
        length: Math.random() * 4 + 7,
        width: Math.random() * 1 + 2.3,
        speedY: Math.random() * 1.1 + 0.75,
        speedX: (Math.random() - 0.5) * 0.7,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 2.2,
        color: palette.color,
        highlight: palette.highlight,
        opacity: Math.random() * 0.3 + 0.65,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      grains.forEach((g) => {
        g.y += g.speedY;
        g.x += Math.sin(g.y / 60) * 0.35 + g.speedX * 0.5;
        g.rotation += g.rotationSpeed;

        if (g.y > height + 20) {
          g.y = -20;
          g.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.rotate((g.rotation * Math.PI) / 180);
        ctx.globalAlpha = g.opacity;

        const halfL = g.length / 2;
        const halfW = g.width / 2;

        // Draw tapered rice grain shape
        ctx.fillStyle = g.color;
        ctx.beginPath();
        ctx.moveTo(-halfL, 0);
        ctx.quadraticCurveTo(0, -halfW * 1.35, halfL, 0);
        ctx.quadraticCurveTo(0, halfW * 1.35, -halfL, 0);
        ctx.closePath();
        ctx.fill();

        // Subtle sheen along grain ridge
        ctx.strokeStyle = g.highlight;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(-halfL * 0.55, -halfW * 0.2);
        ctx.quadraticCurveTo(0, -halfW * 0.45, halfL * 0.55, -halfW * 0.15);
        ctx.stroke();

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

// Global helper to trigger celebratory turmeric rice grain burst
export const triggerWeddingConfetti = () => {
  confetti({
    particleCount: 50,
    spread: 70,
    origin: { y: 0.6 },
    colors: ["#eab308", "#facc15", "#fde047", "#f59e0b", "#d4af37"],
    shapes: ["circle"],
  });
};
